document.addEventListener('DOMContentLoaded', () => {
  const end = new Date('2026-06-30T23:59:59+05:30').getTime();
  const banner = document.querySelector('[data-countdown]');
  if (banner) {
    const tick = () => {
      const diff = Math.max(0, end - Date.now());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      banner.textContent = `${days} days ${hours} hours left for the priority admissions round`;
    };
    tick();
    setInterval(tick, 60000);
  }
  bindStorageForm('#admission-form', {
    prefix: 'JGS-ADM',
    storageKey: 'jgsApplications',
    apiPath: '/api/applications',
    resultSelector: '#admission-result',
    whatsappLead: 'I submitted a JGS admission enquiry.'
  });
});
