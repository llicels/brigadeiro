# Demonstração do Brigadeiro

O GitHub Pages serve a página estática em /demo/. O Ramus é aberto em outra aba somente ao clicar em **Experimentar protótipo**. A página pública sem convite ainda oferece o download e as capturas de tela.

## Atualizar o APK e preparar o convite

1. No repositório Android, execute `./gradlew :app:assembleDebug` com JDK 17 e Android SDK 34. O APK assinado para depuração sai em `app/build/outputs/apk/debug/app-debug.apk`.
2. Acesse o [Ramus](https://ramus.dev/), entre com GitHub no plano Free e envie o APK pelo painel. Abra a página do aplicativo enviado, escolha **Share**, **Let people try it** e **Tap and type**. Selecione o prazo de até 7 dias e, para futuras atualizações, **Follows new builds**.
3. Se o Ramus entregar `https://ramus.dev/share#rshr_…`, envie à professora `https://llicels.github.io/brigadeiro/demo/#ramus=rshr_…` com o código real. Envie o convite diretamente. O fragmento é lido no navegador e fica fora do código publicado. Se expirar, renove o convite no Ramus para manter a mesma URL.
4. Atualize o APK de download em `demo/` e, se o nome mudar, ajuste o link em `demo/index.html`. O push para `main` dispara o deploy existente.

O plano Free oferece 30 minutos por mês e um dispositivo por vez. Uma sessão compartilhada pode durar até 30 minutos, termina após 10 minutos sem interação e usa a franquia da conta que criou o convite. O painel do Ramus mostra o consumo e permite encerrar sessões ou desativar o convite.

[Compartilhamento do Ramus](https://ramus.dev/docs/sharing) · [Planos e limites](https://ramus.dev/docs/plans)
