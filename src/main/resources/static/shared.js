/*
 * Shared helpers for the medical store pages.
 */

/* ---------- Transition overlays ---------- */

// Show an overlay for `ms` milliseconds, hide it, then call `done`.
// Used when the user stays on the same page (e.g. a wrong username).
function runTransition(overlayId, text, done, ms) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) { if (done) done(); return; }

  overlay.querySelector('.anim-text').textContent = text;
  overlay.classList.add('show');

  setTimeout(() => {
    overlay.classList.remove('show');
    if (done) done();
  }, ms || 2400);
}

// Show an overlay, then navigate to `url`. The overlay stays visible
// until the browser leaves the page, so there is no flash of the login form.
function goWithTransition(overlayId, text, url, ms) {
  const overlay = document.getElementById(overlayId);
  if (!overlay) { window.location.href = url; return; }

  overlay.querySelector('.anim-text').textContent = text;
  overlay.classList.add('show');

  setTimeout(() => { window.location.href = url; }, ms || 2000);
}

/* ---------- Read-aloud (text to speech) ---------- */

const READ_LABEL = '🔊 Read page aloud';
const STOP_LABEL = '⏹ Stop reading';

// Collect everything visible in the main card, including labels, links,
// buttons and messages, plus the placeholder hints of the input fields.
function getPageText() {
  const card = document.querySelector('.card') || document.body;
  const parts = [];

  const visibleText = card.innerText.replace(/\n+/g, '. ').trim();
  if (visibleText) parts.push(visibleText);

  card.querySelectorAll('input[placeholder]').forEach((input) => {
    parts.push('Input field: ' + input.placeholder);
  });

  return parts.join('. ');
}

function toggleReadAloud(btn) {
  if (!('speechSynthesis' in window)) {
    alert('Sorry, your browser does not support read-aloud.');
    return;
  }

  // If already reading, stop
  if (window.speechSynthesis.speaking) {
    window.speechSynthesis.cancel();
    btn.textContent = READ_LABEL;
    return;
  }

  const utterance = new SpeechSynthesisUtterance(getPageText());
  utterance.lang = 'en-IN';
  utterance.rate = 0.95;
  utterance.pitch = 1;

  utterance.onend = () => { btn.textContent = READ_LABEL; };
  utterance.onerror = () => { btn.textContent = READ_LABEL; };

  btn.textContent = STOP_LABEL;
  window.speechSynthesis.speak(utterance);
}

/* ---------- Fixed header and footer (same on every page) ---------- */

(function addHeaderAndFooter() {
  function build() {
    const style = document.createElement('style');
    style.textContent = `
      html, body { margin: 0; }
      body { padding-top: 56px; padding-bottom: 44px; }

      .site-header,
      .site-footer {
        position: fixed;
        left: 0;
        right: 0;
        display: flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        margin: 0;
        color: #ffffff;
        font-size: 0.95rem;
        z-index: 50;
      }

      .site-header {
        top: 0;
        height: 56px;
        background: #0f766e;
        font-weight: 700;
        letter-spacing: 0.3px;
        box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
      }

      .site-footer {
        bottom: 0;
        height: 44px;
        background: #115e59;
        box-shadow: 0 -4px 14px rgba(0, 0, 0, 0.2);
      }

      /* hide header and footer while a loading or welcome overlay is on screen */
      body:has(.overlay.show) .site-header,
      body:has(.overlay.show) .site-footer { display: none; }

      .voice-btn { bottom: 60px !important; }
    `;
    document.head.appendChild(style);

    const header = document.createElement('header');
    header.className = 'site-header';
    header.textContent = '💊 Medical Store';
    document.body.prepend(header);

    const footer = document.createElement('footer');
    footer.className = 'site-footer';
    footer.textContent = 'Medical Store © 2026 · All rights reserved';
    document.body.appendChild(footer);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', build);
  } else {
    build();
  }
})();
