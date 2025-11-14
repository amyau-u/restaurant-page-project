function createStorePage() {

    const content = document.querySelector(".content");
    const storePage = document.createElement("div");
    storePage.classList.add("store-page")

    content.appendChild(storePage);

    const location = document.createElement("div");
    location.classList.add("location");
    const locationTitle = document.createElement("h4");
    locationTitle.classList.add("location-title");
    locationTitle.textContent = "Location"
    const address = document.createElement("p");
    address.classList.add("address");
    address.textContent = "9 Marisol Promenade\nCascarrafa\nPaldea\nPD-09123";
    address.style.whiteSpace = "pre-line";

    storePage.appendChild(location);
    location.appendChild(locationTitle);
    location.appendChild(address);

    const openingHours = document.createElement("div");
    openingHours.classList.add("opening-hours");
    const openingTitle = document.createElement("h4");
    openingTitle.classList.add("opening-title");
    openingTitle.textContent = "Opening Hours";

    storePage.appendChild(openingHours);
    openingHours.appendChild(openingTitle);
    
    function addOpenHours(day, time) {
        const openP = document.createElement("p");
        openP.textContent = day + " " + time;

        return openP;
    }

    openingHours.appendChild(
        addOpenHours("Mon", "CLOSED")
    );
    openingHours.appendChild(
        addOpenHours("Tue", "14:00 - 20:00")
    );
    openingHours.appendChild(
        addOpenHours("Wed", "14:00 - 20:00")
    );
    openingHours.appendChild(
        addOpenHours("Thu", "12:00 - 20:00")
    );
    openingHours.appendChild(
        addOpenHours("Fri", "12:00 - 20:00")
    );
    openingHours.appendChild(
        addOpenHours("Sat", "14:00 - 23:30")
    );
    openingHours.appendChild(
        addOpenHours("Sun", "14:00 - 23:30")
    );

    return storePage;

}

export { createStorePage }