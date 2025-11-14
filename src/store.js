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

    const openingWrapper = document.createElement("div");
    openingWrapper.classList.add("opening-wrapper");
    openingHours.appendChild(openingWrapper)
    
    function addOpenHours(day, time) {
        const openingTimes = document.createElement("div");
        openingTimes.classList.add("opening-times")

        const openP = document.createElement("p");
        openP.textContent = day;

        const openTime = document.createElement("p");
        openTime.textContent = time;

        openingTimes.appendChild(openP);
        openingTimes.appendChild(openTime);

        return openingTimes;
    }

    openingWrapper.appendChild(
        addOpenHours("Monday", "CLOSED")
    );
    openingWrapper.appendChild(
        addOpenHours("Tuesday", "14:00 - 20:00")
    );
    openingWrapper.appendChild(
        addOpenHours("Wednesday", "14:00 - 20:00")
    );
    openingWrapper.appendChild(
        addOpenHours("Thursday", "12:00 - 20:00")
    );
    openingWrapper.appendChild(
        addOpenHours("Friday", "12:00 - 20:00")
    );
    openingWrapper.appendChild(
        addOpenHours("Saturday", "14:00 - 23:30")
    );
    openingWrapper.appendChild(
        addOpenHours("Sunday", "14:00 - 23:30")
    );

    const storeWrapper = document.createElement("div");
    storeWrapper.classList.add("store-wrapper");

    storeWrapper.appendChild(location);
    storeWrapper.appendChild(openingHours);
    storePage.appendChild(storeWrapper);

    return storePage;

}

export { createStorePage }