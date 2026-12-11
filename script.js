
/* Pink Venom Beauty Studio */
/* Final Capstone Project */

// Get the main parts of the website
const app = document.getElementById("app");
const header = document.getElementById("site-header");
const footer = document.getElementById("site-footer");

// Keep track of the current page
let currentPage = "home";

// Original beauty services
const services = [
    {
        name: "Lash Extensions",
        description: "Beautiful lashes for a glamorous look.",
        price: "$85"
    },
    {
        name: "Nail Services",
        description: "Stylish nails with a luxury finish.",
        price: "$55"
    },
    {
        name: "Brow Styling",
        description: "Perfectly shaped and defined eyebrows.",
        price: "$25"
    },
    {
        name: "Hair Styling",
        description: "Gorgeous hairstyles for any occasion.",
        price: "$75"
    }
];

// Icons for the homepage service tiles
function createHomeIcon(type) {

    if (type === "lashes") {
        return `
            <svg viewBox="0 0 64 64"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="3"
                 stroke-linecap="round"
                 aria-hidden="true">
                <path d="M5 26 Q32 50 59 26"/>
                <path d="M13 33 L7 39"/>
                <path d="M22 39 L18 47"/>
                <path d="M32 41 L32 50"/>
                <path d="M42 39 L46 47"/>
                <path d="M51 33 L57 39"/>
            </svg>
        `;
    }

    if (type === "nails") {
        return `
            <svg viewBox="0 0 64 64"
                 fill="currentColor"
                 aria-hidden="true">
                <rect x="25" y="6"
                      width="14" height="19"
                      rx="2"/>
                <path d="M21 27 H43
                         V51
                         Q43 56 38 56
                         H26
                         Q21 56 21 51 Z"/>
            </svg>
        `;
    }

    if (type === "hair") {
        return `
            <svg viewBox="0 0 64 64"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="3"
                 stroke-linecap="round"
                 stroke-linejoin="round"
                 aria-hidden="true">
                <path d="M32 10
                         C17 10 12 23 17 35
                         C20 43 13 47 10 54"/>
                <path d="M32 10
                         C47 10 52 23 47 35
                         C44 43 51 47 54 54"/>
                <path d="M18 27
                         C22 17 29 16 34 19
                         C39 21 43 27 45 33"/>
                <path d="M24 29
                         C23 40 28 46 22 55"/>
                <path d="M40 29
                         C41 40 36 46 42 55"/>
                <path d="M27 18 Q32 30 44 28"/>
            </svg>
        `;
    }

    if (type === "brows") {
        return `
            <svg viewBox="0 0 64 64"
                 fill="none"
                 stroke="currentColor"
                 stroke-width="3"
                 stroke-linecap="round"
                 aria-hidden="true">
                <path d="M8 23 Q20 12 31 22"/>
                <path d="M34 22 Q45 12 56 23"/>
                <path d="M8 34 Q20 45 31 34"/>
                <path d="M34 34 Q45 45 56 34"/>
                <path d="M16 34 Q20 28 25 34"/>
                <path d="M39 34 Q44 28 49 34"/>
                <path d="M31 38 L29 47 Q32 50 35 47"/>
            </svg>
        `;
    }

    return "";
}

// Reusable homepage service tile
function createHomeTile(name, icon) {
    return `
        <button class="pv-home-tile"
                type="button"
                data-page="services">

            <span class="pv-tile-icon">
                ${createHomeIcon(icon)}
            </span>

            <span class="pv-tile-name">
                ${name}
            </span>

        </button>
    `;
}

// Navigation component
function createHeader() {
    return `
        <nav class="navbar pv-navbar">

            <div class="pv-nav-container">

                <button class="pv-brand"
                        type="button"
                        data-page="home"
                        aria-label="Pink Venom Beauty Studio Home">

                    <span class="pv-brand-crown"
                          aria-hidden="true">♛</span>

                    <span class="pv-brand-name">
                        Pink Venom
                    </span>

                    <span class="pv-brand-subtitle">
                        BEAUTY STUDIO
                    </span>

                </button>

                <div class="pv-nav-links">

                    <button class="nav-link"
                            data-page="home">
                        Home
                    </button>

                    <button class="nav-link"
                            data-page="services">
                        Services
                    </button>

                    <button class="nav-link"
                            data-page="about">
                        About
                    </button>

                    <button class="nav-link"
                            data-page="portfolio">
                        Portfolio
                    </button>

                    <button class="nav-link"
                            data-page="products">
                        Products
                    </button>

                </div>

                <button class="pv-nav-book"
                        type="button"
                        data-page="booking">
                    Book Appointment
                </button>

            </div>

        </nav>
    `;
}

// Reusable service card component
function createServiceCard(service) {
    return `
        <div class="col-md-6 col-lg-3">

            <div class="service-card">

                <h3>${service.name}</h3>

                <p>${service.description}</p>

                <p class="service-price">
                    Starting at ${service.price}
                </p>

                <button class="btn btn-gold"
                        data-service="${service.name}">
                    View Details
                </button>

            </div>

        </div>
    `;
}

// Redesigned Home page component
function showHome() {
    return `
        <section class="pv-home">

            <div class="pv-hero">

                <!-- The salon artwork will be added with CSS -->
                <div class="pv-salon-background"
                     aria-hidden="true"></div>

                <!-- The snake artwork will go here -->
                <div class="pv-snake-art"
                     aria-hidden="true"></div>

                <div class="pv-hero-content">

                    <span class="pv-hero-crown"
                          aria-hidden="true">♛</span>

                    <h1 class="pv-hero-title">
                        Pink Venom
                    </h1>

                    <p class="pv-hero-subtitle">
                        BEAUTY STUDIO
                    </p>

                    <p class="pv-hero-tagline">
                        A Little Venom, A Lot of Glam.
                    </p>

                    <button class="btn pv-hero-book"
                            type="button"
                            data-page="booking">
                        Book Your Appointment
                        <span aria-hidden="true">→</span>
                    </button>

                </div>

            </div>

            <div class="pv-home-services">

                ${createHomeTile(
                    "Lash Extensions", "lashes"
                )}

                ${createHomeTile(
                    "Nail Services", "nails"
                )}

                ${createHomeTile(
                    "Hair Styling", "hair"
                )}

                ${createHomeTile(
                    "Brow Styling", "brows"
                )}

            </div>

        </section>
    `;
}

// Services page component
function showServices() {
    return `
        <section class="pv-inner-page">

            <div class="section-intro">

                <h2>Our Beauty Services</h2>

                <p>
                    Treat yourself to a little luxury.
                </p>

            </div>

            <div class="row g-4">

                ${services.map(createServiceCard).join("")}

            </div>

            <p id="service-message"
               aria-live="polite"></p>

        </section>
    `;
}

// About page component
function showAbout() {
    return `
        <section class="pv-inner-page">

            <h2>About Pink Venom</h2>

            <div class="about-box">

                <h3>Beauty With Attitude</h3>

                <p>
                    Welcome to Pink Venom Beauty Studio,
                    where beauty, confidence, and luxury
                    come together.
                </p>

                <p>
                    Our goal is to help every client
                    feel beautiful, confident, and
                    ready to take on the world.
                </p>

                <p class="slogan">
                    A Little Venom, A Lot of Glam.
                </p>

                <button class="btn btn-pink"
                        data-page="services">
                    View Our Services
                </button>

            </div>

        </section>
    `;
}

// Portfolio page component
function showPortfolio() {
    return `
        <section class="pv-inner-page">

            <h2>My Web Design Portfolio</h2>

            <div class="about-box">

                <h3>Featured Project</h3>

                <h3>Pink Venom Beauty Studio</h3>

                <p>
                    A luxury beauty studio website
                    created using HTML, CSS,
                    JavaScript, and Bootstrap.
                </p>

                <p>
                    This project includes reusable
                    components, interactive navigation,
                    and responsive web design.
                </p>

                <h3>Skills Used</h3>

                <p>
                    HTML5 | CSS3 | JavaScript |
                    Bootstrap | UI/UX Design
                </p>

                <a class="btn btn-gold"
                   href="https://github.com/botswanajohnson/pink-venom-beauty-studio-capstone"
                   target="_blank"
                   rel="noopener noreferrer">
                    View My GitHub Project
                </a>

            </div>

        </section>
    `;
}

// Products page - can be expanded later
function showProducts() {
    return `
        <section class="pv-inner-page">

            <h2>Pink Venom Products</h2>

            <div class="about-box">

                <h3>Beauty With a Little Venom</h3>

                <p>
                    Our beauty product collection
                    is being prepared.
                </p>

                <button class="btn btn-pink"
                        data-page="services">
                    Explore Our Services
                </button>

            </div>

        </section>
    `;
}

// Booking page - demonstration only
function showBooking() {
    return `
        <section class="pv-inner-page">

            <h2>Book Your Appointment</h2>

            <div class="about-box">

                <h3>Your Glam Experience Starts Here</h3>

                <p>
                    Explore our beauty services and
                    find your perfect glam look.
                </p>

                <p>
                    Online appointment scheduling
                    is not yet available.
                </p>

                <button class="btn btn-pink"
                        data-page="services">
                    View Available Services
                </button>

            </div>

        </section>
    `;
}

// Footer component
function createFooter() {
    return `
        <div class="footer">

            <p>Pink Venom Beauty Studio</p>

            <p class="footer-slogan">
                A Little Venom, A Lot of Glam.
            </p>

            <p>
                &copy; ${new Date().getFullYear()}
                Pink Venom Beauty Studio
            </p>

        </div>
    `;
}

// Display the selected page without reloading
function renderPage(page) {

    currentPage = page;

    if (currentPage === "home") {
        app.innerHTML = showHome();

    } else if (currentPage === "services") {
        app.innerHTML = showServices();

    } else if (currentPage === "about") {
        app.innerHTML = showAbout();

    } else if (currentPage === "portfolio") {
        app.innerHTML = showPortfolio();

    } else if (currentPage === "products") {
        app.innerHTML = showProducts();

    } else if (currentPage === "booking") {
        app.innerHTML = showBooking();

    } else {
        currentPage = "home";
        app.innerHTML = showHome();
    }

    // Highlight the current navigation button
    document.querySelectorAll(".nav-link").forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.page === currentPage
        );

    });

    // Return to the top of the page
    window.scrollTo(0, 0);
}

// Handle navigation and service clicks
document.addEventListener("click", function(event) {

    // Check if a navigation button was clicked
    const pageButton = event.target.closest("[data-page]");

    if (pageButton) {
        renderPage(pageButton.dataset.page);
        return;
    }

    // Check if a service button was clicked
    const serviceButton = event.target.closest("[data-service]");

    if (serviceButton) {

        const selectedService = services.find(service =>
            service.name === serviceButton.dataset.service
        );

        const message = document.getElementById(
            "service-message"
        );

        if (selectedService && message) {

            message.textContent =
                selectedService.name + ": " +
                selectedService.description +
                " Starting at " +
                selectedService.price + ".";

        }
    }
});

// Load the navigation and footer
header.innerHTML = createHeader();
footer.innerHTML = createFooter();

// Start the website on the Home page
renderPage("home");
