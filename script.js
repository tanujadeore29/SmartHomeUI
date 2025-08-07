function navigateTo(screenId) {
  document.querySelectorAll('.phone').forEach(screen => {
    screen.style.display = 'none';
  });
  document.getElementById(screenId).style.display = 'flex';
}

function changeLampColor() {
  const colors = ["#ff4d4d", "#ffcc00", "#66ff66", "#66ccff", "#cc66ff"];
  const lamp = document.getElementById('lampLight');
  const randomColor = colors[Math.floor(Math.random() * colors.length)];
  lamp.style.backgroundColor = randomColor;
}
