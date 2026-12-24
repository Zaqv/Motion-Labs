<div align="center">

<img src="ui/assets/mascote-neutro.png" alt="Mascote do Motion Labs" width="140">

# Motion Labs

Teste animações de interface e copie o prompt de cada uma.

[![Versão](https://img.shields.io/github/v/release/Zaqv/Motion-Labs?style=for-the-badge&label=vers%C3%A3o&color=white&labelColor=white)](https://github.com/Zaqv/Motion-Labs/releases/latest)
[![Downloads](https://img.shields.io/github/downloads/Zaqv/Motion-Labs/total?style=for-the-badge&color=white&labelColor=white)](https://github.com/Zaqv/Motion-Labs/releases)
![Windows](https://img.shields.io/badge/Windows-x64-white?style=for-the-badge&labelColor=white)
![Tauri](https://img.shields.io/badge/Tauri-2-white?style=for-the-badge&logo=tauri&logoColor=black&labelColor=white)
![Rust](https://img.shields.io/badge/Rust-2021-white?style=for-the-badge&logo=rust&logoColor=black&labelColor=white)

[Baixar para Windows](https://github.com/Zaqv/Motion-Labs/releases/latest) | [Wiki](https://zaqv.github.io/Motion-Labs/) | [Mudanças](CHANGELOG.md)

</div>

## O que tem no app

- Demonstrações interativas de botões, transições, menus e outros efeitos.
- Prompts prontos para copiar, em português, inglês e espanhol.
- Rich Presence no Discord, que você pode desligar.
- Opção para reduzir animações.
- Atualização automática ao abrir.

## Instalação

Baixe o arquivo `setup.exe` da [última release](https://github.com/Zaqv/Motion-Labs/releases/latest) e execute. Se o Windows mostrar um aviso, a [wiki](https://zaqv.github.io/Motion-Labs/) explica o motivo.

## Desenvolvimento

Você precisa de Node.js, Rust com MSVC e Visual Studio Build Tools com C++ e Windows SDK.

```powershell
npm ci
npm run dev
```

A interface fica em `ui/`, o código nativo em `src-tauri/` e a wiki em `docs/`.

Para gerar o instalador, defina `TAURI_SIGNING_PRIVATE_KEY` com o caminho da chave privada e rode `npm run build`.

## Publicar uma versão

1. Atualize a versão em `package.json`, `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` e nos arquivos de lock.
2. Registre as mudanças em `CHANGELOG.md`.
3. Envie uma tag `vX.Y.Z`.

O workflow usa os secrets `TAURI_SIGNING_PRIVATE_KEY` e `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. A chave privada deve ficar fora do repositório, e a pública está em `src-tauri/tauri.conf.json`.
