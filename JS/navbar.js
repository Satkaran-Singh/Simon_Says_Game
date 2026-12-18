// Load Shared Navbar

fetch("components/navbar.html")
    .then(response => response.text())
    .then(data => {
        document.getElementById("navbar-container").innerHTML = data;

        const currentPage = window.location.pathname.split("/").pop() || "index.html";

        // Highlight active navigation link
        document.querySelectorAll(".nav-links a").forEach(link => {
            if (link.getAttribute("href") === currentPage) {
                link.classList.add("active");
            }
        });

        // Change navbar button on Game page
        const actionButton = document.getElementById("navbar-action");

        if (currentPage === "game.html") {
            actionButton.href = "instructions.html";
            actionButton.textContent = "Game Rules ?";
            actionButton.classList.add("active");
        }
    })
    .catch(error => console.error("Navbar loading failed:", error));