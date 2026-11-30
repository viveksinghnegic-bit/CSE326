const routes = [
    {
        number: "01",
        name: "Hostel to Academic Zone",
        area: "Boys Hostel, Girls Hostel",
        start: "Boys Hostel Gate",
        destination: "Block 32 · Academic Zone",
        driver: { name: "Arjun Mehta", phone: "+919000010101" },
        stops: [
            { name: "Boys Hostel Gate", time: "08:00 AM", detail: "Starting point" },
            { name: "Girls Hostel Gate", time: "08:06 AM", detail: "Hostel stop" },
            { name: "University Hospital", time: "08:12 AM", detail: "Main road stop" },
            { name: "Block 32", time: "08:20 AM", detail: "Academic destination" }
        ]
    },
    {
        number: "02",
        name: "Hostel to Library & LIT",
        area: "Girls Hostel, Library",
        start: "Girls Hostel Gate",
        destination: "Central Library · LIT",
        driver: { name: "Rohan Sharma", phone: "+919000010102" },
        stops: [
            { name: "Girls Hostel Gate", time: "09:00 AM", detail: "Starting point" },
            { name: "Lovely Mall", time: "09:07 AM", detail: "Shopping area" },
            { name: "Central Library", time: "09:14 AM", detail: "Library stop" },
            { name: "LIT Building", time: "09:22 AM", detail: "Academic destination" }
        ]
    },
    {
        number: "03",
        name: "Main Gate Campus Loop",
        area: "Main Gate, Engineering",
        start: "Main Gate",
        destination: "Engineering Block",
        driver: { name: "Kabir Singh", phone: "+919000010103" },
        stops: [
            { name: "Main Gate", time: "10:00 AM", detail: "Starting point" },
            { name: "Engineering Block", time: "10:08 AM", detail: "Academic stop" },
            { name: "University Hospital", time: "10:15 AM", detail: "Main road stop" },
            { name: "Boys Hostel Gate", time: "10:23 AM", detail: "Final stop" }
        ]
    }
];

const routeList = document.getElementById("routeList");
const routeSelect = document.getElementById("routeSelect");
const timeline = document.getElementById("timeline");
const routeSummary = document.getElementById("routeSummary");
const searchInput = document.getElementById("searchInput");
const searchMessage = document.getElementById("searchMessage");

function showRoutes(routeData) {
    routeList.innerHTML = "";

    if (routeData.length === 0) {
        routeList.innerHTML = "<p class=\"empty-state\">No matching route found. Try another stop or neighbourhood.</p>";
        return;
    }

    routeData.forEach((route) => {
        const card = document.createElement("article");
        card.className = "route-card";
        card.innerHTML = `
            <span class="route-number">BUS ${route.number}</span>
            <h3>${route.name}</h3>
            <p>Area: ${route.area}</p>
            <p class="route-driver"><strong>Driver:</strong> ${route.driver.name}<br>
                <a href="tel:${route.driver.phone}">Call ${route.driver.phone}</a>
            </p>
            <div class="route-endpoints">
                <p><strong>From:</strong> ${route.start}</p>
                <p><strong>To:</strong> ${route.destination}</p>
            </div>
            <button type="button" data-route="${route.number}">View stop timetable →</button>
        `;
        routeList.appendChild(card);
    });
}

function showTimetable(routeNumber) {
    const route = routes.find((item) => item.number === routeNumber);

    if (!route) {
        routeSummary.textContent = "Please select a valid route.";
        timeline.innerHTML = "";
        return;
    }

    routeSummary.innerHTML = `<strong>Bus ${route.number} · ${route.name}</strong>
        <span>${route.start} → ${route.destination}</span>
        <span class="summary-driver">Driver: ${route.driver.name} · <a href="tel:${route.driver.phone}">Call ${route.driver.phone}</a></span>`;
    timeline.innerHTML = "";

    route.stops.forEach((stop, index) => {
        const stopItem = document.createElement("div");
        stopItem.className = "timeline-stop";
        stopItem.innerHTML = `
            <time>${stop.time}</time>
            <strong>${index + 1}. ${stop.name}</strong>
            <span>${stop.detail}</span>
        `;
        timeline.appendChild(stopItem);
    });
}

routes.forEach((route) => {
    const option = document.createElement("option");
    option.value = route.number;
    option.textContent = `Bus ${route.number} — ${route.name}`;
    routeSelect.appendChild(option);
});

function searchRoutes(event) {
    event.preventDefault();
    const searchText = searchInput.value.trim().toLowerCase();

    if (!searchText) {
        showRoutes(routes);
        searchMessage.textContent = "Showing all routes.";
        return;
    }

    const matchingRoutes = routes.filter((route) => {
        const routeDetails = [
            route.number,
            `bus ${route.number}`,
            `route ${route.number}`,
            route.name,
            route.area,
            route.start,
            route.destination,
            ...route.stops.map((stop) => stop.name)
        ].join(" ").toLowerCase();

        return routeDetails.includes(searchText);
    });

    showRoutes(matchingRoutes);
    searchMessage.textContent = `${matchingRoutes.length} ${matchingRoutes.length === 1 ? "route" : "routes"} found.`;
}

document.getElementById("routeSearch").addEventListener("submit", searchRoutes);

routeList.addEventListener("click", (event) => {
    if (event.target.tagName === "BUTTON") {
        routeSelect.value = event.target.getAttribute("data-route");
        showTimetable(routeSelect.value);
        document.getElementById("timetable").scrollIntoView({ behavior: "smooth" });
    }
});

routeSelect.addEventListener("change", () => {
    showTimetable(routeSelect.value);
});

searchInput.addEventListener("input", () => {
    if (searchInput.value.trim() === "") {
        showRoutes(routes);
        searchMessage.textContent = "Showing all routes.";
    }
});

showRoutes(routes);
showTimetable(routes[0].number);
