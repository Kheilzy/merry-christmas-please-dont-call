/* =========================================================
   Selamat Natal, Jangan Telepon — v2 Refactored App Logic
   - Live PoetryDB Christmas/Winter Poems
   - Official Bleachers YouTube IFrame Backsound
   - Real-Time Synced Sing-Along Lyrics via LRCLIB
   - Naturalized Indonesian & English UI
   ========================================================= */

(() => {
  // ---------------------------------------------------------
  // 1. Translations & Naturalized Copy (ID & EN)
  // ---------------------------------------------------------
  const i18n = {
    id: {
      statusPill: "Jangan Ganggu · Malam Natal",
      musicPlay: "Putar Lagu",
      musicPause: "Jeda Lagu",
      snowNormal: "Salju Rintik",
      snowHeavy: "Salju Lebat",
      heroTitleLine1: "Selamat Natal,",
      heroTitleLine2: "Jangan Telepon.",
      ctaCreateCard: "Tulis Ucapan",
      ctaNextPoem: "✦ Puisi Lain",
      lyricsReady: "Siap diputar",
      lyricsPlaying: "Sedang diputar",
      lyricsPaused: "Dijeda",
      lyricsLoading: "Memuat lirik tersinkronisasi...",
      lyricsFallback: "Lirik tersinkronisasi belum termuat — lagu tetap bisa diputar.",
      lyricsHint: "Klik baris lirik mana saja untuk lompat ke bagian itu",
      btnVideo: "Video",
      studioEyebrow: "KARTU UCAPAN",
      studioTitle: "Tulis Ucapan Natalmu Sendiri",
      studioDesc:
        "Pilih nada yang paling pas buat malam ini, isi nama kalau mau, lalu salin — entah buat dikirim, atau sekadar disimpan sendiri.",
      labelRecipient: "Buat siapa? (opsional)",
      labelSender: "Dari siapa? (opsional)",
      labelMood: "Pilih Suasana",
      moodWarm: "🕯️ Hangat dari Jauh",
      moodBoundary: "🔕 Jaga Jarak",
      moodNostalgia: "❄️ Nostalgia Desember",
      moodFestive: "🥂 Santai Aja",
      btnShuffle: "Ganti Kalimat",
      btnCopy: "Salin Kartu",
      postcardTag: "❄ 25 DES · JANGAN GANGGU",
      manifestoEyebrow: "CATATAN MALAM NATAL",
      manifestoTitle: "Biar Natal Ini Lebih Tenang",
      rule1Title: "Rayakan Bareng yang Benar-Benar Ada",
      rule1Desc:
        "Nyalakan lampu paling hangat, putar lagu kesukaan, dan nikmati malam ini sama orang-orang yang tulus nemenin kamu.",
      rule2Title: "Senyap Itu Bukan Berarti Benci",
      rule2Desc:
        "Menyalakan mode Jangan Ganggu bukan soal dendam. Kadang cara paling sederhana buat sayang sama diri sendiri ya menjaga kepala tetap tenang.",
      rule3Title: "Doakan Baik, Meski dari Jauh",
      rule3Desc:
        "Kita tetap bisa berharap seseorang punya Natal yang indah, tanpa harus membuka lagi pintu yang memang sudah waktunya ditutup.",
      srcMusicLabel: "Musik:",
      srcLyricsLabel: "Sinkronisasi Lirik:",
      srcPoemLabel: "Sumber Puisi:",
      footerCredit: "Selamat Natal — semoga malammu hangat, meriah, dan tenang.",
      toPrefix: "Buat:",
      defaultRecipient: "Kamu di seberang sana",
      defaultSender: "Aku yang sudah tenang",
      toastCopied: "Kartu ucapan sudah disalin ke clipboard.",
      toastCopyFail: "Gagal menyalin otomatis — silakan blok dan salin teksnya manual ya.",
      toastPlayerLoading: "Sebentar ya, pemutar lagu sedang disiapkan...",
      toastPoemChanged: "Puisi diganti — diambil dari PoetryDB.",
    },
    en: {
      statusPill: "Do Not Disturb · Christmas Eve",
      musicPlay: "Play Song",
      musicPause: "Pause Song",
      snowNormal: "Gentle Snow",
      snowHeavy: "Snowstorm",
      heroTitleLine1: "Merry Christmas,",
      heroTitleLine2: "Please Don't Call.",
      ctaCreateCard: "Write a Card",
      ctaNextPoem: "✦ Another Poem",
      lyricsReady: "Ready to play",
      lyricsPlaying: "Now playing",
      lyricsPaused: "Paused",
      lyricsLoading: "Loading synced lyrics...",
      lyricsFallback: "Synced lyrics couldn't load — you can still play the song.",
      lyricsHint: "Click any lyric line to jump straight to that moment",
      btnVideo: "Video",
      studioEyebrow: "GREETING CARD",
      studioTitle: "Write Your Own Holiday Note",
      studioDesc:
        "Pick the tone that fits tonight, add a name if you'd like, and copy it — to send out, or just keep for yourself.",
      labelRecipient: "To whom? (optional)",
      labelSender: "From whom? (optional)",
      labelMood: "Pick a Mood",
      moodWarm: "🕯️ Warm from Afar",
      moodBoundary: "🔕 Keep Distance",
      moodNostalgia: "❄️ December Nostalgia",
      moodFestive: "🥂 Keep It Light",
      btnShuffle: "Another Line",
      btnCopy: "Copy Card",
      postcardTag: "❄ DEC 25 · DO NOT DISTURB",
      manifestoEyebrow: "CHRISTMAS EVE NOTES",
      manifestoTitle: "Keeping Tonight Quiet & Bright",
      rule1Title: "Celebrate with Those Who Show Up",
      rule1Desc:
        "Turn on the warmest lights, play your favorite records, and spend tonight with the people who are genuinely here for you.",
      rule2Title: "Silence Isn't Bitterness",
      rule2Desc:
        "Keeping Do Not Disturb on isn't about holding grudges. Sometimes the kindest gift is protecting your own peace of mind.",
      rule3Title: "Wish Well from Afar",
      rule3Desc:
        "You can honestly hope someone has a wonderful Christmas without reopening a door that was meant to stay closed.",
      srcMusicLabel: "Music:",
      srcLyricsLabel: "Synced Lyrics:",
      srcPoemLabel: "Poetry Source:",
      footerCredit: "Merry Christmas — wishing you a warm, bright, and peaceful night.",
      toPrefix: "To:",
      defaultRecipient: "You, somewhere out there",
      defaultSender: "Me, finally at peace",
      toastCopied: "Greeting card copied to clipboard.",
      toastCopyFail: "Couldn't auto-copy — please select and copy the text manually.",
      toastPlayerLoading: "Hang on, getting the music player ready...",
      toastPoemChanged: "Loaded another poem from PoetryDB.",
    },
  };

  const greetings = {
    warm: {
      id: [
        "Selamat Natal. Semoga malammu di sana hangat dan ramai tawa — cukup sampai di situ ya, biarkan ponselku sepi malam ini.",
        "Semoga pohon Natalmu menyala paling terang dan hatimu tenang. Dari jauh, aku tetap mendoakan yang baik-baik buatmu.",
        "Selamat Natal. Semoga banyak hal baik menghampirimu di akhir tahun ini — tanpa perlu kita mengulang cerita lama.",
      ],
      en: [
        "Merry Christmas. I truly hope your night is warm and full of laughter — celebrate brightly over there, and let my phone stay quiet tonight.",
        "May your tree shine bright and your table stay warm. Sending good wishes your way from a peaceful distance.",
        "Merry Christmas. Hoping every good thing finds you this season — no late-night phone calls needed.",
      ],
    },
    boundary: {
      id: [
        "Selamat Natal, jangan telepon ya. Bukan lagi marah, cuma ketenangan yang susah payah kubangun tahun ini sayang banget kalau harus rusak lagi.",
        "Selamat Natal. Mode Jangan Ganggu aktif sampai tahun baru — semoga harimu menyenangkan, dan notifikasiku tetap sepi.",
        "Selamat merayakan Natal dengan penuh sukacita. Biar kado terbaik tahun ini adalah kita yang sama-sama tenang di ruang masing-masing.",
      ],
      en: [
        "Merry Christmas, please don't call. No hard feelings — the peace I built this year is just too precious to interrupt.",
        "Happy Holidays. Do Not Disturb stays on until New Year's. Wishing you joy, and wishing my phone total quiet.",
        "Wishing you a lovely Christmas. Let's give each other the best gift possible this year: mutual peace and quiet.",
      ],
    },
    nostalgia: {
      id: [
        "Desember selalu punya cara bikin kenangan terasa dekat lagi. Selamat Natal — biar cerita lama tetap manis di tempatnya.",
        "Di bawah lampu malam Natal dan udara dingin akhir tahun, aku ingat kita pernah tertawa. Semoga kamu baik-baik saja di jalanmu sekarang.",
        "Malam Natal kadang memang bikin rindu terasa lebih nyaring. Tapi malam ini aku memilih menyeduh minuman hangat dan berdamai dengan yang sudah berlalu.",
      ],
      en: [
        "December always finds a way to make old memories feel close. Merry Christmas — may the good parts stay warm where they belong.",
        "Under Christmas lights and quiet winter skies, I remember we used to laugh. Hope life is treating you kindly on your road.",
        "Christmas Eve can make nostalgia loud. Tonight I'm pouring something warm, spinning Bleachers, and smiling at a chapter well closed.",
      ],
    },
    festive: {
      id: [
        "Selamat Natal! Saatnya makan enak, nyalain lampu paling terang, dan taruh HP di mode pesawat sampai tahun baru. 🎄🥂",
        "Selamat Natal! Kado terbaik tahun ini sederhana: makanan enak, lagu asyik, dan bebas dari pesan 'lagi apa?' tengah malam.",
        "Natal yang meriah buatmu! Semoga meja makan penuh, hati ringan, dan semua drama cukup ditinggal di tahun lalu.",
      ],
      en: [
        "Merry Christmas! Time for good food, blindingly bright fairy lights, and Airplane Mode until next year. 🎄🥂",
        "Merry Christmas! Best gift this year: great food, good music, and zero midnight 'u up?' texts.",
        "Have the brightest, merriest Christmas! May your plate stay full, your heart light, and all old drama stay behind.",
      ],
    },
  };

  // Verified public-domain fallback poems from PoetryDB (used immediately while live API loads)
  const fallbackPoems = [
    {
      title: "In Memoriam A.H.H.: 78",
      author: "Lord Alfred Tennyson",
      excerpt:
        "Again at Christmas did we weave\nThe holly round the Christmas hearth;\nThe silent snow possess'd the earth,\nAnd calmly fell our Christmas-eve.",
    },
    {
      title: "Winter Song",
      author: "Wilfred Owen",
      excerpt:
        "The browns, the olives, and the yellows died,\nAnd were swept up to heaven; where they glowed\nEach dawn and set of sun till Christmastide,\nAnd when the land lay pale for them, pale-snowed.",
    },
    {
      title: "Winter Heavens",
      author: "George Meredith",
      excerpt:
        "Sharp is the night, but stars with frost alive\nLeap off the rim of earth across the dome.\nIt is a night to make the heavens our home\nMore than the nest whereto apace we strive.",
    },
    {
      title: "Song: The Winter it is Past",
      author: "Robert Burns",
      excerpt:
        "The winter it is past, and the summer comes at last\nAnd the small birds, they sing on ev'ry tree;\nNow ev'ry thing is glad, while I am very sad,\nSince my true love is parted from me.",
    },
  ];

  // ---------------------------------------------------------
  // 2. App State & DOM References
  // ---------------------------------------------------------
  let currentLang = "id";
  let currentMood = "warm";
  let messageIndex = 0;
  let blizzardMode = false;
  let toastTimer = null;

  // Poetry state
  let poemPool = [...fallbackPoems];
  let currentPoemIdx = 0;

  // Music & Synced Lyrics state
  const PRIMARY_YT_ID = "aMqOtlVwQYM"; // Bleachers - Topic (Official Studio Audio, 3:22)
  const FALLBACK_YT_ID = "aBpYk9vuneE"; // BleachersVEVO (Official Music Video)
  let activeYtId = PRIMARY_YT_ID;
  let ytPlayer = null;
  let ytReady = false;
  let isPlaying = false;
  let isMuted = false;
  let isSeeking = false;
  let trackDuration = 202;
  let lyricEntries = [];
  let activeLyricIdx = -1;
  let userManualScrollUntil = 0;
  let syncIntervalId = null;

  // DOM Elements
  const lightStrand = document.getElementById("light-strand");
  const musicToggleTop = document.getElementById("music-toggle-top");
  const musicTopIcon = document.getElementById("music-top-icon");
  const blizzardToggle = document.getElementById("blizzard-toggle");
  const langButtons = document.querySelectorAll(".lang-btn");

  const heroPoemEl = document.getElementById("hero-poem");
  const poemLinesEl = document.getElementById("poem-lines");
  const poemTitleAuthorEl = document.getElementById("poem-title-author");
  const nextPoemBtn = document.getElementById("next-poem-btn");

  const equalizerEl = document.getElementById("equalizer");
  const lyricsStatusEl = document.getElementById("lyrics-status");
  const playPauseBtn = document.getElementById("play-pause-btn");
  const playPauseIcon = document.getElementById("play-pause-icon");
  const lyricsViewport = document.getElementById("lyrics-viewport");
  const lyricsListEl = document.getElementById("lyrics-list");
  const seekBar = document.getElementById("seek-bar");
  const timeCurrentEl = document.getElementById("time-current");
  const timeTotalEl = document.getElementById("time-total");
  const muteBtn = document.getElementById("mute-btn");
  const toggleVideoBtn = document.getElementById("toggle-video-btn");
  const ytDrawer = document.getElementById("yt-drawer");

  const recipientInput = document.getElementById("recipient-input");
  const senderInput = document.getElementById("sender-input");
  const moodButtons = document.querySelectorAll(".mood-btn");
  const shuffleCardBtn = document.getElementById("shuffle-card-btn");
  const copyCardBtn = document.getElementById("copy-card-btn");
  const postcardTagEl = document.querySelector(".postcard-tag");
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
  // 4. Toast Notification Helper
  // ---------------------------------------------------------
  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("show");
    }, 3000);
  }

  // ---------------------------------------------------------
  // 5. Live PoetryDB Loader (Christmas & Winter Poems)
  // ---------------------------------------------------------
  function cleanPoemText(str) {
    return str
      .replace(/â€™/g, "'")
      .replace(/â€˜/g, "'")
      .replace(/â€”/g, "—")
      .replace(/â€“/g, "–")
      .replace(/â€œ/g, '"')
      .replace(/â€/g, '"')
      .trim();
  }

  function extractOpeningStanza(lines) {
    const cleaned = [];
    for (const raw of lines) {
      const line = cleanPoemText(raw);
      if (!line) {
        if (cleaned.length >= 4) break;
        continue;
      }
      cleaned.push(line);
      if (cleaned.length >= 6) break;
    }
    return cleaned.length >= 3 ? cleaned.join("\n") : null;
  }

  function renderPoem(idx, animate = false) {
    const poem = poemPool[idx % poemPool.length];
    if (!poem) return;

    const apply = () => {
      poemLinesEl.textContent = poem.excerpt;
      poemTitleAuthorEl.textContent = `— ${poem.title}, ${poem.author}`;
    };

    if (!animate) {
      apply();
      return;
    }

    heroPoemEl.classList.add("fading");
    setTimeout(() => {
      apply();
      heroPoemEl.classList.remove("fading");
    }, 220);
  }

  async function fetchPoetryDB() {
    const endpoints = [
      "https://poetrydb.org/title/Christmas",
      "https://poetrydb.org/title/Winter",
    ];

    try {
      const results = await Promise.allSettled(
        endpoints.map((url) =>
          fetch(url).then((res) => (res.ok ? res.json() : []))
        )
      );

      const seenTitles = new Set(fallbackPoems.map((p) => p.title.toLowerCase()));
      const livePoems = [];

      for (const res of results) {
        if (res.status !== "fulfilled" || !Array.isArray(res.value)) continue;
        for (const item of res.value) {
          const lineCount = Number(item.linecount || 0);
          if (!item.title || !item.author || !Array.isArray(item.lines)) continue;
          if (lineCount < 4 || lineCount > 48) continue;

          const key = item.title.toLowerCase();
          if (seenTitles.has(key)) continue;

          const excerpt = extractOpeningStanza(item.lines);
          if (!excerpt || excerpt.length > 340) continue;

          seenTitles.add(key);
          livePoems.push({
            title: cleanPoemText(item.title),
            author: cleanPoemText(item.author),
            excerpt,
          });
        }
      }

      if (livePoems.length > 0) {
        poemPool = [...fallbackPoems, ...livePoems];
        // Pick a fresh random poem on initial load so visitors see variety from PoetryDB
        currentPoemIdx = Math.floor(Math.random() * poemPool.length);
        renderPoem(currentPoemIdx, true);
      }
    } catch {
      // Keep verified fallback poems silently
    }
  }

  function showRandomPoem() {
    if (poemPool.length <= 1) return;
    let nextIdx = currentPoemIdx;
    while (nextIdx === currentPoemIdx) {
      nextIdx = Math.floor(Math.random() * poemPool.length);
    }
    currentPoemIdx = nextIdx;
    renderPoem(currentPoemIdx, true);
    showToast(i18n[currentLang].toastPoemChanged);
  }

  // ---------------------------------------------------------
  // 6. Synced Lyrics via LRCLIB + Official YouTube IFrame API
  // ---------------------------------------------------------
  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(safe / 60);
    const s = safe % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  function parseLrc(lrcText) {
    const lines = lrcText.split(/\r?\n/);
    const parsed = [];
    const regex = /^\[(\d{2}):(\d{2}(?:\.\d{1,3})?)\]\s*(.*)$/;

    for (const raw of lines) {
      const match = raw.match(regex);
      if (!match) continue;
      const mins = Number(match[1]);
      const secs = Number(match[2]);
      const time = mins * 60 + secs;
      const text = match[3].trim();
      parsed.push({
        time,
        text: text || "♪ · · ·",
        instrumental: !text,
      });
    }

    return parsed.sort((a, b) => a.time - b.time);
  }

  function renderLyricsList() {
    if (!lyricEntries.length) {
      lyricsListEl.innerHTML = `<p class="lyrics-placeholder" data-i18n="lyricsFallback">${i18n[currentLang].lyricsFallback}</p>`;
      return;
    }

    lyricsListEl.innerHTML = "";
    lyricEntries.forEach((entry, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `lyric-line${entry.instrumental ? " instrumental" : ""}`;
      btn.dataset.index = String(idx);
      btn.dataset.time = String(entry.time);
      btn.textContent = entry.text;

      btn.addEventListener("click", () => {
        seekToTime(entry.time, true);
      });

      lyricsListEl.appendChild(btn);
    });
  }

  async function fetchSyncedLyrics() {
    const url =
      "https://lrclib.net/api/get?artist_name=Bleachers&track_name=Merry+Christmas%2C+Please+Don%27t+Call";
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error("LRCLIB HTTP error");
      const data = await res.json();

      if (data.duration) {
        trackDuration = Math.round(data.duration);
        seekBar.max = String(trackDuration);
        timeTotalEl.textContent = formatTime(trackDuration);
      }

      if (data.syncedLyrics) {
        lyricEntries = parseLrc(data.syncedLyrics);
        renderLyricsList();
        return;
      }

      throw new Error("No synced lyrics returned");
    } catch {
      lyricEntries = [];
      renderLyricsList();
    }
  }

  function highlightLyricAtTime(currentSec) {
    if (!lyricEntries.length) return;

    let newIdx = -1;
    for (let i = 0; i < lyricEntries.length; i++) {
      if (currentSec + 0.15 >= lyricEntries[i].time) {
        newIdx = i;
      } else {
        break;
      }
    }

    if (newIdx === activeLyricIdx) return;
    activeLyricIdx = newIdx;

    const nodes = lyricsListEl.querySelectorAll(".lyric-line");
    nodes.forEach((node, idx) => {
      node.classList.toggle("active", idx === activeLyricIdx);
      node.classList.toggle("past", activeLyricIdx > -1 && idx < activeLyricIdx);
    });

    // Smooth auto-scroll active line into viewport center unless user just scrolled manually
    if (activeLyricIdx >= 0 && Date.now() > userManualScrollUntil) {
      const activeNode = nodes[activeLyricIdx];
      if (activeNode) {
        const targetTop =
          activeNode.offsetTop -
          lyricsViewport.clientHeight / 2 +
          activeNode.clientHeight / 2;
        lyricsViewport.scrollTo({
          top: Math.max(0, targetTop),
          behavior: "smooth",
        });
      }
    }
  }

  function updatePlaybackUI() {
    const dict = i18n[currentLang];
    equalizerEl.classList.toggle("playing", isPlaying);
    playPauseIcon.textContent = isPlaying ? "❚❚" : "▶";
    musicTopIcon.textContent = isPlaying ? "❚❚" : "▶";
    musicToggleTop.classList.toggle("active", isPlaying);

    const topLabel = musicToggleTop.querySelector(".btn-label");
    topLabel.textContent = isPlaying ? dict.musicPause : dict.musicPlay;

    lyricsStatusEl.textContent = isPlaying
      ? dict.lyricsPlaying
      : ytReady && Number(seekBar.value) > 0
      ? dict.lyricsPaused
      : dict.lyricsReady;
  }

  function startSyncLoop() {
    stopSyncLoop();
    syncIntervalId = setInterval(() => {
      if (!ytPlayer || !ytReady || typeof ytPlayer.getCurrentTime !== "function") return;
      const now = ytPlayer.getCurrentTime();
      const dur = ytPlayer.getDuration ? ytPlayer.getDuration() : trackDuration;

      if (dur && dur > 0) {
        trackDuration = dur;
        seekBar.max = String(Math.floor(dur));
        timeTotalEl.textContent = formatTime(dur);
      }

      if (!isSeeking) {
        seekBar.value = String(now);
        timeCurrentEl.textContent = formatTime(now);
      }

      highlightLyricAtTime(now);
    }, 150);
  }

  function stopSyncLoop() {
    if (syncIntervalId) {
      clearInterval(syncIntervalId);
      syncIntervalId = null;
    }
  }

  function togglePlayPause() {
    if (!ytReady || !ytPlayer) {
      showToast(i18n[currentLang].toastPlayerLoading);
      return;
    }
    if (isPlaying) {
      ytPlayer.pauseVideo();
    } else {
      ytPlayer.playVideo();
    }
  }

  function seekToTime(seconds, autoPlay = false) {
    if (!ytReady || !ytPlayer) {
      showToast(i18n[currentLang].toastPlayerLoading);
      return;
    }
    ytPlayer.seekTo(seconds, true);
    timeCurrentEl.textContent = formatTime(seconds);
    seekBar.value = String(seconds);
    highlightLyricAtTime(seconds);
    if (autoPlay && !isPlaying) {
      ytPlayer.playVideo();
    }
  }

  function initYouTubeAPI() {
    window.onYouTubeIframeAPIReady = () => {
      const playerVars = {
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
      };
      if (window.location.protocol.startsWith("http")) {
        playerVars.origin = window.location.origin;
      }

      ytPlayer = new window.YT.Player("yt-player-host", {
        videoId: activeYtId,
        playerVars,
        events: {
          onReady: () => {
            ytReady = true;
            const dur = ytPlayer.getDuration();
            if (dur > 0) {
              trackDuration = dur;
              seekBar.max = String(Math.floor(dur));
              timeTotalEl.textContent = formatTime(dur);
            }
            updatePlaybackUI();
          },
          onStateChange: (event) => {
            const YTState = window.YT.PlayerState;
            if (event.data === YTState.PLAYING) {
              isPlaying = true;
              startSyncLoop();
            } else if (event.data === YTState.PAUSED || event.data === YTState.ENDED) {
              isPlaying = false;
              stopSyncLoop();
              if (event.data === YTState.ENDED) {
                activeLyricIdx = -1;
                highlightLyricAtTime(0);
              }
            }
            updatePlaybackUI();
          },
          onError: () => {
            // If studio Topic audio embed is restricted in a region, fall back to Official Music Video
            if (activeYtId !== FALLBACK_YT_ID && ytPlayer) {
              activeYtId = FALLBACK_YT_ID;
              ytPlayer.loadVideoById(FALLBACK_YT_ID);
            }
          },
        },
      });
    };

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    document.head.appendChild(tag);
  }

  // ---------------------------------------------------------
  // 7. Language & Greeting Card Sync
  // ---------------------------------------------------------
  function applyLanguage() {
    const dict = i18n[currentLang];
    document.documentElement.lang = currentLang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) el.textContent = dict[key];
    });

    postcardTagEl.textContent = dict.postcardTag;

    const snowLabel = blizzardToggle.querySelector(".btn-label");
    snowLabel.textContent = blizzardMode ? dict.snowHeavy : dict.snowNormal;

    recipientInput.placeholder =
      currentLang === "id" ? "Misal: Kamu di seberang sana" : "e.g., You, somewhere out there";
    senderInput.placeholder =
      currentLang === "id" ? "Misal: Aku yang sudah tenang" : "e.g., Me, finally at peace";

    updatePlaybackUI();
    updatePostcard();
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
  // 8. Event Listeners
  // ---------------------------------------------------------
  nextPoemBtn.addEventListener("click", showRandomPoem);
  playPauseBtn.addEventListener("click", togglePlayPause);
  musicToggleTop.addEventListener("click", togglePlayPause);

  muteBtn.addEventListener("click", () => {
    if (!ytReady || !ytPlayer) return;
    isMuted = !isMuted;
    if (isMuted) {
      ytPlayer.mute();
      muteBtn.textContent = "🔇";
    } else {
      ytPlayer.unMute();
      muteBtn.textContent = "🔊";
    }
    muteBtn.classList.toggle("active", isMuted);
  });

  toggleVideoBtn.addEventListener("click", () => {
    const isOpen = ytDrawer.classList.toggle("open");
    toggleVideoBtn.classList.toggle("active", isOpen);
  });

  seekBar.addEventListener("input", () => {
    isSeeking = true;
    timeCurrentEl.textContent = formatTime(Number(seekBar.value));
  });

  seekBar.addEventListener("change", () => {
    isSeeking = false;
    seekToTime(Number(seekBar.value), false);
  });

  // Pause auto-scroll briefly when user scrolls lyrics manually
  lyricsViewport.addEventListener("wheel", () => {
    userManualScrollUntil = Date.now() + 3500;
  }, { passive: true });

  lyricsViewport.addEventListener("touchstart", () => {
    userManualScrollUntil = Date.now() + 3500;
  }, { passive: true });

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
  });

  copyCardBtn.addEventListener("click", async () => {
    const textToCopy = `${cardToEl.textContent}\n\n"${cardMessageEl.textContent}"\n\n${cardFromEl.textContent}\n🎄 Merry Christmas, Please Don't Call`;
    try {
      await navigator.clipboard.writeText(textToCopy);
      showToast(i18n[currentLang].toastCopied);
    } catch {
      showToast(i18n[currentLang].toastCopyFail);
    }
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
  // 9. Ambient Snowfall Canvas
  // ---------------------------------------------------------
  const canvas = document.getElementById("snow-canvas");
  const ctx = canvas.getContext("2d");
  let width = 0;
  let height = 0;
  let flakes = [];

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = Math.min(130, Math.floor((width * height) / 11000));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.6 + 0.8,
      speedY: Math.random() * 0.85 + 0.35,
      drift: Math.random() * 0.55 - 0.275,
      opacity: Math.random() * 0.55 + 0.25,
    }));
  }

  function animateSnow() {
    ctx.clearRect(0, 0, width, height);
    const speedMult = blizzardMode ? 2.5 : 1;
    const wind = blizzardMode ? 1.5 : 0.15;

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

    requestAnimationFrame(animateSnow);
  }

  // ---------------------------------------------------------
  // 10. Initialize Application
  // ---------------------------------------------------------
  buildFairyLights();
  resizeCanvas();
  renderPoem(currentPoemIdx, false);
  applyLanguage();
  animateSnow();
  fetchPoetryDB();
  fetchSyncedLyrics();
  initYouTubeAPI();

  window.addEventListener("resize", () => {
    buildFairyLights();
    resizeCanvas();
  });
})();
