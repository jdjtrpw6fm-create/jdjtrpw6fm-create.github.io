SITE 1101 – Personal Portfolio Website
Project Overview
This project is a personal portfolio website created for the SITE 1101 course at ADA University. It introduces my background, interests, technical skills, and selected projects through a responsive and interactive web experience.
The website combines a clean visual design with interactive features, including a gamified Quest Mode, project detail dialogs, and responsive navigation.
Features
	•	Home Section: Introduction and personal profile.
	•	About Section: Background, interests, and technical skills.
	•	Quest Mode: An interactive gamified section where visitors can complete quests, earn XP, unlock levels, and track progress.
	•	Projects Section: Displays selected projects with images, descriptions, and additional details in interactive dialogs.
	•	Contact Section: Provides links for getting in touch.
	•	Responsive Design: Adapts the layout to desktop, tablet, and mobile screens.
	•	Accessibility: Includes keyboard navigation support, ARIA attributes, visible focus states, and reduced-motion support.
Technologies Used
	•	HTML5 – Semantic page structure and content.
	•	CSS3 – Styling, responsive layouts, animations, and visual design.
	•	JavaScript – Interactive features and dynamic behavior.
	•	Local Storage – Saves Quest Mode progress in the browser.
	•	Git and GitHub – Version control and project hosting.
	•	GitHub Pages – Website deployment.
Project Structure
portfolio-website/
│
├── index.html
├── styles.css
├── script.js
│
├── profile.jpg
├── project1.jpg
├── project2.jpg
├── project3.jpg
│
└── README.md
JavaScript Functionality
The JavaScript code is organized into separate sections, with each section responsible for a specific feature.
	1	Mobile Navigation: Opens and closes the mobile navigation menu, handles navigation link clicks, and supports the Escape key.
	2	Active Navigation: Uses the Intersection Observer API to highlight the navigation link corresponding to the section currently being viewed.
	3	Project Details Dialog: Dynamically displays project images, titles, tags, and additional information in a dialog window.
	4	Interactive Quest Mode: Manages quest selection, completion, XP calculation, level unlocking, progress tracking, and progress resetting.
	5	Image Error Handling: Detects images that fail to load and marks them for error styling.
Quest Mode
Quest Mode is a gamified feature designed to make the portfolio more interactive.
Visitors can:
	•	Explore different quest levels.
	•	Complete available quests.
	•	Earn 25 XP for each completed quest.
	•	Unlock the next main level.
	•	View their total XP and progress bar.
	•	Reset their progress when needed.
Progress is saved using the browser's Local Storage, so it remains available when the website is opened again in the same browser.
Code Organization
The project separates structure, presentation, and functionality into different files:
	•	index.html contains the website's semantic structure and content.
	•	styles.css contains the visual design, layout, and responsive styling.
	•	script.js contains interactive functionality and dynamic behavior.
	•	Image files are stored separately as project assets.
This modular structure makes the code easier to read, maintain, debug, and update.
How to Run the Project
	1	Download or clone the repository.
	2	Open the project folder.
	3	Make sure all image files are in the correct location.
	4	Open index.html in a web browser.
No additional dependencies or installation steps are required.
Deployment
The website can be published using GitHub Pages:
	1	Open the repository on GitHub.
	2	Go to Settings.
	3	Select Pages.
	4	Choose the main branch as the deployment source.
	5	Save the settings.
	6	Open the generated GitHub Pages link to view the website.
Author
Fakhraddin Bayramli
SITE 1101 – ADA University
