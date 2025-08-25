import user_image from "./user-image.png";
import code_icon from "./code-icon.png";
import code_icon_dark from "./code-icon-dark.png";
import edu_icon from "./edu-icon.png";
import edu_icon_dark from "./edu-icon-dark.png";
import project_icon from "./project-icon.png";
import project_icon_dark from "./project-icon-dark.png";
import vscode from "./vscode.png";
import firebase from "./firebase.png";
import figma from "./figma.png";
import git from "./git.png";
import mongodb from "./mongodb.png";
import right_arrow_white from "./right-arrow-white.png";
import logo from "./logo.png";
import logo_dark from "./logo_dark.png";
import mail_icon from "./mail_icon.png";
import mail_icon_dark from "./mail_icon_dark.png";
import profile_img from "./profile-img.png";
import download_icon from "./download-icon.png";
import hand_icon from "./hand-icon.png";
import header_bg_color from "./header-bg-color.png";
import moon_icon from "./moon_icon.png";
import sun_icon from "./sun_icon.png";
import arrow_icon from "./arrow-icon.png";
import arrow_icon_dark from "./arrow-icon-dark.png";
import menu_black from "./menu-black.png";
import menu_white from "./menu-white.png";
import close_black from "./close-black.png";
import close_white from "./close-white.png";
import web_icon from "./web-icon.png";
import mobile_icon from "./mobile-icon.png";
import ui_icon from "./ui-icon.png";
import graphics_icon from "./graphics-icon.png";
import right_arrow from "./right-arrow.png";
import send_icon from "./send-icon.png";
import right_arrow_bold from "./right-arrow-bold.png";
import right_arrow_bold_dark from "./right-arrow-bold-dark.png";
import { SiGithub, SiLinkedin, SiInstagram, SiX } from "react-icons/si";

export const socials = [
  {
    name: "GitHub",
    icon: <SiGithub size={20} />,
    url: "https://github.com/rodriro24",
  },
  {
    name: "LinkedIn",
    icon: <SiLinkedin size={20} color="#0A66C2" />,
    url: "https://www.linkedin.com/in/rodrigo-rol%C3%B3n-860b6a2ba/",
  },
  {
    name: "Instagram",
    icon: <SiInstagram size={20} color="#E4405F" />,
    url: "https://www.instagram.com/rolon_rod24/",
  },
  {
    name: "(Twitter) X",
    icon: <SiX size={20} />,
    url: "https://x.com/rdrlon0_",
  },
];

export const assets = {
  user_image,
  code_icon,
  code_icon_dark,
  edu_icon,
  edu_icon_dark,
  project_icon,
  project_icon_dark,
  vscode,
  firebase,
  figma,
  git,
  mongodb,
  right_arrow_white,
  logo,
  logo_dark,
  mail_icon,
  mail_icon_dark,
  profile_img,
  download_icon,
  hand_icon,
  header_bg_color,
  moon_icon,
  sun_icon,
  arrow_icon,
  arrow_icon_dark,
  menu_black,
  menu_white,
  close_black,
  close_white,
  web_icon,
  mobile_icon,
  ui_icon,
  graphics_icon,
  right_arrow,
  send_icon,
  right_arrow_bold,
  right_arrow_bold_dark,
};

export const serviceData = [
    {     icon: assets.web_icon,
    title: { en: "Web design", es: "Diseño web", zh: "网页设计" },
    description: {en: "Web development is the process of building, programming...", es: "El desarrollo web es el proceso de crear, programar...", zh: "网页开发是构建和编程的过程..."},
    link: "",},
    {
        icon: assets.mobile_icon,
        title: {
        en: "Mobile app",
        es: "Aplicaciones móviles",
        zh: "移动应用",
        },
        description: {
        en: "Mobile app development involves creating software for mobile devices...",
        es: "El desarrollo de aplicaciones móviles implica crear software para dispositivos móviles...",
        zh: "移动应用开发包括为移动设备创建软件...",
        },
        link: "",
    },
    {
        icon: assets.ui_icon,
        title: {
        en: "UI/UX design",
        es: "Diseño UI/UX",
        zh: "UI/UX设计",
        },
        description: {
        en: "UI/UX design focuses on creating a seamless user experience...",
        es: "El diseño UI/UX se centra en crear una experiencia de usuario fluida...",
        zh: "UI/UX设计专注于创造无缝的用户体验...",
        },
        link: "",
    },
    {
        icon: assets.graphics_icon,
        title: {
        en: "Graphics design",
        es: "Diseño gráfico",
        zh: "平面设计",
        },
        description: {
        en: "Creative design solutions to enhance visual communication...",
        es: "Soluciones de diseño creativo para mejorar la comunicación visual...",
        zh: "创意设计解决方案以增强视觉沟通...",
        },
        link: "",
    },
];

export const infoList = [
  {
    icon: assets.code_icon,
    iconDark: assets.code_icon_dark,
    title: { en: "Languages", es: "Lenguajes", zh: "语言" },
    description: {
      es: "HTML, CSS, JavaScript, React Js, Next Js",
      en: "HTML, CSS, JavaScript, React Js, Next Js",
      zh: "HTML, CSS, JavaScript, React Js, Next Js",
    },
  },
  {
    icon: assets.edu_icon,
    iconDark: assets.edu_icon_dark,
    title: { en: "Education", es: "Educación", zh: "教育" },
    description: {
      en: "Bachelor studies in Computer Science and Data Science",
      es: "Estudios de grado en Ciencias de la Computación y Ciencia de Datos",
      zh: "计算机科学与数据科学学士学位",
    },
  },
  {
    icon: assets.project_icon,
    iconDark: assets.project_icon_dark,
    title: { en: "Projects", es: "Proyectos", zh: "项目" },
    description: {
      en: "More than 5 personal and collaborative projects",
      es: "Más de 5 proyectos personales y en conjunto",
      zh: "超过5个个人和合作项目",
    },
  },
];

export const toolsData = [
    assets.vscode,
    assets.firebase,
    assets.mongodb,
    assets.figma,
    assets.git,
];
