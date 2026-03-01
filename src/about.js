function loadAbout() {
            const container = document.createElement('div');
            container.classList.add('about-content');

            const heading = document.createElement('h2');
            heading.textContent = "About Us";

            const copy = document.createElement('p');
            copy.textContent = "We are a family-owned restaurant dedicated to bringing people together over fantastic food. Our head chef has 20 years of experience in Michelin-starred kitchens around the world.";

            const contact = document.createElement('div');
            contact.innerHTML = `
                <br>
                <h3>Contact</h3>
                <p>Phone: (555) 123-4567</p>
                <p>Email: hello@rustyspoon.com</p>
            `;

            container.appendChild(heading);
            container.appendChild(copy);
            container.appendChild(contact);

            return container;
        }

        export default loadAbout;

    