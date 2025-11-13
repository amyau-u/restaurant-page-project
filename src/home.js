import favicon from './assets/images/favicon.png';

const head = document.querySelector("head");
const socialsIcons = document.createElement("link");
socialsIcons.rel

const body = document.querySelector("body");

function createHeader() {

    const header = document.createElement("header");
    const logo = document.createElement("div");
    logo.classList.add("logo");
    const cafeName = document.createElement("h1");
    cafeName.classList.add("cafeName");
    cafeName.textContent = "Seabreeze Café";

    body.appendChild(header);
    header.appendChild(logo);
    logo.appendChild(cafeName);

    const navbar = document.createElement("nav");
    const homeButton = document.createElement("button")
    homeButton.classList.add("homeButton");
    homeButton.textContent = "Home";
    const menuButton = document.createElement("button")
    menuButton.classList.add("menuButton");
    menuButton.textContent = "Menu";
    const storesButton = document.createElement("button")
    storesButton.classList.add("storesButton");
    storesButton.textContent = "Stores";
    const bookButton = document.createElement("button")
    bookButton.classList.add("bookButton");
    bookButton.textContent = "Book Now";

    header.appendChild(navbar);
    navbar.appendChild(homeButton);
    navbar.appendChild(menuButton);
    navbar.appendChild(storesButton);
    navbar.appendChild(bookButton);

}

function createHome() {

    const home = document.createElement("div");
    home.classList.add("home")
    body.appendChild(home);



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
}

function createFooter() {

    const footer = document.createElement("footer");

    const contact = document.createElement("div")
    contact.classList.add("contact");
    contact.textContent = "Contact Us"
    const phone = document.createElement("p");
    phone.classList.add("phone");
    phone.textContent = "+44 (0)7449717545";

    body.appendChild(footer);
    footer.appendChild(contact);
    contact.appendChild(phone);

    const socials = document.createElement("ul");
    socials.classList.add("socials");


    function createSocialIcon(iconClass, href) {
        const li = document.createElement("li");
        const link = document.createElement("a");
        const icon = document.createElement("i");
        link.href = href;
        icon.classList.add(iconClass);

        link.appendChild(icon);
        li.appendChild(link);
        return li;
    }

    socials.appendChild(createSocialIcon("ri-instagram-line", "#"));
    socials.appendChild(createSocialIcon("ri-facebook-circle-line", "#"));
    socials.appendChild(createSocialIcon("ri-twitter-line", "#"));

    footer.appendChild(socials);

    const copyright = document.createElement("span");
    copyright.classList.add("copyright");
    copyright.textContent = "© 2025 Seabreeze Café. All rights reserved."

    footer.appendChild(copyright);
}

export { createHome, createHeader, createFooter };


