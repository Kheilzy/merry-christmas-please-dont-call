/* =========================================================
   Merry Christmas, Please Don't Call — Interactive App Logic
   ========================================================= */

(() => {
  // ---------------------------------------------------------
  // 1. Translations & Curated Content (ID & EN)
  // ---------------------------------------------------------
  const i18n = {
    id: {
      statusPill: "Mode Jangan Ganggu · Natal 2026",
      soundOff: "Suara Mati",
      soundOn: "Suara Aktif",
      snowNormal: "Salju Tenang",
      snowHeavy: "Badai Salju",
      eyebrow: "TERINSPIRASI DARI BLEACHERS · EDISI NATAL DAMAI",
      heroTitleLine1: "Selamat Natal,",
      heroTitleLine2: "Tolong Jangan Telepon.",
      heroSubtitle:
        "Semoga malam Natalmu hangat, penuh cahaya, dan meriah — cukup dari kejauhan. Tahun ini kita merayakan sukacita tanpa drama masa lalu di layar ponsel.",
      ctaCreateCard: "Buat Kartu Ucapan",
      ctaCelebrate: "✨ Nyalakan Kemeriahan",
      peaceUnit: "kali",
      peaceLabel: "Kedamaian Natal berhasil dijaga",
      incomingCall: "PANGGILAN MASUK · MALAM NATAL",
      callerPast: "Masa Lalu",
      callerDrama: "Drama 2025",
      callerGhost: "Teman Musiman",
      btnDecline: "Tolak & Damai",
      btnAccept: "Angkat?",
      peaceTitle: "Panggilan Ditolak",
      peaceDesc:
        "Selamat Natal untukmu di sana. Di sini cokelat panas masih hangat, lampu pohon menyala, dan hati tetap tenang.",
      peaceQuote: '"Merry Christmas, please don\'t call."',
      btnRingAgain: "Simulasi Panggilan Lagi",
      studioEyebrow: "STUDIO KARTU UCAPAN",
      studioTitle: "Ucapan Natal yang Jujur & Berkelas",
      studioDesc:
        "Pilih nuansa ucapan, tulis nama penerima (opsional), lalu salin untuk dikirim — atau cukup simpan untuk diri sendiri.",
      labelRecipient: "Untuk siapa? (opsional)",
      labelSender: "Dari siapa? (opsional)",
      labelMood: "Pilih Nuansa Ucapan",
      moodWarm: "🕯️ Hangat dari Jauh",
      moodBoundary: "🔕 Elegan & Tegas",
      moodNostalgia: "❄️ Nostalgia Malam",
      moodFestive: "🥂 Meriah & Santai",
      btnShuffle: "🎲 Acak Kalimat",
      btnCopy: "📋 Salin Ucapan",
      manifestoEyebrow: "MANIFESTO NATAL DAMAI",
      manifestoTitle: "Tiga Aturan Malam Ini",
      rule1Title: "Rayakan dengan Meriah",
      rule1Desc:
        "Nyalakan lampu Natal paling terang, putar musik favorit, dan nikmati kebersamaan dengan orang-orang yang benar-benar hadir untukmu.",
      rule2Title: "Jaga Batasan dengan Elegan",
      rule2Desc:
        "Mengaktifkan mode Jangan Ganggu bukan berarti membenci. Kadang cara terbaik merayakan Natal adalah menjaga ketenangan pikiran sendiri.",
      rule3Title: "Doakan Baik dari Kejauhan",
      rule3Desc:
        "Seperti pesan di balik lagu Bleachers: kita bisa mendoakan kebahagiaan seseorang di hari Natal, tanpa harus membuka pintu yang sudah ditutup.",
      footerCredit:
        'Terinspirasi dari <strong>"Merry Christmas, Please Don\'t Call"</strong> oleh Bleachers · Dibuat dengan kehangatan Natal & batasan yang sehat.',
      toPrefix: "Untuk:",
      defaultRecipient: "Kamu di Seberang Sana",
      defaultSender: "Aku yang Sudah Tenang",
      toastDeclined: "✨ Panggilan ditolak dengan elegan. Selamat Natal yang damai!",
      toastAcceptWarn:
        "🎄 Yakin mau angkat? Lagu Bleachers sudah memperingatkanmu. Minum cokelat hangat saja!",
      toastCopied: "📋 Ucapan Natal berhasil disalin ke clipboard!",
      toastCopyFail: "Gagal menyalin otomatis — silakan salin teks secara manual.",
      toastCelebrate: "🎉 Kemeriahan Natal dinyalakan! Semoga malammu penuh cahaya.",
    },
    en: {
      statusPill: "Do Not Disturb · Christmas 2026",
      soundOff: "Sound Off",
      soundOn: "Sound On",
      snowNormal: "Gentle Snow",
      snowHeavy: "Snowstorm",
      eyebrow: "INSPIRED BY BLEACHERS · PEACEFUL HOLIDAY EDITION",
      heroTitleLine1: "Merry Christmas,",
      heroTitleLine2: "Please Don't Call.",
      heroSubtitle:
        "Wishing you a bright, warm, and festive holiday — strictly from afar. This year we celebrate joy without old ghosts lighting up the phone screen.",
      ctaCreateCard: "Create Greeting Card",
      ctaCelebrate: "✨ Spark the Festivity",
      peaceUnit: "times",
      peaceLabel: "Holiday peace successfully protected",
      incomingCall: "INCOMING CALL · CHRISTMAS EVE",
      callerPast: "The Past",
      callerDrama: "2025 Drama",
      callerGhost: "Seasonal Friend",
      btnDecline: "Decline & Peace",
      btnAccept: "Answer?",
      peaceTitle: "Call Declined",
      peaceDesc:
        "Merry Christmas to you out there. Over here the cocoa is warm, the tree lights are glowing, and my heart is finally quiet.",
      peaceQuote: '"Merry Christmas, please don\'t call."',
      btnRingAgain: "Simulate Another Call",
      studioEyebrow: "GREETING CARD STUDIO",
      studioTitle: "Honest & Classy Holiday Wishes",
      studioDesc:
        "Pick your holiday mood, add a name if you'd like, and copy a festive card — to send, or just keep for yourself.",
      labelRecipient: "To whom? (optional)",
      labelSender: "From whom? (optional)",
      labelMood: "Choose Your Vibe",
      moodWarm: "🕯️ Warm from Afar",
      moodBoundary: "🔕 Classy & Boundaried",
      moodNostalgia: "❄️ Midnight Nostalgia",
      moodFestive: "🥂 Festive & Chill",
      btnShuffle: "🎲 Shuffle Line",
      btnCopy: "📋 Copy Greeting",
      manifestoEyebrow: "HOLIDAY PEACE MANIFESTO",
      manifestoTitle: "Three Rules for Tonight",
      rule1Title: "Celebrate Loudly",
      rule1Desc:
        "Turn on the brightest Christmas lights, queue your favorite records, and soak in the joy with the people who truly show up for you.",
      rule2Title: "Guard Your Peace with Grace",
      rule2Desc:
        "Turning on Do Not Disturb isn't bitterness. Sometimes the kindest holiday gift is protecting your own quiet.",
      rule3Title: "Wish Well from Afar",
      rule3Desc:
        "Just like the Bleachers song: you can genuinely hope someone has a wonderful Christmas without reopening a closed door.",
      footerCredit:
        'Inspired by <strong>"Merry Christmas, Please Don\'t Call"</strong> by Bleachers · Crafted with festive warmth & healthy boundaries.',
      toPrefix: "To:",
      defaultRecipient: "You, Somewhere Out There",
      defaultSender: "Me, Finally at Peace",
      toastDeclined: "✨ Call declined with grace. Have a peaceful Christmas!",
      toastAcceptWarn:
        "🎄 Really? Bleachers literally wrote a song warning you. Grab hot cocoa instead!",
      toastCopied: "📋 Christmas greeting copied to clipboard!",
      toastCopyFail: "Could not auto-copy — please select and copy manually.",
      toastCelebrate: "🎉 Festive sparks launched! May your night shine bright.",
    },
  };

  const callers = {
    past: {
      emoji: "📞",
      id: {
        name: "Masa Lalu",
        note: '"Lagi apa? Tiba-tiba kangen suasana Natal dulu..."',
      },
      en: {
        name: "The Past",
        note: '"Hey, up late? Just remembered how Christmas used to feel..."',
      },
    },
    drama: {
      emoji: "🔥",
      id: {
        name: "Drama 2025",
        note: '"Boleh bahas masalah lama sebentar? Cuma lima menit kok..."',
      },
      en: {
        name: "2025 Drama",
        note: '"Can we unpack everything from last year? Just five minutes..."',
      },
    },
    ghost: {
      emoji: "👻",
      id: {
        name: "Teman Musiman",
        note: '"Eh lama gak kabar! Selamat Natal ya, btw boleh minta tolong..."',
      },
      en: {
        name: "Seasonal Friend",
        note: '"Long time no see! Merry Christmas, btw can I ask a huge favor..."',
      },
    },
  };

  const greetings = {
    warm: {
      id: [
        "Selamat Natal. Aku sungguh berharap harimu penuh kehangatan dan tawa — cukup rayakan di sana, biarkan teleponku tetap sunyi malam ini.",
        "Semoga lampu Natalmu menyala terang dan rumahmu penuh kebahagiaan. Aku mendoakan yang terbaik untukmu dari kejauhan.",
        "Selamat Natal! Semoga semua hal baik datang menghampirimu di penghujung tahun ini — tanpa perlu kita mengulang cerita lama.",
      ],
      en: [
        "Merry Christmas. I genuinely hope your night is full of warmth and laughter — celebrate brightly over there, and let my phone stay quiet tonight.",
        "May your tree shine bright and your table stay warm. Sending you nothing but good wishes from a peaceful distance.",
        "Merry Christmas! Hoping every good thing finds you this season — no late-night phone calls required.",
      ],
    },
    boundary: {
      id: [
        "Selamat Natal, tolong jangan telepon. Bukan karena marah, hanya saja kedamaian yang kubangun tahun ini terlalu berharga untuk diganggu.",
        "Merry Christmas! Mode Jangan Ganggu aktif sampai tahun baru. Semoga harimu indah, dan notifikasiku tetap kosong.",
        "Selamat merayakan Natal dengan penuh sukacita. Mari saling menghormati ruang masing-masing sebagai kado terbaik tahun ini.",
      ],
      en: [
        "Merry Christmas, please don't call. No hard feelings — the peace I built this year is simply too precious to interrupt.",
        "Happy Holidays! Do Not Disturb stays on until New Year's. Wishing you joy, and wishing my phone total silence.",
        "Wishing you a wonderful Christmas. Let's give each other the best gift possible this year: mutual peace and quiet.",
      ],
    },
    nostalgia: {
      id: [
        "Di bawah salju Desember dan cahaya lampu kota, aku ingat kita pernah tertawa. Selamat Natal — semoga kenangan itu tetap indah sebagai kenangan.",
        "Malam Natal selalu punya cara membuat rindu terasa keras. Tapi malam ini, aku memilih memutar lagu Bleachers dan tersenyum pada bab yang sudah selesai.",
        "Selamat Natal di malam yang dingin ini. Kita sudah berjalan jauh di jalan masing-masing, dan ternyata rasanya jauh lebih hangat.",
      ],
      en: [
        "Under December lights and quiet midnight skies, I remember we used to laugh. Merry Christmas — may the memory stay warm as a memory.",
        "Christmas Eve always makes nostalgia loud. Tonight I'm spinning Bleachers, sipping cocoa, and smiling at a chapter well closed.",
        "Merry Christmas on this quiet winter night. We've both walked far down different roads, and it turns out the air is warmer here.",
      ],
    },
    festive: {
      id: [
        "Selamat Natal! Saatnya makan enak, nyalakan lampu paling meriah, dan blokir semua drama sampai tahun depan! 🎄🥂",
        "Ho ho ho! Kado terbaik Natal ini: cokelat panas, playlist asyik, dan ponsel dalam mode pesawat. Selamat bersenang-senang!",
        "Selamat Natal yang super meriah! Semoga hatimu penuh sukacita, dompetmu aman, dan teleponmu bebas dari pesan 'lagi apa?' tengah malam.",
      ],
      en: [
        "Merry Christmas! Time for good food, blindingly bright fairy lights, and leaving all drama on silent until next year! 🎄🥂",
        "Ho ho ho! The best gift this Christmas: hot cocoa, great music, and Airplane Mode. Have a brilliantly festive night!",
        "Have the merriest, brightest Christmas! May your plate be full, your spirits high, and your phone free of midnight 'u up?' calls.",
      ],
    },
  };

  // ---------------------------------------------------------
  // 2. App State
  // ---------------------------------------------------------
  let currentLang = "id";
  let currentCaller = "past";
  let currentMood = "warm";
  let messageIndex = 0;
  let peaceCount = Number(localStorage.getItem("mcpdc_peace_count") || "0");
  let soundEnabled = false;
  let blizzardMode = false;
  let audioCtx = null;
  let toastTimer = null;

  // DOM Elements
  const lightStrand = document.getElementById("light-strand");
  const soundToggle = document.getElementById("sound-toggle");
  const soundIcon = document.getElementById("sound-icon");
  const blizzardToggle = document.getElementById("blizzard-toggle");
  const langButtons = document.querySelectorAll(".lang-btn");
  const peaceCountEl = document.getElementById("peace-count");
  const celebrateBtn = document.getElementById("celebrate-btn");

  const phoneFrame = document.getElementById("phone-frame");
  const callScreen = document.getElementById("call-screen");
  const peaceScreen = document.getElementById("peace-screen");
  const callerEmojiEl = document.getElementById("caller-emoji");
  const callerNameEl = document.getElementById("caller-name");
  const callerNoteEl = document.getElementById("caller-note");
  const presetChips = document.querySelectorAll(".preset-chip");
  const declineBtn = document.getElementById("decline-btn");
  const acceptBtn = document.getElementById("accept-btn");
  const ringAgainBtn = document.getElementById("ring-again-btn");

  const recipientInput = document.getElementById("recipient-input");
  const senderInput = document.getElementById("sender-input");
  const moodButtons = document.querySelectorAll(".mood-btn");
  const shuffleCardBtn = document.getElementById("shuffle-card-btn");
  const copyCardBtn = document.getElementById("copy-card-btn");
  const cardToEl = document.getElementById("card-to");
  const cardMessageEl = document.getElementById("card-message");
  const cardFromEl = document.getElementById("card-from");
  const toastEl = document.getElementById("toast");

  // ---------------------------------------------------------
  // 3. Fairy Lights Generator
  // ---------------------------------------------------------
  function buildFairyLights() {
    const colors = ["gold", "crimson", "emerald", "ice"];
    const count = Math.max(14, Math.min(32, Math.floor(window.innerWidth / 46)));
    lightStrand.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const li = document.createElement("li");
      li.className = `light-bulb ${colors[i % colors.length]}`;
      li.style.setProperty("--dur", `${(1.8 + (i % 5) * 0.45).toFixed(2)}s`);
      li.style.setProperty("--delay", `${((i % 7) * 0.25).toFixed(2)}s`);
      lightStrand.appendChild(li);
    }
  }

  // ---------------------------------------------------------
  // 4. Gentle Web Audio Festive Synth Chimes (No external files)
  // ---------------------------------------------------------
  function playChime(type = "peace") {
    if (!soundEnabled) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      const chords = {
        peace: [523.25, 659.25, 783.99, 987.77], // Cmaj7 warm holiday bell
        celebrate: [587.33, 739.99, 880.0, 1174.66], // D major sparkle
        warn: [311.13, 277.18], // playful descending nudge
      };
      const notes = chords[type] || chords.peace;

      notes.forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type === "warn" ? "triangle" : "sine";
        osc.frequency.setValueAtTime(freq, now + idx * 0.08);

        gain.gain.setValueAtTime(0.001, now + idx * 0.08);
        gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 0.75);

        osc.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + idx * 0.08);
        osc.stop(now + idx * 0.08 + 0.8);
      });
    } catch {
      // Audio playback blocked or unavailable; fail silently
    }
  }

  // ---------------------------------------------------------
  // 5. Toast Notification Helper
  // ---------------------------------------------------------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3200);
  }

  // ---------------------------------------------------------
  // 6. Language & UI Sync
  // ---------------------------------------------------------
  function applyLanguage() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!dict[key]) return;
      if (key === "footerCredit") {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    // Update dynamic button labels
    const soundLabel = soundToggle.querySelector(".btn-label");
    soundLabel.textContent = soundEnabled ? dict.soundOn : dict.soundOff;

    const snowLabel = blizzardToggle.querySelector(".btn-label");
    snowLabel.textContent = blizzardMode ? dict.snowHeavy : dict.snowNormal;

    // Update input placeholders
    recipientInput.placeholder =
      currentLang === "id" ? "Contoh: Kamu di Seberang Sana" : "e.g., You, Somewhere Out There";
    senderInput.placeholder =
      currentLang === "id" ? "Contoh: Aku yang Sudah Tenang" : "e.g., Me, Finally at Peace";

    updateCallerDisplay();
    updatePostcard();
  }

  function updateCallerDisplay() {
    const data = callers[currentCaller];
    callerEmojiEl.textContent = data.emoji;
    callerNameEl.textContent = data[currentLang].name;
    callerNoteEl.textContent = data[currentLang].note;
  }

  function updatePostcard() {
    const dict = i18n[currentLang];
    const toVal = recipientInput.value.trim() || dict.defaultRecipient;
    const fromVal = senderInput.value.trim() || dict.defaultSender;
    const pool = greetings[currentMood][currentLang];
    const msg = pool[messageIndex % pool.length];

    cardToEl.textContent = `${dict.toPrefix} ${toVal}`;
    cardMessageEl.textContent = msg;
    cardFromEl.textContent = `— ${fromVal}`;
  }

  // ---------------------------------------------------------
  // 7. Interactive Phone & Studio Events
  // ---------------------------------------------------------
  phoneFrame.classList.add("ringing");
  peaceCountEl.textContent = String(peaceCount);

  presetChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      presetChips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      currentCaller = chip.dataset.caller;
      updateCallerDisplay();
    });
  });

  declineBtn.addEventListener("click", () => {
    peaceCount += 1;
    localStorage.setItem("mcpdc_peace_count", String(peaceCount));
    peaceCountEl.textContent = String(peaceCount);

    phoneFrame.classList.remove("ringing");
    phoneFrame.classList.add("peace-mode");
    callScreen.classList.add("hidden");
    peaceScreen.classList.remove("hidden");

    playChime("peace");
    launchFestiveBurst(window.innerWidth * 0.65, window.innerHeight * 0.45, 55);
    showToast(i18n[currentLang].toastDeclined);
  });

  acceptBtn.addEventListener("click", () => {
    acceptBtn.classList.remove("dodge");
    void acceptBtn.offsetWidth; // trigger reflow for animation replay
    acceptBtn.classList.add("dodge");
    playChime("warn");
    showToast(i18n[currentLang].toastAcceptWarn);
  });

  ringAgainBtn.addEventListener("click", () => {
    phoneFrame.classList.remove("peace-mode");
    phoneFrame.classList.add("ringing");
    peaceScreen.classList.add("hidden");
    callScreen.classList.remove("hidden");
  });

  // Greeting Card Studio Events
  recipientInput.addEventListener("input", updatePostcard);
  senderInput.addEventListener("input", updatePostcard);

  moodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      moodButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentMood = btn.dataset.mood;
      messageIndex = 0;
      updatePostcard();
    });
  });

  shuffleCardBtn.addEventListener("click", () => {
    messageIndex += 1;
    updatePostcard();
    playChime("peace");
  });

  copyCardBtn.addEventListener("click", async () => {
    const textToCopy = `${cardToEl.textContent}\n\n"${cardMessageEl.textContent}"\n\n${cardFromEl.textContent}\n🎄 Merry Christmas, Please Don't Call`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      showToast(i18n[currentLang].toastCopied);
      launchFestiveBurst(window.innerWidth * 0.5, window.innerHeight * 0.65, 36);
      playChime("celebrate");
    } catch {
      showToast(i18n[currentLang].toastCopyFail);
    }
  });

  celebrateBtn.addEventListener("click", () => {
    launchFestiveBurst(window.innerWidth * 0.3, window.innerHeight * 0.35, 45);
    launchFestiveBurst(window.innerWidth * 0.7, window.innerHeight * 0.35, 45);
    playChime("celebrate");
    showToast(i18n[currentLang].toastCelebrate);
  });

  soundToggle.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    soundToggle.classList.toggle("active", soundEnabled);
    soundIcon.textContent = soundEnabled ? "🔔" : "🔇";
    applyLanguage();
    if (soundEnabled) playChime("peace");
  });

  blizzardToggle.addEventListener("click", () => {
    blizzardMode = !blizzardMode;
    blizzardToggle.classList.toggle("active", blizzardMode);
    applyLanguage();
  });

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      langButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentLang = btn.dataset.lang;
      applyLanguage();
    });
  });

  // ---------------------------------------------------------
  // 8. Snowfall + Festive Sparkle Burst Canvas
  // ---------------------------------------------------------
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];
  let sparks = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initFlakes();
  }

  function initFlakes() {
    const count = Math.min(130, Math.floor((width * height) / 11000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.6 + 0.8,
      speedY: Math.random() * 0.9 + 0.35,
      drift: Math.random() * 0.6 - 0.3,
      opacity: Math.random() * 0.55 + 0.25,
    }));
  }

  function launchFestiveBurst(x, y, count = 40) {
    const palette = ["#fde68a", "#f59e0b", "#fb7185", "#6ee7b7", "#ffffff"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 5.2 + 1.8;
      sparks.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        size: Math.random() * 4 + 2,
        color: palette[i % palette.length],
        life: 1,
        decay: Math.random() * 0.018 + 0.012,
      });
    }
  }

  function animateCanvas() {
    ctx.clearRect(0, 0, width, height);

    const speedMult = blizzardMode ? 2.6 : 1;
    const wind = blizzardMode ? 1.6 : 0.15;

    // Draw snowflakes
    for (const f of flakes) {
      f.y += f.speedY * speedMult;
      f.x += f.drift + wind;

      if (f.y > height + 8) {
        f.y = -8;
        f.x = Math.random() * width;
      }
      if (f.x > width + 8) f.x = -8;
      if (f.x < -8) f.x = width + 8;

      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${f.opacity})`;
      ctx.fill();
    }

    // Draw festive sparks
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.x += s.vx;
      s.y += s.vy;
      s.vy += 0.09; // gentle gravity
      s.life -= s.decay;

      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = s.life;
      ctx.fillStyle = s.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    requestAnimationFrame(animateCanvas);
  }

  // Init
  buildFairyLights();
  resizeCanvas();
  applyLanguage();
  animateCanvas();

  window.addEventListener("resize", () => {
    buildFairyLights();
    resizeCanvas();
  });
})();
