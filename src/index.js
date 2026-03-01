 import './style.css';
           import loadHome from './home.js';
           import loadMenu from './menu.js';
           import loadAbout from './about.js'; 
 
 const contentDiv = document.getElementById('content');
        const buttons = document.querySelectorAll('nav button');

        function clearContent() {
            contentDiv.innerHTML = '';
        }

        function updateActiveButton(activeBtnId) {
            buttons.forEach(btn => btn.classList.remove('active'));
            document.getElementById(activeBtnId).classList.add('active');
        }

        document.getElementById('btn-home').addEventListener('click', () => {
            clearContent();
            contentDiv.appendChild(loadHome());
            updateActiveButton('btn-home');
        });

        document.getElementById('btn-menu').addEventListener('click', () => {
            clearContent();
            contentDiv.appendChild(loadMenu());
            updateActiveButton('btn-menu');
        });

        document.getElementById('btn-about').addEventListener('click', () => {
            clearContent();
            contentDiv.appendChild(loadAbout());
            updateActiveButton('btn-about');
        });

        contentDiv.appendChild(loadHome());

        