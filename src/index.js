import "./style.css";
import { createHome } from "./home";
import { createMenu } from "./menu";
import { createStorePage } from "./store";

const body = document.querySelector("body");

const homePage = createHome();
const menuPage = createMenu();
const storePage = createStorePage();

menuPage.style.display = "none";
storePage.style.display = "none";

function clearContent() {
    [homePage, menuPage, storePage].forEach(page => {
        if (page) page.style.display = "none";
    });
}

const homeButton = document.querySelector(".home-button");
const menuButton = document.querySelector(".menu-button");
const storeButton = document.querySelector(".store-button");

homeButton.addEventListener("click", () => {
    clearContent();
    homePage.style.display = "block";
});

menuButton.addEventListener("click", () => {
    clearContent();
    menuPage.style.display = "block";
});

storeButton.addEventListener("click", () => {
    clearContent();
    storePage.style.display = "block";
});
