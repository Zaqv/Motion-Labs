use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};
use serde::Deserialize;
use std::sync::Mutex;
use tauri::State;

const APPLICATION_ID: &str = "1585522709973172309";

struct RpcState(Mutex<Option<DiscordIpcClient>>);

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct PresenceUpdate {
    language: String,
    detail: Option<String>,
    state: Option<String>,
}

#[tauri::command]
fn update_presence(update: PresenceUpdate, rpc: State<'_, RpcState>) -> Result<(), String> {
    let mut current = rpc.0.lock().map_err(|_| "RPC lock failed".to_string())?;
    if current.is_none() {
        let mut client = DiscordIpcClient::new(APPLICATION_ID);
        client.connect().map_err(|e| format!("Discord IPC: {e}"))?;
        *current = Some(client);
    }
    let client = current.as_mut().expect("connected client");
    let detail = update.detail.as_deref().filter(|s| !s.is_empty());
    let state = update.state.as_deref().filter(|s| !s.is_empty());
    let mut activity = activity::Activity::new();
    if let Some(value) = detail { activity = activity.details(value); }
    if let Some(value) = state { activity = activity.state(value); }
    activity = activity.assets(activity::Assets::new().large_image(
        "https://i.postimg.cc/XG9gWTKQ/mascote-neutro-padronizado.png",
    ));
    let result = client.set_activity(activity);
    if result.is_err() { *current = None; }
    result.map_err(|e| format!("Discord RPC update failed: {e}"))
}

pub fn run() {
    tauri::Builder::default()
        .manage(RpcState(Mutex::new(None)))
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![update_presence])
        .setup(|app| {
            use tauri_plugin_updater::UpdaterExt;
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                if let Ok(updater) = handle.updater() {
                    if let Ok(Some(update)) = updater.check().await {
                        if update.download_and_install(|_, _| {}, || {}).await.is_ok() {
                            handle.restart();
                        }
                    }
                }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Motion Labs");
}

