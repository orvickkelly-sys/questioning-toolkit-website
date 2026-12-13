// Set this to the public support email you want to use before publication.
const SUPPORT_EMAIL = "questioningtoolkit@gmail.com";
// Set to true only after the App Store listing is publicly available.
const APP_RELEASED = false;
const APP_URL = "https://apps.apple.com/app/id6845924863";
document.querySelectorAll('[data-contact]').forEach(el=>{if(SUPPORT_EMAIL){const a=document.createElement('a');a.href='mailto:'+SUPPORT_EMAIL;a.textContent=SUPPORT_EMAIL;el.replaceChildren(a);}});
if(APP_RELEASED){document.querySelectorAll('[data-release]').forEach(el=>{el.textContent='Download on the App Store';el.href=APP_URL;});document.querySelectorAll('[data-status]').forEach(el=>el.textContent='Available on the App Store for iPhone.');}
