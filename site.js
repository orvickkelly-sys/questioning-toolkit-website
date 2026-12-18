
// Questioning Toolkit — Website Configuration

const SUPPORT_EMAIL = "questioningtoolkit@gmail.com";
const APP_RELEASED = true;
const APP_URL = "https://apps.apple.com/us/app/id6845924863";

// Configure support email links.
document.querySelectorAll('[data-contact]').forEach(el => {
  if (SUPPORT_EMAIL) {
    const a = document.createElement('a');
    a.href = 'mailto:' + SUPPORT_EMAIL;
    a.textContent = SUPPORT_EMAIL;
    el.replaceChildren(a);
  }
});

// Configure App Store download links.
if (APP_RELEASED) {
  document.querySelectorAll('[data-release]').forEach(el => {
    el.textContent = 'Download Free on the App Store';
    el.href = APP_URL;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  });

  document.querySelectorAll('[data-status]').forEach(el => {
    el.textContent = 'Available for iPhone and iPad · Free · No ads · No subscription';
  });
}
