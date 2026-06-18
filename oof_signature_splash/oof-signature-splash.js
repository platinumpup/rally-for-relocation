/* OOF Signature Splash — eye enters tutorial video. */
(() => {
  let entering = false;

  function startTutorial() {
    if (entering) return;
    entering = true;

    const splash = document.getElementById('splash');
    const title = document.getElementById('splashTitle');
    const eye = document.getElementById('splashEyeRestart');

    if (eye) eye.disabled = true;

    if (splash && title) {
      splash.classList.add('splashRestarting');
      title.classList.add('splashRestarting');
    }

    window.setTimeout(() => {
      window.location.href = '../tutorial.html';
    }, 1850);
  }

  document.addEventListener('click', event => {
    const eye = event.target.closest && event.target.closest('#splashEyeRestart');
    if (!eye) return;
    event.preventDefault();
    event.stopPropagation();
    startTutorial();
  });

  window.addEventListener('keydown', event => {
    const eye = event.target.closest && event.target.closest('#splashEyeRestart');
    if (eye && (event.key === 'Enter' || event.key === ' ')) {
      event.preventDefault();
      startTutorial();
    }
  });

  window.setTimeout(() => {
    const eye = document.getElementById('splashEyeRestart');
    if (eye) eye.focus({ preventScroll:true });
  }, 250);
})();
