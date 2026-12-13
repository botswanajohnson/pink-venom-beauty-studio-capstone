

# Pink Venom Beauty Studio
**COP2822C – Web Technologies**  
**Assignment 7B – Final Capstone Project**

## Project Description
Pink Venom Beauty Studio is a luxury beauty studio website that I developed using HTML, CSS, JavaScript, and Bootstrap. I expanded my original single-page application by adding an interactive lash collection powered by the GitHub REST API.

The website has a black, dark hot pink, and gold color scheme, custom salon artwork, and responsive layouts for desktop, tablet, and mobile devices.

## Project Goals
My goal was to create a visually appealing and interactive website that demonstrates component-based design, API integration, responsive styling, JavaScript functionality, and deployment.

## Website Features
- **Home:** Luxury Pink Venom homepage with salon artwork and clickable beauty service pictures.
- **Services:** Beauty service descriptions, pricing, and additional details.
- **About:** Information about Pink Venom Beauty Studio.
- **Portfolio:** Highlights my web development project and skills.
- **Products:** Displays the beauty studio's product section.
- **Booking:** Provides an appointment-related section.
- **Lash Looks:** An interactive collection of 11 lash styles with individual pictures, names, descriptions, and Previous and Next buttons.

Users can switch between website sections without reloading the page.

## API Integration
The Lash Look Collection uses JavaScript's `fetch()` function to request `lashes.json` through the GitHub REST API.

The API returns file information and Base64-encoded content. JavaScript decodes the content, converts it into JSON data, and dynamically displays the lash collection.

Each lash look includes a name, style, image path, and description. Visitors can browse the 11 styles using the Previous and Next buttons.

The application includes loading indicators, image error handling, and backup data if the API is temporarily unavailable.

**API endpoint:**  
https://api.github.com/repos/botswanajohnson/pink-venom-beauty-studio-capstone/contents/lashes.json

## Responsive Design and Accessibility
I used CSS media queries and Bootstrap to adjust the website for different screen sizes.

The mobile homepage displays the four original luxury service images in a two-column layout. I also adjusted the lash gallery so the image, information, and navigation buttons are easier to view together.

The website includes descriptive image text, keyboard focus styling, readable fonts, and interactive buttons.

## Technologies Used
- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- JSON
- GitHub REST API
- JavaScript Fetch API
- Google Fonts
- Visual Studio Code
- Git and GitHub
- GitHub Pages

## Project Files
- `index.html` – Main website structure and linked resources.
- `style.css` – Main styling and responsive layouts.
- `script.js` – Website components and page navigation.
- `lash-viewer.css` – Lash gallery styling.
- `lash-viewer.js` – API integration and interactive lash viewer.
- `lashes.json` – Data for the 11 lash styles.
- `images/` – Homepage and salon artwork.
- `images/lashes/` – All 11 individual lash pictures.
- `README.md` – Project documentation.

## Deployment
I published my capstone project using GitHub Pages.

1. Created a separate GitHub repository for the capstone.
2. Uploaded the website files, images, JavaScript, CSS, and JSON data.
3. Used GitHub commits to document development progress.
4. Opened the repository's Settings and selected Pages.
5. Selected **Deploy from a branch**, using `main` and `/(root)`.
6. Published the website and tested it online.

## Testing
I tested the website's navigation, interactive gallery, image loading, and desktop and mobile layouts.

I also used Microsoft Edge Developer Tools to inspect the Network panel and confirm that the lash viewer sends a request to the GitHub REST API endpoint.

## Live Website
https://botswanajohnson.github.io/pink-venom-beauty-studio-capstone/

## GitHub Repository
https://github.com/botswanajohnson/pink-venom-beauty-studio-capstone

## Reflection
For my final capstone, I wanted to build on the Pink Venom Beauty Studio website while introducing more advanced web development features.

One of the biggest challenges was organizing the lash images and ensuring their paths matched the JSON data and project folders. I also improved the mobile layout so the original beauty service pictures display correctly on smaller screens.

This project helped me practice working with APIs, dynamically updating webpage content, troubleshooting JavaScript and image errors, developing responsive layouts, and publishing a website through GitHub Pages.

I am proud of the progress from my original single-page application to a more interactive and responsive capstone website.


## How to Run the Project

1. Download or clone the GitHub repository.
2. Extract the ZIP file if necessary.
3. Open the project folder in Visual Studio Code.
4. Open `index.html` using a local web server, such as the VS Code Live Server extension.
5. Use the navigation menu to explore the website.
6. Select Lash Looks to browse all 11 lash styles.

An internet connection is needed to load Bootstrap, Google Fonts, and the GitHub REST API.