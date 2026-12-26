export const projectCategories = ["All", "Transit", "Business Apps", "AI & Data", "Web & Mobile", "Coursework & Tools"] as const;

export type Category = typeof projectCategories[number];
export interface Project {
  id: string;
  title: string;
  date: string;
  category: Exclude<Category, "All">;
  summary: string;
  description: string;
  challenge?: string;
  contribution?: string;
  bullets: string[];
  tech: string[];
  githubUrl?: string;
  relatedRepositories?: { label: string; url: string }[];
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    "id": "gtfs-release-validator",
    "title": "GTFS Release Validator",
    "date": "2026",
    "category": "Transit",
    "summary": "I built a tool to trace missing stops and changed trips back to the original GTFS files.",
    "description": "The validator matches stop IDs across exports, then checks the order of stops on each trip. From a flagged difference, I can go back to the source records and check service dates, times and route shapes.",
    "bullets": [
      "The indexed viewer covers routes, stops, trips, calendars, shapes and the raw tables.",
      "I can compare bus exports from CleverCAD and HASTUS or review HASTUS rail schedules separately.",
      "The checks flag uncertain matches, timing differences and missing stops.",
      "An experimental merge creates a draft for review.",
      "I can export the findings as JSON, CSV, Excel or a printable report."
    ],
    "tech": [
      "Python",
      "SQLite",
      "pandas",
      "GTFS",
      "Data validation",
      "CSV / JSON"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/gtfs-release-validator",
    "challenge": "A combined schedule can pass a format check even if a stop is missing. I wanted to see which trip changed and trace it back to the source.",
    "contribution": "I built a local tool that compares the final GTFS feed with the original exports without changing the files."
  },
  {
    "id": "gtfs-viewer",
    "title": "GTFS Viewer",
    "date": "2026",
    "category": "Transit",
    "summary": "My GTFS viewer opens a ZIP file in the browser and takes me to the row behind each error.",
    "description": "I used JSZip to open the archive and Papa Parse to read the tables. The viewer renders only a slice of a large table at a time. Each column keeps its colour, and the viewer highlights the cells that need attention.",
    "bullets": [
      "I can switch between up to three open feeds.",
      "Virtual scrolling handles large stop times and shapes tables.",
      "The checks cover required fields, duplicate keys, coordinates, dates, times and sequences.",
      "Each issue links to the affected row and field."
    ],
    "tech": [
      "React",
      "TypeScript",
      "JSZip",
      "Papa Parse",
      "GTFS"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/gtfs-viewer",
    "liveUrl": "https://omar-khattab-01.github.io/gtfs-viewer/",
    "challenge": "When I scroll through a long stop times table, it’s easy to lose track of the column names. Finding an error can mean searching the same table twice.",
    "contribution": "I built a viewer that opens the file locally, keeps column names in view and links each issue to the data behind it."
  },
  {
    "id": "ero-operator-tools",
    "title": "ERO Operator Tools",
    "date": "2026",
    "category": "Transit",
    "summary": "I drew on my time as a rail operator to make shift schedules easier to read on a phone.",
    "description": "I can enter a full or shortened paddle number to see the shift. The Line 1 schedule also connects blocks to paddles. Official documents and instructions take precedence.",
    "bullets": [
      "Each paddle shows report and clear times, breaks, trips and pay information.",
      "I can save a regular schedule and keep the current day’s view.",
      "The Line 1 view shows scheduled service. Vehicle reporting requires separate approval."
    ],
    "tech": [
      "JavaScript",
      "Node.js",
      "Express",
      "Supabase"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/ERO-Operator-Tools",
    "liveUrl": "https://ero-operator-tools.vercel.app",
    "challenge": "A rail shift can include several trips, breaks and split duties. I wanted to see what came next without scanning the entire shift schedule, known as a paddle.",
    "contribution": "I built a mobile reference that puts the current and upcoming parts of a shift together."
  },
  {
    "id": "project-tracker",
    "title": "Project Tracker",
    "date": "2026",
    "category": "Business Apps",
    "summary": "I put tasks, milestones and deadlines on one timeline to plan across projects.",
    "description": "The dashboard shows overdue work and upcoming deadlines. I can open a task, record dependencies and compare dates by week or month. I used Firestore transactions to keep related edits together.",
    "bullets": [
      "I can add and edit projects, tasks, milestones, priorities and notes.",
      "The dashboard calculates project health and flags deadlines.",
      "Search and filters cover projects, tasks and notes.",
      "I can schedule dependent tasks, archive work and export a backup."
    ],
    "tech": [
      "React",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "Tailwind CSS"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/project-tracker-app",
    "liveUrl": "https://project-tracker-online.web.app",
    "challenge": "A task list tells me what’s next. When I move a deadline, I also want to see which other tasks depend on it.",
    "contribution": "I built a React dashboard with expandable task lists and a timeline for all the projects in an account."
  },
  {
    "id": "milanos-cashout",
    "title": "Milano’s Cash Out",
    "date": "2026",
    "category": "Business Apps",
    "summary": "My cash-out app separates what a driver earned from what they owe the store.",
    "description": "I built separate views for employees and managers to review driver, cook and cashier shifts. Each total links back to the entries behind it.",
    "bullets": [
      "Shift records include hourly rates, deliveries, tips and cash movements.",
      "I store money in whole cents and keep the rate that applied to each shift.",
      "Staff can save and print receipts, review corrections and record payment review status.",
      "Management tools cover employees, operating costs, sales and weekly schedules."
    ],
    "tech": [
      "TypeScript",
      "JavaScript",
      "Firebase",
      "HTML / CSS"
    ]
  },
  {
    "id": "prime-physio-plus",
    "title": "Prime Physio Plus",
    "date": "2026",
    "category": "Business Apps",
    "summary": "I built a clinic app that turns treatment plans into visit checklists and tracks tasks by cubicle.",
    "description": "My app follows each visit from a saved treatment plan to completion. Administrators assign a cubicle and manage active visits. Staff can see which tasks are due and how much time is left.",
    "bullets": [
      "Each visit starts with a treatment plan and a primary cubicle.",
      "Live cubicle screens show the checklist, visit status and time remaining.",
      "The app records when staff acknowledge and finish tasks.",
      "Administrators can update the daily roster, edit tasks and reassign cubicles.",
      "The app tracks cleaning resets and keeps a history of completed and cancelled visits."
    ],
    "tech": [
      "Next.js",
      "React",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Tailwind CSS"
    ]
  },
  {
    "id": "mr-fez-menu-management",
    "title": "Mr. Fez Menu Management System",
    "date": "2026",
    "category": "Business Apps",
    "summary": "I built a menu editor so staff can draft changes and owners can publish them to four TV screens.",
    "description": "For Mr. Fez Ottawa, I separated drafting a menu from publishing it. Staff can update prices, add photos and prepare promotions remotely. Owners review a shared draft before it goes on the screens.",
    "bullets": [
      "The editor covers items, prices, availability, photos, branding and ticker messages.",
      "An owner can publish a reviewed draft across all four TVs.",
      "The app controls owner and manager access and pairs read-only displays.",
      "The scheduler supports menu variations, timed specials and content in multiple languages.",
      "Layout and animation controls cover all four screens, with an option to refresh them remotely.",
      "Windows launchers and recovery tools support the display setup."
    ],
    "tech": [
      "JavaScript",
      "HTML / CSS",
      "Firebase Auth",
      "Firestore",
      "Firebase Storage",
      "Cloudflare Pages"
    ]
  },
  {
    "id": "oc-bus-tracker-chat",
    "title": "OC Operator Tools",
    "date": "2026",
    "summary": "My app shows bus assignments, shift schedules and vehicle locations when the feed provides them.",
    "description": "I started OC Bus Tracker Chat as a way to look up a bus by block number. I expanded it into OC Operator Tools to include shift schedules, known as paddles, and shuttle information. Location results depend on the available feed.",
    "bullets": [
      "The app expands shorthand block numbers and matches them to available vehicle information.",
      "I can look up a bus or block to check assignments, trip details and schedules.",
      "I can review shuttle schedules and booking boards, then save work I look up often."
    ],
    "tech": [
      "Node.js",
      "JavaScript",
      "GTFS Realtime",
      "PostgreSQL",
      "Supabase",
      "HTML",
      "CSS",
      "Vercel"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/OC-Bus-Tracker",
    "liveUrl": "https://oc-bus-tracker.vercel.app/",
    "category": "Transit"
  },
  {
    "id": "brightsmile-dental-clinic",
    "title": "BrightSmile Dental Clinic",
    "date": "2025",
    "summary": "My dental clinic prototype lets visitors browse services and try a booking form.",
    "description": "I built a static site with service listings, prices and patient information. The booking form runs in the browser and never sends an appointment request to a clinic. Both public versions are linked here.",
    "bullets": [
      "The form shows progress and flags errors at each step.",
      "Service listings highlight prices and animate into view.",
      "The contact page includes a Google map and form validation.",
      "The pages share components that adapt to different screen sizes."
    ],
    "tech": [
      "HTML5",
      "CSS3",
      "JavaScript (ES6)",
      "jQuery",
      "AOS"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/brightsmile-dental-site",
    "category": "Web & Mobile",
    "relatedRepositories": [
      {
        "label": "Original BrightSmile project",
        "url": "https://github.com/Omar-Khattab-01/BrightSmile"
      }
    ]
  },
  {
    "id": "byblos-car-rental",
    "title": "Byblos Car Rental Platform",
    "date": "2024",
    "summary": "I worked on an Android app for browsing rental cars and saving bookings in Firebase.",
    "description": "The app takes a customer from entering their details to finding a car and booking it. I used Firebase Realtime Database to keep bookings up to date.",
    "bullets": [
      "Customers can search and filter the vehicle catalogue.",
      "The app checks customer details as they’re entered.",
      "Bookings are saved in real time.",
      "The Android app includes hooks for Firebase Analytics."
    ],
    "tech": [
      "Android",
      "Kotlin",
      "Java",
      "Firebase",
      "ViewBinding"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Byblos-Car-Rental-Platform-Android-",
    "category": "Web & Mobile"
  },
  {
    "id": "huffman-code-compressor",
    "title": "Huffman Code Compressor",
    "date": "2023",
    "summary": "My Java command-line tool compresses and restores text and binary files with Huffman coding.",
    "description": "I used custom priority queues to build Huffman codes and worked directly with bits to write and read compressed files.",
    "bullets": [
      "The encoder and decoder handle text and binary files.",
      "The tool packs and unpacks bits as it reads the file stream.",
      "I can run tests in batches from the command line.",
      "The output includes the compression ratio."
    ],
    "tech": [
      "Java"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/huffman-codec-java",
    "category": "Coursework & Tools"
  },
  {
    "id": "alien-pet-health",
    "title": "Alien Pet Health Deep Learning Classifier",
    "date": "2025",
    "summary": "I trained neural networks to classify pet health and checked how well they performed.",
    "description": "I used a Jupyter notebook to test dense neural networks. I kept the preprocessing steps consistent so I could compare how the models performed.",
    "bullets": [
      "I split the data into training, validation and test sets and used scikit-learn pipelines.",
      "I tried early stopping, dropout and L2 regularization.",
      "The notebook reports F1, precision, recall and ROC-AUC.",
      "It also saves learning curves and ROC plots."
    ],
    "tech": [
      "Python",
      "TensorFlow",
      "Keras",
      "NumPy",
      "scikit-learn",
      "Matplotlib"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/alien-pet-health-dl",
    "category": "AI & Data"
  },
  {
    "id": "gymbro-chatbot",
    "title": "GymBro ChatBot",
    "date": "2024",
    "summary": "I made a chatbot for asking fitness questions and drafting workouts and meal plans.",
    "description": "I connected a Gradio chat interface to a language model API. The chat accepts a fitness question or a request for a workout or meal plan.",
    "bullets": [
      "The Gradio interface keeps the conversation in one place.",
      "A temperature control adjusts how much the replies vary.",
      "I included sample prompts for common fitness questions.",
      "The project is set up for Hugging Face Spaces."
    ],
    "tech": [
      "Python",
      "Gradio",
      "LLM API"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/GymBroChatbot",
    "category": "AI & Data"
  },
  {
    "id": "dcms",
    "title": "Dental Clinic Management System (DCMS)",
    "date": "2023",
    "summary": "I worked on a Spring Boot app for scheduling dental visits and tracking patient records and treatments.",
    "description": "The app connects patient profiles, appointments, staff and treatments in a SQL database. I used Spring Boot’s MVC structure and Thymeleaf to render pages on the server.",
    "bullets": [
      "Staff can register patients and update profiles.",
      "Staff can schedule appointments and review upcoming visits.",
      "The app tracks staff, branches and treatments.",
      "JDBC and RowMappers handle database reads and writes.",
      "Thymeleaf templates display the records in the browser."
    ],
    "tech": [
      "Java",
      "Spring Boot",
      "SQL",
      "Thymeleaf",
      "Maven"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Dental-Clinic-Management-System",
    "category": "Business Apps"
  },
  {
    "id": "schedule-prompt",
    "title": "Schedule Prompt (Excel Builder)",
    "date": "2022",
    "summary": "My Python script turns course names and times into a colour-coded Excel timetable.",
    "description": "I wrote a command-line script that asks for each course and adds it to the right time slot in a spreadsheet.",
    "bullets": [
      "The prompts ask for a course name, time and colour.",
      "I used openpyxl to write the entries directly to Excel.",
      "Coloured blocks make the schedule easy to scan.",
      "The formatting rules can be extended with new templates."
    ],
    "tech": [
      "Python",
      "openpyxl"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Schedule-Prompt",
    "category": "Coursework & Tools"
  },
  {
    "id": "discord-linker",
    "title": "Discord Bot – Linker",
    "date": "2022",
    "summary": "I made a Discord bot to keep lecture links organized by course and topic.",
    "description": "I wanted a quick way to find the right lecture link before an online class. The bot keeps those links in Discord, where I can look them up with a command.",
    "bullets": [
      "Commands save, list and retrieve lecture links.",
      "Links are grouped by course or topic.",
      "I can reuse a saved link for the next class."
    ],
    "tech": [
      "Python",
      "Discord API"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Discord-Bot---Linker",
    "category": "Coursework & Tools"
  },
  {
    "id": "crypto-fetch",
    "title": "Discord Bot – CryptoFetch",
    "date": "2022",
    "summary": "My Discord bot posts an alert when a cryptocurrency price drops past a set threshold.",
    "description": "I used a price API to check for drops and send updates to a Discord channel.",
    "bullets": [
      "The bot fetches live cryptocurrency prices from an external API.",
      "I can set the price drop that triggers an alert.",
      "Updates and alerts appear in the Discord channel."
    ],
    "tech": [
      "Python",
      "Discord API",
      "REST APIs"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Discord-Bot---CryptoFetch",
    "category": "Coursework & Tools"
  },
  {
    "id": "scifact-vector-space",
    "title": "SciFact Vector-Space Retrieval",
    "date": "2026",
    "category": "AI & Data",
    "summary": "I prepared the data for a team project that ranked scientific papers against claims using TF–IDF.",
    "description": "The team used TF–IDF weights and cosine similarity to rank papers for each claim. The project notebook and report explain the method and how the rankings were evaluated.",
    "bullets": [
      "The retriever normalizes documents and claims before indexing.",
      "It calculates term frequencies, document frequencies and document norms.",
      "Cosine similarity scores each paper against a claim.",
      "The project reuses cached data and exports rankings in TREC format for evaluation."
    ],
    "tech": [
      "Python",
      "TF–IDF",
      "Information Retrieval",
      "Jupyter"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Vector_Space_Model_Based_Information_Retrieval_System_for_the_SciFact_Dataset",
    "contribution": "For this CSI4107 group project, I prepared the SciFact data, cached the preprocessing results and made the dataset paths consistent."
  },
  {
    "id": "scifact-retrieval-experiments",
    "title": "SciFact Retrieval Experiments",
    "date": "2026",
    "category": "AI & Data",
    "summary": "I explored how BM25 and Sentence-BERT match scientific claims to papers.",
    "description": "Both methods start with the same papers and queries. For BM25, the code normalizes terms, applies Porter stemming and builds an inverted index. The Sentence-BERT version uses BEIR adapters to search by meaning.",
    "bullets": [
      "I used the same parsed documents and queries for both methods.",
      "The BM25 baseline reuses cached preprocessing results.",
      "The main script selects Sentence-BERT.",
      "I can save the rankings for each query. Reranking with a cross-encoder is experimental."
    ],
    "tech": [
      "Python",
      "BM25",
      "Sentence-BERT",
      "BEIR"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Vector-Space-Model-Based-Information-Retrieval-System-for-the-SciFact-Dataset",
    "challenge": "A claim and the paper that supports it can use different words. I wanted to see how two search methods handled the same claims.",
    "contribution": "For this coursework, I used the SciFact dataset to explore both keyword search and sentence embeddings."
  },
  {
    "id": "discord-gymbro",
    "title": "GymBro Discord Bot",
    "date": "2022",
    "category": "Coursework & Tools",
    "summary": "I built a Discord bot to log meals and track daily calories, protein, fat and carbohydrates.",
    "description": "This was my earlier GymBro project, separate from the chatbot. It keeps a daily total for each Discord user and saves meal records locally.",
    "bullets": [
      "Entries include calories, fat, carbohydrates and protein.",
      "Each user has a separate daily total.",
      "I can save a meal by name and log it again without retyping the values.",
      "The bot stores the entries in local text files."
    ],
    "tech": [
      "Python",
      "Discord API",
      "File Storage"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/Discord-Bot---GymBro"
  },
  {
    "id": "university-projects",
    "title": "University Projects",
    "date": "2021–2026",
    "category": "Coursework & Tools",
    "summary": "I organized my programming, algorithms, database and software engineering coursework by year and course.",
    "description": "My archive includes assignments, labs, group projects and examples from instructors. I kept the original credits and course information with the files.",
    "bullets": [
      "The exercises cover Python fundamentals, Java data structures and C++.",
      "The taxi data projects explore clustering in Java, Go, Prolog and Scheme.",
      "Other projects cover databases, software engineering and programming paradigms.",
      "Group work and instructor materials retain their original credits."
    ],
    "tech": [
      "Java",
      "Python",
      "C++",
      "SQL",
      "Go",
      "Prolog",
      "Scheme"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/University-Projects"
  },
  {
    "id": "seg3125",
    "title": "SEG3125 UI Coursework",
    "date": "2025",
    "category": "Coursework & Tools",
    "summary": "My interface design coursework includes a website prototype and examples of conversational interfaces.",
    "description": "My SEG3125 work includes a website prototype and smaller interface exercises. I kept the course references separate from my own projects and included links to BrightSmile and GymBro.",
    "bullets": [
      "The exercises use HTML, CSS, JavaScript and Bootstrap.",
      "My prototype puts the interface design coursework into practice.",
      "The reference examples cover conversational interfaces.",
      "The collection links to BrightSmile and GymBro."
    ],
    "tech": [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap"
    ],
    "githubUrl": "https://github.com/Omar-Khattab-01/SEG3125"
  }
];
