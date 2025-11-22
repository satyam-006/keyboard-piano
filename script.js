let music = [
  "28.mp3",
  "29.mp3",
  "30.mp3",
  "31.mp3",
  "32.mp3",
  "33.mp3",
  "34.mp3",
  "35.mp3",
  "36.mp3",
  "37.mp3",
  "38.mp3",
  "39.mp3",
  "40.mp3",
  "41.mp3",
  "42.mp3",
  "43.mp3",
  "44.mp3",
  "45.mp3",
  "46.mp3",
  "47.mp3",
  "48.mp3",
  "49.mp3",
  "50.mp3",
  "51.mp3",
  "52.mp3",
  "53.mp3",
  "54.mp3",
  "55.mp3",
  "56.mp3",
  "57.mp3",
  "58.mp3",
  "59.mp3",
  "60.mp3",
  "61.mp3",
  "62.mp3",
  "63.mp3",
];

let audio = new Audio();

document.body.addEventListener("keydown", function (key) {
  if (key.code === "KeyM") {
    audio.src = "./music/36.mp3";
    audio.play();
    document.getElementById("keym").classList.add("active");
  }
  if (key.code === "KeyN") {
    audio.src = "./music/35.mp3";
    audio.play();
    document.getElementById("keyn").classList.add("active");
  }
  if (key.code === "KeyB") {
    audio.src = "./music/34.mp3";
    audio.play();
    document.getElementById("keyb").classList.add("active");
  }
  if (key.code === "KeyV") {
    audio.src = "./music/33.mp3";
    audio.play();
    document.getElementById("keyv").classList.add("active");
  }
  if (key.code === "KeyC") {
    audio.src = "./music/32.mp3";
    audio.play();
    document.getElementById("keyc").classList.add("active");
  }
  if (key.code === "KeyX") {
    audio.src = "./music/31.mp3";
    audio.play();
    document.getElementById("keyx").classList.add("active");
  }
  if (key.code === "KeyZ") {
    audio.src = "./music/30.mp3";
    audio.play();
    document.getElementById("keyz").classList.add("active");
  }
  if (key.code === "KeyL") {
    audio.src = "./music/36.mp3";
    audio.play();
    document.getElementById("keyl").classList.add("active");
  }
  if (key.code === "KeyK") {
    audio.src = "./music/35.mp3";
    audio.play();
    document.getElementById("keyk").classList.add("active");
  }
  if (key.code === "KeyJ") {
    audio.src = "./music/33.mp3";
    audio.play();
    document.getElementById("keyj").classList.add("active");
  }
  if (key.code === "KeyH") {
    audio.src = "./music/26.mp3";
    audio.play();
    document.getElementById("keyh").classList.add("active");
  }
  if (key.code === "KeyG") {
    audio.src = "./music/25.mp3";
    audio.play();
    document.getElementById("keyg").classList.add("active");
  }
  if (key.code === "KeyF") {
    audio.src = "./music/31.mp3";
    audio.play();
    document.getElementById("keyf").classList.add("active");
  }
  if (key.code === "KeyD") {
    audio.src = "./music/29.mp3";
    audio.play();
    document.getElementById("keyd").classList.add("active");
  }
  if (key.code === "KeyS") {
    audio.src = "./music/27.mp3";
    audio.play();
    document.getElementById("keys").classList.add("active");
  }
  if (key.code === "KeyA") {
    audio.src = "./music/21.mp3";
    audio.play();
    document.getElementById("keya").classList.add("active");
  }
  if (key.code === "KeyP") {
    audio.src = "./music/20.mp3";
    audio.play();
    document.getElementById("keyp").classList.add("active");
  }
  if (key.code === "KeyO") {
    audio.src = "./music/19.mp3";
    audio.play();
    document.getElementById("keyo").classList.add("active");
  }
  if (key.code === "KeyI") {
    audio.src = "./music/18.mp3";
    audio.play();
    document.getElementById("keyi").classList.add("active");
  }
  if (key.code === "KeyU") {
    audio.src = "./music/17.mp3";
    audio.play();
    document.getElementById("keyu").classList.add("active");
  }
  if (key.code === "KeyY") {
    audio.src = "./music/16.mp3";
    audio.play();
    document.getElementById("keyy").classList.add("active");
  }
  if (key.code === "KeyT") {
    audio.src = "./music/15.mp3";
    audio.play();
    document.getElementById("keyt").classList.add("active");
  }
  if (key.code === "KeyR") {
    audio.src = "./music/14.mp3";
    audio.play();
    document.getElementById("keyr").classList.add("active");
  }
  if (key.code === "KeyE") {
    audio.src = "./music/13.mp3";
    audio.play();
    document.getElementById("keye").classList.add("active");
  }
  if (key.code === "KeyW") {
    audio.src = "./music/12.mp3";
    audio.play();
    document.getElementById("keyw").classList.add("active");
  }
  if (key.code === "KeyQ") {
    audio.src = "./music/11.mp3";
    audio.play();
    document.getElementById("keyq").classList.add("active");
  }
  if (key.code === "Digit2") {
    audio.src = "./music/24.mp3";
    audio.play();
    document.getElementById("digit2").classList.add("active");
  }
  if (key.code === "Digit3") {
    audio.src = "./music/22.mp3";
    audio.play();
    document.getElementById("digit3").classList.add("active");
  }
  if (key.code === "Digit4") {
    audio.src = "./music/19.mp3";
    audio.play();
    document.getElementById("digit4").classList.add("active");
  }
  if (key.code === "Digit5") {
    audio.src = "./music/16.mp3";
    audio.play();
    document.getElementById("digit5").classList.add("active");
  }
  if (key.code === "Digit6") {
    audio.src = "./music/13.mp3";
    audio.play();
    document.getElementById("digit6").classList.add("active");
  }
  if (key.code === "Digit7") {
    audio.src = "./music/10.mp3";
    audio.play();
    document.getElementById("digit7").classList.add("active");
  }
  if (key.code === "Digit8") {
    audio.src = "./music/7.mp3";
    audio.play();
    document.getElementById("digit8").classList.add("active");
  }
  if (key.code === "Digit9") {
    audio.src = "./music/4.mp3";
    audio.play();
    document.getElementById("digit9").classList.add("active");
  }
  if (key.code === "Digit0") {
    audio.src = "./music/1.mp3";
    audio.play();
    document.getElementById("digit0").classList.add("active");
  }
  if (key.code === "Digit1") {
    audio.src = "./music/1.mp3";
    audio.play();
    document.getElementById("digit1").classList.add("active");
  }
});

document.body.addEventListener("keyup", function (key) {
  if (key.code === "KeyM") {
    document.getElementById("keym").classList.remove("active");
  }
  if (key.code === "KeyN") {
    document.getElementById("keyn").classList.remove("active");
  }
  if (key.code === "KeyB") {
    document.getElementById("keyb").classList.remove("active");
  }
  if (key.code === "KeyV") {
    document.getElementById("keyv").classList.remove("active");
  }
  if (key.code === "KeyC") {
    document.getElementById("keyc").classList.remove("active");
  }
  if (key.code === "KeyX") {
    document.getElementById("keyx").classList.remove("active");
  }
  if (key.code === "KeyZ") {
    document.getElementById("keyz").classList.remove("active");
  }
  if (key.code === "KeyL") {
    document.getElementById("keyl").classList.remove("active");
  }
  if (key.code === "KeyK") {
    document.getElementById("keyk").classList.remove("active");
  }
  if (key.code === "KeyJ") {
    document.getElementById("keyj").classList.remove("active");
  }
  if (key.code === "KeyH") {
    document.getElementById("keyh").classList.remove("active");
  }
  if (key.code === "KeyG") {
    document.getElementById("keyg").classList.remove("active");
  }
  if (key.code === "KeyF") {
    document.getElementById("keyf").classList.remove("active");
  }
  if (key.code === "KeyD") {
    document.getElementById("keyd").classList.remove("active");
  }
  if (key.code === "KeyS") {
    document.getElementById("keys").classList.remove("active");
  }
  if (key.code === "KeyA") {
    document.getElementById("keya").classList.remove("active");
  }
  if (key.code === "KeyP") {
    document.getElementById("keyp").classList.remove("active");
  }
  if (key.code === "KeyO") {
    document.getElementById("keyo").classList.remove("active");
  }
  if (key.code === "KeyI") {
    document.getElementById("keyi").classList.remove("active");
  }
  if (key.code === "KeyU") {
    document.getElementById("keyu").classList.remove("active");
  }
  if (key.code === "KeyY") {
    document.getElementById("keyy").classList.remove("active");
  }
  if (key.code === "KeyT") {
    document.getElementById("keyt").classList.remove("active");
  }
  if (key.code === "KeyR") {
    document.getElementById("keyr").classList.remove("active");
  }
  if (key.code === "KeyE") {
    document.getElementById("keye").classList.remove("active");
  }
  if (key.code === "KeyW") {
    document.getElementById("keyw").classList.remove("active");
  }
  if (key.code === "KeyQ") {
    document.getElementById("keyq").classList.remove("active");
  }
  if (key.code === "Digit2") {
    document.getElementById("digit2").classList.remove("active");
  }
  if (key.code === "Digit3") {
    document.getElementById("digit3").classList.remove("active");
  }
  if (key.code === "Digit4") {
    document.getElementById("digit4").classList.remove("active");
  }
  if (key.code === "Digit5") {
    document.getElementById("digit5").classList.remove("active");
  }
  if (key.code === "Digit6") {
    document.getElementById("digit6").classList.remove("active");
  }
  if (key.code === "Digit7") {
    document.getElementById("digit7").classList.remove("active");
  }
  if (key.code === "Digit8") {
    document.getElementById("digit8").classList.remove("active");
  }
  if (key.code === "Digit9") {
    document.getElementById("digit9").classList.remove("active");
  }
  if (key.code === "Digit0") {
    document.getElementById("digit0").classList.remove("active");
  }
  if (key.code === "Digit1") {
    document.getElementById("digit1").classList.remove("active");
  }
});
