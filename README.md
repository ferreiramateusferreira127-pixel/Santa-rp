# Santa RP

Jogo brasileiro de roleplay 3D para Android, desenvolvido com Babylon.js, TypeScript, Vite e Capacitor.

## Objetivo

Criar um jogo 3D de mundo aberto para celular, com cidade brasileira fictícia, câmera em terceira pessoa, personagem controlável, veículos, casas, serviços e trabalhos. A prioridade é construir uma versão jogável e leve para Android, evoluindo por etapas e testando cada versão.

## Tecnologias

- Babylon.js: mundo 3D, câmera, personagem e física.
- TypeScript: lógica do jogo.
- Vite: desenvolvimento e build web.
- Capacitor 7: empacotamento Android.
- GitHub Actions: compilação automática do APK de teste.

## Como testar no navegador

```bash
npm install
npm run dev
```

## Como gerar o APK localmente

```bash
npm install
npm run build
npx cap add android
npx cap sync android
cd android
./gradlew assembleDebug
```

O APK de teste é gerado em `android/app/build/outputs/apk/debug/app-debug.apk`.

## Build automático

O workflow `.github/workflows/android.yml` tenta gerar um APK de depuração a cada push na branch `main` e também pode ser iniciado manualmente pela aba **Actions**. O arquivo gerado aparece nos artefatos da execução.

## Documentos do projeto

- `CLAUDE.md`: instruções para continuar o desenvolvimento com Claude.
- `docs/GAME_DESIGN.md`: visão do jogo, sistemas e prioridades.

## Estado atual

A base técnica e a cena inicial estão em desenvolvimento. Personagem, controles, mapa completo, veículos, trabalhos, interiores e multiplayer ainda precisam ser implementados. Não considerar o projeto pronto até compilar e testar no Android.
