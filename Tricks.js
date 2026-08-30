const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const backBtn = document.getElementById('backBtn'); // NEW
const card = document.getElementById('card');
const screen1 = document.getElementById('screen1');
const screen2 = document.getElementById('screen2');

// 1. MAKE NO BUTTON RUN AWAY
noBtn.addEventListener('mouseenter', moveNoButton);
noBtn.addEventListener('click', (e) => { 
  e.preventDefault();
  moveNoButton();
});

function moveNoButton() {
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const randomX = Math.floor(Math.random() * maxX);
  const randomY = Math.floor(Math.random() * maxY);

  noBtn.style.left = randomX + 'px';
  noBtn.style.top = randomY + 'px';
}

// 2. GO TO LOVE SCREEN
yesBtn.addEventListener('click', () => {
  screen1.classList.add('hidden');
  screen2.classList.remove('hidden');
});

// 3. GO BACK TO TRAP SCREEN - NEW
backBtn.addEventListener('click', () => {
  screen2.classList.add('hidden');
  screen1.classList.remove('hidden');
});

