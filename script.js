const vSlider = document.getElementById('voltage');
const rSlider = document.getElementById('resistance');
const vText = document.getElementById('v-val');
const rText = document.getElementById('r-val');
const iText = document.getElementById('i-val');
const pText = document.getElementById('p-val');
const flowLine = document.getElementById('current-flow');

let dashOffset = 0;
let current = 2;

function updateCircuit() {
  const v = parseFloat(vSlider.value);
  const r = parseFloat(rSlider.value);
  current = v / r;
  const power = v * current;

  vText.textContent = `${v} V`;
  rText.textContent = `${r} Ω`;
  iText.textContent = `${current.toFixed(2)} A`;
  pText.textContent = `${power.toFixed(1)} W`;
}

function animateCurrent() {
  dashOffset -= current * 0.4;
  flowLine.style.strokeDashoffset = dashOffset;
  requestAnimationFrame(animateCurrent);
}

vSlider.addEventListener('input', updateCircuit);
rSlider.addEventListener('input', updateCircuit);

updateCircuit();
animateCurrent();
