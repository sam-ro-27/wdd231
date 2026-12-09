async function displayItems() {
    try {
        const response = await fetch('data/calculator.json');
        const calculatorItems = await response.json();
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