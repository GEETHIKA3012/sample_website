// HydroClimX Actual and Planned Events Database 
const eventsData = [
    {
        id: 1,
        title: "Natural-Hazard Workshop on Indian Himalayas 2023",
        category: "symposium",
        year: "2023",
        date: "Oct 18, 2023",
        day: "18",
        month: "OCT",
        location: "IIT Roorkee, India",
        desc: "Exploring the Himalayan Frontiers: Geomorphological and Hydrological aspects. Organized in collaboration with University of Potsdam, Germany.",
        image: "https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=600&q=80",
        detailsLink: "#"
    },
    {
        id: 2,
        title: "STAC-X 2022: Space Tech for Compound Extremes",
        category: "workshop",
        year: "2022",
        date: "May 9-20, 2022",
        day: "09",
        month: "MAY",
        location: "Department of Hydrology, IIT Roorkee",
        desc: "Emerging Space Technology Applications to identify, monitor and create awareness on compound climatic and hydrological hazards.",
        image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
        detailsLink: "https://www.hydroclimx.com/events/stac-x-workshop"
    },
    {
        id: 3,
        title: "Advanced AI Tools in Water Resources (AI4WATER)",
        category: "school",
        year: "2023",
        date: "Dec 12, 2023",
        day: "12",
        month: "DEC",
        location: "IIT Roorkee / Hybrid",
        desc: "Interactive hands-on training for applying cutting-edge machine learning and AI algorithms to surface and subsurface hydrological scenarios.",
        image: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=600&q=80",
        detailsLink: "https://www.hydroclimx.com/events/stambh-workshop"
    },
    {
        id: 4,
        title: "Statistical Tools for Big Data in Hydroclimatology (STAMBH)",
        category: "workshop",
        year: "2024",
        date: "Jan 15, 2024",
        day: "15",
        month: "JAN",
        location: "IIT Roorkee",
        desc: "Unlocking structural patterns in hydroclimatic variables through advanced statistical modeling and big data paradigms.",
        image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=600&q=80",
        detailsLink: "#"
    },
    {
        id: 5,
        title: "Indo-German Field School",
        category: "school",
        year: "2024",
        date: "Monthly Series 2024",
        day: "01",
        month: "WEB",
        location: "Joshimath",
        desc: "Explore the field to understand the process",
        image: "https://i0.wp.com/theroutecause.com/wp-content/uploads/2017/11/Himalaya-Feature-Image.jpg?fit=2000%2C1333&ssl=1",
        detailsLink: "#"
    },
    {
        id: 6,
        title: "International Winter School on Natural Hazard Attribution Using Past and Present Data",
        category: "school",
        year: "2027",
        date: "Monthly Series 2027",
        day: "20",
        month: "JAN",
        location: "IIT Roorkee",
        desc: "Bridge the gap between geological records, historical archives, and advanced climate models to master natural hazard attribution.",
        image: "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=600&q=80",
        detailsLink: "#",
        registerLink: "#"
    }
];

// Elements Selection
const eventsGrid = document.getElementById("eventsGrid");
const eventSearch = document.getElementById("eventSearch");
const yearFilter = document.getElementById("yearFilter");
const tagFilters = document.getElementById("tagFilters");
const noResults = document.getElementById("noResults");

// Active States for Filtering
let activeTag = "all";
let activeSearchQuery = "";
let activeYear = "all";

// Initial Load
document.addEventListener("DOMContentLoaded", () => {
    renderEvents(eventsData);
    setupTagFilterListeners();
    setupSearchAndSelectListeners();
});

// Render function
function renderEvents(events) {
    eventsGrid.innerHTML = "";

    if (events.length === 0) {
        noResults.style.display = "block";
        return;
    }

    noResults.style.display = "none";

    events.forEach(event => {
        // Create the Register button HTML ONLY if event.registerLink exists
        const registerButtonHTML = event.registerLink
            ? `<a href="${event.registerLink}" class="btn btn-secondary">Register</a>`
            : '';

        const cardHTML = `
            <div class="event-card" data-category="${event.category}">
                <div class="card-media" style="background-image: url('${event.image}')">
                    <span class="card-badge">${event.category}</span>
                    <div class="calendar-badge">
                        <span class="month">${event.month}</span>
                        <span class="day">${event.day}</span>
                    </div>
                </div>
                <div class="card-content">
                    <h3>${event.title}</h3>
                    <ul class="card-meta-list">
                        <li><i class="fa-solid fa-calendar"></i> ${event.date}</li>
                        <li><i class="fa-solid fa-location-dot"></i> ${event.location}</li>
                    </ul>
                    <p class="card-description">${event.desc}</p>
                    <div class="card-actions">
                        <a href="${event.detailsLink}" class="btn btn-secondary">Read More</a>
                        ${registerButtonHTML}
                    </div>
                </div>
            </div>
        `;
        eventsGrid.insertAdjacentHTML("beforeend", cardHTML);
    });
}

// Set up Tag Buttons Event Listeners (Concept 1 style)
function setupTagFilterListeners() {
    tagFilters.addEventListener("click", (e) => {
        if (e.target.classList.contains("tag-btn")) {
            // Remove active from previous
            document.querySelectorAll(".tag-btn").forEach(btn => btn.classList.remove("active"));

            // Add active state to selected button
            e.target.classList.add("active");
            activeTag = e.target.dataset.filter;

            applyAllFilters();
        }
    });
}

// Set up inputs (Search, drop down filter)
function setupSearchAndSelectListeners() {
    eventSearch.addEventListener("input", (e) => {
        activeSearchQuery = e.target.value.toLowerCase();
        applyAllFilters();
    });

    yearFilter.addEventListener("change", (e) => {
        activeYear = e.target.value;
        applyAllFilters();
    });
}

// Combine logic for Tags + Search Input + Dropdown
function applyAllFilters() {
    const filtered = eventsData.filter(event => {
        const matchesTag = (activeTag === "all" || event.category === activeTag);
        const matchesYear = (activeYear === "all" || event.year === activeYear);
        const matchesSearch = (
            event.title.toLowerCase().includes(activeSearchQuery) ||
            event.desc.toLowerCase().includes(activeSearchQuery) ||
            event.location.toLowerCase().includes(activeSearchQuery)
        );

        return matchesTag && matchesYear && matchesSearch;
    });

    // Sort the filtered results in reverse chronological order before rendering
    filtered.sort((a, b) => Number(b.year) - Number(a.year));

    renderEvents(filtered);
}
