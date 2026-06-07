document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('[data-program-search]');
  const buttons = document.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll('[data-program-card]');
  const curriculum = {
    school: {
      title: 'School Curriculum',
      intro: 'A balanced foundation program designed for language confidence, numeracy, curiosity, expression, physical growth, and values-led learning.',
      items: [
        ['Core Learning', 'English, Hindi/Marathi, mathematics, environmental science, social studies, computer basics, and general knowledge.'],
        ['Discovery Blocks', 'Science activities, library reading, art, music, storytelling, group projects, and classroom presentations.'],
        ['Student Growth', 'Sports, life skills, discipline, confidence building, parent communication, and regular academic observation.'],
        ['Readiness Outcome', 'Students build strong habits, communication skills, conceptual clarity, and confidence for higher classes.']
      ]
    },
    intermediate: {
      title: 'Intermediate Curriculum',
      intro: 'A board-aligned pathway for Science and Commerce learners with structured tests, practical work, counselling, and career foundation.',
      items: [
        ['Science Track', 'Physics, chemistry, mathematics/biology, practicals, lab records, problem-solving sessions, and entrance-readiness support.'],
        ['Commerce Track', 'Accountancy, economics, business studies, mathematics/statistics, communication, and project-based learning.'],
        ['Assessment Pattern', 'Weekly practice, unit tests, practical submissions, term exams, academic counselling, and improvement plans.'],
        ['Readiness Outcome', 'Students become prepared for degree programs, professional courses, engineering pathways, and career decisions.']
      ]
    },
    btech: {
      title: 'B.Tech Semester Structure',
      intro: 'An eight-semester engineering structure with fundamentals, branch depth, labs, projects, internships, electives, and placement preparation.',
      items: [
        ['Year 1', 'Engineering mathematics, physics/chemistry, programming fundamentals, engineering graphics, workshops, and communication skills.'],
        ['Years 2-3', 'Branch core subjects, lab courses, mini projects, seminars, technical writing, and industry-oriented tools.'],
        ['Final Year', 'Major project, internships, electives, aptitude practice, technical interview training, and placement readiness.'],
        ['Readiness Outcome', 'Students graduate with branch knowledge, practical exposure, project proof, and career preparation.']
      ]
    }
  };
  let active = 'all';

  const apply = () => {
    const query = (search?.value || '').trim().toLowerCase();
    cards.forEach((card) => {
      const matchesFilter = active === 'all' || card.dataset.category === active;
      const matchesSearch = card.textContent.toLowerCase().includes(query);
      card.hidden = !(matchesFilter && matchesSearch);
    });
  };

  search?.addEventListener('input', apply);
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      active = button.dataset.filter;
      buttons.forEach((item) => item.classList.toggle('active', item === button));
      apply();
    });
  });

  const modal = document.querySelector('[data-curriculum-modal]');
  const title = document.querySelector('#curriculum-title');
  const intro = document.querySelector('[data-curriculum-intro]');
  const body = document.querySelector('[data-curriculum-body]');

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  document.querySelectorAll('[data-curriculum]').forEach((card) => {
    card.addEventListener('click', () => {
      const data = curriculum[card.dataset.curriculum];
      if (!modal || !title || !intro || !body || !data) return;
      title.textContent = data.title;
      intro.textContent = data.intro;
      body.innerHTML = data.items.map(([heading, text]) => `<article class="card"><h3>${heading}</h3><p>${text}</p></article>`).join('');
      modal.hidden = false;
    });
  });

  document.querySelectorAll('[data-curriculum-close]').forEach((button) => button.addEventListener('click', closeModal));
  modal?.addEventListener('click', (event) => {
    if (event.target === modal) closeModal();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
});
