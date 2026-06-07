document.addEventListener('DOMContentLoaded', () => {
  bindStorageForm('#contact-form', {
    prefix: 'JGS-ENQ',
    storageKey: 'jgsEnquiries',
    apiPath: '/api/enquiries',
    resultSelector: '#contact-result',
    whatsappLead: 'I submitted a JGS website enquiry.'
  });
});
