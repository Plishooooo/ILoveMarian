const HEART_EMOJIS = ['💕', '💖', '💗', '💓', '💝', '❤️', '💞'];

export function startFloatingHearts(container: HTMLElement): void {
  const spawn = () => {
    const el = document.createElement('span');
    el.className = 'float-heart';
    el.textContent = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)];
    el.style.left = `${Math.random() * 100}%`;
    el.style.fontSize = `${0.8 + Math.random() * 1.6}rem`;
    const dur = 6 + Math.random() * 8;
    el.style.animationDuration = `${dur}s`;
    el.style.animationDelay = `${Math.random() * 2}s`;
    container.appendChild(el);
    setTimeout(() => el.remove(), (dur + 2) * 1000);
  };

  // initial burst
  for (let i = 0; i < 10; i++) {
    setTimeout(spawn, i * 300);
  }
  // ongoing
  setInterval(spawn, 900);
}

export function spawnSparkle(x: number, y: number): void {
  const emojis = ['✨', '💫', '⭐', '🌟', '💥'];
  const el = document.createElement('span');
  el.className = 'sparkle';
  el.textContent = emojis[Math.floor(Math.random() * emojis.length)];
  el.style.left = `${x - 16}px`;
  el.style.top  = `${y - 16}px`;
  document.body.appendChild(el);
  setTimeout(() => el.remove(), 800);
}
