window.siteData = {
  page: {
    language: "en",
    title: "Junhwan Heo",
    description: "Academic CV of Junhwan Heo, an incoming M.S. student at KAIST AI researching computer vision and multimodal AI.",
  },
  profile: {
    eyebrow: "",
    name: "Junhwan Heo",
    role: "Incoming M.S. Student",
    bio: "",
    location: "Seoul, Republic of Korea",
    affiliation: "KAIST AI",
    email: "junhwan26@korea.ac.kr",
    photo: "IMG_4909.JPG",
    photoWidth: 413,
    photoHeight: 531,
    photoAlt: "Portrait of Junhwan Heo",
    initials: "JH",
    primaryLinks: [
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/junhwan-heo-970024367/",
        style: "secondary",
        icon: "linkedin",
      },
      {
        label: "GitHub",
        href: "https://github.com/junhwan26",
        style: "secondary",
        icon: "github",
      },
      {
        label: "Homepage",
        href: "https://junhwan26.tistory.com/",
        style: "secondary",
        icon: "home",
      },
    ],
    socialLinks: [],
  },
  intro: {
    headline: "",
    paragraphs: [
      [
        "I am an incoming M.S. student at KAIST AI, starting in February 2027, and currently a research intern there, advised by ",
        {
          label: "Seungryong Kim",
          href: "https://cvlab.kaist.ac.kr/",
          accessibleLabel: "Seungryong Kim at CVLAB",
        },
        ". I received my B.S. in Data Science from Korea University in August 2026. My research explores how computer vision and multimodal AI can work together to understand visual scenes more effectively. I currently focus on referring video object segmentation and multimodal reasoning, aiming to build reliable methods for real-world settings.",
      ],
    ],
    focusItems: [],
  },
  education: [
    {
      title: "KAIST",
      institution: "M.S. Program, KAIST AI",
      period: "Starting Feb 2027",
    },
    {
      title: "Korea University",
      logo: "Ku.svg",
      logoWidth: 200,
      logoHeight: 269,
      logoAlt: "Korea University logo",
      logoVariant: "ku",
      institution: "B.S. in Data Science",
      period: "Mar 2021 - Aug 2026",
    },
    {
      title: "Gwangju Science Academy for the Gifted",
      logo: "gsa.png",
      logoWidth: 332,
      logoHeight: 316,
      logoAlt: "Gwangju Science Academy for the Gifted logo",
      logoVariant: "gsa",
      institution: "High School Diploma",
      period: "Mar 2018 - Feb 2021",
    },
  ],
  experience: [
    {
      title: "Undergraduate Research Intern (KAIRI)",
      organizationPrefix: "",
      organizationLinkLabel: "CVLAB",
      organizationLinkUrl: "https://cvlab.kaist.ac.kr/",
      organizationSuffix: ", KAIST AI · Advisor: Professor Seungryong Kim",
      period: "Jun 2026 - Present",
      tags: ["Computer Vision", "RVOS", "Multimodal AI"],
    },
    {
      title: "Undergraduate Research Intern",
      organizationPrefix: "",
      organizationLinkLabel: "Universal Transfer Learning LAB",
      organizationLinkUrl: "https://utl.korea.ac.kr/",
      organizationSuffix: ", Korea University · Advisor: Professor Donghyun Kim",
      period: "Jun 2025 - Dec 2025",
      tags: ["Scene Graph Generation", "VLM/LLM", "Data Quality"],
    },
  ],
  publications: [
    {
      title: "PLAYGROUND: Progressive Layout Generation with Render-Grounded Planning",
      authors: "Jaeho Lee, Junhwan Heo, Junghyun Park, WonJun Moon, Eunju Yang, Seungho Jang, Seongchan Kim, Seungryong Kim",
      venue: "ICLR",
      period: "2027",
      links: [
        {
          label: "arXiv",
          href: "https://arxiv.org/abs/2610.18865",
        },
        {
          label: "Project Page",
          href: "https://cvlab-kaist.github.io/PlayGround/",
        },
      ],
    },
    {
      title: "AgentRVOS: Reasoning Over Object Tracks for Zero-Shot Referring Video Object Segmentation",
      authors: "Woojeong Jin*, Jaeho Lee*, Heeseong Shin, Seungho Jang, Junhwan Heo, Seungryong Kim",
      venue: "arXiv",
      period: "2026",
      links: [
        {
          label: "arXiv",
          href: "https://arxiv.org/abs/2603.23489",
        },
      ],
    },
  ],
  projects: [
    {
      title: "Hierarchy-Constrained Product Text Classification",
      subtitle: "DATA304 Final Project Competition",
      accentLabel: "1st Rank",
      period: "2025",
      description: "Built a fully unsupervised, hierarchy-constrained product categorization pipeline over a 531-node taxonomy.",
      tags: ["Python", "PyTorch", "Sentence-Transformers"],
      links: [
        {
          label: "Report",
          href: "https://github.com/junhwan26/20252R0136DATA30400/blob/main/2021320323_final.pdf",
        },
        {
          label: "GitHub",
          href: "https://github.com/junhwan26/20252R0136DATA30400",
        },
      ],
    },
    {
      title: "Lookback Lens and LAG Integration",
      subtitle: "",
      period: "2025",
      description: "Designed a RELF decoding framework combining retrieval-augmented generation and Lookback Lens to control factuality in small language models.",
      tags: ["Python", "Transformers", "FAISS", "LangChain"],
      links: [
        {
          label: "Report",
          href: "https://github.com/junhwan26/junhwan26/blob/main/COSE461_Project_Final_Report__2025_.pdf",
        },
      ],
    },
    {
      title: "Lecture Review Clustering",
      subtitle: "",
      period: "2022",
      description: "Collected and clustered university lecture reviews from KLUE based on content similarity and sentiment patterns.",
      tags: ["Python", "scikit-learn", "BeautifulSoup"],
    },
    {
      title: "Public Mask Inventory Mobile App",
      subtitle: "",
      period: "2020",
      image: "img.png",
      imageWidth: 721,
      imageHeight: 1439,
      imageAlt: "MaskApp map screen",
      imageStyle: "phone",
      imagePosition: "center top",
      resourceAccentLabel: "1K+ Downloads",
      description: "Developed a Kotlin Android app visualizing nearby mask stock levels from public APIs.",
      tags: ["Kotlin", "Android", "REST API"],
      links: [
        {
          label: "GitHub",
          href: "https://github.com/junhwan26/MaskApp",
        },
      ],
    },
    {
      title: "Deep Learning-based Missing Value Imputation for Air Quality Data",
      subtitle: "",
      period: "2019",
      description: "Conducted advanced research on missing-value imputation for air-quality and meteorological datasets to improve environmental monitoring reliability.",
      tags: ["Python", "PyTorch", "scikit-learn"],
    },
  ],
  otherExperience: [
    {
      title: "Military Service, Republic of Korea Air Force, 17th Fighter Wing",
      logo: "17wing.svg",
      logoWidth: 500,
      logoHeight: 500,
      logoAlt: "Republic of Korea Air Force 17th Fighter Wing insignia",
      logoVariant: "17wing",
      subtitle: "Information Systems Specialist",
      period: "Apr 2023 - Jan 2025",
    },
  ],
  skills: [
    {
      title: "Languages",
      description: "Python, C++, C, SQL, R, Kotlin",
    },
    {
      title: "ML / DL",
      description: "PyTorch, TensorFlow",
    },
    {
      title: "Certifications",
      description: "SQL Developer (SQLD), Craftsman Programming",
    },
  ],
  contact: {
    text: "",
    emailLabel: "",
    emailHref: "",
  },
};
