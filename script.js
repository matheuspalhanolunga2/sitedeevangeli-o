let pool = [];
let shown = new Set();

async function carregar() {
  const res = await fetch('versiculos.json');
  const dados = await res.json();
  pool = dados.versiculos || [];
  novo();
}

function randIndex() {
  if (shown.size >= pool.length) shown.clear();
  let i;
  do { i = Math.floor(Math.random() * pool.length); } 
  while (shown.has(i) && shown.size < pool.length);
  shown.add(i);
  return i;
}

function novo() {
  if (!pool.length) return;
  const versiculo = document.getElementById('versiculo');
  versiculo.style.opacity = 0;
  setTimeout(() => {
    versiculo.textContent = pool[randIndex()];
    versiculo.style.opacity = 1;
  }, 400);
}

async function copiar() {
  const texto = document.getElementById('versiculo').textContent;
  await navigator.clipboard.writeText(texto);
  showToast();
}

function showToast() {
  const toast = document.getElementById('toast');
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2000);
}

document.getElementById('btn-novo').addEventListener('click', novo);
document.getElementById('btn-copiar').addEventListener('click', copiar);

carregar();

