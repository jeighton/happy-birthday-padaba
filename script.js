function revealMessage() {
  document.getElementById("surprise").style.display = "block";
}

// Create random shooting stars
function createShootingStar() {
  const star = document.createElement("div");
  star.classList.add("shooting-star");
  star.style.top = Math.random() * window.innerHeight * 0.5 + "px"; 
  star.style.left = Math.random() * window.innerWidth + "px";
  document.body.appendChild(star);

  setTimeout(() => {
    star.remove();
  }, 1500);
}

setInterval(createShootingStar, 3000);
