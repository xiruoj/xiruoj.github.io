let icon = document.getElementById('color-mode');
let background = document.querySelector('body');
// console.log(icon);

let dark = false;

function darkMode() {
  background.style.backgroundColor = '#1c1c1c';
  background.style.color = 'whitesmoke';
  dark = true;
}

function lightMode() {
  background.style.backgroundColor = 'whitesmoke';
  background.style.color = 'black';
  dark = false;
}

function modeSwitch() {
  if (dark == false) {
    darkMode();
  } else {
    lightMode();
  }
}

icon.addEventListener('click', modeSwitch);