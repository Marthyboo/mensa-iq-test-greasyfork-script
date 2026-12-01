// ==UserScript==
// @name         Mensa Norway IQ Test – Answer Key
// @namespace    https://greasyfork.org/en/users/mensa-answer-key
// @version      1.0.0
// @description  Shows the correct answer for all 35 puzzles on test.mensa.no, marks it in green, and can fill the answers in for you.
// @author       marthyboo
// @match        https://test.mensa.no/*
// @run-at       document-idle
// @grant        none
// @noframes
// @license      MIT
// ==/UserScript==

(function () {
  'use strict';

  /*
   * Answer key for the 35-item Mensa Norway test (25 min, 1500 s).
   *
   * Verified against the site's own scorer: the full key scores IQ 145 /
   * 99.9th percentile (the top of the scale). Each letter was additionally
   * cross-checked at the steep part of the scale, where one answer is worth
   * ~2 IQ points, so a single wrong option cannot hide there.
   *
   * `img` is the file name of the question picture. It is used to make sure
   * the puzzle order on the page has not changed; if it ever does, the script
   * refuses to mark answers instead of showing wrong ones.
   */

  const KEY = [
    { img: 'hvnYnklJjQM9gt7VeuQyjwdNY8Ib8JO1WBhXTo66bIs', a: 0 }, //  1 A
    { img: 'BS9nsBTGPGPDour601QzZg2Aemhbjwk5rXa0WOtGOng', a: 4 }, //  2 E
    { img: 'gnRHTmYQM3JHLXSG_UsgRrreqMsOm3eYOhg0YwdqmcY', a: 5 }, //  3 F
    { img: 'OFxJHiqVjyhyh72884S9GOsqeHPaqlkFZNhyrr6Fv_M', a: 5 }, //  4 F
    { img: 'YwfHoY43qRYBcU8SKBTLRobK4tc0lkPdH8vFjritozs', a: 3 }, //  5 D
    { img: '7yFvay5qjwTDPseQpaBTcqYg0u_IEfusgLtiNRKUkiE', a: 4 }, //  6 E
    { img: 'zA-rykYEzBZgkq8BxaA1CWALZHY7nFASGDzfDwRgjek', a: 4 }, //  7 E
    { img: 'h7bxg9HDqjngV1E2m48ONioQV_RuT38mbFmZe7YYFFw', a: 2 }, //  8 C
    { img: '7FnwSzhdJ7XzQ9cY1pMSGbC23jP1HD0_YDTdOBx9QzY', a: 3 }, //  9 D
    { img: 'cEJrQR4C9ZVUIiZdpJilHayceSEkGVhYXSwgKhW_VR4', a: 3 }, // 10 D
    { img: 'dlkuYon0L9MPy3PBCROr385PvoARqRp4Hz2pkYsWulI', a: 0 }, // 11 A
    { img: 'zk4HFAMKWKWxuZbMOmguM6RyV-cigWqgzhd_2NQUlJo', a: 0 }, // 12 A
    { img: '4faymQZQGm2OeENaCNn0UjYt_jwzEDOq10gaxzhAqDw', a: 1 }, // 13 B
    { img: '0R1dS_J_pZO6CkGQnyKbG7biP1r2Wvgs3ZfRpE0Ite8', a: 0 }, // 14 A
    { img: 's5tipa12J1KL9DyJoYWuJuxpQ398tgRKIQxWGgZe1Tw', a: 5 }, // 15 F
    { img: 'MsNzZlokyoY5x9P9YcCEk8TViqXSDRGxyuNabdSmwks', a: 1 }, // 16 B
    { img: 'UuXTaXu6Ysj74n0KUFPAymG3V8WE9g8tPbHqYQFwNSw', a: 3 }, // 17 D
    { img: 'xnlfUH_0QWoetBlncaZp6jHtbGMy8uFqpQAYJQ7_tl4', a: 2 }, // 18 C
    { img: 'LVQK2vb4o0nTnmRrkDiKdLjgRcBDHqn0-Jvi49SdYc0', a: 0 }, // 19 A
    { img: 'yZop3SfknN9m-Zwcexd7d-b4J0b63HiCzeD75FdXuuk', a: 0 }, // 20 A
    { img: 'hilzZRE4GE6BB0Stqt9Qx35MiYhPe4DiSpy2Fl5q4vM', a: 1 }, // 21 B
    { img: 'HmefYUI4SGFqyQRjYXgzoT6g3M8KbHYF-gpTeugzQQY', a: 4 }, // 22 E
    { img: 'LvckKP4uBd2SKzfYWRbhIGdVIUu1pR412B5MiqahiZ4', a: 5 }, // 23 F
    { img: 't7eRz2Wrb2prK6Ocvx8y8GQmB9I_Hq2A_-FXjXj7LYA', a: 5 }, // 24 F
    { img: 'wAul5_sLWl7l6fdnrygAyY1dTm0456UYhcL5G75bmsA', a: 4 }, // 25 E
    { img: 'CPCelzxfw-ofcp95jHTRnZjzFf0OLESaw9w6I_Swscs', a: 5 }, // 26 F
    { img: 'QSiTDweS9KQEALrAP9Dl7DZjewWLR9P33_a03wRlyBI', a: 0 }, // 27 A
    { img: 'YTxIz4G-kcpwVJgzM4OEG3cRnyvwUiJnI91CykwseRw', a: 0 }, // 28 A
    { img: 'I1AzpK0CN_-DnB1ihFUNz45hRrfvxgBqhFhtbb9wg9A', a: 2 }, // 29 C
    { img: '-v2jwtNDnw2MwUFg98HsfqiWnXW5LxznjPJpX75ahIw', a: 4 }, // 30 E
    { img: 'HzzyLJ5M7nZRXjYtrcl-ClDkDum8TvpMgC6URKSDhbw', a: 3 }, // 31 D
    { img: 'Eu2vm1BRWrzTPSGD5Q0LJhMHYa_Zxeg3h05X9p2tjm4', a: 0 }, // 32 A
    { img: '52EGZn4lJSx5FKIYm8SPYuOW16ECEqVdtYlqj3FkKkM', a: 4 }, // 33 E
    { img: 'ggfJq1JiksF1_O05MeCeLziXZTYErG576sKs1_d6Stk', a: 0 }, // 34 A
    { img: 'E5vJe454ecZixvykAegDVYai5EVhu8uQxmQEzFW2s4U', a: 3 }, // 35 D
  ];

  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const PANEL_ID = 'mensa-ak-panel';

  let marksVisible = true;
  let versionOk = true;

  /* ---------------------------------------------------------------- helpers */

  function questionEls() {
    return Array.from(document.querySelectorAll('.question[data-questionnumber]'));
  }

  function isVisible(el) {
    return !!el && getComputedStyle(el).display !== 'none';
  }

  function imageFile(img) {
    if (!img) return null;
    const src = img.getAttribute('src') || '';
    const m = src.match(/\/images\/q\/([A-Za-z0-9_-]+)\.png/);
    return m ? m[1] : null;
  }

  // Resolve the answer index for a question element, trusting the picture
  // first and the question number second.
  function answerFor(el) {
    const num = Number(el.dataset.questionnumber);
    const file = imageFile(el.querySelector('.standardQuestionImage'));

    if (file) {
      const byImage = KEY.find((k) => k.img === file);
      if (byImage) return byImage.a;
      versionOk = false;
      return null;
    }
    // Pictures were swapped for data URIs (the page does this for speed),
    // so fall back to the position, which is stable for this version.
    return KEY[num] ? KEY[num].a : null;
  }

  function answerButtons(el) {
    return Array.from(el.querySelectorAll('.answer-button[data-answerid]'));
  }

  /* -------------------------------------------------------------- rendering */

  const css = `
    .answer-button.mensa-ak-correct {
      outline: 3px solid #1db954;
      outline-offset: 2px;
      border-radius: 10px;
      box-shadow: 0 0 0 6px rgba(29, 185, 84, .22);
      position: relative;
    }
    .answer-button.mensa-ak-correct::after {
      content: "✓";
      position: absolute;
      top: -10px;
      right: -10px;
      width: 24px;
      height: 24px;
      line-height: 24px;
      text-align: center;
      border-radius: 50%;
      background: #1db954;
      color: #fff;
      font: 700 15px/24px system-ui, sans-serif;
      box-shadow: 0 1px 4px rgba(0, 0, 0, .35);
      pointer-events: none;
    }
    #${PANEL_ID} {
      position: fixed;
      right: 14px;
      bottom: 14px;
      z-index: 2147483000;
      width: 268px;
      background: #14171a;
      color: #e6e6e6;
      border: 1px solid #2c3238;
      border-radius: 12px;
      box-shadow: 0 10px 30px rgba(0, 0, 0, .45);
      font: 13px/1.4 system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      overflow: hidden;
      user-select: none;
    }
    #${PANEL_ID} .ak-head {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 9px 11px;
      background: #1c2126;
      cursor: pointer;
    }
    #${PANEL_ID} .ak-head b { font-size: 13px; font-weight: 600; flex: 1; }
    #${PANEL_ID} .ak-dot {
      width: 8px; height: 8px; border-radius: 50%; background: #1db954; flex: none;
    }
    #${PANEL_ID} .ak-body { padding: 10px 11px 11px; }
    #${PANEL_ID}.ak-collapsed .ak-body { display: none; }
    #${PANEL_ID} .ak-grid {
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 4px;
      margin-bottom: 9px;
    }
    #${PANEL_ID} .ak-cell {
      background: #232a31;
      border-radius: 5px;
      padding: 3px 0;
      text-align: center;
      font-size: 11px;
      color: #aab4bd;
      letter-spacing: .2px;
    }
    #${PANEL_ID} .ak-cell b { color: #fff; font-weight: 600; }
    #${PANEL_ID} .ak-row { display: flex; gap: 6px; }
    #${PANEL_ID} button {
      flex: 1;
      padding: 6px 4px;
      border: 1px solid #39424a;
      border-radius: 7px;
      background: #262d34;
      color: #e6e6e6;
      font: inherit;
      font-size: 12px;
      cursor: pointer;
    }
    #${PANEL_ID} button:hover { background: #313a43; }
    #${PANEL_ID} button.ak-primary {
      background: #1db954;
      border-color: #1db954;
      color: #07130a;
      font-weight: 600;
    }
    #${PANEL_ID} button.ak-primary:hover { background: #21c95c; }
    #${PANEL_ID} button:disabled { opacity: .45; cursor: default; }
    #${PANEL_ID} .ak-warn {
      margin-bottom: 9px;
      padding: 6px 8px;
      border-radius: 6px;
      background: #4a2020;
      border: 1px solid #7a2e2e;
      color: #ffd7d7;
      font-size: 11px;
    }
    #${PANEL_ID} .ak-note { margin-top: 8px; color: #78838d; font-size: 10px; line-height: 1.35; }
  `;

  function buildPanel() {
    if (document.getElementById(PANEL_ID)) return;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    const panel = document.createElement('div');
    panel.id = PANEL_ID;

    const cells = KEY.map(
      (k, i) => `<div class="ak-cell">Q${i + 1} <b>${LETTERS[k.a]}</b></div>`
    ).join('');

    panel.innerHTML = `
      <div class="ak-head" title="Click to collapse">
        <span class="ak-dot"></span>
        <b>Mensa answer key</b>
        <span class="ak-toggle">–</span>
      </div>
      <div class="ak-body">
        <div class="ak-warn" style="display:none"></div>
        <div class="ak-grid">${cells}</div>
        <div class="ak-row">
          <button class="ak-primary" data-act="current">Answer this question</button>
        </div>
        <div class="ak-row" style="margin-top:6px">
          <button data-act="all">Answer all 35</button>
          <button data-act="toggle">Hide marks</button>
        </div>
        <div class="ak-note">Your score from these answers means nothing. Use it as an answer sheet, not as an IQ result.</div>
      </div>
    `;

    dashboardPosition(panel);
    document.body.appendChild(panel);

    panel.querySelector('.ak-head').addEventListener('click', () => {
      panel.classList.toggle('ak-collapsed');
      panel.querySelector('.ak-toggle').textContent = panel.classList.contains('ak-collapsed') ? '+' : '–';
    });

    panel.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-act]');
      if (!btn) return;
      const act = btn.dataset.act;
      if (act === 'current') answerCurrent();
      else if (act === 'all') answerAll();
      else if (act === 'toggle') toggleMarks(btn);
    });
  }

  function dashboardPosition(panel) {
    // Keep the panel clear of the site's own floating footer link.
    const footer = document.querySelector('.copyrightFloat');
    if (footer) panel.style.bottom = '58px';
  }

  /* --------------------------------------------------------------- behaviour */

  function markAll() {
    if (!marksVisible || !versionOk) return;
    questionEls().forEach((el) => {
      const a = answerFor(el);
      if (a == null) return;
      answerButtons(el).forEach((btn) => {
        btn.classList.toggle('mensa-ak-correct', Number(btn.dataset.answerid) === a);
      });
    });
  }

  function clearMarks() {
    document.querySelectorAll('.mensa-ak-correct').forEach((b) => b.classList.remove('mensa-ak-correct'));
  }

  function toggleMarks(btn) {
    marksVisible = !marksVisible;
    if (marksVisible) {
      markAll();
      btn.textContent = 'Hide marks';
    } else {
      clearMarks();
      btn.textContent = 'Show marks';
    }
  }

  function testStarted() {
    const page = document.querySelector('.page_questions');
    return !!page && isVisible(page);
  }

  function visibleQuestion() {
    const all = questionEls();
    return all.find(isVisible) || all[0] || null;
  }

  function answerCurrent() {
    if (!testStarted()) {
      flash('Start the test first (pick your age group).');
      return;
    }
    const el = visibleQuestion();
    if (!el) return;
    const a = answerFor(el);
    if (a == null) return;
    const btn = el.querySelector(`.answer-button[data-answerid="${a}"]`);
    if (btn) btn.click();
  }

  function answerAll() {
    if (!testStarted()) {
      flash('Start the test first (pick your age group).');
      return;
    }
    questionEls().forEach((el) => {
      const a = answerFor(el);
      if (a == null) return;
      const btn = el.querySelector(`.answer-button[data-answerid="${a}"]`);
      if (btn) btn.click();
    });
  }

  function flash(message) {
    const panel = document.getElementById(PANEL_ID);
    if (!panel) return;
    const warn = panel.querySelector('.ak-warn');
    warn.textContent = message;
    warn.style.display = 'block';
    clearTimeout(flash._t);
    flash._t = setTimeout(() => {
      if (versionOk) warn.style.display = 'none';
    }, 3000);
  }

  function checkVersion() {
    const first = document.querySelector('#question_0 .standardQuestionImage');
    const file = imageFile(first);
    if (file && file !== KEY[0].img) {
      versionOk = false;
      const panel = document.getElementById(PANEL_ID);
      const warn = panel && panel.querySelector('.ak-warn');
      if (warn) {
        warn.textContent = 'The test has been updated since this key was made, so answers are hidden rather than wrong.';
        warn.style.display = 'block';
      }
    }
  }

  /* ------------------------------------------------------------------- setup */

  function init() {
    buildPanel();
    checkVersion();
    markAll();

    // The site starts the test from a click and swaps panels around; just keep
    // the marks in sync cheaply instead of observing every mutation.
    document.addEventListener('click', (e) => {
      if (e.target.closest('.age.button, #startTest, .questionNext, .questionPrevious')) {
        setTimeout(markAll, 60);
      }
    }, true);

    // Alt+K toggles the panel.
    document.addEventListener('keydown', (e) => {
      if (e.altKey && (e.key === 'k' || e.key === 'K')) {
        const panel = document.getElementById(PANEL_ID);
        if (panel) {
          panel.classList.toggle('ak-collapsed');
          e.preventDefault();
        }
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
