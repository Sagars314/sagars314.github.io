
const tools = [
    {
        name: "Saga X Grabber",
        description: "Note : As of (27-Nov-2026) its named as Social Media Grabber",
        category: "grabbers",
        icon: "fa-download",
        color: "blue",
        url: "https://chromewebstore.google.com/detail/social-media-grabber/fokbofibfdioiidbhkndjpcemfdjidde"
    },
    {
        name: "Saga Reel Grabber",
        description: "Note : As of (27-Nov-2026) its named as Social Media Grabber",
        category: "grabbers",
        icon: "fa-film",
        color: "purple",
        url: "https://chromewebstore.google.com/detail/social-media-grabber/fokbofibfdioiidbhkndjpcemfdjidde"
    }
];

const grid = document.getElementById("tools-grid");
const searchInput = document.getElementById("search");
const emptyState = document.getElementById("empty-state");
const filters = document.querySelectorAll(".filter");

let activeCategory = "all";

function renderTools() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    const filteredTools = tools.filter(tool => {
        const matchesSearch =
            tool.name.toLowerCase().includes(searchTerm) ||
            tool.description.toLowerCase().includes(searchTerm);

        const matchesCategory =
            activeCategory === "all" ||
            tool.category === activeCategory;

        return matchesSearch && matchesCategory;
    });

    grid.innerHTML = filteredTools.map((tool, index) => `
        <a
            href="${escapeAttribute(tool.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="tool-card"
            style="animation-delay: ${index * 0.07}s"
        >
            <div class="tool-icon ${escapeAttribute(tool.color)}">
                <i class="fa-solid ${escapeAttribute(tool.icon)}"></i>
            </div>

            <h3>${escapeHTML(tool.name)}</h3>

            <p>${escapeHTML(tool.description)}</p>

            <div class="tool-card-footer">
                <span class="open-label">OPEN TOOL</span>
                <i class="fa-solid fa-arrow-up-right-from-square arrow-icon"></i>
            </div>
        </a>
    `).join("");

    emptyState.style.display =
        filteredTools.length === 0 ? "block" : "none";

    document.getElementById("visible-count").textContent =
        `${String(filteredTools.length).padStart(2, "0")} TOOLS`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

function escapeAttribute(value) {
    return escapeHTML(value);
}

// Search
searchInput.addEventListener("input", renderTools);

// Category filters
filters.forEach(button => {
    button.addEventListener("click", () => {
        filters.forEach(filter => filter.classList.remove("active"));

        button.classList.add("active");
        activeCategory = button.dataset.category;

        renderTools();
    });
});

// Keyboard shortcut: press "/" to search
document.addEventListener("keydown", event => {
    if (
        event.key === "/" &&
        !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)
    ) {
        event.preventDefault();
        searchInput.focus();
    }

    if (event.key === "Escape") {
        searchInput.blur();
    }
});

// Dynamic tool count
document.getElementById("tool-count").textContent =
    String(tools.length).padStart(2, "0");

// Current year
document.getElementById("year").textContent =
    new Date().getFullYear();

// Initial render
renderTools();
