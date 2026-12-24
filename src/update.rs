use base64::{engine::general_purpose::STANDARD, Engine};
use minisign_verify::{PublicKey, Signature};
use serde::Deserialize;
use std::{io::Read, sync::mpsc::Sender};

#[derive(Deserialize)]
struct Manifest { version: String, platforms: std::collections::HashMap<String, Package> }
#[derive(Deserialize)]
struct Package { url: String, signature: String }

pub enum Status { Ready, Download(String, u64, Option<u64>), Installing, Error(String) }

pub fn check(tx: Sender<Status>) {
    let result = (|| -> Result<(), Box<dyn std::error::Error>> {
        let client = reqwest::blocking::Client::builder().timeout(std::time::Duration::from_secs(90)).build()?;
        let response = client.get("https://github.com/Zaqv/Motion-Labs/releases/latest/download/latest.json").send()?;
        if response.status() == reqwest::StatusCode::NOT_FOUND { tx.send(Status::Ready).ok(); return Ok(()); }
        let manifest: Manifest = response.error_for_status()?.json()?;
        let version = semver::Version::parse(manifest.version.trim_start_matches('v'))?;
        if version <= semver::Version::parse(env!("CARGO_PKG_VERSION"))? { tx.send(Status::Ready).ok(); return Ok(()); }
        let package = manifest.platforms.get("windows-x86_64").ok_or("Pacote Windows ausente")?;
        let url = reqwest::Url::parse(&package.url)?;
        if url.scheme() != "https" || url.host_str() != Some("github.com") { return Err("Endereço de atualização inválido".into()); }
        let mut response = client.get(url.clone()).send()?.error_for_status()?;
        let total = response.content_length();
        let name = url.path_segments().and_then(|mut p| p.next_back()).unwrap_or("Motion Labs setup").to_string();
        let mut bytes = Vec::new(); let mut chunk = [0u8; 32768];
        loop { let n = response.read(&mut chunk)?; if n == 0 { break; } bytes.extend_from_slice(&chunk[..n]); tx.send(Status::Download(name.clone(), bytes.len() as u64, total)).ok(); }
        let signature_text = String::from_utf8(STANDARD.decode(&package.signature)?)?;
        let key = PublicKey::decode(include_str!("../assets/updater.pub"))?;
        key.verify(&bytes, &Signature::decode(&signature_text)?, false)?;
        let path = std::env::temp_dir().join("MotionLabs-update-setup.exe");
        std::fs::write(&path, bytes)?;
        tx.send(Status::Installing).ok();
        std::process::Command::new(path).arg("/S").spawn()?;
        std::process::exit(0);
    })();
    if let Err(e) = result { tx.send(Status::Error(e.to_string())).ok(); }
}
