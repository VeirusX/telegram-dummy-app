
// ==============================
// 1. Telegram Web App
// ==============================

const tg = window.Telegram?.WebApp;
const isTelegram = Boolean(tg && tg.initData);

if (tg) {
    tg.ready();
    tg.expand();
}


// ==============================
// 2. Get HTML Elements
// ==============================

const homePage = document.getElementById("home-page");
const contactPage = document.getElementById("contact-page");

const homeButton = document.getElementById("home-button");
const contactButton = document.getElementById("contact-button");
const backButton = document.getElementById("back-button");
const exitButton = document.getElementById("exit-button");


// ==============================
// 3. Page Navigation
// ==============================

function showPage(page) {

    homePage.classList.remove("active");
    contactPage.classList.remove("active");

    page.classList.add("active");

}


// ==============================
// 4. Home Button
// ==============================

homeButton.addEventListener("click", () => {

    showPage(homePage);

});


// ==============================
// 5. Contact Button
// ==============================

contactButton.addEventListener("click", () => {

    showPage(contactPage);

});


// ==============================
// 6. Back Button
// ==============================

backButton.addEventListener("click", () => {

    showPage(homePage);

});


// ==============================
// 7. Exit Button
// ==============================

exitButton.addEventListener("click", () => {

    if (isTelegram) {
        tg.close();
    } else {
        alert("Exit App works inside Telegram Mini App.");
    }

});
