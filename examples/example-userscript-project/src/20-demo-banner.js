/*
   FILE: 20-demo-banner.js
   ROLE: Creates a small neutral demo banner on the page.
   STATUS: STABLE
   DEPENDS_ON: 10-script-info.js, 90-utils.js
   PROVIDES: boot, createDemoBanner
   PUBLIC_OPTIONAL: no
*/

// ============================================================================
// BLOCK: DEMO_BANNER
// STATUS: STABLE
// PURPOSE: Render a small fixed banner for demo screenshots.
// DEPENDS_ON: SCRIPT_INFO, createElement
// PROVIDES: boot, createDemoBanner
// EDIT RULE: Keep this block simple and neutral.
// ============================================================================

function boot() {
   createDemoBanner();
}

function createDemoBanner() {
   if (document.getElementById('example-userscript-project-banner')) {
      return;
   }

   const banner = createElement('div', {
      id: 'example-userscript-project-banner',
      textContent: `${SCRIPT_INFO.name} ${SCRIPT_INFO.version}`,
   });

   banner.style.cssText = [
      'position: fixed',
      'right: 16px',
      'bottom: 16px',
      'z-index: 2147483647',
      'padding: 10px 14px',
      'border-radius: 10px',
      'background: rgba(20, 24, 32, 0.94)',
      'color: #ffffff',
      'font: 13px Arial, sans-serif',
      'box-shadow: 0 8px 24px rgba(0, 0, 0, 0.28)',
   ].join(';');

   document.body.appendChild(banner);
}

// ============================================================================
// END_BLOCK: DEMO_BANNER
// ============================================================================
