// ─────────────────────────────────────────────────────────────
//  ALL SITE CONTENT LIVES HERE. Edit this file, then run
//  `node tools/build.mjs` to refresh quick.html and the share pages.
//
//  Filled in from the Dec 10 resume. Lines marked ✏️ were drafted
//  (not on the resume). Check them and rewrite in your own voice.
//  Optional fields (image, demo, source, results, decisions…) can be
//  deleted or left empty. The site hides whatever is missing.
// ─────────────────────────────────────────────────────────────

export const content = {
  // Live address (link previews need full URLs) and what previews show.
  siteUrl: 'https://www.abdul-mughal.com',
  description: 'Abdul’s personal portfolio',
  previewImage: 'assets/og.jpg',        // 1200×630 card; redraw with tools/og-image.ps1

  owner: {
    name: 'Abdul Mughal',
    role: 'Software Engineer · CS at Western University',
    tagline: 'I build full-stack apps and the test automation that keeps them honest.', // ✏️
    location: 'London, ON · Toronto, ON',
    email: 'abdulmugha7@gmail.com',
    github: 'https://github.com/abdul-cl',
    resume: 'assets/resume.pdf',
    photo: 'assets/me.jpg',
    education: {
      school: 'Western University',
      degree: 'BSc Computer Science, Minor in Software Engineering',
      dates: 'Expected Apr 2028',
    },
  },

  categories: [
    {
      id: 'settings', label: 'Settings', icon: 'settings',
      items: [
        { id: 'theme',  label: 'Theme Colour',   sub: 'Change the background colour', kind: 'setting', action: 'theme' },
        { id: 'retro',  label: 'Retro Filter',   sub: 'Soft, old-TV picture',        kind: 'setting', action: 'retro' },
        { id: 'motion', label: 'Reduce Motion',  sub: 'Calm the waves',               kind: 'setting', action: 'motion' },
        { id: 'hint',   label: 'Controls Help',  sub: 'Show the controls hint again', kind: 'setting', action: 'hint' },
      ],
    },
    {
      id: 'profile', label: 'Profile', icon: 'user',
      items: [
        {
          id: 'about', label: 'About Me', sub: 'Who I am and what I want to build', kind: 'panel', type: 'about',
          // ✏️ drafted from the resume. Make it sound like you.
          paragraphs: [
            "I'm a Computer Science student at Western University (minor in Software Engineering) and a Software Engineer Intern at TD, where I write the automated tests that keep Interac e-Transfer and TD's mobile banking flows from breaking in production.",
            'Outside work I build full-stack projects end to end: GridCast, a PyTorch transformer that forecasts Formula 1 races and serves live odds to a React site, and CareScout, a Hack Western project where parallel AI browser agents find family doctors for Ontarians who don\'t have one.',
            "I'm looking for full-stack and software engineering internships and new-grad roles where I can own features from the API to the UI.",
            'I grew up on games, which is why this site looks like a console menu.',
          ],
          facts: [
            ['Studying', 'BSc Computer Science, Western University (Apr 2028)'],
            ['Currently', 'Software Engineer Intern, TD Canada Trust'],
            ['Looking for', 'Full-stack / SWE roles'],                      // ✏️
            ['Comfortable in', 'Python, Java, TypeScript, React, FastAPI, SQL'],
          ],
        },
        {
          id: 'skills', label: 'Skills', sub: 'Languages, frameworks and tools', kind: 'panel', type: 'skills',
          groups: [
            ['Languages', ['Python', 'Java', 'TypeScript', 'JavaScript', 'C', 'SQL', 'HTML', 'CSS', 'Assembly']],
            ['Frameworks and libraries', ['React', 'FastAPI', 'PyTorch', 'Pandas', 'NumPy', 'Java Swing']],
            ['Testing and QA', ['Selenium', 'Cucumber', 'REST Assured', 'TestNG', 'BrowserStack', 'Charles']],
            ['Tools and platforms', ['Git', 'GitHub Actions', 'Jenkins', 'Jira', 'Dynatrace', 'REST APIs', 'Gemini API', 'TinyFish']],
          ],
        },
        { id: 'resume', label: 'Resume', sub: 'View or download (PDF)', kind: 'panel', type: 'resume' },
        { id: 'quick',  label: 'Quick View', sub: 'Everything on one plain page', kind: 'link', href: 'quick.html' },
      ],
    },
    {
      id: 'experience', label: 'Experience', icon: 'briefcase',
      items: [
        {
          id: 'td', label: 'TD Canada Trust', sub: 'Software Engineer Intern · Sep 2026 – Present', kind: 'panel', type: 'job',
          company: 'TD Canada Trust', title: 'Software Engineer Intern', dates: 'Sep 2026 – Present', location: 'Toronto, ON',
          bullets: [
            'Improved test coverage by 25% with 200+ automated tests across regression, happy-path and negative flows, built with developers and QA in Java, Selenium, Cucumber and REST Assured.',
            'Cut test maintenance effort by 30% by refactoring duplicated step definitions and setup logic into shared, reusable components.',
            'Prevented 34 defects from reaching production, saving $75,000+ in labour costs, by validating API payloads, status codes and data integrity and tracking each in Jira.',
            'Monitored Interac e-Transfer services in Dynatrace, validating logs that convert system events into business-ready data.',
            "Uncovered 14 crash- and failure-causing edge cases in TD's banking app on Apple's first foldable iPhone, the iPhone Duo, protecting 8.8M+ users, by stress-testing login, transfer and session flows across fold/unfold states, dual displays and interrupted networks.",
          ],
          stack: ['Java', 'Selenium', 'Cucumber', 'REST Assured', 'Jira', 'Dynatrace'],
        },
        {
          id: 'shipfinex', label: 'Shipfinex', sub: 'Software Engineer Intern · Jul – Sep 2025', kind: 'panel', type: 'job',
          company: 'Shipfinex LLC', title: 'Software Engineer Intern', dates: 'Jul 2025 – Sep 2025', location: 'Dubai, UAE',
          bullets: [
            'Cut critical production bugs by 30% by introducing QA best practices and designing Selenium and TestNG test cases that caught defects before release.',
            'Reduced regression testing time by 40% by automating repetitive test scenarios and widening test coverage.',
          ],
          stack: ['Selenium', 'TestNG', 'Java'],
        },
        {
          id: 'tamam', label: 'Tamam', sub: 'Software Engineer Intern · Apr – Jul 2025', kind: 'panel', type: 'job',
          company: 'Tamam LLC', title: 'Software Engineer Intern', dates: 'Apr 2025 – Jul 2025', location: 'Dubai, UAE',
          bullets: [
            'Improved usability and vendor adoption across 11 redesigned screens by working with the team on a UI/UX overhaul that simplified vendor navigation.',
            'Increased vendor participation by 23% by onboarding and training vendors on the platform until they could use it on their own.',
            'Reduced API errors and failed requests by 20% by adding input validation and error handling to 14 Python backend endpoints.',
          ],
          stack: ['Python', 'REST APIs', 'UI/UX'],
        },
      ],
    },
    {
      id: 'projects', label: 'Projects', icon: 'games',
      items: [
        {
          id: 'gridcast', label: 'GridCast', sub: 'F1 race predictions with live odds', kind: 'panel', type: 'project',
          pitch: 'A PyTorch transformer that forecasts Formula 1 races and publishes live win odds after every session.',
          image: '',            // ✏️ e.g. 'assets/gridcast.png'
          problem: 'F1 outcomes swing on qualifying pace, strategy and chaos, and most predictions are gut feel. I wanted odds that update with real data after every practice, qualifying and race session.', // ✏️
          built: 'A transformer model trained on 350+ historical races that simulates each upcoming race 20,000 times to turn raw predictions into win probabilities. A FastAPI service serves the results to a React and TypeScript site, and GitHub Actions refreshes the odds automatically after each session.', // ✏️ check the pipeline description
          role: 'Solo project: data pipeline, model, API and frontend.', // ✏️
          stack: ['PyTorch', 'FastAPI', 'React', 'TypeScript', 'GitHub Actions'],
          decisions: [
            'Monte Carlo simulation on top of the model, so the site shows a full probability for every driver rather than a single pick.', // ✏️
            'Scheduled GitHub Actions jobs to refresh predictions instead of running an always-on server, which keeps hosting free.',       // ✏️
          ],
          results: [
            'Predicts race winners with 58% accuracy overall, and 68% in the 2026 season.',
            'Simulates every race 20,000 times.',
          ],
          demo: 'https://gridcastf1.vercel.app',
          source: '',           // ✏️ GitHub repo URL
        },
        {
          id: 'carescout', label: 'CareScout', sub: 'AI agents that find you a family doctor', kind: 'panel', type: 'project',
          pitch: 'Parallel AI browser agents that find family doctors accepting new patients, built at Hack Western.',
          image: '',            // ✏️ e.g. 'assets/carescout.png'
          problem: "More than 2.5 million Ontarians don't have a family doctor. Finding one means checking clinic after clinic by hand to see who is still taking patients.",
          built: 'A FastAPI backend that sends out several AI browser agents at once, powered by Gemini and TinyFish, to search clinic listings in parallel and report doctors accepting new patients. A React frontend shows the results as they come in.', // ✏️ check the details
          role: 'Hack Western team project.', // ✏️ say what you owned
          stack: ['Python', 'FastAPI', 'Gemini API', 'TinyFish', 'React'],
          decisions: [
            'Agents run in parallel instead of one after another, which is where the 5× speed-up comes from.', // ✏️
          ],
          results: [
            'Finds family doctors 5× faster than searching by hand.',
            'Top 5 in a sponsor track at Hack Western.',
          ],
          demo: 'https://carescout.yushdul.workers.dev',
          source: '',           // ✏️ GitHub repo URL
        },
      ],
    },
    {
      id: 'trophies', label: 'Trophies', icon: 'trophy',
      items: [
        // tier: platinum | gold | silver | bronze
        { id: 'hack-western', label: 'Hack Western: Top 5', sub: 'Sponsor track · CareScout', kind: 'panel', type: 'trophy', tier: 'platinum',
          text: 'Placed top 5 in a sponsor track at Hack Western with CareScout, a team of parallel AI browser agents that find family doctors for Ontarians without one.' },
        { id: 'defects', label: '34 Bugs Stopped', sub: 'TD Canada Trust · 2026', kind: 'panel', type: 'trophy', tier: 'gold',
          text: 'Caught 34 defects before they reached production at TD, saving more than $75,000 in labour costs.' },
        { id: 'iphone-duo', label: 'iPhone Duo Tested', sub: 'TD Canada Trust · 2026', kind: 'panel', type: 'trophy', tier: 'gold',
          text: "Found 14 crash- and failure-causing edge cases in TD's banking app on Apple's first foldable iPhone, the iPhone Duo, protecting 8.8M+ users." },
        { id: 'gridcast-acc', label: 'Race Oracle', sub: 'GridCast · 2026 season', kind: 'panel', type: 'trophy', tier: 'silver',
          text: 'GridCast called the race winner 68% of the time in the 2026 F1 season.' },
        { id: 'tests-200', label: '200 Tests Deep', sub: 'TD Canada Trust · 2026', kind: 'panel', type: 'trophy', tier: 'bronze',
          text: 'Wrote 200+ automated tests and raised test coverage by 25%.' },
      ],
    },
    {
      id: 'network', label: 'Network', icon: 'network',
      items: [
        { id: 'github',   label: 'GitHub',   sub: 'github.com/abdul-cl', kind: 'link', href: 'https://github.com/abdul-cl' },
        { id: 'email',    label: 'Email',    sub: 'abdulmugha7@gmail.com', kind: 'link', href: 'mailto:abdulmugha7@gmail.com' },
        // ✏️ add LinkedIn: { id: 'linkedin', label: 'LinkedIn', sub: 'linkedin.com/in/…', kind: 'link', href: 'https://www.linkedin.com/in/…' },
      ],
    },
  ],
};

export const THEMES = [
  { id: 'blue',   label: 'Classic Blue', a: '#0b3d91', b: '#4fa3ff' },
  { id: 'purple', label: 'Dusk Purple',  a: '#3a1460', b: '#b06bff' },
  { id: 'green',  label: 'Forest Green', a: '#0d4a2a', b: '#45d483' },
  { id: 'red',    label: 'Crimson',      a: '#5a0e17', b: '#ff5a6e' },
  { id: 'gold',   label: 'Sunset Gold',  a: '#5c3a05', b: '#ffbe3d' },
  { id: 'black',  label: 'Midnight',     a: '#05070c', b: '#6b7a99' },
];
