if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}

const layerOne = document.getElementById('layerA');
const layerTwo = document.getElementById('layerB');
const quoteEl = document.getElementById('quoteText');
const authorEl = document.getElementById('quoteAuthor');
const clockEl = document.getElementById('clock');

let activeLayer = layerOne;
let standbyLayer = layerTwo;
let lastQuote = '';
let busy = false;

layerOne.classList.add('is-visible');

const backupQuotes = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" }
];

function nextImageUrl() {
  const seed = Math.floor(Math.random() * 100000);
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const w = Math.round(window.innerWidth * ratio);
  const h = Math.round(window.innerHeight * ratio);
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}

function changeBackground() {
  return new Promise((resolve) => {
    const img = new Image();
    const url = nextImageUrl();
    img.onload = () => {
      standbyLayer.style.backgroundImage = `url("${url}")`;
      standbyLayer.classList.add('is-visible');
      activeLayer.classList.remove('is-visible');
      const swap = activeLayer;
      activeLayer = standbyLayer;
      standbyLayer = swap;
      resolve();
    };
    img.onerror = resolve;
    img.src = url;
  });
}

async function fetchQuote() {
  try {
    const res = await fetch('https://api.quotable.io/random?maxLength=110');
    if (!res.ok) throw new Error('bad response');
    const data = await res.json();
    return { text: data.content, author: data.author };
  } catch (err) {
    const pool = backupQuotes.filter(q => q.text !== lastQuote);
    return pool[Math.floor(Math.random() * pool.length)];
  }
}

async function changeQuote() {
  quoteEl.classList.remove('is-shown');
  authorEl.classList.remove('is-shown');

  const quote = await fetchQuote();
  lastQuote = quote.text;

  setTimeout(() => {
    quoteEl.textContent = quote.text;
    authorEl.textContent = quote.author;
    quoteEl.classList.add('is-shown');
    authorEl.classList.add('is-shown');
  }, 300);
}

function updateClock() {
  const now = new Date();
  let h = now.getHours();
  const m = String(now.getMinutes()).padStart(2, '0');
  const suffix = h >= 12 ? 'PM' : 'AM';
  h = h % 12 || 12;
  clockEl.textContent = `${h}:${m} ${suffix}`;
}

async function tick() {
  if (busy) return;
  busy = true;
  await Promise.all([changeBackground(), changeQuote()]);
  busy = false;
}

updateClock();
tick();
setInterval(tick, 5000);
setInterval(updateClock, 60000);
