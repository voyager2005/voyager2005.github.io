export const profile = {
  name: 'Akshat G',
  location: 'Bengaluru, India',
  photo: './images/profile.jpeg',
  cv: './Akshat_G_CV.pdf',
}

// Icon links under the photo. Icons use Font Awesome 6 classes.
export const socialLinks = [
  { label: 'Email', href: 'mailto:akshat.gururaj@gmail.com', icon: 'fas fa-envelope' },
  {
    label: 'Scholar',
    href: 'https://scholar.google.com/citations?user=afBmyAwAAAAJ&hl=en',
    icon: 'fas fa-graduation-cap',
  },
  { label: 'CV (Detailed)', href: './Akshat_G_CV.pdf', icon: 'fas fa-file-lines' },
  { label: 'Resume (1-Page)', href: './resume.html', icon: 'fas fa-file-lines' },
  { label: 'GitHub', href: 'https://github.com/voyager2005', icon: 'fab fa-github' },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/akshat-gururaj/',
    icon: 'fab fa-linkedin',
  },
]

export const bio = [
  'I am currently a Machine Learning Intern at <a href="https://hyperverge.co/" target="_blank" rel="noopener noreferrer">HyperVerge</a>, and a Computer Science (Honors) student at <a href="https://www.manipal.edu/mu/campuses/mahe-bengaluru/academics/institution-list/mit-blr.html" target="_blank" rel="noopener noreferrer">Manipal Institute of Technology</a> specializing in AI with a Minor in AI for Healthcare.',
  'Previously, I was a Machine Learning Research Intern at <a href="https://www.shell.in" target="_blank" rel="noopener noreferrer">Shell R&amp;D</a> working on hierarchical vision models (HiME), and co-founded an AI MedTech startup. More details on my <a href="/experience.html" data-nav="experience">industry experience</a>.',
  'My research interests focus on computer vision and data-efficient, data-centric machine learning—specifically representation pretraining (DDPMs), semi-supervised segmentation, and structural constraints in vision models.',
]

export const experience = [
  {
    role: 'Machine Learning Intern',
    org: 'HyperVerge',
    logo: './images/experience/hyperverge.webp',
    invertInDark: true,
    location: 'Bengaluru, India',
    period: 'Dec 2026 – Present',
    points: [],
  },
  {
    role: 'Machine Learning Research Intern',
    org: 'Shell India Markets Private Limited',
    logo: './images/experience/shell.png',
    location: 'Bengaluru, India',
    period: 'Jul 2026 – Aug 2026',
    points: [
      'Supervised by Vishal Ahuja under the Multiphysics AI and Product Innovation group.',
      'Developed HiME (Hierarchical Multi-label Estimator), a novel architecture for classifying hierarchical defect categories in industrial gears for Lubricants Americas, achieving 91% accuracy across defect levels with 100% logical consistency.',
      'Architected a multi-model inference pipeline coordinating specialized vision backbones (ConvNeXt, DeepLabV3, ResNet-50) to corroborate and contextualize defect diagnostics.',
      'Deployed a client-side application converting model outputs into structured reports via a fine-tuned language model with human-in-the-loop validation, cutting report generation from days to approximately one hour.',
    ],
  },
  {
    role: 'Co-founder & Founding Machine Learning Engineer',
    org: 'Sensera',
    logo: './images/experience/sensera.png',
    location: 'Bengaluru, India',
    period: 'Jan 2026 – Jun 2026',
    codeUrl: 'https://github.com/voyager2005',
    doiUrl: 'https://doi.org/10.5281/zenodo.22013978',
    points: [
      'Built a patient-owned Personal Health Record (PHR) platform supporting medication tracking, vitals, and document management for 50+ daily active users; open-sourced on exit.',
      'Architected an async document-processing pipeline decoupling OCR and NLP inference across 10 parallel GPU workers (3 s warm-start, 10 s cold-start).',
      'Implemented sub-second, user-isolated semantic search over medical records (pgvector, row-level security) and a self-hosted LLM pipeline for summarization and structured extraction.',
    ],
  },
  {
    role: 'Researcher, Lead – Computer Vision & Machine Learning',
    org: 'CEAM — Center of Excellence in Autonomous Mobility',
    logo: './images/experience/ceam.jpeg',
    location: 'Bengaluru, India',
    period: 'Aug 2025 – Present',
    codeUrl: 'https://github.com/orgs/CEAM-MITBLR/repositories',
    doiUrl: 'https://doi.org/10.5281/zenodo.22018680',
    points: [
      'Aided in establishing the perception and machine learning wing for autonomous mobility, leading a 16-member computer vision team on Project MAVERIC.',
      'Engineered real-time perception and LiDAR-camera fusion pipelines in optimized C++ (Eigen) and NumPy (56 Hz semantic segmentation, 16 FPS object detection).',
      'Researched few-shot pattern recognition, self-supervised pattern discovery in unlabeled image streams, and lightweight edge vision models; all code is open-sourced.',
    ],
  },
]

export const skills = [
  {
    tag: 'languages',
    items: 'Python, C / C++, Java, TypeScript / JavaScript, SQL, Bash',
  },
  {
    tag: 'ml & vision',
    items:
      'PyTorch, TensorFlow, HuggingFace, TensorRT, ONNX Runtime, OpenCV, Computer Vision, LLMs & RAG, Semi-Supervised & Transfer Learning',
  },
  {
    tag: 'systems & data',
    items:
      'Docker, Modal, AWS, GCP, FastAPI, PostgreSQL, pgvector, Supabase, React / React Native, ROS 2',
  },
]

export const publicationsConfig = {
  scholarUrl: 'https://scholar.google.com/citations?user=afBmyAwAAAAJ&hl=en',
}

export const publications = [
  {
    featured: true,
    title: 'Unsupervised Anatomical Feature Learning via Diffusion Models',
    thumb: './images/publications/diffusion.png',
    authors: 'Akshat G, Divyansh Gupta, Shaleen Bhatnagar, Shilpa Ankalaki, Tusar Kanti Mishra',
    venue: 'Published in IEEE Access',
    blurb:
      'DDPM pretraining on unlabeled abdominal CT scans (BTCV) learns robust anatomical priors, retaining over 80% of fully-supervised performance with only 10% of labels.',
    links: [
      { label: 'IEEE Access', href: 'https://ieeexplore.ieee.org/document/11816341' },
      { label: 'arXiv', href: 'https://doi.org/10.48550/arXiv.2608.25693' },
    ],
  },
  {
    featured: true,
    title: 'Boundary-Aware Multi-Class Annotation for Colorectal Polyp Segmentation',
    thumb: './images/publications/polyp_seg.png',
    authors: 'Akshat G, Rashmi R',
    venue: 'Under review at IEEE Access',
    blurb:
      'A data-centric preprocessing and boundary-aware annotation pipeline for colorectal polyp segmentation, achieving a Dice score of 0.9525.',
    links: [],
  },
  {
    featured: false,
    title: 'Automated Nucleus Segmentation in Histology Images: An Attention U-Net Approach',
    thumb: './images/publications/nucleus.png',
    authors: 'Akshat G, Divyansh Gupta, Tusar Kanti Mishra',
    venue: 'Accepted at Digital Health (SAGE Publications)',
    blurb:
      'Comparative analysis of deep learning architectures on the MoNuSeg dataset for nuclear segmentation in H&E-stained histopathology.',
    links: [{ label: 'arXiv', href: 'https://doi.org/10.48550/arXiv.2610.31902' }],
  },
  {
    featured: false,
    title: 'Anatomical Plausibility Distribution Filtering for GAN-Augmented Lumbar Spine MRI',
    thumb: './images/publications/synthetic_gan.svg',
    authors: 'Akshat G, Divyansh Gupta, Rashmi R',
    venue: 'Manuscript in preparation',
    blurb:
      'Teacher-Student semi-supervised framework using conditional GANs with a novel quality assessment metric to filter synthetic lumbar spine MRI slices.',
    links: [],
  },
  {
    featured: false,
    title: 'Refining Decision Boundaries in Semi-Supervised Learning',
    thumb: './images/publications/semi_supervised.png',
    authors: 'Akshat G, Rashmi R',
    venue: 'Under review at Biomedical Signal Processing and Control (Elsevier)',
    blurb:
      'Adaptive confidence-thresholding based on pixel-wise uncertainty to stabilize attention U-Net training under extreme label scarcity (50 labeled samples).',
    links: [],
  },
  {
    featured: false,
    title: 'Benchmarking U-Net Variants for Lung Segmentation in Chest X-Rays',
    thumb: './images/publications/lung_seg.png',
    authors: 'Akshat G, Divyansh Gupta, Rashmi R',
    venue: 'Presented at CVIP 2025, IIT Ropar (Springer CCIS)',
    blurb:
      'Systematic benchmark of U-Net encoder blocks for lung region segmentation in chest X-rays.',
    links: [],
  },
  {
    featured: false,
    title: 'Binary Classification of Galaxies Using Machine Learning and Deep Learning',
    thumb: './images/publications/galaxies.svg',
    authors: 'Nitya Mishra, G. Akshat, Usha Moorthy, V. E. Sathishkumar',
    venue:
      'Data Science and Exploration in Artificial Intelligence (CODE-AI 2025), Springer, 2026, pp. 88–98',
    blurb:
      'Evaluation of machine learning and deep learning architectures for galaxy morphology classification.',
    links: [
      { label: 'Springer', href: 'https://link.springer.com/chapter/10.1007/978-3-032-19318-6_9' },
    ],
  },
]

export const education = {
  school: 'Manipal Institute of Technology',
  logo: './images/education/mit_logo.jpg',
  location: 'Bengaluru, India',
  degree: 'B.Tech (Honors), Computer Science and Engineering (Artificial Intelligence)',
  minor: 'Minor: AI in Healthcare',
  period: '2023 – 2027 (Expected)',
  gpa: 'Ranked top 5% out of 981 students every year · GPA: 9.55 / 10',
  scholarship: {
    label: 'MAHE Achiever Scholarship (2023–24, 2024–25, 2025–26)',
    href: 'https://github.com/voyager2005/voyager2005.github.io/blob/main/docs/scholarship.jpg',
  },
  undergradResearch: {
    role: 'Undergraduate Researcher',
    org: 'Manipal Academy of Higher Education (MAHE)',
    period: 'May 2025 – Present',
    advisors: 'Dr. Rashmi R, Dr. Tusar Kanti Mishra',
    summary:
      'Semi-supervised segmentation, data-centric AI, diffusion models, and transfer learning.',
  },
}

export const mentors = [
  {
    name: 'Vishal Ahuja',
    org: 'Shell Research',
    url: 'https://www.linkedin.com/in/vishal-ahuja-a7090556/',
    text: 'was my supervisor and project lead at Shell. He trusted me to complete the entire project, end to end, and that trust was what motivated me. I would not have been able to work and learn at Shell, nor design and propose the HiME architecture, if not for his leeway and trust in me to lead the research.',
  },
  {
    name: 'Dr. Rashmi R',
    org: 'Manipal Institute of Technology',
    url: 'https://www.manipal.edu/mu/campuses/mahe-bengaluru/academics/institution-list/mit-blr/department-faculty/faculty-list/dr--rashmi-r.html',
    text: 'for taking me in as an undergraduate research assistant, helping me publish my first paper, and guiding me as my B.Tech Project advisor and B.Tech Honors Thesis guide.',
  },
]

export const writings = [
  {
    title: 'Deep Learning for CV (Beginner Series) - Article 1',
    description:
      'An introductory guide covering the foundational math, matrix operations, and simple network layers for Computer Vision.',
    pdfUrl: 'https://doi.org/10.5281/zenodo.22102050',
  },
  {
    title: 'Deep Learning for CV (Beginner Series) - Article 2',
    description:
      'An in-depth article exploring backpropagation, optimization techniques, and practical neural network training paradigms.',
    pdfUrl: 'https://doi.org/10.5281/zenodo.22102112',
  },
]

export const projects = [
  {
    title: 'cpp-neural-net',
    description:
      'From-scratch C++ implementations of artificial neural network architectures, forward pass, and backpropagation optimization routines.',
    githubUrl: 'https://github.com/voyager2005/cpp-neural-net',
  },
  {
    title: 'an-atom',
    description:
      'A modular, header-only C++ library containing from-scratch implementations of fundamental machine learning components and neural layers.',
    githubUrl: 'https://github.com/voyager2005/an-atom',
  },
  {
    title: 'Structure-Preserving Stain Transfer',
    description:
      'A technical implementation of Vahadane et al. structure-preserving stain transfer for digital histopathology images to reduce color variations.',
    doiUrl: 'https://doi.org/10.5281/zenodo.22092812',
  },
]
