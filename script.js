
const quoteBank = [
  { text: "The only way to do great work is to love what you do.", author: "Steve Jobs" },
  { text: "Simplicity is the ultimate sophistication.", author: "Leonardo da Vinci" },
  { text: "It always seems impossible until it's done.", author: "Nelson Mandela" },
  { text: "Life is what happens while you're busy making other plans.", author: "John Lennon" },
  { text: "The best time to plant a tree was 20 years ago. The second best time is now.", author: "Chinese Proverb" },
  { text: "You miss 100% of the shots you don't take.", author: "Wayne Gretzky" },
  { text: "Whether you think you can or you think you can't, you're right.", author: "Henry Ford" },
  { text: "Do what you can, with what you have, where you are.", author: "Theodore Roosevelt" },
  { text: "The journey of a thousand miles begins with a single step.", author: "Lao Tzu" },
  { text: "Not all those who wander are lost.", author: "J.R.R. Tolkien" },
  { text: "In the middle of difficulty lies opportunity.", author: "Albert Einstein" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "The mind is everything. What you think you become.", author: "Buddha" },
  { text: "Act as if what you do makes a difference. It does.", author: "William James" },
  { text: "Success is not final, failure is not fatal: it is the courage to continue that counts.", author: "Winston Churchill" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "Happiness is not something ready made. It comes from your own actions.", author: "Dalai Lama" },
  { text: "The only impossible journey is the one you never begin.", author: "Tony Robbins" },
  { text: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" }
];

const CYCLE_MS = 5000;

function buildImageUrl(){
  const seed = Math.floor(Math.random() * 100000);
  const w = window.innerWidth || 1920;
  const h = window.innerHeight || 1080;
  return `https://picsum.photos/seed/${seed}/${w}/${h}`;
}


const layerA = document.getElementById('layerA');
const layerB = document.getElementById('layerB');
let visibleLayer = layerA;
let hiddenLayer = layerB;
layerA.classList.add('is-visible');

function swapBackground(){
  const preload = new Image();
  const nextUrl = buildImageUrl();

  preload.onload = () => {
    hiddenLayer.style.backgroundImage = `url("${nextUrl}")`;
    hiddenLayer.classList.add('is-visible');
    visibleLayer.classList.remove('is-visible');


    const tmp = visibleLayer;
    visibleLayer = hiddenLayer;
    hiddenLayer = tmp;
  };
  preload.src = nextUrl;
}



const quoteEl = document.getElementById('quoteText');
const authorEl = document.getElementById('quoteAuthor');
const quoteWrap = document.getElementById('quoteWrap');
let lastQuoteIndex = -1;

function pickNextQuote(){
  let idx = Math.floor(Math.random() * quoteBank.length);
  if (quoteBank.length > 1){
    while (idx === lastQuoteIndex){
      idx = Math.floor(Math.random() * quoteBank.length);
    }
  }
  lastQuoteIndex = idx;
  return quoteBank[idx];
}

function swapQuote(){

  quoteWrap.classList.remove('is-shown');
  quoteEl.classList.remove('is-shown');

  setTimeout(() => {
    const next = pickNextQuote();
    quoteEl.textContent = next.text;
    authorEl.textContent = next.author;


    

    void quoteWrap.offsetWidth;

    quoteWrap.classList.add('is-shown');
    quoteEl.classList.add('is-shown');
  }, 350);
}


const progressFill = document.getElementById('progressFill');
function restartProgressBar(){
  progressFill.classList.remove('is-running');
  void progressFill.offsetWidth;
  progressFill.classList.add('is-running');
}


const clockEl = document.getElementById('clock');
function updateClock(){
  const now = new Date();
  let hours = now.getHours();
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const suffix = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12 || 12;
  clockEl.textContent = `${hours}:${minutes} ${suffix}`;
}

function runCycle(){
  swapBackground();
  swapQuote();
  restartProgressBar();
}


updateClock();
runCycle();
setInterval(runCycle, CYCLE_MS);
setInterval(updateClock, 60000);


window.addEventListener('resize', () => {   });
