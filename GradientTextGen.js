
const text = document.getElementById("gradientText");
const btn = document.getElementById("generateBtn");

function randomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  return color;
}

btn.addEventListener("click", () => {
  const color1 = randomColor();
  const color2 = randomColor();
  text.style.background = `linear-gradient(45deg, ${color1}, ${color2})`;
  text.style.webkitBackgroundClip = "text";
  text.style.webkitTextFillColor = "transparent";
});
