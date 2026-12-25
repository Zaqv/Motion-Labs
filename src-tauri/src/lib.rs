use discord_rich_presence::{activity, DiscordIpc, DiscordIpcClient};
use serde::Deserialize;
use std::sync::Mutex;
use tauri::{Emitter, Manager, State};

const APPLICATION_ID: &str = "1585522709973172309";

struct RpcState(Mutex<Option<DiscordIpcClient>>, i64, Mutex<bool>);

fn dev_root() -> Option<std::path::PathBuf> {
    let root = std::path::PathBuf::from(std::env::var_os("USERPROFILE")?).join("Motion-Labs-release");
    (root.join("dev.key").is_file() && root.join("ui").join("index.html").is_file()).then_some(root)
}

fn dev_flag(app: &tauri::AppHandle) -> Option<std::path::PathBuf> {
    app.path().app_config_dir().ok().map(|dir| dir.join("dev-mode"))
}

#[tauri::command]
fn dev_status(app: tauri::AppHandle) -> bool {
    dev_root().is_some() && dev_flag(&app).is_some_and(|flag| flag.is_file())
}

#[tauri::command]
fn dev_set(app: tauri::AppHandle, enabled: bool) -> Result<(), String> {
    let flag = dev_flag(&app).ok_or("missing")?;
    if !enabled {
        let _ = std::fs::remove_file(flag);
        return Ok(());
    }
    dev_root().ok_or("missing")?;
    std::fs::create_dir_all(flag.parent().ok_or("missing")?).map_err(|e| e.to_string())?;
    std::fs::write(flag, "on").map_err(|e| e.to_string())
}

fn newest(dir: &std::path::Path) -> u128 {
    std::fs::read_dir(dir)
        .into_iter()
        .flatten()
        .flatten()
        .map(|entry| {
            let path = entry.path();
            if path.is_dir() {
                return newest(&path);
            }
            entry
                .metadata()
                .and_then(|meta| meta.modified())
                .ok()
                .and_then(|time| time.duration_since(std::time::UNIX_EPOCH).ok())
                .map_or(0, |age| age.as_millis())
        })
        .max()
        .unwrap_or(0)
}

#[tauri::command]
fn dev_stamp() -> String {
    dev_root().map_or(0, |root| newest(&root.join("ui"))).to_string()
}

fn dev_file(path: &str) -> Option<(Vec<u8>, &'static str)> {
    let base = dev_root()?.join("ui").canonicalize().ok()?;
    let file = base.join(path.trim_start_matches('/')).canonicalize().ok()?;
    if !file.starts_with(&base) {
        return None;
    }
    let mime = match file.extension()?.to_str()? {
        "html" => "text/html; charset=utf-8",
        "js" => "text/javascript; charset=utf-8",
        "css" => "text/css; charset=utf-8",
        "png" => "image/png",
        "svg" => "image/svg+xml",
        "woff2" => "font/woff2",
        _ => "application/octet-stream",
    };
    Some((std::fs::read(&file).ok()?, mime))
}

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
        "https://i.postimg.cc/XG9gWTKQ/mascote-neutro-padronizado.png",
    ));
    let result = client.set_activity(activity);
    if result.is_err() { *current = None; }
    result.map_err(|e| format!("Discord RPC update failed: {e}"))
}

pub fn run() {
    tauri::Builder::default()
        .register_uri_scheme_protocol("dev", |_context, request| {
            let found = dev_file(request.uri().path());
            let status = if found.is_some() { 200 } else { 404 };
            let (body, mime) = found.unwrap_or((Vec::new(), "text/plain"));
            tauri::http::Response::builder()
                .status(status)
                .header("Content-Type", mime)
                .header("Cache-Control", "no-store")
                .body(body)
                .unwrap_or_default()
        })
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
        .invoke_handler(tauri::generate_handler![dev_status, dev_set, dev_stamp, update_presence, set_presence_enabled, open_release_page])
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

