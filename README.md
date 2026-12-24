# Motion Labs

Aplicativo Windows com Tauri e Rust. A interface fica separada em `web/index.html`, `web/styles/main.css` e `web/scripts/app.js`.

## Discord

O RPC usa o Application ID `1585522709973172309` e o PNG direto do mascote neutro. O Discord Desktop precisa estar aberto. Os textos de atividade acompanham o idioma escolhido no app. Não é necessário token de bot.

## Compilar no Windows

Instale Node.js, Rust com a ferramenta MSVC e Visual Studio Build Tools com C++ e Windows SDK. Na raiz:

```powershell
npm ci
npm run dev
```

Para gerar o instalador assinado, configure `TAURI_SIGNING_PRIVATE_KEY` com o caminho da chave privada e execute `npm run build`. O setup fica em `src-tauri/target/release/bundle/nsis/`.

## Atualizações pelo GitHub

O app consulta `Zaqv/Motion-Labs` ao iniciar. O workflow `.github/workflows/release.yml` gera o setup, a assinatura e `latest.json` ao enviar uma tag `v*`. Publique o rascunho da release para disponibilizar a atualização. O repositório precisa ser acessível sem login para esse endpoint.

Nas configurações do repositório, em **Settings → Secrets and variables → Actions**, crie `TAURI_SIGNING_PRIVATE_KEY` com o conteúdo da chave privada gerada para esta instalação. Se houver senha, configure também `TAURI_SIGNING_PRIVATE_KEY_PASSWORD`. A chave pública já está em `src-tauri/tauri.conf.json`. Nunca publique a chave privada. Guarde uma cópia segura: futuras versões precisam da mesma chave.

Antes de criar uma versão, atualize a versão em `src-tauri/Cargo.toml`, `src-tauri/tauri.conf.json` e `package.json`, atualize os arquivos de lock e crie uma tag correspondente, por exemplo `v0.1.1`.

## Site de apresentação

O site está em `docs/index.html`, com estilos em `docs/styles.css` e código em `docs/site.js`. Abra o HTML no navegador para visualizar. O botão de download consulta a última release pública de `Zaqv/Motion-Labs` e procura o instalador Windows.

Para publicar pelo GitHub Pages, abra **Settings → Pages**, selecione **Deploy from a branch** e escolha a branch principal e a pasta **/docs**. O endereço do site aparecerá nessa página após a publicação.

