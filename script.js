// Sample route data for the frontend demonstration.
const routes = [
    {
        number: "01", name: "Hostel to Academic Zone", area: "Boys Hostel, Girls Hostel",
        start: "Boys Hostel Gate", destination: "Block 32 · Academic Zone",
        driver: { name: "Arjun Mehta", phone: "+919000010101" },
        stops: ["Boys Hostel Gate", "Girls Hostel Gate", "University Hospital", "Block 32"]
    },
    {
        number: "02", name: "Hostel to Library & LIT", area: "Girls Hostel, Library",
        start: "Girls Hostel Gate", destination: "Central Library · LIT",
        driver: { name: "Rohan Sharma", phone: "+919000010102" },
        stops: ["Girls Hostel Gate", "Lovely Mall", "Central Library", "LIT Building"]
    },
    {
        number: "03", name: "Main Gate Campus Loop", area: "Main Gate, Engineering",
        start: "Main Gate", destination: "Engineering Block",
        driver: { name: "Kabir Singh", phone: "+919000010103" },
        stops: ["Main Gate", "Engineering Block", "University Hospital", "Boys Hostel Gate"]
    }
];

const routeList = document.getElementById("routeList");
const routeSelect = document.getElementById("routeSelect");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

function showRoutes(routeData) {
    routeList.innerHTML = routeData.map((r) => `
        <article class="route-card">
            <div class="route-card-top"><span class="route-number">BUS ${r.number}</span><span class="route-tag">SAMPLE ROUTE</span></div>
            <h3>${r.name}</h3>
            <p>Area: ${r.area}</p>
            <p class="route-driver"><strong>Driver:</strong> ${r.driver.name}<br><a href="tel:${r.driver.phone}">Call ${r.driver.phone}</a></p>
            <div class="route-endpoints"><p><strong>From:</strong> ${r.start}</p><p><strong>To:</strong> ${r.destination}</p></div>
            <a class="route-btn" href="#timetable" data-route="${r.number}">View stop timetable →</a>
        </article>`).join("");
}

function searchRoutes(event) {
    if (event) event.preventDefault();
    const q = searchInput.value.trim().toLowerCase();
    const matches = q ? routes.filter((r) =>
        [r.number, r.name, r.area, r.start, r.destination, ...r.stops].join(" ").toLowerCase().includes(q)
    ) : routes;
    showRoutes(matches);
    searchMessage.textContent = q ? `${matches.length} sample route(s) found.` : "Showing all sample routes.";
}

document.getElementById("routeSearch").addEventListener("submit", searchRoutes);
searchInput.addEventListener("input", () => !searchInput.value.trim() && searchRoutes());
routeList.addEventListener("click", (e) => {
    const link = e.target.closest("[data-route]");
    if (link) routeSelect.value = link.dataset.route;
});

showRoutes(routes);
