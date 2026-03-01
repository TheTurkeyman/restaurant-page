function loadHome() {
            const container = document.createElement('div');
            container.classList.add('home-content');

            const heading = document.createElement('h2');
            heading.textContent = "Welcome to Culinary Excellence";

            const copy = document.createElement('p');
            copy.textContent = "Established in 1998, The Rusty Spoon serves the finest locally sourced ingredients cooked to absolute perfection. Come taste the difference.";

            const hours = document.createElement('div');
            hours.innerHTML = `
                <h3>Hours</h3>
                <p>Mon-Fri: 11am - 10pm</p>
                <p>Weekends: 9am - 11pm</p>
            `;

            container.appendChild(heading);
            container.appendChild(copy);
            container.appendChild(hours);

            return container;
        }

    export default loadHome;