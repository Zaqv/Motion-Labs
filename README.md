# Motion Labs

Aplicativo de desktop para explorar animações e copiar prompts. A interface visual fica em `ui/` e o aplicativo Windows usa Rust com Tauri.

## Desenvolvimento

Instale Node.js, Rust com MSVC e Visual Studio Build Tools com C++ e Windows SDK.

```powershell
npm ci
npm run dev
```

Para gerar o setup, configure `TAURI_SIGNING_PRIVATE_KEY` com o caminho da chave de assinatura e execute `npm run build`.

## Atualizações

O aplicativo consulta a última release de Zaqv/Motion-Labs na abertura. A assinatura do instalador deve corresponder à chave pública em `src-tauri/tauri.conf.json`.

O workflow de release usa os secrets `TAURI_SIGNING_PRIVATE_KEY` e, quando necessário, `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. Guarde a chave privada fora do repositório.

## Registro obrigatório de mudanças

Toda atualização deve incluir uma entrada em `CHANGELOG.md` com a versão, as mudanças e correções. Atualize a versão em `package.json`, `src-tauri/Cargo.toml` e `src-tauri/tauri.conf.json`, além dos arquivos de lock. Envie uma tag `vX.Y.Z` para gerar a release.

## Wiki

A documentação está em `docs/` e é publicada pelo GitHub Pages.
