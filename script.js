const loader = document.getElementById('loader');
const pageWrapper = document.getElementById('pageWrapper');
const startButton = document.getElementById('startButton');
const sections = Array.from(document.querySelectorAll('.section'));
const typingText = document.getElementById('typingText');
const countdownIds = { days: 'days', hours: 'hours', minutes: 'minutes', seconds: 'seconds' };
const giftBox = document.getElementById('giftBox');
const fireworksContainer = document.getElementById('fireworks');

const typedMessage = 'Happy birthday to the brightest friend I know. Today is your day to shine and celebrate every dream you chase.';
const birthdayDate = new Date('2026-12-31T00:00:00'); // Change this to your friend's actual birthday date

// Show loader, then reveal the page.
window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hidden');
    pageWrapper.classList.remove('hidden');
    activateSection(0);
    startTyping();
    createConfetti();
    updateCountdown();
    startFireworks();
  }, 1800);
});

// Smooth page reveal for each section.
function activateSection(index) {
  sections.forEach((section, sIndex) => {
    section.classList.toggle('active', sIndex === index);
  });
}

// Build the typing effect one character at a time.
function startTyping() {
  let index = 0;
  typingText.textContent = '';

  const step = () => {
    if (index <= typedMessage.length) {
      typingText.textContent = typedMessage.slice(0, index);
      index += 1;
      setTimeout(step, 55);
    }
  };
  step();
}

// Navigate sections with the Next button.
document.querySelectorAll('.section__next').forEach(button => {
  button.addEventListener('click', () => {
    const targetId = button.getAttribute('data-target');
    const targetSection = document.getElementById(targetId);
    const index = sections.indexOf(targetSection);
    if (index !== -1) activateSection(index);
    targetSection.scrollIntoView({ behavior: 'smooth' });
  });
});

// Scroll smoothly when pressing the hero button.
startButton.addEventListener('click', () => {
  activateSection(1);
  document.getElementById('messageSection').scrollIntoView({ behavior: 'smooth' });
});

// Update countdown display.
function updateCountdown() {
  const now = new Date();
  const difference = birthdayDate - now;

  if (difference <= 0) {
    document.getElementById('countdown').innerHTML = '<div><span>00</span><small>Days</small></div><div><span>00</span><small>Hours</small></div><div><span>00</span><small>Minutes</small></div><div><span>00</span><small>Seconds</small></div>';
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById(countdownIds.days).textContent = String(days).padStart(2, '0');
  document.getElementById(countdownIds.hours).textContent = String(hours).padStart(2, '0');
  document.getElementById(countdownIds.minutes).textContent = String(minutes).padStart(2, '0');
  document.getElementById(countdownIds.seconds).textContent = String(seconds).padStart(2, '0');
}
setInterval(updateCountdown, 1000);

// Create animated confetti pieces.
function createConfetti() {
  const confettiCount = 50;
  for (let i = 0; i < confettiCount; i += 1) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = `${Math.random() * 100}%`;
    confetti.style.animationDelay = `${Math.random() * 4}s`;
    confetti.style.background = `hsl(${Math.random() * 50 + 240}, 90%, ${Math.random() * 20 + 60}%)`;
    document.body.appendChild(confetti);
  }
}

// Build fireworks effect by adding sparkle elements.
function startFireworks() {
  const fireworksCount = 7;

  for (let i = 0; i < fireworksCount; i += 1) {
    const firework = document.createElement('div');
    firework.className = 'firework';
    const dx = `${(Math.random() - 0.5) * 180}px`;
    const dy = `${(Math.random() - 0.5) * 180}px`;
    firework.style.setProperty('--dx', dx);
    firework.style.setProperty('--dy', dy);
    firework.style.top = `${20 + Math.random() * 60}%`;
    firework.style.left = `${10 + Math.random() * 80}%`;
    firework.style.animationDelay = `${Math.random() * 2}s`;
    fireworksContainer.appendChild(firework);
  }
}

// Gift box interaction.
giftBox.addEventListener('click', () => {
  giftBox.classList.toggle('open');
  if (giftBox.classList.contains('open')) {
    const surprise = document.createElement('div');
    surprise.className = 'gift-surprise';
    surprise.textContent = '🎉 Surprise!';
    giftBox.appendChild(surprise);
    setTimeout(() => surprise.remove(), 2500);
  }
});

// Make sure all buttons and navigation are keyboard friendly.
document.querySelectorAll('button').forEach(button => {
  button.addEventListener('keyup', event => {
    if (event.key === 'Enter' || event.key === ' ') {
      button.click();
    }
  });
});

// Add smooth scrolling for anchor navigation.
if ('scrollBehavior' in document.documentElement.style) {
  document.documentElement.style.scrollBehavior = 'smooth';
}
