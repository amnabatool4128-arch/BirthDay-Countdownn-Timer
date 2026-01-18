const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");

function getBirthdayDate() {
  const now = new Date();
  let year = now.getFullYear();

  //  Birthday: 28 June (Month is 0-based, so June = 5)
  let birthday = new Date(year, 5, 28, 0, 0, 0);

  // If birthday already passed this year, use next year
  if (now > birthday) {
    birthday = new Date(year + 1, 5, 28, 0, 0, 0);
  }

  return birthday.getTime();
}

const targetDate = getBirthdayDate();

function countdown() {
  const now = new Date().getTime();
  const diff = targetDate - now;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  daysEl.textContent = days < 10 ? "0" + days : days;
  hoursEl.textContent = hours < 10 ? "0" + hours : hours;
  minutesEl.textContent = minutes < 10 ? "0" + minutes : minutes;
  secondsEl.textContent = seconds < 10 ? "0" + seconds : seconds;
}

countdown();
setInterval(countdown, 1000);
