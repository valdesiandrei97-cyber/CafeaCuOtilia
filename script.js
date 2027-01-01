const music = $('backgroundMusic');

music.volume = 0.3;

window.addEventListener('load', () => {
    music.play().catch(() => {
        console.log("Autoplay blocked by browser");
    });
});
