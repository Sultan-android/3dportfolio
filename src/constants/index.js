import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  redux,
  tailwind,
  nodejs,
  mongodb,
  git,
  figma,
  docker,
  meta,
  preesoft,
  emergtech,
  livingbreadradio,
  starbucks,
  cryptotracker,
  calculator,
  forexfusion,
  tyrosoft,
  client,
  playaxis,
  tesla,
  shopify,
  carrent,
  jobit,
  tripguide,
  threejs,
  android,
  compose,
  gradle,
  kotlin,
  firebase,
  python,
} from "../assets";

export const navLinks = [
  {
    id: "about",
    title: "About",
  },
  {
    id: "work",
    title: "Work",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

const services = [
  {
    title: "Android",
    icon: android,
  },
  {
    title: "Kotlin",
    icon: kotlin,
  },
  {
    title: "Jetpack Compose",
    icon: compose,
  },
  {
    title: "Gradle",
    icon: gradle,
  },
];

const technologies = [
  {
    name: "Jetpack Compose",
    icon: compose,
  },
  {
    name: "Kotlin",
    icon: kotlin,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "Gradle",
    icon: gradle,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Android",
    icon: android,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Firebase",
    icon: firebase,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Python",
    icon: python,
  },
  {
    name: "git",
    icon: git,
  },
  {
    name: "figma",
    icon: figma,
  },
  {
    name: "docker",
    icon: docker,
  },
];

const experiences = [
  {
    title: "Android Developer Intern",
    company_name: "Play-Axis",
    icon: playaxis,
    iconBg: "#383E56",
    date: "Jan 2024 - May 2024",
    points: [
      "Completed a paid internship where I gained confidence in my skills and worked on practical projects.",
    "Developed an OCR app using Google ML Kit and a language translator app using Google ML Kit.",
    "Collaborated with cross-functional teams, including designers and product managers, to create high-quality apps.",
    "Started a full-time position as an Android Developer after the successful completion of the internship."
    ],
  },
  // {
  //   title: "Work for Client Apps",
  //   company_name: "Person",
  //   icon: client,
  //   iconBg: "#E6DEDD",
  //   date: "May 2024 - Aug 2024",
  //   points: [
  //     "Developing and maintaining web applications using React.js and other related technologies.",
  //     "Collaborating with cross-functional teams including designers, product managers, and other developers to create high-quality products.",
  //     "Implementing responsive design and ensuring cross-browser compatibility.",
  //     "Participating in code reviews and providing constructive feedback to other developers.",
  //   ],
  // },
  {
    title: "Android Developer",
    company_name: "TyroSoft",
    icon: tyrosoft,
    iconBg: "#383E56",
    date: "Sep 2024 - Dec 2024",
    points: [
       "Built a comprehensive EMR (Electronic Medical Records) app from scratch with features like chat, login/signup, appointments, medical treatments, patient verification via signature or voice, and many other functionalities.",
    "Successfully completed and launched a radio app with separate designs for mobile and tablet, now live on the Play Store with 10k+ downloads and positive reviews.",
    "Collaborated with cross-functional teams to ensure the development of high-quality mobile applications.",
    "Focused on implementing user-friendly designs and efficient app features to enhance user experience."
    ],
  },
  {
    title: "Android Developer",
    company_name: "PreeSoft",
    icon: preesoft,
    iconBg: "#E6DEDD",
    date: "Feb 2025 - Jul 2025",
    points: [
          "Worked on 2-3 main projects, including a social media + e-commerce app and a vending machine app that interacts with an Android OS-based vending machine.",
    "Developed an app for the vending machine, allowing users to interact with the machine and retrieve items, and performed serial communication directly with the machine.",
    "Contributed to a bank locker app by fixing a few issues, but did not complete app development work individually during the period.",
    "Collaborated with the team to contribute to project progress and support the development efforts."
    ],
  },
  {
    title: "Android Developer",
    company_name: "EmergTech",
    icon: emergtech,
    iconBg: "#E6DEDD",
    date: "Sep 2025 - Current",
    points: [
          "Managing all Android app development projects and client relationships for a solution provider company working with factories and industries.",
    "Overseeing the development and implementation of custom software solutions in various industrial sectors.",
    "Responsible for managing the Android side of the projects, ensuring seamless integration with the company’s offerings.",
    "Collaborating with cross-functional teams to ensure high-quality, efficient, and timely delivery of Android applications."
    ],
  }
];

const testimonials = [
  {
    testimonial:
      "I thought it was impossible to make a website as beautiful as our product, but Rick proved me wrong.",
    name: "Sara Lee",
    designation: "CFO",
    company: "Acme Co",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
  },
  {
    testimonial:
      "I've never met a web developer who truly cares about their clients' success like Rick does.",
    name: "Chris Brown",
    designation: "COO",
    company: "DEF Corp",
    image: "https://randomuser.me/api/portraits/men/5.jpg",
  },
  {
    testimonial:
      "After Rick optimized our website, our traffic increased by 50%. We can't thank them enough!",
    name: "Lisa Wang",
    designation: "CTO",
    company: "456 Enterprises",
    image: "https://randomuser.me/api/portraits/women/6.jpg",
  },
];

const projects = [
  {
    name: "Trading Signal App With Admin Panel",
    description:
      "An Android application that provides users with real-time trading signals and market analysis to assist them in making informed trading decisions.",
    tags: [
      {
        name: "Kotlin",
        color: "blue-text-gradient",
      },
      {
        name: "Jetpack Compose",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
    ],
    image: forexfusion,
    source_code_link: "https://github.com/Zuanid-Sutlan/TradingSignalsApp",
  },
  {
    name: "Living Bread Radio App",
    description:
      "App application for mobile and tablet devices that streams live radio content, podcasts, showes, providing users with access to their favorite radio stations on the go.",
    tags: [
      {
        name: "Jetpack Compose",
        color: "blue-text-gradient",
      },
      {
        name: "Kotlin",
        color: "green-text-gradient",
      },
      {
        name: "Firebase",
        color: "pink-text-gradient",
      },
    ],
    image: livingbreadradio,
    source_code_link: "https://play.google.com/store/apps/details?id=com.jacobsmedia.wilb&hl=en",
  },
  {
    name: "Simple CryptoTracker",
    description:
      "A mobile application that allows users to track cryptocurrency prices, view market trends, and manage their crypto portfolios in real-time.",
    tags: [
      {
        name: "CoinMarketCap Api",
        color: "blue-text-gradient",
      },
      {
        name: "Retrofit",
        color: "green-text-gradient",
      },
      {
        name: "Kotlin",
        color: "pink-text-gradient",
      },
      {
        name: "Jetpack Compose",
        color: "green-text-gradient",
      },
    ],
    image: cryptotracker,
    source_code_link: "https://github.com/Zuanid-Sutlan/CryptoTracker",
  },
];

export { services, technologies, experiences, testimonials, projects };
