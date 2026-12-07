'use strict';
window.addEventListener('hashchange', applyPage);
applyPage();
init().catch(e => { console.error(e); setStatus('The tool couldn’t start: ' + (e?.message || 'reload the page to try again'), true); });

/* the version, from the ?v= on the script links, so it always matches what the browser loaded */
{ const m = /[?&]v=([\d.]+)/.exec(document.querySelector('script[src*="v="]')?.getAttribute('src') || ''); const el = $('appVer'); if (el) el.textContent = m ? 'v' + m[1] : ''; }
