import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation";
const splashScreen = {
  enabled: true,
  animation: splashAnimation,
  duration: 2000
};

const illustration = {
  animated: true
};

const greeting = {
  username: "Mohd Arbaz",
  title: "Hi all, I'm Mohd Arbaz",
  subTitle: emoji(
    "🚀 Passionate Full Stack Software Developer | 💻 Backend Specialist | 🗄️ Database Engineer ⚡ Skilled in Java, Python & MySQL | 🔗 REST API Development | 🌐 Modern Web Technologies 🛠️ Building Scalable, Secure & High-Performance Applications | 📈 Production-Ready Solutions"
  ),
  resumeLink:
    "https://drive.google.com/file/d/1ss3N-vDYpGT8pkBtn3OiF6x1pcFXyAYf/view?usp=sharing",
  displayGreeting: true
};

const socialMediaLinks = {
  github: "https://github.com/Arbazkhan8957",
  linkedin: "https://www.linkedin.com/in/arbaz-khan-130255216/",
  gmail: "arbazkhan777030@gmail.com",
  instagram: "https://www.instagram.com/khanarbaz8957/",
  facebook: "https://www.facebook.com/share/1CozAcQLbJ/",
  twitter: "https://x.com/ArbazKhan198141",

  display: true
};

const skillsSection = {
  title: "What I Do 🚀",
  subTitle:
    "FULL STACK DEVELOPER 💻 | Crafting Scalable, High-Performance & User-Centric Digital Experiences",

  skills: [
    emoji(
      "⚡ Design & develop highly interactive, responsive and pixel-perfect Frontend UIs using modern frameworks"
    ),
    emoji(
      "⚡ Build robust, scalable Backend systems with secure APIs, authentication & optimized database architecture"
    ),
    emoji(
      "⚡ Develop Progressive Web Applications (PWA) & Single Page Applications (SPA) for seamless user experience"
    ),
    emoji(
      "⚡ Integrate third-party services & cloud platforms (🔥 Firebase | ☁️ AWS | 🌐 DigitalOcean)"
    ),
    emoji(
      "⚡ Optimize performance, SEO & accessibility for fast, efficient and production-ready applications"
    ),
    emoji(
      "⚡ Implement real-time features like chat, notifications & live updates using modern technologies"
    ),
    emoji(
      "⚡ Write clean, maintainable & scalable code following best practices and design patterns"
    )
  ],

  softwareSkills: [
    {skillName: "html-5", fontAwesomeClassname: "fab fa-html5"},
    {skillName: "css3", fontAwesomeClassname: "fab fa-css3-alt"},
    {skillName: "javascript", fontAwesomeClassname: "fab fa-js"},
    {skillName: "reactjs", fontAwesomeClassname: "fab fa-react"},
    {skillName: "java", fontAwesomeClassname: "fab fa-java"},
    {skillName: "python", fontAwesomeClassname: "fab fa-python"},
    {skillName: "jsp", fontAwesomeClassname: "fas fa-code"},
    {skillName: "servlet", fontAwesomeClassname: "fas fa-server"},

    {skillName: "rest-api", fontAwesomeClassname: "fas fa-network-wired"},
    {skillName: "hibernate", fontAwesomeClassname: "fas fa-layer-group"},
    {skillName: "spring", fontAwesomeClassname: "fas fa-leaf"},
    {skillName: "spring-mvc", fontAwesomeClassname: "fas fa-project-diagram"},
    {skillName: "spring-boot", fontAwesomeClassname: "fas fa-rocket"},
    {skillName: "django", fontAwesomeClassname: "fas fa-code"},
    {skillName: "numpy", fontAwesomeClassname: "fas fa-calculator"},
    {skillName: "pandas", fontAwesomeClassname: "fas fa-chart-bar"},

    {skillName: "mysql", fontAwesomeClassname: "fas fa-database"},
    {skillName: "apache-tomcat", fontAwesomeClassname: "fas fa-server"},
    {skillName: "eclipse", fontAwesomeClassname: "fas fa-code"},
    {skillName: "aws", fontAwesomeClassname: "fab fa-aws"},
    {skillName: "vs-code", fontAwesomeClassname: "fas fa-code"},
    {skillName: "notepad++", fontAwesomeClassname: "fas fa-file-code"},
    {skillName: "google-colab", fontAwesomeClassname: "fab fa-google"},
    {skillName: "git", fontAwesomeClassname: "fab fa-git-alt"},
    {skillName: "github", fontAwesomeClassname: "fab fa-github"}
  ],
  display: true
};

const educationInfo = {
  display: true,
  schools: [
    {
      schoolName:
        "Akbar Peerbhoy College of Commerce & Economics, University of Mumbai",
      logo: require("./assets/images/mumbai-logo.png"),
      subHeader:
        "Master of Science in Information Technology (M.Sc. IT)",
      duration: "June 2025 - May 2027",
      desc:
        "Pursuing a postgraduate degree with specialization in advanced software engineering, scalable backend systems, and modern database architectures.",
      descBullets: [
        "⚡ Advanced Data Structures, Algorithms & System Design concepts",
        "⚡ Backend development using modern frameworks and API architecture",
        "⚡ Database optimization, query performance & data modeling",
        "⚡ Building real-world, scalable and production-ready applications"
      ]
    },
    {
      schoolName: "Akbar Peerbhoy College of Commerce & Economics, University of Mumbai",
      logo: require("./assets/images/apc-img.jpg"),
      subHeader:
        "Bachelor of Science in Information Technology (B.Sc. IT)",
      duration: "July 2022 - June 2025",
      desc:
        "Completed undergraduate degree with strong focus on core IT fundamentals, programming, web development, and database management systems.",
      descBullets: [
        "⚡ Strong foundation in Java, Python & Web Technologies (HTML, CSS, JS)",
        "⚡ Developed full-stack projects with frontend & backend integration",
        "⚡ Hands-on experience with MySQL, database design & queries",
        "⚡ Participated in academic and practical project-based learning"
      ]
    },
    {
      schoolName: "CCS Inter College",
      logo: require("./assets/images/senior.png"),
      subHeader:
        "Class XII (Senior Secondary) – Uttar Pradesh Board",
      duration: "2020 - 2022",
      desc:
        "Completed Higher Secondary Education with a focus on science stream, building a strong academic and logical foundation.",
      descBullets: [
        "⚡ Strong fundamentals in Mathematics & Science",
        "⚡ Developed analytical thinking and problem-solving skills",
        "⚡ Active participation in academic activities"
      ]
    },
    {
      schoolName: "Maulana Abul Kalam Azad",
      logo: require("./assets/images/junior.png"),
      subHeader:
        "Class X (Secondary) – Uttar Pradesh Board",
      duration: "2018 - 2020",
      desc:
        "Completed Secondary Education with excellent academic performance and strong conceptual understanding.",
      descBullets: [
        "⚡ Built strong base in core academic subjects",
        "⚡ Developed discipline, consistency & learning mindset",
        "⚡ Early interest in technology and problem-solving"
      ]
    }
  ]
};

const techStack = {
  viewSkillBars: true,
  experience: [
    {
      Stack: "Frontend/Design",
      progressPercentage: "70%"
    },
    {
      Stack: "Backend",
      progressPercentage: "80%"
    },
    {
      Stack: "Programming",
      progressPercentage: "70%"
    }
  ],
  displayCodersrank: false
};

const workExperiences = {
  display: true,
  experience: [
    {
      role: "Full Stack Developer 💻",
      company: "Academic & Self Projects",
      companylogo: require("./assets/images/self.png"),
      date: "2022 – Present",
      desc:
        "Actively developing scalable full stack applications through academic curriculum and self-driven projects, focusing on real-world problem solving and production-level architecture.",
      descBullets: [
        "⚡ Designed and developed RESTful APIs using Java, Spring Boot & modern backend practices",
        "⚡ Built dynamic and responsive user interfaces with clean UI/UX principles",
        "⚡ Implemented secure authentication, authorization & session management",
        "⚡ Structured and optimized relational databases using MySQL with efficient queries",
        "⚡ Followed clean code practices, modular architecture & version control using Git"
      ]
    },
    {
      role: "Certified Programmer 🏆",
      company: "HackerRank",
      companylogo: require("./assets/images/hackerrank.png"),
      date: "2023",
      desc:
        "Achieved certification by successfully completing coding assessments, demonstrating strong problem-solving skills and algorithmic thinking.",
      descBullets: [
        "⚡ Solved complex algorithmic and data structure problems",
        "⚡ Strengthened logical reasoning, time complexity & optimization techniques",
        "⚡ Maintained high coding accuracy and performance standards",
        "⚡ Practiced real-world coding challenges aligned with industry requirements"
      ]
    },
    {
      role: "Backend Developer ⚙️",
      company: "College Projects",
      companylogo: require("./assets/images/project.png"),
      date: "2024 – 2025",
      desc:
        "Developed backend-centric applications as part of academic projects, focusing on system design, database management, and server-side logic.",
      descBullets: [
        "⚡ Built full-featured systems like Hospital Management & Appointment Booking platforms",
        "⚡ Implemented secure login systems, form validation & CRUD operations",
        "⚡ Designed normalized database schemas and handled complex queries",
        "⚡ Integrated frontend with backend for seamless data flow and user experience",
        "⚡ Ensured application performance, scalability & maintainability"
      ]
    }
  ]
};

const openSource = {
  showGithubProfile: false,
  display: false
};

const bigProjects = {
  title: "Major Projects 🚀",
  subtitle:
    "REAL-WORLD FULL STACK APPLICATIONS BUILT USING JAVA, PYTHON & MODERN WEB TECHNOLOGIES",

  projects: [
    {
      image: require("./assets/images/hospital.png"),
      projectName: "Hospital Management System 🏥",
      projectDesc:
        "A comprehensive full stack web application designed to manage patients, appointments, doctors, and staff efficiently using Java, JSP, Servlet, JDBC, and MySQL. Focused on automation, data integrity, and seamless user experience.",
      footerLink: [
        {
          name: "🔗 Source Code",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/contact.png"),
      projectName: "Contact Manager Application 📇",
      projectDesc:
        "A secure and user-friendly contact management system enabling users to store, update, and organize contacts with authentication, CRUD operations, and optimized database handling using Java, Spring Boot, ThymeLeaf, and MySQL.",
      footerLink: [
        {
          name: "🔗 Source Code",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/study.png"),
      projectName: "Study Buddy Platform 📚",
      projectDesc:
        "A collaborative learning platform built using Python, Django, and MySQL featuring user profiles, chat system, study groups, resource sharing, and AI-powered assistance to enhance personalized learning experiences.",
      footerLink: [
        {
          name: "🔗 Source Code",
          url: "#"
        }
      ]
    },
    {
      image: require("./assets/images/ecommerce.png"),
      projectName: "E-Commerce Website 🛒",
      projectDesc:
        "A full stack e-commerce web application built using Java, JSP, Servlet, JDBC, and MySQL featuring product catalog management, secure user authentication, shopping cart functionality, and order processing with efficient database handling and optimized performance.",
      footerLink: [
        {
          name: "🔗 Source Code",
          url: "#"
        }
      ]
    }
  ],

  display: true
};

const achievementSection = {
  title: emoji("Achievements & Certifications 🏆"),
  subtitle:
    "Recognitions, certifications, and continuous learning milestones achieved through academic excellence and self-driven development",

  achievementsCards: [
    {
      title: "HackerRank Certified Programmer 🧑‍💻",
      subtitle:
        "Successfully earned certifications by clearing rigorous skill-based coding assessments, demonstrating strong proficiency in Java, Python, and SQL with a focus on problem-solving and algorithmic thinking.",
      image: require("./assets/images/hackerrank-achive.png"),
      imageAlt: "HackerRank Logo",
      footerLink: [
        {
          name: "📜 Java Certificate",
          url: "https://drive.google.com/file/d/18ZNY2hHX1o5wEdk79Fj3oYc1kvFqHNwm/view?usp=sharing"
        },
        {
          name: "📜 Python Certificate",
          url: "https://drive.google.com/file/d/1Wpr7oHngvhHp5twyoocE7mHN4zMIrbcy/view?usp=sharing"
        },
        {
          name: "📜 SQL Certificate",
          url: "https://drive.google.com/file/d/1i2nvcfSLmyQg985t4xV48uOlPvN3JEAx/view?usp=sharing"
        }
      ]
    },
    {
      title: "Full Stack Projects & Practical Experience 🚀",
      subtitle:
        "Designed and developed multiple real-world academic and self-driven projects using Java, Python, and MySQL, focusing on scalable architecture, backend logic, and seamless user experience.",
      image: require("./assets/images/project-achive.png"),
      imageAlt: "Projects Logo",
      footerLink: [
        {
          name: "🌐 GitHub Profile",
          url: "https://github.com/Arbazkhan8957"
        }
      ]
    },

    {
      title: "Continuous Learning & Skill Enhancement 📈",
      subtitle:
        "Actively improving expertise in Data Structures, Algorithms, Backend Development, and modern web technologies through consistent practice and hands-on implementation.",
      image: require("./assets/images/learning-achive.png"),
      imageAlt: "Learning Logo",
      footerLink: [
        {
          name: "📂 View GitHub Repositories",
          url: "https://github.com/Arbazkhan8957?tab=repositories"
        }
      ]
    }
  ],

  display: true
};
const blogSection = {
  title: "College Learning & IT Journey 📘",
  subtitle:
    "My growth, experiences, and learnings as an IT student and developer.",

  displayMediumBlogs: false,

  blogs: [
    {
      title: "B.Sc. IT → M.Sc. IT Journey 🚀",
      description:
        "How I transformed from exam-focused learning to real-world development.",
      content: [
        "Initially focused only on exams during B.Sc. IT.",
        "Learned core concepts like DBMS, Java, and Web Development.",
        "Shifted mindset in M.Sc. IT towards practical learning.",
        "Started building real-world projects and improving skills.",
        "Developed a professional and consistent learning approach."
      ]
    },
    {
      title: "My IT Learning Curve 📈",
      description:
        "From basics to practical development and real-world problem solving.",
      content: [
        "Started with basic understanding of subjects.",
        "Realized importance of strong fundamentals.",
        "Improved through coding practice and projects.",
        "Learned backend development and database handling.",
        "Built confidence and continuous learning mindset."
      ]
    },
    {
      title: "Backend Development Journey ⚙️",
      description:
        "How I built strong backend skills using Java, Django, and MySQL.",
      content: [
        "Started learning backend with Java and Servlet.",
        "Understood database design and API development.",
        "Worked on projects like Hospital & Study Buddy Platform.",
        "Explored Django for scalable backend development.",
        "Improved problem-solving and real-world implementation skills."
      ]
    }
  ],
  display: true
};

const talkSection = {
  title: "WHAT I AM CURRENTLY IMPROVING 📌",
  subtitle: emoji(
    "Continuously enhancing backend expertise, performance optimization & problem-solving skills 🚀"
  ),

  talks: [
    {
      title: "Backend Architecture ⚙️",
      subtitle:
        "Designing scalable, modular backend systems with clean structure"
    },
    {
      title: "SQL Optimization 🗄️",
      subtitle:
        "Improving query performance, indexing & efficient data handling"
    },
    {
      title: "API Development 🔗",
      subtitle:
        "Building structured REST APIs with secure and clean request flow"
    },
    {
      title: "Problem Solving 🧠",
      subtitle:
        "Strengthening logic using DSA and real-world coding practice"
    }
  ],

  display: true
};
const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "I LOVE TO TALK ABOUT MYSELF AND TECHNOLOGY 😎 ",
  podcast: [
    "https://www.podbean.com/player-v2/?i=q5f2p-1a84c4e-pb&from=pb6admin&share=1&download=1&rtl=0&fonts=Arial&skin=666666&font-color=auto&logo_link=episode_page&btn-skin=3ab278"
  ],
  display: true
};
const resumeSection = {
  title: "Resume",
  subtitle: "Feel free to download my resume",

  display: true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "Discuss a project or just want to say hi? My Inbox is open for all.",
  number: "+91 8957135387",
  email_address: "arbazkhan777030@gmail.com"
};

const twitterDetails = {
  userName: "ArbazKhan198141",
  display: false
};

const isHireable = false;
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
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
