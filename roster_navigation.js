/* Navigation only. No page-formatting or decoder data changes. */
(() => {
  'use strict';
  function navigate(section, showFunctions = false) {
    const d = data[activeTrain];
    if (!d || !trainDetailData[activeTrain] || (section === 1 && d.power !== 'DCC')) return;
    if (activeSection !== section) {
      activeSection = section;
      drawDetails();
    }
    if (showFunctions) {
      const body = $('trainDetailsBody');
      const target = body.querySelector('#r7-functions');
      if (target) target.scrollIntoView({block:'start'});
    }
  }
  $('detailTabs').onclick = event => {
    const button = event.target.closest('button[data-section]');
    if (!button) return;
    const section = Number(button.dataset.section);
    if (section === 0 || section === 1) navigate(section);
  };
  $('r7Quick').onclick = event => {
    if (event.target.closest('#r7AllFunctions')) navigate(1,true);
  };
})();
