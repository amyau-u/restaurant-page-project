const content = document.querySelector(".content");

function createHome() {

    const home = document.createElement("div");
    home.classList.add("home")
    content.appendChild(home);
    const mainHome = document.querySelector(".home");

    //------- SECTION 1 -------

    const section1 = document.createElement("div");
    section1.classList.add("section1");
    const banner = document.createElement("div");
    banner.classList.add("banner");
    const welcome = document.createElement("h2");
    welcome.classList.add("welcome");
    welcome.textContent = "Welcome to Seabreeze Café — Paldea’s Freshest Flavors"

    mainHome.appendChild(section1);
    section1.appendChild(banner);
    banner.appendChild(welcome);

    //------- SECTION 2 -------

    const section2 = document.createElement("div");
    section2.classList.add("section2");
    const story = document.createElement("h3");
    story.textContent = "Our Story";
    const desc1 = document.createElement("p");
    desc1.textContent = "Nestled along the sparkling Paldean coast, Seabreeze Café is the perfect place to relax, recharge, and enjoy the region’s finest tastes.";
    const desc2 = document.createElement("p");
    desc2.textContent = "From hearty sandwiches and power-boosting meals to sweet treats, refreshing drinks, and specialty dishes crafted for trainers and Pokémon alike, we offer something for every appetite.";
    const desc3 = document.createElement("p");
    desc3.textContent = "Step inside, savor the breeze, and explore a full menu of Paldea’s best culinary delights.";

    mainHome.appendChild(section2);
    section2.appendChild(story);
    section2.appendChild(desc1);
    section2.appendChild(desc2);
    section2.appendChild(desc3);

    return home;
}

export { createHome };


