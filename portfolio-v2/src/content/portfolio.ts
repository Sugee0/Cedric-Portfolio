export type LabelValue = readonly [label: string, value: string];

export interface Project {
  title: string;
  stack: string;
  description: string;
  image: string;
  previewClass: string;
  alt: string;
  url: string;
  study: readonly LabelValue[];
}

export interface Profile {
  name: string;
  firstNames: string;
  surname: string;
  role: string;
  introduction: string;
  about: readonly string[];
  github: string;
}

export type Coursework = Record<"Midterms" | "Finals", readonly LabelValue[]>;

export const projects: readonly Project[] = [
  {
    title: "Library Management System",
    stack: "Python / Tkinter / MySQL",
    description: "I built a desktop app to look up books and keep track of the library’s collection.",
    image: "/library.webp",
    previewClass: "library-preview",
    alt: "Library menu with options to add, delete, list, and update books",
    url: "https://github.com/Sugee0/Library-Management",
    study: [
      ["The problem", "I wanted to manage the catalog without writing a SQL query every time I added a book."],
      ["How it works", "The Tkinter app lets me add, list, find and delete books. It uses parameterized SQL for inserts and lookups."],
      ["Still unfinished", "The edit button doesn’t update records yet. I also need to change how the app handles database credentials."],
    ],
  },
  {
    title: "E-commerce Sales Dashboard",
    stack: "SQL / Power Query / Power BI",
    description: "I cleaned the Olist sales data for our team’s Power BI dashboard.",
    image: "/analytics.webp",
    previewClass: "dashboard-preview",
    alt: "Sales dashboard showing order trends, payment types, and product ratings",
    url: "https://github.com/MrZeeGaming/DataAnalyticsFinalProjC302",
    study: [
      ["The question", "How did sales change over time, and which payment methods did customers use?"],
      ["My part", "I worked on data cleaning. Our team’s dataset spanned nine CSV files with missing categories, inconsistent labels and dates stored as text."],
      ["The report", "Our team linked orders, payments and reviews in Power BI so we could compare sales trends with customer ratings."],
    ],
  },
];
export const archive = "https://github.com/Sugee0/Cedric-Portfolio/tree/main/";
export const coursework: Coursework = {
  Midterms: [
    ["Data cleaning and modeling", "Midterm Task/Midterm Task 1"],
    ["Bike sales pivot tables", "Midterm Task/Midterm Task 2"],
    ["Normalizing student data", "Midterm Task/Midterm Task 3"],
  ],
  Finals: [
    ["Data preparation with SQL", "Final Task/Finals Task 01"],
    ["Data analytics and SQL essay", "Final Task/Final Task 1"],
    ["Exploring airline data in Power BI", "Final Task/Final Task 2"],
    ["Time intelligence in Power BI", "Final Task/Final Task 3"],
    ["Designing interactive reports", "Final Task/Final Task 4"],
    ["E-commerce sales dashboard screenshot", "Final Task/Final Project"],
  ],
};

export const email = "cedricdelacruz00@gmail.com";
export const profile: Profile = {
  name: "Cedric Joseph Dela Cruz",
  firstNames: "Cedric Joseph",
  surname: "Dela Cruz",
  role: "Computer Science student at City College of Angeles",
  introduction: "I’m a Computer Science student at City College of Angeles. I build desktop apps in Python and work with data in SQL and Power BI.",
  about: [
    "I’m in my fourth year at City College of Angeles. I’m looking for an internship starting in January 2027.",
    "Outside of class, I sketch by hand and make digital art.",
  ],
  github: "https://github.com/Sugee0",
};

export const skills: readonly LabelValue[] = [
  ["Web development", "HTML, CSS, JavaScript"],
  ["Programming", "Python"],
  ["Databases", "SQL, MySQL"],
  ["Data analysis", "Excel, Power BI"],
];
