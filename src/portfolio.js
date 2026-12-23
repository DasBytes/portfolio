/* Personal Portfolio Configuration — Pranta Das */

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";

// Splash Screen
const splashScreen = {
  enabled: false, // Instant load for crisp modern UX
  animation: splashAnimation,
  duration: 1500
};

// Summary And Greeting Section
const illustration = {
  animated: true
};

const greeting = {
  username: "Pranta Das",
  title: "Hi, I'm Pranta Das",
  roleTag: "Software & Mobile Application Developer",
  location: "Kotowali, Chattogram, Bangladesh",
  availability: "Open to Entry-Level Software & IT Roles",
  subTitle: emoji(
    "Computer Science & Engineering graduate of East Delta University (CGPA 3.68/4.00, Board of Trustees Merit Scholarship). Bringing mobile development internship experience, full-stack web & Flutter mobile projects, database engineering, and advanced Excel dashboard skills."
  ),
  highlights: [
    {label: "CGPA", value: "3.68 / 4.00"},
    {label: "Scholarship", value: "Board of Trustees Merit"},
    {label: "Internship", value: "Stamasoft Technologies"},
    {label: "Hackathon", value: "Runner-up EDU 2025"}
  ],
  resumeLink: "/Pranta_Das_CV.pdf",
  displayGreeting: true
};

// Social Media Links
const socialMediaLinks = {
  github: "https://github.com/DasBytes",
  linkedin: "https://www.linkedin.com/in/pranta-das-4a08a3298/",
  gmail: "mailto:prantadas85463@gmail.com",
  facebook: "https://www.facebook.com/pranta.das.948494",
  instagram: "https://www.instagram.com/_prantadas__/",
  display: true
};

// Skills Section
const skillsSection = {
  title: "Core Skills & Tech Stack",
  subTitle:
    "FULL-STACK WEB, CROSS-PLATFORM MOBILE, DATABASES & DATA REPORTING",
  skills: [
    emoji(
      "⚡ Build full-stack web applications with React.js, Node.js, Express.js, and JWT authentication"
    ),
    emoji(
      "⚡ Develop cross-platform mobile apps with Flutter & Dart backed by Firebase and Supabase"
    ),
    emoji(
      "⚡ Design relational & NoSQL schemas in PostgreSQL, MongoDB, Supabase, and Firebase"
    ),
    emoji(
      "⚡ Create SQL queries and Advanced Microsoft Excel dashboards (Pivot Tables, INDEX-MATCH, SUMIFS, Dual-Axis Charts)"
    )
  ],

  skillCategories: [
    {
      category: "Application Development",
      icon: "fas fa-layer-group",
      items: [
        "React.js",
        "Node.js",
        "Express.js",
        "Flutter",
        "JWT Authentication"
      ]
    },
    {
      category: "Databases",
      icon: "fas fa-database",
      items: ["PostgreSQL", "MongoDB", "Supabase", "Firebase"]
    },
    {
      category: "Data & Reporting",
      icon: "fas fa-chart-line",
      items: [
        "SQL",
        "Pivot Tables",
        "Excel Dashboards",
        "INDEX-MATCH",
        "SUMIFS & COUNTIFS",
        "Conditional Formatting",
        "Data Validation",
        "Dual-Axis Charts"
      ]
    },
    {
      category: "Programming Languages",
      icon: "fas fa-code",
      items: ["C++", "JavaScript", "Dart", "HTML", "CSS"]
    },
    {
      category: "Office Tools",
      icon: "fas fa-file-alt",
      items: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint"]
    }
  ],

  softwareSkills: [
    {
      skillName: "React.js",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "Node.js",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Flutter",
      fontAwesomeClassname: "fas fa-mobile-alt"
    },
    {
      skillName: "Dart / C++",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "SQL / Postgres",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "Firebase",
      fontAwesomeClassname: "fas fa-fire"
    },
    {
      skillName: "Excel Analytics",
      fontAwesomeClassname: "fas fa-file-excel"
    },
    {
      skillName: "HTML5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "CSS3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
    {
      skillName: "Git",
      fontAwesomeClassname: "fab fa-git-alt"
    },
    {
      skillName: "GitHub",
      fontAwesomeClassname: "fab fa-github"
    }
  ],
  display: true
};

// Education Section
const educationInfo = {
  display: true,
  schools: [
    {
      schoolName: "East Delta University, Chattogram",
      logo: require("./assets/images/East delta.png"),
      subHeader: "B.Sc. in Computer Science and Engineering",
      duration: "Sep 2022 – Dec 2026",
      desc: "CGPA: 3.68 / 4.00 — Recipient of the Board of Trustees Merit Scholarship.",
      descBullets: [
        "CGPA: 3.68 / 4.00 | Board of Trustees Merit Scholarship",
        "Relevant coursework: Data Structures, Algorithms, Database Systems, Software Engineering"
      ]
    },
    {
      schoolName: "Kazem Ali School and College",
      logo: require("./assets/images/kasc.png"),
      subHeader: "HSC, Science",
      duration: "2021",
      desc: "Higher Secondary Certificate in Science with GPA 5.00 / 5.00.",
      descBullets: ["GPA: 5.00 / 5.00 (Science)"]
    },
    {
      schoolName: "Alkaran Nur Ahmed City Corporation High School",
      logo: require("./assets/images/Alkaran school.png"),
      subHeader: "SSC, Science",
      duration: "2019",
      desc: "Secondary School Certificate in Science with GPA 4.39 / 5.00.",
      descBullets: ["GPA: 4.39 / 5.00 (Science)"]
    }
  ]
};

// Proficiency Section
const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Full-Stack Web & Mobile (React.js / Flutter / Node.js)",
      progressPercentage: "85%"
    },
    {
      Stack: "Databases & Backend (PostgreSQL / MongoDB / Supabase / Firebase)",
      progressPercentage: "80%"
    },
    {
      Stack: "Data & Reporting (SQL / Advanced Excel Dashboards)",
      progressPercentage: "85%"
    }
  ],
  displayCodersrank: false
};

// Work Experience Section
const workExperiences = {
  display: true,
  experience: [
    {
      role: "Mobile Application Development Intern",
      company: "Stamasoft Technologies",
      location: "Chattogram, Bangladesh",
      companylogo: require("./assets/images/stamasoft.png"),
      date: "Oct 2023 – Dec 2023",
      desc: "Developed mobile application features during a three-month internship in Chattogram.",
      descBullets: [
        "Developed mobile application features during a three-month internship."
      ]
    }
  ]
};

// Open Source / GitHub Profile
const openSource = {
  showGithubProfile: "true",
  display: true
};

// Projects Section
const bigProjects = {
  display: true,
  title: "Featured Projects",
  subtitle:
    "REAL-WORLD WEB, MOBILE, AI & IOT APPLICATIONS BUILT WITH MODERN STACKS",
  projects: [
    {
      image: require("./assets/images/travel.png"),
      projectName: "Tours and Travels Booking Website",
      category: "Full-Stack Web",
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT"],
      projectDesc:
        "Developed a full-stack booking platform with secure JWT authentication, tour listings, booking management, and user reviews.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/Travel-Booking-System"
        },
        {
          name: "View Website",
          url: "https://travel-booking-bd.netlify.app/home"
        }
      ]
    },
    {
      image: require("./assets/images/harvestguard.png"),
      projectName: "HarvestGuard-BD",
      category: "Mobile Apps",
      techStack: ["Flutter", "Firebase", "OpenWeather API"],
      projectDesc:
        "Designed a system to reduce post-harvest food loss through tracking, monitoring, and environmental data integration.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/harvestguard-bd"
        },
        {
          name: "View Website",
          url: "https://harvestguard-bd.netlify.app/"
        }
      ]
    },
    {
      image: require("./assets/images/social.png"),
      projectName: "Social Media Application",
      category: "Full-Stack Web",
      techStack: ["React.js", "Node.js", "Supabase", "PostgreSQL"],
      projectDesc:
        "Built posts, comments, user profiles, media sharing, and real-time updates.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/Full-stack-social-media-app"
        }
      ]
    },
    {
      image: require("./assets/images/chat.png"),
      projectName: "ChatApp",
      category: "Mobile Apps",
      techStack: ["Flutter", "Dart", "Firebase"],
      projectDesc:
        "Developed real-time messaging with group conversations and secure authentication.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/chatappFirebase"
        }
      ]
    },
    {
      image: require("./assets/images/depression.png"),
      projectName: "Banglish Depression Classifier",
      category: "AI & IoT",
      techStack: ["Python", "TensorFlow", "Keras", "scikit-learn"],
      projectDesc:
        "Three-stage NLP-based system to detect depression in Banglish social media text.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/three-stage-banglish-depression-classifier"
        }
      ]
    },
    {
      image: require("./assets/images/smarthome.png"),
      projectName: "Smart Home Automation (IoT)",
      category: "AI & IoT",
      techStack: ["Android", "Firebase", "NodeMCU", "IoT"],
      projectDesc:
        "Android-based IoT system to control fan and light using Firebase, NodeMCU, and real-time data.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/Smart-Home-Automation"
        }
      ]
    },
    {
      image: require("./assets/images/imagevault.png"),
      projectName: "My Image Vault",
      category: "Mobile Apps",
      techStack: ["Java", "Android", "Cloud Storage"],
      projectDesc:
        "Android app for secure cloud-based image storage and management built using Java.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/my-image-vault"
        }
      ]
    },
    {
      image: require("./assets/images/weather.png"),
      projectName: "Weather App",
      category: "Full-Stack Web",
      techStack: ["JavaScript", "Weather API", "HTML", "CSS"],
      projectDesc:
        "Weather forecasting app using API integration with clean and responsive UI.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/Weather-App"
        }
      ]
    },
    {
      image: require("./assets/images/doctor.png"),
      projectName: "Doctor Portfolio Website",
      category: "Full-Stack Web",
      techStack: ["HTML", "CSS", "JavaScript"],
      projectDesc:
        "A professional portfolio website designed for doctors with modern UI and responsive layout.",
      footerLink: [
        {
          name: "View Code",
          url: "https://github.com/DasBytes/doctor_portfolio"
        }
      ]
    }
  ]
};

// Achievement Section
const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "Hackathon honors, technical certifications, and academic recognition",

  achievementsCards: [
    {
      title: "Runner-up – EDU Engineering Day Hackathon 2025",
      subtitle:
        "Secured 2nd place as part of a team in a competitive university engineering hackathon.",
      image: require("./assets/images/hackathon.png"),
      imageAlt: "EDU Hackathon Award",
      footerLink: [
        {
          name: "View Details",
          url: "https://www.linkedin.com/posts/pranta-das-4a08a3298_engineeringday-world-programming-activity-7309617982551244800-fxv7?utm_source=share&utm_medium=member_desktop&rcm=ACoAAEgI4PgB_LcL49eKfRAZ4ZLMOruNj_TA4IM"
        }
      ]
    },
    {
      title: "Machine Learning with Python – IBM",
      subtitle:
        "Completed Machine Learning with Python course from IBM with hands-on experience in ML algorithms.",
      image: require("./assets/images/mlCert.png"),
      imageAlt: "IBM ML Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://www.coursera.org/account/accomplishments/verify/N9WYVEKGQPPK"
        }
      ]
    },
    {
      title: "React Native Practical Guide – Maximilian Schwarzmüller",
      subtitle:
        "Completed comprehensive React Native mobile development course conducted by Maximilian Schwarzmüller.",
      image: require("./assets/images/reactNative.png"),
      imageAlt: "React Native Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://drive.google.com/file/d/1yxWORjwa4BdI2FlcE7cDygXWYo6JIqSZ/view?usp=sharing"
        }
      ]
    },
    {
      title: "JavaScript Workshop for Absolute Beginners – Ostad",
      subtitle:
        "Completed JavaScript Workshop for Absolute Beginners conducted by Ostad.",
      image: require("./assets/images/jsWorkshop.png"),
      imageAlt: "JavaScript Workshop Certificate",
      footerLink: [
        {
          name: "View Certificate",
          url: "https://ostad.app/share/certificate/c24959-pranta-das"
        }
      ]
    }
  ],

  display: true
};

// Activities & Languages Section (from CV)
const activitiesSection = {
  display: true,
  title: "Activities & Languages",
  subtitle: "CAMPUS LEADERSHIP, VOLUNTEERING & COMMUNICATION",
  activities: [
    {
      title: "General Member",
      organization: "East Delta University Computer Club",
      period: "Aug 2023 – Present",
      icon: "fas fa-users"
    },
    {
      title: "Event Volunteer",
      organization: "EDU Programming Contest 2023 & EDU Gaming Fest 2024",
      period: "2023 – 2024",
      icon: "fas fa-hands-helping"
    },
    {
      title: "Contest Participant",
      organization: "EDU Programming Contest",
      period: "Mar 2024",
      icon: "fas fa-terminal"
    }
  ],
  languages: [
    {
      name: "Bangla",
      level: "Native"
    },
    {
      name: "English",
      level: "Professional"
    }
  ]
};

// Blogs Section
const blogSection = {
  title: "Blogs",
  subtitle:
    "With Love for Developing cool stuff, I love to write and teach others what I have learnt.",
  displayMediumBlogs: "true",
  blogs: [],
  display: false
};

// Talks Sections
const talkSection = {
  title: "TALKS",
  subtitle: emoji(
    "I LOVE TO SHARE MY LIMITED KNOWLEDGE AND GET A SPEAKER BADGE 😅"
  ),
  talks: [],
  display: false
};

// Podcast Section
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY",
  podcast: [],
  display: false
};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",
  display: true
};

const contactInfo = {
  title: emoji("Get In Touch"),
  subtitle:
    "Open to entry-level software development, mobile app, or IT roles. Feel free to reach out!",
  location: "Kotowali, Chattogram, Bangladesh",
  number: "+880 1748-953154",
  email_address: "prantadas85463@gmail.com"
};

// Twitter Section
const twitterDetails = {
  userName: "twitter",
  display: false
};

const isHireable = true;

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  activitiesSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
