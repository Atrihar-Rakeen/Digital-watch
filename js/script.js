let date = document.getElementById("date");
let day = document.getElementById("day");
let month = document.getElementById("month");
let year = document.getElementById("year");
let hours = document.getElementById("hours");
let minutes = document.getElementById("minutes");
let seconds = document.getElementById("seconds");

let time = new Date();

const Days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

const Months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

date.innerHTML = (time.getDate() < 10 ? "0" : "") + time.getDate();
day.innerHTML = Days.at(time.getDay());
month.innerHTML = Months.at(time.getMonth());
year.innerHTML = time.getFullYear();

setInterval(() => {
  let current_time = new Date();
  hours.innerHTML =
    (current_time.getHours() < 10 ? "0" : "") + current_time.getHours();
  minutes.innerHTML =
    (current_time.getMinutes() < 10 ? "0" : "") + current_time.getMinutes();
  seconds.innerHTML =
    (current_time.getSeconds() < 10 ? "0" : "") + current_time.getSeconds();
}, 1000);
