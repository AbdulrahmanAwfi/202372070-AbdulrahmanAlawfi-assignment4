# 202372070-AbdulrahmanAlawfi-assignment4

In this assignment, i continued working on my personal portfolio from assignment 3 and converted it from plain JavaScript to React using JSX and Vite.

<!-- https://hilarious-sundae-fbd10e.netlify.app -->

## tasks description

In this assignment, i added the following

- replaced the welcome alert with a welcome page that shows the visitor's local date and time and has a button to enter the portfolio
- added navigation buttons so the visitor can move directly to About Me, Projects, Skills, Certificates, or Contact
- changed the light and dark mode button to a moon and sun icon and used `localStorage` to remember the selected theme after refreshing the page
- added project cards for my Star Game, 16-bit pipelined processor, building reports website, and deep learning model, with the skills learnt and the dates for each project
- divided my skills into hard skills and soft skills and added a section for my certificates
- added a button to show or hide each certificate picture. The visitor can press the picture to open it in full size
- made my profile picture clickable and added an email link that opens the visitor's email app
- updated the layout so the portfolio can be viewed on desktop, tablet, and mobile

I also kept the Open-Meteo API integration from assignment 3. Pressing **Refresh Weather** loads the current weather in my hometown, Madinah. To see the hidden message at the bottom of the page, turn on dark mode and load the weather successfully.

## AI Usage

I used ChatGPT-6.2 astra to help convert the portfolio to React, organize the page into components, and improve the styling for light and dark mode. I also used it to help with the Open-Meteo integration, troubleshoot the certificate image paths, and prepare the website for deployment. I used VS Code Copilot for small code suggestions while writing the project.

## Run the React version

With Node.js 22.12 or newer installed, open a terminal in the folder containing `package.json` and run:

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. To update the projects, skills, or certificates, edit `src/Sections.jsx`. The stylesheet is in `public/css/styles.css` and the pictures are in `public/assets/images/`.

## Build for deployment

To build the website and preview the production version locally, run:

```sh
npm run build
npm run preview
```

Vite creates a `dist/` folder containing the files to upload to a static hosting service. After making edits, run `npm run build` again to update those files.

## Folders layout

## files and folders layout

```text
202372070-AbdulrahmanAlawfi-assignment4/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── public/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── certificates/
│   │   │   │   ├── advanced_ai.jpg
│   │   │   │   └── agentic_ai.jpg
│   │   │   └── me.jpg
│   │   └── Bebas-Regular.ttf
│   └── css/
│       └── styles.css
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   ├── Sections.jsx
│   └── weather.js
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js
```
