$('go').onclick = async () => {

  // START MUSIC
  const music = $('backgroundMusic');
  music.volume = 0.3;

  try {
    await music.play();
  } catch (error) {
    console.error("Music error:", error);
  }

  // START GAME
  show('bios');
