/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Chinmay Deshmukh",
  title: "Hello ,Myself Chinmay ",
  subTitle: emoji(
    "I am Chinmay Deshmukh,(RBT23EL058) pursuing a B.Tech in Computer Science and Business Systems with a Minor in Electronics & Telecommunication at JSPM’s Rajarshi Shahu College of Engineering, Pune. I am passionate about Web Development, AI/ML, and Data Analysis, with hands-on experience in building full-stack applications and AI-powered solutions. An ex-NCC cadet (B Certificate), sports enthusiast, and department design team leader, I combine technical expertise, creativity, and leadership to deliver impactful projects. "
  ),
  resumeLink:
    "https://drive.google.com/drive/my-drive?dmr=1&ec=wgc-drive-globalnav-goto", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/chinmay4411",
  linkedin: "https://www.linkedin.com/in/chinmay-deshmukh-69aba22a1/",
  gmail: "chinmaydeshmukh12345@gmail.com",
  // Instagram, Twitter and Kaggle are also supported in the links!
  // To customize icons and social links, tweak src/components/SocialMedia
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "Technical Skills",
  subTitle: "FULL STACK DEVELOPER ",
  skills: [
    emoji(
      "⚡ Developed highly interactive and user-friendly front-end interfaces for both webapplications."
    ),
    emoji("⚡ Built Progressive Web Applications (PWAs) using modern frameworks and Single Page Application (SPA) architectures."),
    emoji(
      ""
    )
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "html-5",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "css3",
      fontAwesomeClassname: "fab fa-css3-alt"
    },
  
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "reactjs",
      fontAwesomeClassname: "fab fa-react"
    },
    {
      skillName: "nodejs",
      fontAwesomeClassname: "fab fa-node"
    },
    {
      skillName: "npm",
      fontAwesomeClassname: "fab fa-npm"
    },
    {
      skillName: "sql-database",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "aws",
      fontAwesomeClassname: "fab fa-aws"
    },
   
    {
      skillName: "python",
      fontAwesomeClassname: "fab fa-python"
    },
    {
      skillName: "java",
      fontAwesomeClassname: "fab fa-docker"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "JSPM’s Rajarshi Shahu College Of Engineering, Pune ",
      logo: require("./assets/images/image.png"),
      subHeader: "Bachlelor of Science in Computer Science",
      duration: "September 2023 - April 20127",
      desc: "Participated in the research of XXX and published 3 papers.",
      descBullets: [
       "minor :- Electronics and Telecommunication (E&TC) Engineering"
       
      ]
    },
        {
      schoolName: "Yogeshwari Mahavidyalaya, Ambajogai  ",
      logo: require("./assets/images/yogeshwari-mahavidyalaya-ambajogai-8489.webp"),
      subHeader: "12th",
      duration: "2020-2022",
     
    },
       {
      schoolName: "Shri Kholeshwar Madhyamik Vidyalaya in Ambajogai   ",
      logo: require("./assets/images/Bhartiya_Shikshan_Prasarak_Sanstha_Ambajogai.png"),
      subHeader: "12th",
      duration: "2020-2022",
     
    },
  
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "Frontend/Design", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "Backend",
      progressPercentage: "70%"
    },
    {
      Stack: "Programming",
      progressPercentage: "60%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {

};

// Some big projects you have worked on

const bigProjects = {
  title: "Projects :-",
  subtitle: "",
  projects: [
    {
      image: require("./assets/images/chillsathi.png"),
      projectName: "chillsaathi",
      projectDesc: "ChillSaathi is a mental wellness web app that helps users relax, track their mood, journal thoughts, meditate, and chat with an AI companion for emotional support.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://chillsaathi-frontend-4orcti1ny-chinmay4411s-projects.vercel.app/home"
        }
        //  you can add extra buttons here.
      ]
    },
    {
      image: require("./assets/images/cybercafe.png"),
      projectName: "Cyber Cafe Management System",
      projectDesc: "A Cyber Cafe Management System is a software solution designed to efficiently manage user sessions, billing, and services in an internet café.",
      footerLink: [
        {
          name: "Visit Website",
          url: "https://github.com/chinmay4411/DBMS-PROJECT"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("Achievements And Certifications 🏆 "),
  subtitle:
    "Achievements, Certifications, Award Letters and Some Cool Stuff that I have done !",

  achievementsCards: [
    {
      title: "MEARN STACK WEB DEVELOPMENT CERTIFICATE",
      subtitle:
        "",
      image: require("./assets/images/mern.png"),
      imageAlt: "",
      footerLink: [
       
      ]
    },
    {
      title: "DBMS Certification",
      subtitle:
        "",
      image: require("./assets/images/dbms.png"),
      imageAlt: "Google Assistant Action Logo",
      footerLink: [
        {
          name: "View Google Assistant Action",
          url: "https://assistant.google.com/services/a/uid/000000100ee688ee?hl=en"
        }
      ]
    },


  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  
};

// Talks Sections

const talkSection = {
 
};

// Podcast Section

const podcastSection = {

};

// Resume Section
const resumeSection = {
  title: "Resume",
  subtitle: " download my resume",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("Contact Me ☎️"),
  subtitle:
    "",
  number: "9359841784",
  email_address: "chinmaydeshmukh12345@gmail.com"
};

// Twitter Section

const twitterDetails = {

};

const isHireable = false; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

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
