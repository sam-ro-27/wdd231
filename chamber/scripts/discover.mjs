export const places = [
    {
        "name": "UTRGV Edinburg Campus",
        "address": "1201 W University Dr, Edinburg, TX 78539",
        "description": "The University of Texas Rio Grande Valley campus in Edinburg, home to students, research, and community events.",
        "image": "images/utrgv.webp"
    },
    {
        "name": "Museum of South Texas History",
        "address": "200 N Closner Blvd, Edinburg, TX 78541",
        "description": "A museum in downtown Edinburg that shares the history of South Texas and the Rio Grande Valley.",
        "image": "images/museum.webp"
    },
    {
        "name": "Edinburg Scenic Wetlands and World Birding Center",
        "address": "714 S Raul Longoria Rd, Edinburg, TX 78542",
        "description": "Wetlands, trails, and bird watching in Edinburg, with native plants and wildlife.",
        "image": "images/wetlands.webp"
    },
    {
        "name": "Hidalgo County Courthouse",
        "address": "100 N Closner Blvd, Edinburg, TX 78541",
        "description": "The Hidalgo County Courthouse in downtown Edinburg, the center of county government.",
        "image": "images/courthouse.webp"
    },
    {
        "name": "Edinburg City Hall",
        "address": "415 W University Dr, Edinburg, TX 78539",
        "description": "Edinburg City Hall, where city offices and public meetings are held.",
        "image": "images/city-hall.webp"
    },
    {
        "name": "Edinburg Municipal Park",
        "address": "1501 S Veterans Blvd, Edinburg, TX 78539",
        "description": "A large park in Edinburg with fields, playgrounds, and places for families to gather.",
        "image": "images/park.webp"
    },
    {
        "name": "Downtown Edinburg",
        "address": "W University Dr, Edinburg, TX 78541",
        "description": "Downtown Edinburg, with local shops, restaurants, and community events.",
        "image": "images/downtown.webp"
    },
    {
        "name": "Edinburg Sports Complex",
        "address": "3102 S Doolittle Rd, Edinburg, TX 78542",
        "description": "A sports complex in Edinburg with fields for soccer, baseball, and other sports.",
        "image": "images/sports.webp"
    }
    import { places } from "../data/discover.mjs";

const message = document.querySelector("#visit-message");
const lastVisit = localStorage.getItem("lastVisit");
const now = Date.now();

if (!lastVisit) {
    message.textContent = "Welcome! Let us know if you have any questions.";
} else {
    const days = Math.floor((now - Number(lastVisit)) / 86400000);
    if (days < 1) {
        message.textContent = "Back so soon! Awesome!";
    } else if (days === 1) {
        message.textContent = "You last visited 1 day ago.";
    } else {
        message.textContent = `You last visited ${days} days ago.`;
    }
}

localStorage.setItem("lastVisit", now);
];