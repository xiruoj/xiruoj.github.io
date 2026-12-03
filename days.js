let day = new Date().getDay();
console.log('Day:', day);

let reply;
if (day == 0) {
  reply = 'Happy Sunday!';
} else if (day == 1) {
  reply = 'It is Monday.';
} else if (day == 2) {
  reply = 'It is Tuesday';
} else if (day == 3) {
  reply = 'It is Wednesday. Halfway through the week!';
} else if (day == 4) {
  reply = 'It is Thursday';
} else if (day == 5) {
  reply = 'Happy Friday!';
} else {
  reply = 'Happy Saturday!';
}

let paragraph = document.getElementById('today');
paragraph.textContent = reply;

let logo = document.getElementById('bow');

if (day == 2 || day == 4) {
  logo.style.fill = 'rgb(243, 121, 247, 0.67)';
}