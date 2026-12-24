# Motion Labs

Aplicativo nativo para Windows, escrito em Rust. Explore efeitos de movimento, interaja com demonstrações e copie os prompts dos efeitos.

## Executar

Instale Rust com a ferramenta MSVC e o Windows SDK. Na raiz do projeto:

```powershell
cargo run
```

Para compilar a versão otimizada, use `cargo build --release`.

## Atualizações

O aplicativo verifica a release mais recente ao iniciar. O instalador precisa estar assinado com a chave correspondente a `assets/updater.pub`. O manifesto `latest.json` deve incluir a versão, a URL do instalador e sua assinatura.

## Registro obrigatório de mudanças

Toda atualização deve incluir uma entrada em `CHANGELOG.md` com a versão, a data, as mudanças e correções. Atualize a versão em `Cargo.toml` antes de criar a release. Publique o registro junto com os arquivos da versão.

## Créditos

Motion Labs por Zaqv43. A wiki está em `docs/`.
