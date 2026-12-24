$ErrorActionPreference = 'Stop'
$version = (cargo metadata --no-deps --format-version 1 | ConvertFrom-Json).packages[0].version
if ($LASTEXITCODE -ne 0) { throw 'Falha ao ler a versão' }
if (-not (Select-String -Path CHANGELOG.md -SimpleMatch "## $version")) { throw 'Registre esta versão em CHANGELOG.md antes de publicar' }
cargo build --release --locked
if ($LASTEXITCODE -ne 0) { throw 'Falha na compilação' }
New-Item -ItemType Directory -Force dist | Out-Null
$compiler = Get-Command makensis -ErrorAction SilentlyContinue
if ($compiler) { $nsis = $compiler.Source }
else { $nsis = 'C:\Program Files (x86)\NSIS\makensis.exe' }
& $nsis "/DVERSION=$version" installer.nsi
if ($LASTEXITCODE -ne 0) { throw 'Falha ao criar instalador' }
cargo run --release --manifest-path tools/sign/Cargo.toml -- dist/Motion-Labs-setup.exe
if ($LASTEXITCODE -ne 0) { throw 'Falha ao assinar instalador' }
$signature = (Get-Content -Raw dist/Motion-Labs-setup.exe.sig).Trim()
$manifest = @{
    version = $version
    platforms = @{
        'windows-x86_64' = @{
            signature = $signature
            url = "https://github.com/Zaqv/Motion-Labs/releases/download/v$version/Motion-Labs-setup.exe"
        }
    }
}
$json = $manifest | ConvertTo-Json -Depth 5
[System.IO.File]::WriteAllText((Join-Path (Get-Location) 'dist/latest.json'), $json, [System.Text.UTF8Encoding]::new($false))
