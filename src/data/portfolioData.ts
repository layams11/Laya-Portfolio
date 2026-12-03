import {
  BlogPost,
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProjectFile,
  SkillGroup,
  TimelineMilestone,
} from '../types/portfolio';

export const PROFILE = {
  name: 'Laya M S',
  firstName: 'Laya',
  roleHeadline: 'Computer Science Engineering Student & Builder',
  location: 'Chennai, Tamil Nadu',
  degreeTag: "B.E. CSE '28",
  email: 'layams09@gmail.com',
  phone: '+91 9789097130',
  linkedin: 'https://linkedin.com/in/laya-m-s',
  github: 'https://github.com/layams11',
  intro:
    'I engineer full-stack software with a backend-first mindset, from schema design and API security to clean, user-focused web experiences.',
  summary:
    'Computer Science and Engineering undergraduate (B.E., expected 2028) at Easwari Engineering College with Oracle Java SE 17 certification, three internships across backend development, AI security, and startup programs, and 500+ DSA problems solved.',
};

export const KEY_METRICS = [
  { value: '8.79 / 10', label: 'B.E. CSE CGPA', detail: 'Easwari Engineering College' },
  { value: '500+', label: 'DSA Problems Solved', detail: 'Algorithms & Problem Solving' },
  { value: '3', label: 'Industry Internships', detail: 'Backend, AI Security & Startups' },
  { value: 'Java SE 17', label: 'Oracle Certified', detail: 'Professional Developer' },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Bachelor of Engineering in Computer Science and Engineering',
    institution: 'Easwari Engineering College, Chennai (Affiliated to Anna University)',
    period: '2024 – 2028 (Expected)',
    score: 'CGPA: 8.79 / 10',
  },
  {
    degree: 'Bachelor of Fine Arts (BFA) in Bharatanatyam',
    institution: 'Annamalai University',
    period: '2024 – 2028 (Expected)',
    score: 'Current Grade: 80%',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Sunshine Chennai Senior Secondary School',
    period: 'March 2024',
    score: 'Grade: 88%',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Intern',
    organization: 'StartupTN',
    period: 'Jul 2026 – Aug 2026',
    highlights: [
      'Coordinated cross-functional teams and external stakeholders to align program scope, timelines, and deliverables across statewide startup initiatives.',
      'Maintained project trackers and status reports to monitor milestones, dependencies, and risks, enabling timely execution and escalation of blockers.',
      'Conducted market and ecosystem research, then consolidated findings into structured datasets and briefs to inform program planning and decision-making.',
      'Managed data collection, cleaning, and documentation for program records, improving accuracy and accessibility for the team.',
      'Supported end-to-end event execution, including logistics planning, vendor and participant coordination, and post-event reporting and feedback analysis.',
    ],
  },
  {
    role: 'AI Security Intern',
    organization: 'Madello Global Consulting',
    period: 'May 2026 – Jun 2026',
    highlights: [
      'Investigated adversarial attack classes against computer vision models, including evasion, perturbation-based, and patch-based attacks, to assess risk exposure in production-style pipelines.',
      'Analyzed vulnerabilities across image and video processing stages (preprocessing, inference, and post-processing) and mapped attack vectors to potential failure modes.',
      'Evaluated mitigation techniques such as adversarial training, input sanitization, and ensemble defenses to improve model robustness and reliability.',
      'Benchmarked model behavior under perturbed inputs using robustness metrics (e.g., accuracy degradation, attack success rate) and documented findings in structured technical reports.',
      'Synthesized research into threat models and recommendations for securing Vision AI deployments.',
    ],
  },
  {
    role: 'Software Development Intern',
    organization: 'SV Tawny Infotech Pvt. Ltd.',
    period: 'Dec 2025 – Jan 2026',
    highlights: [
      'Developed backend modules and server-side logic interacting with databases and external services.',
      'Designed and managed SQL relational databases for efficient data storage and retrieval.',
      'Integrated REST APIs and implemented secure authentication mechanisms.',
    ],
  },
];

export const LEADERSHIP = [
  {
    role: 'Core Member & Head of Public Relations',
    organization: 'Easwari Startup Peravai 2026 — Tamil Nadu’s Largest Student Startup Summit',
    period: '2026',
    detail:
      'Led public relations, outreach strategy, and speaker/stakeholder communications as a core organizing member for Tamil Nadu’s largest student-run startup summit.',
  },
  {
    role: 'Bharatanatyam Team Member & Digital Head',
    organization: 'Laasya, Easwari Engineering College',
    period: '2024 – Present',
    detail:
      'Represented the college at cultural events and inter-collegiate competitions while balancing classical dance practice, compering, and digital storytelling.',
  },
  {
    role: 'Founder — Small Business & Campus Fest Stalls',
    organization: 'Independent Venture, Chennai',
    period: '2024 – Present',
    detail:
      'Launched a small student-led business, set up and managed product stalls at college fests, and learned pricing, customer discovery, and operations firsthand.',
  },
  {
    role: 'Alumni Connect Ambassador',
    organization: 'Dept. of Computer Science, Easwari Engineering College',
    period: '2025 – 2026',
    detail:
      'Facilitated communication between students, alumni, and the department; assisted in organizing and compering alumni interaction sessions.',
  },
  {
    role: 'Rotaract Club Member',
    organization: 'Easwari Engineering College',
    period: '2024 – 2025',
    detail:
      'Volunteered in beach clean-up drives and Aram 24 social welfare activities; helped organize community outreach programs.',
  },
];

export const ABOUT_FACETS = [
  {
    title: 'Software & AI Engineering',
    detail:
      'B.E. CSE undergraduate (CGPA 8.79), Oracle Java SE 17 certified, 500+ DSA problems solved, and internships in backend systems and Vision AI security.',
  },
  {
    title: 'Easwari Startup Peravai 2026',
    detail:
      'Core Member and Head of Public Relations for Tamil Nadu’s Largest Student Startup Summit, driving outreach, partner communication, and summit visibility.',
  },
  {
    title: 'Small Business & Fest Stalls',
    detail:
      'Started an independent small business and ran live stalls during college fests—learning customer conversations, merchandising, and unit economics in real time.',
  },
  {
    title: 'Bharatanatyam & Stage Compering',
    detail:
      'Pursuing a BFA in Bharatanatyam alongside engineering, serving as Digital Head for Laasya, and compering live college and cultural stages.',
  },
  {
    title: 'Painting & Digital Art',
    detail:
      'Expressing visual ideas through traditional painting and digital illustration, sharpening color sense, composition, and interface design.',
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: 'ms-startuptn',
    kind: 'Industry Experience',
    title: 'Intern',
    organization: 'StartupTN',
    period: 'Jul 2026 – Aug 2026',
    locationOrTag: 'Startup Ecosystem',
    summary:
      'Supported the planning, coordination, and delivery of statewide startup programs through structured project tracking, stakeholder management, and data-driven reporting.',
    highlights: [
      'Coordinated cross-functional teams and external stakeholders to align program scope, timelines, and deliverables across statewide startup initiatives.',
      'Maintained project trackers and status reports to monitor milestones, dependencies, and risks, enabling timely execution and escalation of blockers.',
      'Conducted market and ecosystem research, then consolidated findings into structured datasets and briefs to inform program planning and decision-making.',
      'Managed data collection, cleaning, and documentation for program records, improving accuracy and accessibility for the team.',
      'Supported end-to-end event execution, including logistics planning, vendor and participant coordination, and post-event reporting and feedback analysis.',
    ],
  },
  {
    id: 'ms-madello',
    kind: 'Industry Experience',
    title: 'AI Security Intern',
    organization: 'Madello Global Consulting',
    period: 'May 2026 – Jun 2026',
    locationOrTag: 'Vision AI Security',
    summary:
      'Researched adversarial threats and defense strategies for Vision AI pipelines, focusing on model robustness, vulnerability assessment, and mitigation design.',
    highlights: [
      'Investigated adversarial attack classes against computer vision models, including evasion, perturbation-based, and patch-based attacks, to assess risk exposure in production-style pipelines.',
      'Analyzed vulnerabilities across image and video processing stages (preprocessing, inference, and post-processing) and mapped attack vectors to potential failure modes.',
      'Evaluated mitigation techniques such as adversarial training, input sanitization, and ensemble defenses to improve model robustness and reliability.',
      'Benchmarked model behavior under perturbed inputs using robustness metrics (e.g., accuracy degradation, attack success rate) and documented findings in structured technical reports.',
      'Synthesized research into threat models and recommendations for securing Vision AI deployments.',
    ],
  },
  {
    id: 'ms-tawny',
    kind: 'Industry Experience',
    title: 'Software Development Intern',
    organization: 'SV Tawny Infotech Pvt. Ltd.',
    period: 'Dec 2025 – Jan 2026',
    locationOrTag: 'Backend Engineering',
    summary:
      'Engineered server-side backend modules, relational SQL schemas, and authenticated REST APIs.',
    highlights: [
      'Developed backend modules and server-side logic that interact with databases and external services.',
      'Designed and managed SQL relational databases for efficient data storage and retrieval.',
      'Integrated REST APIs and implemented secure authentication mechanisms.',
    ],
  },
  {
    id: 'ms-peravai',
    kind: 'Milestones',
    title: 'Core Member & Head of Public Relations',
    organization: 'Easwari Startup Peravai 2026 — Tamil Nadu’s Largest Student Startup Summit',
    period: '2026',
    locationOrTag: 'Public Relations & Summit Leadership',
    summary:
      'Led PR strategy, outreach, and founder/speaker communications for Tamil Nadu’s largest student startup summit.',
    highlights: [
      'Directed public relations, brand messaging, and statewide student outreach campaigns as a core organizing member.',
      'Connected startup founders, guest speakers, and student innovators to deliver high-engagement summit sessions.',
    ],
  },
  {
    id: 'ms-dsa-oracle',
    kind: 'Milestones',
    title: 'Oracle Java SE 17 Developer & 500+ DSA Solved',
    organization: 'Oracle Certified Professional · Problem Solving Milestone',
    period: '2025 – 2026',
    locationOrTag: 'Core CS & Certification',
    summary:
      'Earned Oracle Java SE 17 Professional certification alongside solving 500+ Data Structures & Algorithms problems.',
    highlights: [
      'Certified as an Oracle Certified Professional: Java SE 17 Developer, alongside NPTEL Python for Data Science (Elite).',
      'Built strong algorithmic fluency across graphs, dynamic programming, and clean object-oriented design.',
    ],
  },
  {
    id: 'ms-alumni',
    kind: 'Milestones',
    title: 'Alumni Connect Ambassador',
    organization: 'Dept. of Computer Science, Easwari Engineering College',
    period: '2025 – 2026',
    locationOrTag: 'Departmental Leadership',
    summary:
      'Bridged students, alumni mentors, and the CSE department through interactive sessions.',
    highlights: [
      'Facilitated communication between current CSE students, alumni, and department faculty.',
      'Assisted in organizing and compering alumni interaction and career guidance sessions.',
    ],
  },
  {
    id: 'ms-laasya',
    kind: 'Milestones',
    title: 'Bharatanatyam Team Member & Digital Head',
    organization: 'Laasya, Easwari Engineering College',
    period: '2024 – Present',
    locationOrTag: 'Classical Dance & Digital Leadership',
    summary:
      'Represented the college in classical Bharatanatyam competitions while leading Laasya’s digital storytelling.',
    highlights: [
      'Performed at cultural showcases and inter-collegiate competitions alongside pursuing a BFA in Bharatanatyam.',
      'Managed digital media, visual identity, and live event compering for college cultural stages.',
    ],
  },
  {
    id: 'ms-venture',
    kind: 'Milestones',
    title: 'Small Business Founder & College Fest Stall Lead',
    organization: 'Independent Student Venture, Chennai',
    period: '2024 – Present',
    locationOrTag: 'Entrepreneurship',
    summary:
      'Started a small business and ran live stalls at college fests to learn customers, pricing, and pitching.',
    highlights: [
      'Planned inventory, curated products, and pitched directly to visitors at live campus fest stalls.',
      'Applied hands-on pricing, customer feedback, and margin management in fast-moving environments.',
    ],
  },
  {
    id: 'ms-rotaract',
    kind: 'Milestones',
    title: 'Rotaract Club Member',
    organization: 'Easwari Engineering College',
    period: '2024 – 2025',
    locationOrTag: 'Community Leadership',
    summary:
      'Volunteered in environmental clean-up drives and Aram 24 social welfare outreach.',
    highlights: [
      'Participated in coastal beach clean-up drives and Aram 24 social welfare initiatives.',
      'Helped coordinate student volunteers and community outreach logistics.',
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    label: 'Programming Languages',
    items: ['Java', 'Python', 'JavaScript', 'C (Foundational)'],
  },
  {
    label: 'Web Development',
    items: ['HTML', 'CSS', 'React.js', 'Node.js', 'REST APIs', 'ASP.NET (Basic)'],
  },
  {
    label: 'Databases & Core CS',
    items: ['SQL', 'MySQL', 'Data Structures & Algorithms', 'Object-Oriented Programming'],
  },
  {
    label: 'AI & Data Science',
    items: ['Machine Learning', 'Artificial Intelligence', 'Pandas', 'NumPy', 'Scikit-learn'],
  },
  {
    label: 'Developer Tools',
    items: ['Git', 'GitHub', 'VS Code'],
  },
  {
    label: 'Spoken Languages',
    items: ['Tamil (Native)', 'English (Professional)', 'Hindi (Beginner)', 'Dutch (Beginner)'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Oracle Certified Professional: Java SE 17 Developer',
    issuer: 'Oracle',
    meta: 'Professional',
    logoKind: 'oracle',
  },
  {
    title: 'Python for Data Science',
    issuer: 'NPTEL',
    meta: 'Elite · Apr 2025',
    logoKind: 'nptel',
  },
  {
    title: 'Management Information System',
    issuer: 'NPTEL',
    meta: 'Elite Certification',
    logoKind: 'nptel',
  },
  {
    title: 'Ethical Hacking',
    issuer: 'NPTEL',
    meta: 'Nov 2025',
    logoKind: 'nptel',
  },
  {
    title: 'Introduction to Industry 4.0 and Industrial IoT',
    issuer: 'NPTEL',
    logoKind: 'nptel',
  },
  {
    title: 'Blockchain and its Applications',
    issuer: 'NPTEL',
    logoKind: 'nptel',
  },
  {
    title: 'Introduction to Modern AI',
    issuer: 'Cisco Networking Academy',
    meta: 'Dec 2025',
    logoKind: 'cisco',
  },
  {
    title: 'Security and Connectivity Support',
    issuer: 'Cisco Networking Academy',
    meta: 'Dec 2025',
    logoKind: 'cisco',
  },
  {
    title: 'Networking Academy Learn-A-Thon 2025',
    issuer: 'Cisco',
    meta: 'Jul 2025',
    logoKind: 'cisco',
  },
  {
    title: 'Introduction to Cybersecurity',
    issuer: 'Cisco',
    meta: 'May 2025',
    logoKind: 'cisco',
  },
  {
    title: 'Cybersecurity Fundamentals',
    issuer: 'Palo Alto Networks',
    logoKind: 'paloalto',
  },
  {
    title: 'Artificial Intelligence Certification',
    issuer: 'Infosys Springboard',
    logoKind: 'infosys',
  },
];

export const PROJECT_FILES: ProjectFile[] = [
  {
    id: 'finance-tracker',
    fileCode: 'FILE-01',
    tabLabel: '01 · FinTech & AI',
    tabColor: 'marigold',
    title: 'Finance Tracker for Students',
    subtitle: 'AI-powered personal expense & habit planner',
    category: 'AI & ML',
    year: '2026',
    status: 'Completed Outline',
    summaryPoints: [
      'Developed an AI-powered finance tracker tailored to help students monitor daily expenses, manage monthly budgets, and build consistent saving habits.',
      'Implemented automated expense categorization, spending analytics visualizations, and AI-driven budget recommendations.',
    ],
    techStack: ['React.js', 'Python', 'Scikit-learn', 'SQL', 'REST APIs'],
    architectureOutline: [
      'Ingestion layer parses student expense logs and categorizes transactions into essentials, academics, and discretionary spending.',
      'Analytics module computes weekly burn rates and flags recurring micro-leaks against monthly savings targets.',
      'Recommendation engine surfaces actionable weekly adjustments tailored to student cash-flow cycles.',
    ],
    elaborationNotes:
      'Outline slot ready to expand: add live deployment URL, accuracy metrics for expense classification, and screenshots of the analytics view.',
    githubUrl: 'https://github.com/layams11',
    previewKind: 'finance',
  },
  {
    id: 'chaat-bazaar',
    fileCode: 'FILE-02',
    tabLabel: '02 · Multilingual Web',
    tabColor: 'terracotta',
    title: 'ChaatBazaar',
    subtitle: 'E-Commerce platform for street vendors',
    category: 'Full-Stack',
    year: '2026',
    status: 'Completed Outline',
    summaryPoints: [
      'Built a multilingual e-commerce platform enabling local street vendors to procure wholesale goods affordably directly from home.',
      'Designed a high-clarity, accessible interface with multi-language switching to simplify bulk ordering for neighborhood businesses.',
    ],
    techStack: ['React.js', 'Node.js', 'MySQL', 'HTML / CSS', 'REST APIs'],
    architectureOutline: [
      'Multilingual storefront adapts product catalogs, unit pricing, and checkout instructions across regional languages.',
      'Wholesale order workflow supports bulk pack tiers, supplier price comparisons, and low-bandwidth mobile layouts.',
      'Relational database schema tracks vendor accounts, supplier inventory, and recurring morning procurement lists.',
    ],
    elaborationNotes:
      'Outline slot ready to expand: add supported languages list, vendor usability test notes, and repository link.',
    githubUrl: 'https://github.com/layams11',
    previewKind: 'chaatbazaar',
  },
  {
    id: 'digital-closet',
    fileCode: 'FILE-03',
    tabLabel: '03 · Vision AI',
    tabColor: 'sage',
    title: 'Digital Closet',
    subtitle: 'AI outfit generator & wardrobe organizer',
    category: 'AI & ML',
    year: '2025',
    status: 'Completed Outline',
    summaryPoints: [
      'Developed an AI-powered digital wardrobe that automatically categorizes and organizes clothing items from uploaded garment images.',
      'Implemented an outfit recommendation engine that generates balanced daily combinations from the user’s existing wardrobe.',
    ],
    techStack: ['Python', 'Machine Learning', 'NumPy', 'Pandas', 'React.js'],
    architectureOutline: [
      'Image preprocessing and classification pipeline tags garment type, dominant color palette, and formality level.',
      'Compatibility matrix pairs tops, bottoms, and outerwear based on color harmony and occasion context.',
      'Closet inventory dashboard lets users filter owned pieces and save favorite outfit pairings.',
    ],
    elaborationNotes:
      'Outline slot ready to expand: add model architecture details, sample garment dataset notes, and before/after outfit previews.',
    githubUrl: 'https://github.com/layams11',
    previewKind: 'closet',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'adversarial-robustness-in-vision-ai',
    title: 'What Breaks Vision AI Pipelines: Notes from Studying Adversarial Threats',
    excerpt:
      'Field notes from a student researcher on how tiny input perturbations distort image and video inference, and which defensive layers are worth testing.',
    category: 'AI & Security',
    publishedAt: 'November 2026',
    readTime: '7 min read',
    status: 'Full Essay',
    outlineSections: [
      {
        heading: 'Introduction',
        body: 'When I started my AI Security internship at Madello Global Consulting, I assumed the interesting part of attacking a vision model would be the model itself: the weights, the architecture, the clever math. I was wrong. The more time I spent tracing how an image actually travels through a production system, the more I realized that the model is only one stop on a much longer road, and many of the cracks are in the parts nobody writes papers about.\n\nThese are my notes so far. I’m still learning, and I’ll flag where I’m confident and where I’m still poking around.',
      },
      {
        heading: '1. Why Vision Pipelines Are Fragile in Production',
        body: 'The thing that hooked me first was how small the changes can be. A perturbation that is invisible to a human eye, a few pixels nudged by a tiny amount, can push an image across a decision boundary. This idea goes back to early work on adversarial examples (Szegedy et al.) and the fast gradient sign method (Goodfellow et al.), and it still surprises me every time I see it demonstrated.\n\nWhat the internship added was a production perspective. Looking closely at image and video preprocessing showed me that subtle pixel-level shifts can slip past confidence thresholds before a downstream classifier even gets a fair chance to notice something is off. A confidence score feels like a safety net, but an attacker who understands the pipeline can craft inputs that land comfortably above the threshold while being wrong.\n\nTwo fragilities stood out.',
        subsections: [
          {
            heading: 'Input normalization mismatches',
            body: 'This one sounds boring, which is exactly why it’s dangerous. Models are trained with a specific preprocessing recipe: a certain color order, a certain mean and standard deviation, a certain resize method. Then, at inference time, a different team or a different library does it slightly differently.\n\nSome examples I’ve seen discussed or run into while reading and experimenting:',
            points: [
              'RGB versus BGR channel order (OpenCV and PIL disagree by default).',
              'Different interpolation methods when resizing, such as bilinear, bicubic or nearest neighbor, which are not interchangeable.',
              'Normalizing to 0–1 in training but 0–255 in serving, or the reverse.',
              'Lossy compression applied somewhere in the path that the training data never saw.',
            ],
          },
          {
            heading: 'Why mismatches widen the attack window',
            body: 'None of these is an attack by itself. But each one quietly moves the model away from the distribution it was trained on, which shrinks its safety margin. An adversary doesn’t have to break the model if the pipeline has already pushed it close to the edge. And if the attacker can learn the exact preprocessing steps, they can craft a perturbation that survives them, or one that only becomes harmful after them.',
          },
          {
            heading: 'Temporal frame-drop exploits in video',
            body: 'Video adds a whole extra dimension. Most real systems do not run the model on every single frame. They sample, skip, or batch frames to keep up with a continuous stream. That creates a timing surface.\n\nIf an attacker can infer, or guess, which frames get analyzed, they can concentrate a perturbation there, or place malicious content in the frames that get dropped. Even without a deliberate attack, a system that smooths predictions over time can be nudged by a short burst of manipulated frames. I find this fascinating because the vulnerability is not in the pixels at all. It lives in the schedule.',
          },
        ],
      },
      {
        heading: '2. Mapping Practical Attack Surfaces',
        body: 'The biggest shift in my thinking was this: stop treating the neural network as an isolated black box. Threat modeling works much better when you trace the whole pipeline and ask, at each stage, what an attacker could influence and what they could observe.\n\nHere is the map I’ve been sketching.',
        points: [
          'Ingestion. Where does the image or video come from? User uploads, camera feeds, third-party URLs? Every source has a different level of trust. File format parsing, metadata, and container quirks all live here, and so does the question of whether an attacker can submit inputs repeatedly to probe the system.',
          'Resizing and preprocessing. This is the stage I find most underrated. Downscaling is a many-to-one operation, which means information is thrown away, and an attacker can exploit what is thrown away. Research on image-scaling attacks has shown that an image can be crafted so that it looks like one thing at full size and a completely different thing after being downscaled by a specific library. The human reviewer sees a harmless picture. The model sees something else.',
          'Feature extraction (the model). This is the classic adversarial-example territory: white-box attacks with gradient access, black-box attacks that estimate gradients through queries, and transfer attacks where a perturbation crafted on one model also fools another.',
          'API response. Easy to overlook, but what the system returns matters. Returning full confidence scores or top-k probabilities hands an attacker a signal to optimize against. A more minimal response, such as a label only, makes query-based attacks harder, though not impossible.',
        ],
        storyNote: {
          label: 'Research Shift · Beyond the Black Box',
          text: 'Writing it out like this changed how I read system diagrams. Every arrow between boxes is a place where something can be altered, dropped, or leaked.',
        },
      },
      {
        heading: '3. Mitigation Directions Worth Testing',
        body: 'I want to be upfront: there is no silver bullet here. The history of this field includes many defenses that looked strong and were later broken by adaptive attackers, especially ones that relied on hiding gradients (this is the "obfuscated gradients" story). So I’m treating the following as layers to test, not guarantees.',
        subsections: [
          {
            heading: 'Input sanitization',
            body: 'The idea is to clean or transform inputs before the model sees them: re-encoding with JPEG compression, reducing color bit depth, smoothing or median filtering, or randomly resizing and padding. These are cheap and easy to bolt onto an existing pipeline, which is their big appeal.\n\nThe catch is that an attacker who knows about the transformation can often craft a perturbation that survives it. Sanitization is best thought of as raising the cost of an attack, not closing the door. It also has a side benefit I like: enforcing one canonical preprocessing path helps fix the normalization mismatches from section 1.',
          },
          {
            heading: 'Randomized smoothing',
            body: 'This is the one I find most intellectually satisfying. Instead of asking the model for a single prediction, you add random noise to the input many times, collect the predictions, and take a majority vote. Under certain conditions this gives a provable guarantee: within a certain radius of perturbation, the smoothed classifier’s answer will not change.\n\nThe trade-offs are real. Running many noisy copies of every input costs latency and compute. The base model also has to be trained to tolerate noise, which usually costs some clean accuracy. And the guarantees are strongest for L2-style perturbations, so they don’t automatically cover every threat I care about, such as scaling tricks or patch attacks.',
          },
          {
            heading: 'Adversarial training',
            body: 'Here the model is trained on adversarial examples generated during training, so it learns to resist them. Of the empirical defenses, this has held up best over time. It is also expensive: generating attacks inside the training loop makes training much slower, and robust models often give up some accuracy on clean, ordinary images. There is also a generalization problem, since a model hardened against one kind of perturbation may not be robust to a different one.',
          },
          {
            heading: 'The trade-off I keep coming back to',
            body: 'Every defense I’ve studied sits somewhere on a triangle of robustness, accuracy, and latency. Here is how I currently understand it:',
          },
        ],
        table: {
          headers: ['Defense', 'Main benefit', 'Main cost'],
          rows: [
            [
              'Input sanitization',
              'Cheap, easy to deploy, standardizes preprocessing',
              'Weak against adaptive attackers',
            ],
            [
              'Randomized smoothing',
              'Provable robustness guarantees',
              'Inference latency and some clean accuracy',
            ],
            [
              'Adversarial training',
              'Strongest empirical robustness',
              'Training cost and clean-accuracy drop',
            ],
          ],
        },
        storyNote: {
          label: 'Deployment Context',
          text: 'In a real-time video system, a 10x inference cost may simply be unacceptable. In a medical or security screening setting, it may be a price worth paying. The "right" defense depends entirely on the deployment, which is why I think threat modeling has to come first.',
        },
      },
      {
        heading: 'What I Want to Test Next',
        body: 'These are the experiments on my list:',
        points: [
          'Preprocessing audit. Deliberately introduce RGB/BGR and interpolation mismatches into a test pipeline and measure how much the model’s accuracy and confidence margins degrade.',
          'Frame-sampling probes. Check how sensitive a video pipeline’s output is to which frames are sampled, and whether predictable sampling can be exploited.',
          'Layered defense comparison. Stack sanitization with a smoothed or adversarially trained model and measure latency against robust accuracy under adaptive attacks, not just fixed ones.',
          'Minimal API responses. Test whether withholding confidence scores meaningfully slows down query-based attacks.',
        ],
      },
      {
        heading: 'Closing Thoughts',
        body: 'What I’ve taken away so far is a change in mindset. Vision AI security is not only about clever perturbations against a model. It is about every assumption a pipeline makes between the camera and the final response, and about whether those assumptions hold when someone is actively trying to break them.\n\nThere is a lot I still don’t know, and I’d genuinely love to hear from people working on this in production, especially on how you balance latency and robustness. If you’ve seen a preprocessing bug that turned into a security problem, tell me. Those stories are teaching me more than any paper.\n\nMore notes as I run these experiments.',
      },
    ],
  },
  {
    id: 'post-2',
    slug: '500-dsa-problems-pattern-playbook',
    title: 'One Stack, Many Problems: What 500 DSA Questions Taught Me About Spotting Patterns',
    excerpt:
      'How the monotonic stack taught me to stop memorizing solutions and start recognizing the one thing that stays true.',
    category: 'Systems & DSA',
    publishedAt: 'October 2026',
    readTime: '5 min read',
    status: 'Full Essay',
    outlineSections: [
      {
        heading: 'Hitting the Wall Around Problem 200',
        body: 'Around problem 200, I hit an uncomfortable wall. I could re-solve a problem I’d seen before in ten minutes, but a lightly reworded version left me staring at the screen. My solved count was rising. My skill wasn’t.\n\nThe pattern that finally broke that wall was the monotonic stack. Not because it’s the hardest idea in DSA, but because it showed me exactly what the difference is between remembering a solution and understanding why it works.',
      },
      {
        heading: 'The Problem I Kept Re-Learning',
        body: 'Take "Daily Temperatures": for each day, how many days until a warmer one? The brute force checks every later day, which is O(n²). I had memorized the stack answer, but I couldn’t explain it, so "Next Greater Element" and "Largest Rectangle in Histogram" felt like completely new problems.',
      },
      {
        heading: 'The One Rule That Explains It',
        body: 'The stack holds days still waiting for a warmer day, and it always stays in decreasing order of temperature. When a new day arrives that is warmer than the top of the stack, the order would break. So we pop, and each popped day has just found its answer: the current day.',
        codeBlock: {
          language: 'java',
          label: 'DailyTemperatures.java',
          code: `import java.util.*;

public class DailyTemperatures {
    public static int[] dailyTemperatures(int[] temps) {
        int[] answer = new int[temps.length];
        Deque<Integer> stack = new ArrayDeque<>(); // indices; their temps stay decreasing

        for (int i = 0; i < temps.length; i++) {
            while (!stack.isEmpty() && temps[stack.peek()] < temps[i]) {
                int j = stack.pop();
                answer[j] = i - j; // day j just found its warmer day
            }
            stack.push(i);
        }
        return answer;
    }

    public static void main(String[] args) {
        int[] temps = {73, 74, 75, 71, 69, 72, 76, 73};
        System.out.println(Arrays.toString(dailyTemperatures(temps)));
        // [1, 1, 4, 2, 1, 1, 0, 0]
    }
}`,
        },
        storyNote: {
          label: 'Complexity Check',
          text: 'The cost argument is the part I used to skip. Every index is pushed once and popped at most once, so the nested loop is still O(n) overall.',
        },
      },
      {
        heading: 'Same Idea, New Costume',
        body: 'Once I named that rule, "popping means an answer was found" became the lens. The problems I’d filed separately started to line up:',
        table: {
          headers: ['Problem', 'Stack order', 'What a pop tells you'],
          rows: [
            [
              'Daily Temperatures',
              'Decreasing temperatures',
              'The popped day just found its next warmer day',
            ],
            [
              'Next Greater Element',
              'Decreasing values',
              'The popped value just found its next greater value',
            ],
            [
              'Largest Rectangle in Histogram',
              'Increasing heights',
              'The popped bar just found its right boundary; its left boundary is the new top',
            ],
            [
              'Sliding Window Maximum (deque)',
              'Decreasing values, expired ones dropped from the front',
              'The front is always the current window’s maximum',
            ],
          ],
        },
        storyNote: {
          label: 'Pattern Lens',
          text: 'Four problems, one idea. That is what "patterns that stick" actually means to me: not a bigger bag of solutions, but fewer ideas that cover more ground.',
        },
      },
      {
        heading: 'The Habit That Made It Stick',
        body: 'After every problem, I write one line: "The rule that stays true here is ___." If I can’t finish the sentence, I haven’t solved the problem, I’ve just gotten it accepted.\n\nThe same question carried into my software development internship. When I designed SQL queries, REST endpoints, and caching strategies, asking "what stays true here, and what does it cost?" kept me honest about complexity budgets and data structure trade-offs.\n\nSo if you’re stuck at problem 200, don’t chase the next hundred. Pick one pattern, find the rule that stays true, and see how many of your old problems turn out to be the same problem.',
      },
    ],
  },
  {
    id: 'post-3',
    slug: 'counting-backward-from-sam',
    title: 'Counting Backward from Sam',
    excerpt:
      'How a Bharatanatyam ending and a recursive function taught me the same lesson.',
    category: 'Art & Code',
    publishedAt: 'November 2026',
    readTime: '5 min read',
    status: 'Full Essay',
    outlineSections: [
      {
        heading: 'In the Wings',
        body: 'Before a showcase, there is a moment in the wings when everything goes quiet. My ghungroos are tied, the lights are set, and I am not thinking about the opening step. I am silently counting the ending.\n\nThat ending is a korvai. It is a closing rhythmic sequence in which one phrase is performed three times, with small pauses between the repetitions. The last syllable has to land exactly on Sam, the first beat of the next cycle. Not close to it. On it.',
      },
      {
        heading: 'The Arithmetic Behind the Beauty',
        body: 'I study Bharatanatyam at Annamalai University alongside Computer Science at Easwari Engineering College, and I have come to see that a korvai is arithmetic wearing a costume.\n\nIn Adi Tala, one cycle is eight beats. Divide each beat into four small units and the cycle holds 32. If a korvai starts at unit start, uses a phrase of length p and a pause of length g, the rule for a clean landing is simple: (start + 3p + 2g) mod 32 must equal 0.\n\nTry it with a start at 10, a phrase of 6 and a pause of 2. The sequence runs 22 units, and 10 + 22 = 32. It lands on Sam. Make the pause 3 instead and it ends at 34, two units late. The audience may not know what went wrong, but they feel that the ending did not close.',
        diagram: 'korvai-tree',
      },
      {
        heading: 'The Same Feeling at My Desk',
        body: 'Every computer science student knows the other version of this feeling: a recursive function that looks right in the middle and still returns the wrong answer.\n\nOften the culprit is the base case, the point where the recursion is supposed to stop. It is off by one, and nothing fails inside the calls. Each step looks reasonable. The error only shows when the final value is compared with what it should have been.\n\nHere is the korvai as a recursive function:',
        codeBlock: {
          language: 'python',
          label: 'korvai_place.py',
          code: `def place(pos, reps, phrase, gap):
    if reps == 0:              # base case: nothing left to place
        return pos
    pos += phrase
    if reps > 1:               # no pause after the last repetition
        pos += gap
    return place(pos, reps - 1, phrase, gap)

end = place(10, 3, 6, 2)       # 10 + (6+2) + (6+2) + 6 = 32
assert end % 32 == 0           # lands on Sam`,
        },
        storyNote: {
          label: 'Boundary Bug',
          text: 'If the last repetition wrongly adds a pause, every call still runs without complaint. Only the final check against Sam reveals the mistake.',
        },
        diagram: 'tala-stack',
      },
      {
        heading: 'Three Habits I Now Use in Both Places',
        body: 'Decide the ending first, check boundaries early, and reason backward from where the state must resolve:',
        points: [
          'Decide the ending first. In dance, that is Sam. In code, that is the base case and what it must guarantee.',
          'Check the boundary before the body. Off-by-one errors live at the edges.',
          'Count backward from the result. A dancer works back from Sam to find where a phrase must begin. The same trick often exposes a faulty recursion faster than tracing forward.',
        ],
        storyNote: {
          label: 'Shared Discipline',
          text: 'The analogy has limits, since a korvai does not call itself. But the discipline is shared. Every earlier step has to agree with an exact landing.',
        },
      },
      {
        heading: 'Back to the Wings',
        body: 'When I stand in the wings now, I still count the korvai in my head. And when I sit down to debug, I ask the same quiet question: where does this have to land?\n\nThe stage and the screen are very different rooms. But in both, the best feeling is the same. Everything resolves, right on the beat.',
      },
    ],
  },
];
