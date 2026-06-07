document.addEventListener('DOMContentLoaded', () => {
  const now = new Date('2026-06-02T00:00:00+05:30');
  document.querySelectorAll('[data-drive-date]').forEach((drive) => {
    const start = new Date(`${drive.dataset.driveDate}T00:00:00+05:30`);
    const close = new Date(`${drive.dataset.closeDate}T23:59:59+05:30`);
    const status = drive.querySelector('[data-status]');
    if (!status) return;
    if (now > close) status.textContent = 'Applications Closed';
    else if (now.toDateString() === start.toDateString()) status.textContent = 'Happening Today';
    else if ((close - now) / 86400000 <= 3) status.textContent = 'Open - Closes Soon';
    else status.textContent = 'Open - Register Now';
  });
});
