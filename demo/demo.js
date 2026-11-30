(() => {
    const sharePage = 'https://ramus.dev/share';
    const configuredInvite = 'rshr_S5y_xoSWP6vqCoKskcFrQdCnDhHW1q0_U-Sd_p81DdI';
    const button = document.getElementById('start-demo');
    const status = document.getElementById('demo-status');
    const invite = new URLSearchParams(window.location.hash.slice(1)).get('ramus') || configuredInvite;

    if (!invite || !/^rshr_[A-Za-z0-9_-]+$/.test(invite)) return;

    const shareUrl = new URL(sharePage);
    shareUrl.hash = invite;

    const start = document.createElement('a');
    start.className = button.className;
    start.textContent = button.textContent;
    start.href = shareUrl.href;
    start.target = '_blank';
    start.rel = 'noopener noreferrer';
    start.setAttribute('aria-describedby', 'session-notice');
    button.replaceWith(start);
    status.textContent = '';

    start.addEventListener('click', () => {
        const fallback = document.createElement('a');
        fallback.href = shareUrl.href;
        fallback.rel = 'noreferrer';
        fallback.textContent = 'Abrir no Ramus nesta aba';
        status.replaceChildren('Se a nova aba não abrir, use o link direto. ', fallback, '. Se o convite venceu, peça a renovação à equipe. Se o Ramus estiver indisponível ou sem minutos, use o vídeo ou o APK.');
    });
})();
