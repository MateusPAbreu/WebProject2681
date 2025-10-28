let navbarCount = 0; // navbarCount will be used to keep track of which state the navbar is in, hidden or not
const date = new Date();
const updateDate = new Date("2025-10-26")

window.onload = function () {
  document.getElementById("date").innerHTML = date.getDate() + " of " + date.toLocaleString('en-US', { month: 'long' });
  document.getElementById("update_date").innerHTML = updateDate;
}

function displayNavbar() {
  document.getElementById("navbar").style.display = "block";
  navbarCount = 1;
}

function hideNavbar() {
  document.getElementById("navbar").style.display = "none";
  navbarCount = 0;
}

function callNavbar() {
  if (navbarCount == 0) {
    displayNavbar();
  } else {
    hideNavbar();
  }
}
