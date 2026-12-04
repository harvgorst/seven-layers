'use strict';
window.addEventListener('hashchange', applyPage);
applyPage();
init().catch(e => { console.error(e); setStatus('The tool couldn’t start: ' + (e?.message || 'reload the page to try again'), true); });
