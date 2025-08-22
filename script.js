
const container = document.getElementById('fallingContainer');
function createHeart(){
  const img = document.createElement('img');
  img.src = HEART_SRC;
  img.className = 'falling';
  img.style.left = Math.random()*100 + 'vw';
  img.style.animationDuration = (5 + Math.random()*5) + 's';
  img.style.width = (28 + Math.random()*22) + 'px';
  container.appendChild(img);
  setTimeout(()=>img.remove(), 11000);
}
setInterval(createHeart, 450);
