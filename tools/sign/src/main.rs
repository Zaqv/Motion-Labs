use base64::{engine::general_purpose::STANDARD, Engine};
use minisign::SecretKeyBox;
use std::{env, fs, io::Cursor};

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let file = env::args().nth(1).ok_or("Informe o instalador")?;
    let encoded = env::var("MOTION_LABS_SIGNING_KEY")?;
    let key_text = String::from_utf8(STANDARD.decode(encoded.trim())?)?;
    let key = SecretKeyBox::from_string(&key_text)?
        .into_secret_key(Some(env::var("MOTION_LABS_SIGNING_PASSWORD").unwrap_or_default()))?;
    let bytes = fs::read(&file)?;
    let signature = minisign::sign(None, &key, Cursor::new(&bytes), None, None)?.into_string();
    let public = minisign_verify::PublicKey::decode(&fs::read_to_string("assets/updater.pub")?)?;
    public.verify(&bytes, &minisign_verify::Signature::decode(&signature)?, false)?;
    fs::write(format!("{file}.sig"), STANDARD.encode(signature))?;
    Ok(())
}
