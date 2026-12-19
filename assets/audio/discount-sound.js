/* Звук при открытии и закрытии скидки.
   Подключить в самом конце страницы:  <script src="discount-sound.js"></script>
   Вариант 1 (файлы): положите короткие звуки (0.1–0.5 сек) в assets/sounds/open.mp3 и close.mp3
   Вариант 2 (без файлов): поставьте USE_TONES = true — звуки сгенерирует сам код */
(function () {
  var USE_TONES = true;
  var VOLUME    = 0.35;                       // 0–1, лучше тихо
  var OPEN_SRC  = 'assets/sounds/open.mp3';
  var CLOSE_SRC = 'assets/sounds/close.mp3';

  // Как найти окно скидки на вашей странице и как понять, что оно открыто
  var POPUP_SELECTOR = '#promoPop';
  function isOpen(el) { return el.classList.contains('show'); }   // для других конструкторов поменяйте условие

  /* --- звук из файлов --- */
  function makeAudio(src) {
    var a = new Audio(src);
    a.preload = 'auto';
    a.volume = VOLUME;
    return a;
  }
  var openA, closeA;
  function playFile(a) {
    a.currentTime = 0;                         // чтобы быстрые повторы не «залипали»
    var p = a.play();
    if (p && p.catch) p.catch(function () {}); // браузер мог не разрешить — тихо игнорируем
  }

  /* --- звук тонами (Web Audio) --- */
  var ctx;
  function tone(f1, f2, dur) {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    var o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime;
    o.type = 'sine';
    o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(VOLUME * 0.5, t + 0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function playOpen()  { USE_TONES ? tone(420, 760, 0.16) : playFile(openA); }

  function init() {
    var popup = document.querySelector(POPUP_SELECTOR);
    if (!popup) return;
    if (!USE_TONES) { openA = makeAudio(OPEN_SRC); closeA = makeAudio(CLOSE_SRC); }

    var was = isOpen(popup);
    // Следим за изменением состояния окна, поэтому существующий код кнопки менять не нужно.
    new MutationObserver(function () {
      var now = isOpen(popup);
      if (now === was) return;
      was = now;
      if(now) playOpen();
    }).observe(popup, { attributes: true, attributeFilter: ['class', 'style', 'hidden', 'aria-hidden'] });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
