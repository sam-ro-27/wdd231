import { calculatorItems } from "../data/calculator.mjs";

async function displayItems() {
    try {
        const container = document.querySelector('#items');
        calculatorItems.forEach((item) => {
            const card = document.createElement('div');
            card.innerHTML = `<h3>${item.name}</h3><p>Type: ${item.type}</p><p>Level: ${item.level}</p><p>${item.description}</p>`;
            container.appendChild(card);
        });
    } catch (error) {
        console.error(error);
    }
}

displayItems();