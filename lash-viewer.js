
/* Pink Venom Beauty Studio */
/* Assignment 7B - Lash Look Collection */
/* API Fetch, Next and Previous Buttons */

(function () {
    "use strict";

    // GitHub REST API for the Pink Venom Lash Collection
    const apiUrl =
        "https://api.github.com/repos/" +
        "botswanajohnson/" +
        "pink-venom-beauty-studio-capstone/" +
        "contents/lashes.json";

    // Track which lash is showing
    let lashIndex = 0;

    // Store the lash collection
    let lashLooks = [];

    // Backup data for local testing
    // The main collection is stored in lashes.json
    const backupLooks = [
        {
            name: "Venom Vixen",
            style: "D Curl Wispy Volume",
            image: "images/lashes/venom-vixen.webp",
            description: "Bold curl with a wispy, full finish."
        },
        {
            name: "Toxic Temptation",
            style: "D & C Curl Wispy Volume",
            image: "images/lashes/toxic-temptation.webp",
            description: "Full, fluffy and effortlessly glam."
        },
        {
            name: "Sweet Venom",
            style: "Natural Wispy",
            image: "images/lashes/sweet-venom.webp",
            description: "Soft, lightweight and natural."
        },
        {
            name: "Doll Bite",
            style: "Wispy Doll Eye",
            image: "images/lashes/doll-bite.webp",
            description: "Fluffy, rounded and eye-opening."
        },
        {
            name: "Viper's Kiss",
            style: "Wispy Cat Eye",
            image: "images/lashes/vipers-kiss.webp",
            description: "Lifted and elongated for a sleek look."
        },
        {
            name: "Serpent Seduction",
            style: "Wispy Squirrel Eye",
            image: "images/lashes/serpent-seduction.webp",
            description: "Full in the center with a flirty lift."
        },
        {
            name: "Hypnotic Gaze",
            style: "Wispy Open Eye",
            image: "images/lashes/hypnotic-gaze.webp",
            description: "Light, airy and beautifully spaced."
        },
        {
            name: "Poison Princess",
            style: "Super Wispy Mix",
            image: "images/lashes/poison-princess.webp",
            description: "Maximum texture with a soft, wispy flow."
        },
        {
            name: "Sweet Poison",
            style: "Wispy D Curl Mix",
            image: "images/lashes/sweet-poison.webp",
            description: "A perfect blend of curl and volume."
        },
        {
            name: "Deadly Obsession",
            style: "Wispy Spikes",
            image: "images/lashes/deadly-obsession.webp",
            description: "Textured, bold and ultra glam."
        },
        {
            name: "Venom After Dark",
            style: "Textured Wispy Volume",
            image: "images/lashes/venom-after-dark.webp",
            description: "Textured, voluminous and ultra glamorous."
        }
    ];

    // Reusable lash collection page component
    function showLashCollection() {
        return `
            <section class="pv-lash-page">

                <div class="pv-lash-intro">
                    <p class="pv-lash-overline">
                        PINK VENOM BEAUTY STUDIO
                    </p>

                    <h1>Lash Look Collection</h1>

                    <p class="pv-lash-subheading">
                        FIND YOUR SIGNATURE LASH STYLE
                    </p>

                    <p>
                        A Little Venom, A Lot of Glam.
                    </p>
                </div>

                <div class="pv-lash-display">

                    <div class="pv-lash-image-frame">

                        <p id="pv-lash-loading"
                           role="status">
                            Loading lash collection...
                        </p>

                        <img id="pv-lash-image"
                             alt="Pink Venom lash style"
                             hidden>

                    </div>

                    <p class="pv-lash-counter"
                       id="pv-lash-counter">
                        Look 1 of 11
                    </p>

                    <h2 class="pv-lash-name"
                        id="pv-lash-name">
                        Venom Vixen
                    </h2>

                    <p class="pv-lash-style"
                       id="pv-lash-style">
                        D Curl Wispy Volume
                    </p>

                    <p class="pv-lash-description"
                       id="pv-lash-description">
                    </p>

                    <p class="pv-lash-error"
                       id="pv-lash-error"
                       role="status"
                       hidden>
                    </p>

                    <button class="pv-lash-button"
                            id="pv-lash-retry"
                            type="button"
                            hidden>
                        Try Again
                    </button>

                    <div class="pv-lash-buttons">

                        <button class="pv-lash-button"
                                id="pv-lash-prev"
                                type="button">
                            ← Previous
                        </button>

                        <button class="pv-lash-button"
                                id="pv-lash-next"
                                type="button">
                            Next →
                        </button>

                    </div>

                </div>

            </section>
        `;
    }

    // Retrieve the collection from the API
    async function fetchLashLooks() {
        let data = null;

        try {
            // Try the GitHub REST API first
            const response = await fetch(apiUrl);

            if (!response.ok) {
                throw new Error("API request failed.");
            }

            const file = await response.json();

            // GitHub returns file content as Base64
            const decoded = atob(
                file.content.replace(/\s/g, "")
            );

            data = JSON.parse(decoded);

        } catch (error) {
            console.log(
                "GitHub API unavailable. Trying local JSON."
            );

            try {
                // Try the local JSON file
                const response = await fetch("lashes.json");

                if (!response.ok) {
                    throw new Error("Local JSON unavailable.");
                }

                data = await response.json();

            } catch (localError) {
                // Allow names and buttons to work
                // even during local file testing
                data = backupLooks;
            }
        }

        // Check that we received the 11 looks
        if (!Array.isArray(data) || data.length !== 11) {
            data = backupLooks;
        }

        lashLooks = data;
        lashIndex = 0;

        displayLashLook();
    }

    // Display one lash look
    function displayLashLook() {
        if (lashLooks.length === 0) {
            return;
        }

        const look = lashLooks[lashIndex];

        const image = document.getElementById(
            "pv-lash-image"
        );

        if (!image) {
            return;
        }

        const loading = document.getElementById(
            "pv-lash-loading"
        );

        const error = document.getElementById(
            "pv-lash-error"
        );

        const retry = document.getElementById(
            "pv-lash-retry"
        );

        // Update the lash information
        document.getElementById(
            "pv-lash-counter"
        ).textContent =
            "Look " + (lashIndex + 1) +
            " of " + lashLooks.length;

        document.getElementById(
            "pv-lash-name"
        ).textContent = look.name;

        document.getElementById(
            "pv-lash-style"
        ).textContent = look.style;

        document.getElementById(
            "pv-lash-description"
        ).textContent = look.description;

        // Reset image messages
        image.hidden = true;
        loading.hidden = false;
        error.hidden = true;
        retry.hidden = true;

        // Show the image when it loads
        image.onload = function () {
            image.hidden = false;
            loading.hidden = true;
            error.hidden = true;
            retry.hidden = true;
        };

        let triedPng = false;

        // Handle missing images
        image.onerror = function () {

            // Also accept PNG images
            if (
                !triedPng &&
                look.image.endsWith(".webp")
            ) {
                triedPng = true;
                image.src = look.image.replace(
                    ".webp", ".png"
                );
                return;
            }

            loading.hidden = true;
            image.hidden = true;
            error.hidden = false;
            retry.hidden = false;

            error.textContent =
                "This lash image has not been added yet.";
        };

        image.alt =
            look.name + " - " + look.style;

        // Load the selected lash picture
        
        image.src = look.image.replace(".webp", ".png");


        // Disable buttons at the first and last looks
        document.getElementById(
            "pv-lash-prev"
        ).disabled = lashIndex === 0;

        document.getElementById(
            "pv-lash-next"
        ).disabled =
            lashIndex === lashLooks.length - 1;
    }

    // Prepare the lash viewer
    function setupLashViewer() {

        // Keep the original website page renderer
        const originalRenderPage = window.renderPage;

        if (typeof originalRenderPage !== "function") {
            console.error(
                "Load script.js before lash-viewer.js."
            );
            return;
        }

        // Make the homepage lash tile open the viewer
        function connectHomeLashes() {
            const lashTile = document.querySelector(
                ".pv-home-services .pv-home-tile"
            );

            if (lashTile) {
                lashTile.dataset.page = "lashes";
            }
        }

        // Extend the existing page navigation
        window.renderPage = function (page) {

            if (page === "lashes") {

                document.getElementById(
                    "app"
                ).innerHTML = showLashCollection();

                // Highlight Lash Looks in the navbar
                document.querySelectorAll(
                    ".pv-nav-links .nav-link"
                ).forEach(function (button) {

                    button.classList.toggle(
                        "active",
                        button.dataset.page === "lashes"
                    );

                });

                window.scrollTo(0, 0);

                // Load collection only when needed
                if (lashLooks.length > 0) {
                    displayLashLook();
                } else {
                    fetchLashLooks();
                }

                return;
            }

            // All original website pages still work
            originalRenderPage(page);

            if (page === "home") {
                connectHomeLashes();
            }
        };

        // Add Lash Looks to the real navigation
        const navLinks = document.querySelector(
            ".pv-nav-links"
        );

        if (navLinks) {
            const lashButton =
                document.createElement("button");

            lashButton.type = "button";
            lashButton.className = "nav-link";
            lashButton.dataset.page = "lashes";
            lashButton.textContent = "Lash Looks";

            navLinks.appendChild(lashButton);
        }

        // Connect the existing homepage lash tile
        connectHomeLashes();

        // Handle the Previous and Next buttons
        document.addEventListener(
            "click",
            function (event) {

                if (event.target.closest("#pv-lash-next")) {
                    if (
                        lashIndex < lashLooks.length - 1
                    ) {
                        lashIndex++;
                        displayLashLook();
                    }
                }

                if (event.target.closest("#pv-lash-prev")) {
                    if (lashIndex > 0) {
                        lashIndex--;
                        displayLashLook();
                    }
                }

                if (event.target.closest("#pv-lash-retry")) {
                    displayLashLook();
                }
            }
        );
    }

    // Wait until the HTML is ready
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            setupLashViewer
        );
    } else {
        setupLashViewer();
    }

})();
