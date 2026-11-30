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
    description: "A desktop library catalog prototype built with Python, Tkinter and MySQL.",
    image: "/library.webp",
    previewClass: "library-preview",
    alt: "Library menu with options to add, delete, list, and update books",
    url: "https://github.com/Sugee0/Library-Management",
    study: [
      ["Goal", "Provide a graphical interface for maintaining book records rather than editing database rows manually."],
      ["Implementation", "Separate Python modules handle adding, listing, deleting and looking up books. Tkinter provides the interface, and MySQL stores the catalog. The insert and lookup queries use parameterized SQL."],
      ["Outcome and limitations", "The repository demonstrates the desktop interface and database integration. The update handler is incomplete; credential handling and end-to-end verification remain future work."],
    ],
  },
  {
    title: "E-commerce Sales Dashboard",
    stack: "SQL / Power BI",
    description: "I cleaned the data for this SQL and Power BI project exploring sales trends, payment methods, and customer ratings.",
    image: "/analytics.webp",
    previewClass: "dashboard-preview",
    alt: "Sales dashboard showing order trends, payment types, and product ratings",
    url: "https://github.com/MrZeeGaming/DataAnalyticsFinalProjC302",
    study: [
      ["Goal", "Prepare the Olist e-commerce dataset for reliable reporting across orders, customers, payments, products and reviews."],
      ["My contribution", "Data cleaning for the collaborative project. The documented workflow imports nine CSV files, standardizes text, handles missing categories, translates product categories and converts timestamps for date analysis."],
      ["Outcome", "The team documentation reports that geolocation data was consolidated from around one million rows to around 19,000 ZIP-code records. The final Power BI report combines related tables and DAX measures to explore sales, orders and customer reviews."],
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
  role: "Computer Science student & aspiring software developer",
  introduction: "I’m interested in software and web development, with a focus on building practical applications. My projects include a Python library catalog and a team sales dashboard.",
  about: [
    "I’m studying for a BS in Computer Science at City College of Angeles. What I enjoy most about coding is figuring out how to turn an idea into something someone can use.",
    "Outside the classroom, I draw by hand and make digital art.",
  ],
  github: "https://github.com/Sugee0",
};

export const skills: readonly LabelValue[] = [
  ["Web development", "HTML, CSS, JavaScript"],
  ["Programming", "Python"],
  ["Databases", "SQL, MySQL"],
  ["Basic data tools", "Excel, Power BI"],
];
