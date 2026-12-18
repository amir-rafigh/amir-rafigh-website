import { siteName } from "@/config/site";
type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  id: string;
  title: string;
  technologies: string[];
  description: string;
  image: PortfolioImage & { overlay?: PortfolioImage; companion?: PortfolioImage };
  repositoryUrl: string;
  demoUrl: string;
  demoLinks?: { label: string; href: string }[];
};

// Replace these values and the images in public/portfolio with your own.
// Leave a URL empty to show a demo preview in its place.
export const profile = {
  name: siteName.en,
  firstName: "Amir",
  role: "Software Engineer",
  age: 27,
  degree: "Bachelor’s degree in Computer Engineering",
  bio: "I'm a Software Engineer passionate about designing and building scalable, efficient, and user-focused web applications, turning complex ideas into reliable digital solutions.",
  portrait: {
    src: "/photo_2026-11-11_00-16-20.jpg",
    alt: "Amir Rafigh wearing sunglasses by the sea",
    width: 1280,
    height: 1138,
  } satisfies PortfolioImage,
  resumeUrl: "",
  email: "amir.rafigh.work@gmail.com",
  githubUrl: "https://github.com/amir-rafigh",
  linkedinUrl: "https://www.linkedin.com/in/amir-rafigh-",
  instagramUrl: "https://www.instagram.com/amir_rafigh_",
  telegramUrl: "https://t.me/Amir_rafigh_01",
  tel: "+989397804934",
};

export const technologies = [
  "Next.js",
  "Tailwind",
  "JavaScript",
  "Node.js",
  "React",
  "Git",
  "GitHub",
  "Docker",
  "TypeScript",
  "postgreSQL"
];

export const services = [
  { icon: "website", label: "Website Development" },
  { icon: "app", label: "App Development" },
  { icon: "hosting", label: "Website Hosting" },
] as const;

export const statistics = [
  { value: 6, suffix: "+", label: "Completed Projects" },
  { value: 3, suffix: "+", label: "Years of experience" },
];

export const projects: Project[] = [
  {
    id: "shared-workspace-app",
    title: "Coworking Reservations & Events",
    technologies: ["Next.js · React · TypeScript · Tailwind CSS · PostgreSQL · Prisma"],
    description:
     "A Persian-language web app for a coworking space. Customers can check desk and meeting room availability, submit and track reservation requests, and register for events or join a waitlist. Staff review requests in a separate dashboard, and the system assigns an available desk or room on approval while preventing double bookings.",
    image: {
      src: "/portfolio/coworking-home.webp",
      alt: "Persian coworking homepage showing a meeting room and a shared desk",
      width: 347,
      height: 754,
      overlay: {
        src: "/portfolio/coworking-room-reservation.png",
        alt: "Meeting room reservation screen with date and start time options",
        width: 347,
        height: 752,
      },
    },
    repositoryUrl: "",
    demoUrl: "",
    demoLinks: [
      { label: "web address", href: "https://kar-inja.vercel.app/" },
      { label: "admin address", href: "https://kar-inja-t777h.vercel.app/admin" },
    ],
  },
  {
    id: "retail-landing-pages",
    title: "Local Retail Landing Pages",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Next.js", "Vite"],
    description:
      "Two Persian-language landing pages for Hammaktab Kitchen, a cookware shop, and Rafigh Sadeghi, a retailer of natural Sabalan honey. Each page introduces the shop and gives visitors quick access to phone contact, directions, and social media.",
    image: {
      src: "/portfolio/hammaktab-kitchen.webp",
      alt: "Hammaktab Kitchen mobile landing page with cookware, directions, and contact links",
      width: 342,
      height: 747,
      companion: {
        src: "/portfolio/sabalan-honey.webp",
        alt: "Rafigh Sadeghi mobile landing page with Sabalan honey, store details, and social links",
        width: 314,
        height: 754,
      },
    },
    repositoryUrl: "",
    demoUrl: "",
    demoLinks: [
      { label: "Hammaktab Kitchen", href: "https://hammaktab-kitchen.ir/" },
      { label: "Sabalan Honey", href: "https://asal-rafighsadeghi.ir/" },
    ],
  },
  {
    id: "roboolift",
    title: "ROBOOLIFT",
    technologies: ["node.js", "tailwind", "postgresSQL", "TypeScript", "next.js"],
    description:
      "ROBOOLIFT is a web platform that helps project teams plan elevators and request engineering services. Its visual previews and preliminary calculations show what can fit in the available shaft and help estimate cabin size, capacity, and clearance requirements. Teams can receive drawings and technical specifications tailored to their project's shaft dimensions and conditions, order a cabin, or submit existing drawings for engineering review.",
    image: {
      src: "/portfolio/roboolift-quick-design.webp",
      alt: "RobooLift Quick Design interface with an isometric elevator shaft beside the project inputs",
      
      width: 1376,
      height: 769,
      
    },
    repositoryUrl: "",
    demoUrl: "https://roboolift.com",
  },
  {
    id: "food-menus",
    title: "Restaurant & Café Menus",
    technologies: ["GSAP", "Node.js", "Tailwind CSS", "Next.js"],
    description:
    "Two Persian-language digital menus for Casa Italy and Gholivand Café. Customers can explore pizza, desserts, and drinks through category filters and visual carousels. Each menu has its own visual identity, with responsive layouts and animated transitions that make browsing feel natural on mobile.",
    image: {
      src: "/portfolio/food-menus.png",
      alt: "Casa Italy's green pizza menu and Gholivand Café's black and red dessert menu side by side",
      width: 1212,
      height: 1297,
    },
    repositoryUrl: "",
    demoUrl: "",
    demoLinks: [
     { label: "Casa Italy", href: "https://3d-menu-zea8.vercel.app/casaitaly" },
     { label: "Gholivand Café", href: "https://3d-menu-zea8.vercel.app/baklava" },
     
    ],
  },
  {
    id: "qeytran-restaurant",
    title: "Qeytran Restaurant — Website & Digital Menu",
    technologies: ["Next.js", "React"],
    description:
      "A Persian-language restaurant website that pairs a welcoming landing page with an interactive digital menu. Guests can explore food categories, browse dish photography, and view ingredients, prices, portion sizes, and preparation times. The cream and burgundy palette carries the restaurant’s identity across both pages, with responsive, right-to-left layouts designed for easy browsing on mobile.",
    image: {
      src: "/portfolio/qeytran-landing.png",
      alt: "Qeytran Restaurant mobile landing page with cream and burgundy typography and a Persian kebab platter",
      width: 347,
      height: 761,
      companion: {
        src: "/portfolio/qeytran-menu.png",
        alt: "Qeytran digital menu with food categories, a Soltani kebab platter, ingredients, and pricing",
        width: 351,
        height: 753,
      },
    },
    repositoryUrl: "",
    demoUrl: "",
    demoLinks: [
      { label: "Restaurant website", href: "https://3d-menu-zea8.vercel.app/qeytran/landing" },
      { label: "Digital menu", href: "https://3d-menu-zea8.vercel.app/qeytran" },
    ],
  },
  {
    id: "cake-ordering-app",
    title: "Online Cake Ordering ",
    technologies: ["Typescript", "Next.js" ,"Tailwind", "React","Node.js" ],
    description: "A Persian-language web app that guides customers through choosing and personalizing a cake for their event. Customers can browse and filter cake designs, specify the guest count, choose a color, and add a message. A visual preview and a summary let them review their selections.",
    image: {
      src: "/portfolio/cake-ordering-home.webp",
      alt: "Persian cake ordering homepage featuring a tiered pink cake",
      width: 345,
      height: 751,
      overlay: {
        src: "/portfolio/cake-ordering-customization.webp",
        alt: "Cake customization screen with guest count, color, and message options",
        width: 346,
        height: 752,
      },
    },
    repositoryUrl: "",
    demoUrl: "https://cake-custom.vercel.app/",
  },
];
