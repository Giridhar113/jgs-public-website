const branchData = {
  cse: ['Computer Science Engineering', 'Algorithms, DBMS, operating systems, cloud computing, cybersecurity, full-stack development', 'Programming studio, cloud lab, database systems lab', 'Software engineer, cloud associate, data engineer, product developer', 'assets/images/cse-aiml-lab.jpg'],
  aiml: ['Artificial Intelligence & Machine Learning', 'Python, statistics, machine learning, neural networks, computer vision, MLOps', 'AI studio, data science lab, edge AI kits', 'AI engineer, ML analyst, automation consultant, research assistant', 'assets/images/cse-aiml-lab.jpg'],
  ece: ['Electronics & Communication Engineering', 'Signals, embedded systems, VLSI, communication networks, IoT', 'Embedded systems lab, communication lab, VLSI simulation lab', 'Embedded engineer, telecom analyst, IoT developer, VLSI trainee', 'assets/images/ece-lab.jpg'],
  eee: ['Electrical & Electronics Engineering', 'Power systems, control systems, machines, power electronics, smart grids', 'Electrical machines lab, power electronics lab, control systems lab', 'Electrical design engineer, automation engineer, energy systems analyst', 'assets/images/eee-lab.jpg'],
  mechanical: ['Mechanical Engineering', 'Thermodynamics, CAD/CAM, manufacturing, robotics, automotive systems', 'CAD lab, workshop, fluid mechanics lab, robotics cell', 'Design engineer, production engineer, quality analyst, maintenance planner', 'assets/images/mechanical-lab.jpg'],
  civil: ['Civil Engineering', 'Structures, surveying, geotechnical engineering, construction planning, sustainability', 'Survey lab, concrete lab, geotech lab, CAD planning studio', 'Site engineer, structural trainee, planning engineer, infrastructure analyst', 'assets/images/civil-lab.jpg']
};

document.addEventListener('DOMContentLoaded', () => {
  const root = document.querySelector('[data-branch]');
  if (!root) return;
  const key = root.dataset.branch;
  const data = branchData[key];
  if (!data) return;
  document.querySelectorAll('[data-branch-title]').forEach((node) => node.textContent = data[0]);
  document.querySelector('[data-subjects]').textContent = data[1];
  document.querySelector('[data-labs]').textContent = data[2];
  document.querySelector('[data-careers]').textContent = data[3];
  const image = document.querySelector('[data-branch-image]');
  if (image) image.src = data[4];
});
