const hambutton = document.querySelector('#menu')
const navigation = document.querySelector('nav')

hambutton.addEventListener('click', () => {
    navigation.classList.toggle('open');
    hambutton.classList.toggle('open');
});

const yearSpan = document.querySelector('#year');
const currentYear = new Date().getFullYear();
yearSpan.textContent = currentYear;

const lastVisit = localStorage.getItem('lastVisit');
localStorage.setItem('lastVisit', Date.now());
console.log(lastVisit);

const learnMoreButton = document.querySelector('#learn-more');
const infoDialog = document.querySelector('#info-dialog');
const closeDialogButton = document.querySelector('#close-dialog');

if (learnMoreButton && infoDialog) {
    learnMoreButton.addEventListener('click', () => {
        infoDialog.showModal();
    });
}

if (closeDialogButton && infoDialog) {
    closeDialogButton.addEventListener('click', () => {
        infoDialog.close();
    });
}