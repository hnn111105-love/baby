// FLOATING HEARTS
const container = document.querySelector(".hearts-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
  container.appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 300);


// CLICK HEART BURST
document.addEventListener("click", function(e) {
  const heart = document.createElement("div");
  heart.innerHTML = "💗";
  heart.style.position = "fixed";
  heart.style.left = e.clientX + "px";
  heart.style.top = e.clientY + "px";
  heart.style.fontSize = "20px";
  heart.style.pointerEvents = "none";
  heart.style.transition = "1s";
  document.body.appendChild(heart);

  setTimeout(() => {
    heart.style.transform = "scale(2)";
    heart.style.opacity = "0";
  }, 10);

  setTimeout(() => heart.remove(), 1000);
});


// LOVE LETTERS CONTENT
const letters = [
  "The day we met, I didn’t know my life was about to change forever. You walked into my world and suddenly everything felt brighter.",
  "I love you for your smile, your kindness, your laugh, your heart. You make ordinary days feel magical.",
  "I just wanna say that you're so damn perfect",
  "Whenever I miss you, I close my eyes and feel your presence. Distance means nothing when someone means everything. Also, jaan thank you for everything. I love you so much my baby. my cute little baby. my cute hunbun"
];


// ✅ GLOBAL typing variable (THIS FIXES THE BUG)
let typingInterval = null;

function openLetter(index) {
  const display = document.getElementById("letterDisplay");
  const buttons = document.querySelectorAll(".letter-btn");

  // STOP previous typing
  if (typingInterval) {
    clearInterval(typingInterval);
  }

  // Clear text
  display.innerHTML = "";

  // Disable buttons while typing (prevents spam clicking)
  buttons.forEach(btn => btn.disabled = true);

  let text = letters[index];
  let i = 0;

  typingInterval = setInterval(() => {
    if (i < text.length) {
      display.innerHTML += text.charAt(i);
      i++;
    } else {
      clearInterval(typingInterval);
      typingInterval = null;

      // Enable buttons again after typing finishes
      buttons.forEach(btn => btn.disabled = false);
    }
  }, 35);
}
