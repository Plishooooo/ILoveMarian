  import './style.css';
  import { generateHeartPoints, drawHeartText, type HeartPoint } from './heartCanvas';
  import { startFloatingHearts, spawnSparkle } from './floatingHearts';

  const appEl = document.getElementById('app')!;

  appEl.innerHTML = `
    <div id="floating-hearts"></div>

    <header class="site-header">
      <span class="tag-line">✦ HI MARIANNNNNNN ✦</span>
      <h1>
        <span class="header-deco">💕</span>
        For Marian
        <span class="header-deco" style="animation-direction:reverse">💕</span>
      </h1>
      <div class="pixel-divider">HAHAHAHA may umiikot na hearts hdkbaksbfjdbkabfdkab</div>
    </header>

    <div class="retro-box">
      <p style="font-family:'VT323',monospace; font-size:1.4rem; line-height:1.9; text-align:center; color: var(--text-dark);">
        Hiiiiiiiiiiiiii<br>
        <img src="/Hi.gif" alt="Heart" style="height:5rem; vertical-align:middle;" /><br>
        Pili ka ng button sa baba
      </p>
    </div>

    <div class="btn-group">
      <button class="retro-btn btn-love" id="btn-love">💕 I Love You 💕</button>
      <button class="retro-btn btn-why"  id="btn-why">💌 Why I Love You</button>
    </div>

    <section id="heart-canvas-section">
      <p class="section-label">✦ made with love ✦</p>
      <canvas id="heart-canvas"></canvas>
    </section>

    <section id="letter-section">
      <p class="section-label">✦ Letter ✦</p>
      <div class="letter-paper">
        <div class="letter-header">Dear Marian,</div>
        <div class="letter-body" id="letter-body"></div>
        <div class="letter-sign">Yours Truly, Sim 💕</div>
        <div class="letter-wax">💌</div>
      </div>
    </section>

    <footer class="site-footer">
      paamoy ng kilikili mo pls
    </footer>
  `;

  startFloatingHearts(document.getElementById('floating-hearts')!);

  document.addEventListener('click', (e: MouseEvent) => {
    spawnSparkle(e.clientX + window.scrollX, e.clientY + window.scrollY);
  });

  // ─── HEART CANVAS ─────────────────────────────────────────────────────────────
  const heartSection  = document.getElementById('heart-canvas-section')!;
  const heartCanvas   = document.getElementById('heart-canvas') as HTMLCanvasElement;
  const letterSection = document.getElementById('letter-section')!;
  const letterBody    = document.getElementById('letter-body')!;

  function getCanvasSize(): number {
    return Math.min(800, window.innerWidth - 16);
  }

  function resizeCanvas() {
    const sz = getCanvasSize();
    heartCanvas.style.width  = `${sz}px`;
    heartCanvas.style.height = `${sz}px`;
  }
  resizeCanvas();

  window.addEventListener('resize', () => {
    resizeCanvas();
    if (heartSection.classList.contains('visible')) {
      drawHeartText(heartCanvas, heartPoints, heartProgress);
    }
  });

  let heartPoints: HeartPoint[] = [];
  let heartAnimId: number | null = null;
  let heartProgress = 0;

  function animateHeart() {
    heartProgress += 0.007;
    if (heartProgress > 1) heartProgress = 1;
    drawHeartText(heartCanvas, heartPoints, heartProgress);
    if (heartProgress < 1) {
      heartAnimId = requestAnimationFrame(animateHeart);
    } else {
      const keepAlive = () => {
        drawHeartText(heartCanvas, heartPoints, 1);
        requestAnimationFrame(keepAlive);
      };
      requestAnimationFrame(keepAlive);
    }
  }

  document.getElementById('btn-love')!.addEventListener('click', () => {
    letterSection.classList.remove('visible');
    heartSection.classList.add('visible');
    heartSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    if (heartAnimId) cancelAnimationFrame(heartAnimId);
    heartProgress = 0;
    const sz = getCanvasSize();
    heartCanvas.dataset.genSize = String(sz);
    heartPoints = generateHeartPoints(sz);
    heartAnimId = requestAnimationFrame(animateHeart);
  });

  // ─── LOVE LETTER ──────────────────────────────────────────────────────────────
  const LETTER_PARAGRAPHS: string[] = [
    "Hi bebiiiiii! Uhm first of all, Miss na kita and please wag ka na magalit sakin kasi nakalimutan ko masabi ng goodmorning kanina. Btw baka pala may mabasa ka na mga typos kasi nga may sira yung keyboard ko.",
    "I miss you so much kahit na alam ko naman na uuwi ka rin naman mamaya. I also just made this website as a practice to start coding again and what better way to start than making something for you. I really feel na kulang na kulang na mga nagagawa ko for you, I still love you so deeply but feel ko talaga na parang kulang na ako, aside sa wala akong pera kaya nahihirapan ako but you're very understanding and I think I don't deserve you. But syempre I still wanna be better for you and still being someone na deserve ka kasi I don't wanna lose you.",
    "I love everything about you, as time goes by, I can see you grow into someone far better than who you were when I first met you. You are such a wonderful person and I cherish every moment I get to spend with you. I just feel so lucky to be chosen by you, I'm so lucky that I get to be the boyfriend of someone na kasing smart and creative katulad mo. I get to spend my time in this world with someone na marunong magmahal, mag-alaga, and mag-appreciate ng mga maliliit na bagay, and that is such a beautiful thing. To be heard by you and to be seen by you, heals me so much.",
    "Thank you for choosing me, over and over again. Which is why I also believe in myself kasi hindi pwede na hindi kita deserve. I'm really sorry sa mga days na nagkukulang ako, lalo na sa times na kulang attention ko sayo, I know that I can be better and I will keep working on that. I just want you to know that I love you so much, and I'm so grateful to have you in my life. You are the best thing that has ever happened to me, and I will always cherish you. I promise that I will not let go of our relationship and will never give up on being someone that deserves you. I don't wanna lose you.",
    "I still remember the time sa bus nung pauwi na ako after a hard day at school and inaantok antok na ako non sa bus so nainig lang ako sa music, while tumutugtog yung 'About you' ng The 1975, dumadaan sa isip ko yung mga magiging times natin together habang tumatanda to the point na I could even see us as an old couple. It felt like a fever dream, all the times flashed in my mind, the day we met sa school, nagde-date tayo sa random park, kinakasal tayo, travel the world together, settling down on our own place, doing the things we want to do, growing old together. It feels something unique, something that I never felt before, nakalimutan ko lang ikwento sayo but at that moment it felt like a future with you is something worth dying for.",
    "Sorry medyo humahaba na yung message ko, I just want you to know that I love you so much and I'm so grateful to have you in my life. You are the best thing that has ever happened to me. I promise that I will not let go of our relationship and will never give up on being someone that deserves you. And to answer the question of why I love you, I don't need any reason to love you. Because everything that you are and do is already all the reason I need.",
  ];

  function buildLetter() {
    letterBody.innerHTML = '';
    LETTER_PARAGRAPHS.forEach((text) => {
      const p = document.createElement('p');
      p.textContent = text;
      letterBody.appendChild(p);
    });
  }

  document.getElementById('btn-why')!.addEventListener('click', () => {
    heartSection.classList.remove('visible');
    buildLetter();
    letterSection.classList.remove('visible');
    void letterSection.offsetWidth;
    letterSection.classList.add('visible');
    letterSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });