function loadMenu() {
            const container = document.createElement('div');
            
            const heading = document.createElement('h2');
            heading.textContent = "Our Menu";
            heading.style.textAlign = "center";
            container.appendChild(heading);

            const menuGrid = document.createElement('div');
            menuGrid.classList.add('menu-grid');

            const createMenuItem = (name, desc, price) => {
                const item = document.createElement('div');
                item.classList.add('menu-item');
                item.innerHTML = `
                    <h3>${name}</h3>
                    <p>${desc}</p>
                    <div class="price">${price}</div>
                `;
                return item;
            };

            menuGrid.appendChild(createMenuItem("Truffle Fries", "Crispy fries tossed in white truffle oil and parmesan.", "$8.99"));
            menuGrid.appendChild(createMenuItem("Wagyu Burger", "Half-pound wagyu beef, aged cheddar, brioche bun.", "$18.99"));
            menuGrid.appendChild(createMenuItem("Seared Scallops", "Pan-seared jumbo scallops with lemon butter risotto.", "$24.99"));
            menuGrid.appendChild(createMenuItem("Lava Cake", "Molten chocolate center with vanilla bean ice cream.", "$9.99"));

            container.appendChild(menuGrid);
            return container;
        }

        export default loadMenu;
    