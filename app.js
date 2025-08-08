// Paginated Meme Generator with Previous/Next and auto-load
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');
const genMemebtn = document.querySelector('.generate-meme-button');
const memeImg = document.querySelector('.meme-image');
const memTitle = document.querySelector('.meme-title');
const memAuthor = document.querySelector('.meme-author');
const statusMsg = document.querySelector('.status-message');

let memes = [];
let currentIndex = -1;
const API_URL = 'https://meme-api.com/gimme/wholesomememes';


function updateNavButtons() {
  prevBtn.disabled = currentIndex <= 0;
  nextBtn.disabled = false;
}

function setStatus(msg) {
  statusMsg.textContent = msg;
}

function showMeme(index) {
  const { url, title, author } = memes[index];
  memeImg.src = url;
  memTitle.textContent = title;
  memAuthor.textContent = author ? `by ${author}` : '';
  setStatus(`Meme ${index + 1} of ${memes.length}`);
}

async function fetchMeme() {
  setStatus('Loading new meme...');
  genMemebtn.disabled = true;
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    memes.push(data);
    currentIndex = memes.length - 1;
    showMeme(currentIndex);
    updateNavButtons();
  } catch (e) {
    setStatus('Error loading meme');
  } finally {
    genMemebtn.disabled = false;
  }
}

prevBtn.addEventListener('click', () => {
  if (currentIndex > 0) {
    currentIndex--;
    showMeme(currentIndex);
    updateNavButtons();
  }
});

nextBtn.addEventListener('click', () => {
  if (currentIndex < memes.length - 1) {
    currentIndex++;
    showMeme(currentIndex);
    updateNavButtons();
  } else {
    fetchMeme();
  }
});

genMemebtn.addEventListener('click', fetchMeme);
// Auto-load initial meme
fetchMeme();