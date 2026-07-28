const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
];

const words = [
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
  { text: "Ideas", imgPath: "/images/ideas.svg" },
  { text: "Concepts", imgPath: "/images/concepts.svg" },
  { text: "Designs", imgPath: "/images/designs.svg" },
  { text: "Code", imgPath: "/images/code.svg" },
];

const counterItems = [
  { value: 1, label: "Professional Internship" },
  { value: 120, suffix: "+", label: "DSA Problems Solved" },
  { value: 4, suffix: "+", label: "Major Projects" },
  { value: 5, suffix: "+", label: "Core Technologies" },
];

const logoIconsList = [
  {
    name: "git-logo",
    imgPath: "/images/logos/git%20logo.jpg",
  },
  {
    name: "java-logo",
    imgPath: "/images/logos/java-white-logo.png",
  },
  {
    name: "company-logo-4",
    imgPath: "/images/logos/company-logo-4.png",
  },
  {
    name: "python-logo",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "react-logo",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "sql-logo",
    imgPath: "/images/logos/MySQL-Logo.png",
  },
  {
    name: "spring-boot-logo",
    imgPath: "/images/logos/springboot logo.png",
  },
  {
    name: "Postman-logo",
    imgPath: "/images/logos/postman-logo.png"
  }
];

const abilities = [
  {
    imgPath: "/images/seo.png",
    title: "Quality Focus",
    desc: "Delivering high-quality results while maintaining attention to every detail.",
  },
  {
    imgPath: "/images/chat.png",
    title: "Reliable Communication",
    desc: "Keeping you updated at every step to ensure transparency and clarity.",
  },
  {
    imgPath: "/images/time.png",
    title: "On-Time Delivery",
    desc: "Making sure projects are completed on schedule, with quality & attention to detail.",
  },
];

const techStackImgs = [
  {
    name: "React",
    imgPath: "/images/logos/react.png",
  },
  {
    name: "Python",
    imgPath: "/images/logos/python.svg",
  },
  {
    name: "Spring Boot",
    imgPath: "/images/logos/springboot logo.png",
  },
  {
    name: "MySQL",
    imgPath: "/images/logos/MySQL-Logo.png",
  },
  {
    name: "Git",
    imgPath: "/images/logos/git.svg",
  },
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: "/models/react_logo-transformed.glb",
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: "/models/python-transformed.glb",
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: "/models/springboot logo.glb",
    scale: 1,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: "/models/three.js-transformed.glb",
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: "/models/git-svg-transformed.glb",
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Represented GeeksforGeeks as a Campus Ambassador while consistently maintaining an 8.6 CGPA in my BTech CSE program, balancing technical leadership with academic excellence.",
    imgPath: "/images/GFG Exp.jpg",
    logoPath: "/images/GFG Logo.webp",
    title: "Campus Ambassador & CSE Student",
    date: "2025 – Present",
    responsibilities: [
      "Organized coding events, workshops, and tech sessions on campus to drive student engagement with industry-relevant resources.",
      "Facilitated peer-to-peer learning sessions, helping fellow students grasp complex programming concepts and prepare for technical interviews.",
      "Maintained a strong academic record (8.6 CGPA) while actively participating in tech initiatives and hands-on project development.",
    ],
  },
  {
    review:
      "Elected as Vice President of the college tech club, Technous, taking on leadership responsibilities to drive technical innovation and peer mentorship across campus.",
    imgPath: "/images/technous-vp.png",
    logoPath: "/images/TheTechNousLogo.png",
    title: "Vice President – Technous (Tech Club)",
    date: "2024 – 2026", // Changed from "Present" to the actual active timeframe
    responsibilities: [
      "Led the core team in organizing technical workshops, coding competitions, and guest lectures to foster a strong coding culture on campus.",
      "Mentored junior students in programming fundamentals, data structures, and project development, bridging the gap between theory and real-world application.",
      "Collaborated with faculty and industry professionals to plan large-scale technical events, boosting student participation and industry exposure.",
    ],
  },
  {
    review:
      "Translated high-fidelity Figma designs into a fully functional, responsive website during a 3-month internship, collaborating with a team to deliver a production-ready product.",
    imgPath: "/images/Digimantra exp.webp",
    logoPath: "/images/Digimantra logo.webp",
    title: "Frontend Development Intern – Digimantra",
    date: "3-Month Internship",
    responsibilities: [
      "Converted complex Figma mockups into pixel-perfect, cross-browser compatible web pages using core frontend technologies.",
      "Collaborated closely with designers and backend developers to ensure seamless UI/UX integration and functionality.",
      "Optimized website performance and responsiveness, ensuring a smooth user experience across all devices.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: "/images/logo1.png",
  },
  {
    name: "logo2",
    imgPath: "/images/logo2.png",
  },
  {
    name: "logo3",
    imgPath: "/images/logo3.png",
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: "/images/client1.png",
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: "/images/client3.png",
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: "/images/client2.png",
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: "/images/client5.png",
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: "/images/client4.png",
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: "/images/client6.png",
  },
];

const socialImgs = [
  // {
  //   name: "insta",
  //   url: "https://www.instagram.com/",
  //   imgPath: "/images/insta.png",
  // },
  {
    name: "leetcode",
    url: "https://leetcode.com/u/4ziOn2CW0w/",
    imgPath: "/images/leetcode.png",
  },
  {
    name: "github",
    url: "https://github.com/Aryanplux",
    imgPath: "/images/github.png",
  },
  {
    name: "linkedin",
    url: "https://www.linkedin.com/in/aryan-dhiman-a8974628b/",
    imgPath: "/images/linkedin.png",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};