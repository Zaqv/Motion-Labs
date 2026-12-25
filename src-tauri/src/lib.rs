use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};
use serde::Deserialize;
use std::sync::Mutex;
use tauri::{Emitter, Manager, State};

const APPLICATION_ID: &str = "1585522709973172309";

struct RpcState(Mutex<Option<DiscordIpcClient>>, i64, Mutex<bool>);

#[tauri::command]
fn set_presence_enabled(enabled: bool, rpc: State<'_, RpcState>) -> Result<(), String> {
    let mut active = rpc.2.lock().map_err(|_| "RPC lock failed".to_string())?;
    let mut client = rpc.0.lock().map_err(|_| "RPC lock failed".to_string())?;
    *active = enabled;
    if !enabled {
        if let Some(mut connected) = client.take() {
            let _ = connected.clear_activity();
            let _ = connected.close();
        }
    }
    Ok(())
}

#[derive(Deserialize)]
#[serde(rename_all = "camelCase")]
struct PresenceUpdate {
    detail: Option<String>,
    state: Option<String>,
    idle: Option<bool>,
}

#[tauri::command]
fn open_release_page() -> Result<(), String> {
    #[cfg(target_os = "windows")]
    {
        std::process::Command::new("explorer.exe")
            .arg("https://github.com/Zaqv/Motion-Labs/releases/latest")
            .spawn()
            .map_err(|e| e.to_string())?;
        Ok(())
    }
    #[cfg(not(target_os = "windows"))]
    Err("Opening the release page is supported on Windows.".into())
}

#[tauri::command]
fn update_presence(update: PresenceUpdate, rpc: State<'_, RpcState>) -> Result<(), String> {
    let enabled = rpc.2.lock().map_err(|_| "RPC lock failed".to_string())?;
    if !*enabled { return Ok(()); }
    let mut current = rpc.0.lock().map_err(|_| "RPC lock failed".to_string())?;
    if current.is_none() {
        let mut client = DiscordIpcClient::new(APPLICATION_ID);
        client.connect().map_err(|e| format!("Discord IPC: {e}"))?;
        *current = Some(client);
    }
    let client = current.as_mut().expect("connected client");
    let detail = update.detail.as_deref().filter(|s| !s.is_empty());
    let state = update.state.as_deref().filter(|s| !s.is_empty());
    let mut activity = activity::Activity::new()
        .timestamps(activity::Timestamps::new().start(rpc.1));
    if let Some(value) = detail { activity = activity.details(value); }
    if let Some(value) = state { activity = activity.state(value); }
    activity = activity.assets(activity::Assets::new().large_image(
        "https://raw.githubusercontent.com/Zaqv/Motion-Labs/main/docs/assets/rpc-logo.png",
    ).small_image(
        if update.idle == Some(true) {
            "https://raw.githubusercontent.com/Zaqv/Motion-Labs/main/docs/assets/rpc-sleepy.png"
        } else {
            "https://raw.githubusercontent.com/Zaqv/Motion-Labs/main/docs/assets/rpc-mascot.png"
        },
    ));
    let result = client.set_activity(activity);
    if result.is_err() { *current = None; }
    result.map_err(|e| format!("Discord RPC update failed: {e}"))
}

pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_single_instance::init(|app, _args, _cwd| {
            if let Some(window) = app.get_webview_window("main")
                .filter(|window| window.is_visible().unwrap_or(false))
                .or_else(|| app.get_webview_window("splash"))
            {
                let _ = window.unminimize();
                let _ = window.show();
                let _ = window.set_focus();
            }
        }))
        .manage(RpcState(Mutex::new(None), std::time::SystemTime::now()
            .duration_since(std::time::UNIX_EPOCH).unwrap_or_default().as_secs() as i64, Mutex::new(true)))
        .plugin(tauri_plugin_updater::Builder::new().build())
        .invoke_handler(tauri::generate_handler![update_presence, set_presence_enabled, open_release_page])
        .setup(|app| {
            use tauri_plugin_updater::UpdaterExt;
            let handle = app.handle().clone();
            tauri::async_runtime::spawn(async move {
                let notify = |phase: &str, file: &str, downloaded: u64, total: Option<u64>| {
                    let _ = handle.emit_to("splash", "update-progress", serde_json::json!({
                        "phase": phase, "file": file, "downloaded": downloaded, "total": total
                    }));
                };
                let result = async {
                    let updater = handle.updater().map_err(|e| e.to_string())?;
                    let update = match updater.check().await {
                        Err(tauri_plugin_updater::Error::Reqwest(_)) => {
                            let pause = |seconds| tauri::async_runtime::spawn_blocking(move || std::thread::sleep(std::time::Duration::from_secs(seconds)));
                            let _ = pause(1).await;
                            notify("offline", "", 0, None);
                            let _ = pause(4).await;
                            handle.exit(0);
                            return Ok(());
                        }
                        other => other.map_err(|e| e.to_string())?,
                    };
                    if let Some(update) = update {
                        let file = update.download_url.path_segments().and_then(|mut s| s.next_back()).unwrap_or("Motion Labs setup").to_string();
                        let mut downloaded = 0u64;
                        notify("downloading", &file, 0, None);
                        let bytes = update.download(|chunk, total| {
                            downloaded += chunk as u64;
                            notify("downloading", &file, downloaded, total);
                        }, || {}).await.map_err(|e| e.to_string())?;
                        notify("installing", &file, downloaded, Some(downloaded));
                        update.install(bytes).map_err(|e| e.to_string())?;
                        handle.restart();
                    }
                    Ok::<(), String>(())
                }.await;
                // Manual releases may not have an updater manifest. The main
                // window checks GitHub release metadata and can offer a download.
                if result.is_err() { notify("manual-check", "", 0, None); }
                if let Some(main) = handle.get_webview_window("main") { let _ = main.show(); let _ = main.set_focus(); }
                if let Some(splash) = handle.get_webview_window("splash") { let _ = splash.close(); }
            });
            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Motion Labs");
}

