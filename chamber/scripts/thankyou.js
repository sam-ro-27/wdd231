const params = new URLSearchParams(window.location.search);

document.querySelector("#first-name").textContent = params.get("fname");
document.querySelector("#last-name").textContent = params.get("lname");
document.querySelector("#email").textContent = params.get("email");
document.querySelector("#phone").textContent = params.get("phone");
document.querySelector("#business").textContent = params.get("company");
document.querySelector("#timestamp").textContent = params.get("timestamp");