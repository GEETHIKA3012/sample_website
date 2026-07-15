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
    },
    {
        id: 7,
        title: "European Geosciences Union (EGU) General Assembly",
        category: "symposium",
        year: "2026",
        date: "Apr 19–24, 2026",
        day: "19",
        month: "APR",
        location: "Vienna, Austria & Online",
        desc: "The premier annual event for geosciences, bringing together scientists from all over the world covering all disciplines of Earth, planetary, and space sciences.",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=80",
        detailsLink: "#",
        registerLink: "#",
        isRecurring: true,
        subEvents: [
            { year: "2026", date: "Apr 19-24, 2026", location: "Vienna, Austria", detailsLink: "#" },
            { year: "2025", date: "Apr 27-May 2, 2025", location: "Vienna, Austria", detailsLink: "#" },
            { year: "2024", date: "Apr 14-19, 2024", location: "Vienna, Austria", detailsLink: "#" }
        ]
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
    // Sort events in reverse chronological order (Newest to Oldest)
    eventsData.sort((a, b) => Number(b.year) - Number(a.year));
    
    renderEvents(eventsData);
    setup
