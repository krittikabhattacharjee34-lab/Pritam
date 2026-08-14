function blowCandles() {

  // Find all the candle flames
  const flames = document.querySelectorAll(".flame");

  // Blow out every flame
  flames.forEach(function(flame) {
    flame.style.display = "none";
  });

  // Show the birthday message
  const message = document.getElementById("message");
  message.style.display = "block";

  // Create Spider-Man themed confetti
  createConfetti();
}


function createConfetti() {

  const symbols = ["❤️", "🕷️", "🕸️", "🎉", "✨"];

  for (let i = 0; i < 70; i++) {

    const confetti = document.createElement("div");

    confetti.className = "confetti";

    // Pick a random symbol
    confetti.innerHTML =
      symbols[Math.floor(Math.random() * symbols.length)];

    // Random horizontal position
    confetti.style.left =
      Math.random() * 100 + "vw";

    // Random size
    confetti.style.fontSize =
      (10 + Math.random() * 15) + "px";

    // Random falling speed
    confetti.style.animationDuration =
      (2 + Math.random() * 3) + "s";

    document.body.appendChild(confetti);

    // Remove it after the animation
    setTimeout(function() {
      confetti.remove();
    }, 5000);
  }
}
