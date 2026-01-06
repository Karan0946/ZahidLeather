const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

//Image//

const images = [
  "Bag.jpeg",
  "Belt.jpg",
  "Jacket.jpeg",
  "Wallet.jpeg",
  "Purse.jpeg",
  "Earing.jpeg",
  "Perfume.jpeg",
  "Keychains.jpeg",
];

let index = 0;
const img = document.getElementById("hero-img");

setInterval(() => {
  img.classList.add("hero-hide"); // fade + float OUT

  setTimeout(() => {
    index = (index + 1) % images.length;
    img.src = images[index]; // change image

    img.classList.remove("hero-hide"); // fade + float IN
  }, 400); // matches CSS transition time
}, 2500); // change every 2.5 sec

/*const btn = document.getElementById("modeBtn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    btn.textContent = "☀️";
  } else {
    btn.textContent = "🌙";
  }
});*/