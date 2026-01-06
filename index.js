const btn = document.querySelector('.button');
const body = document.querySelector('body');
const nameText = document.querySelector('.name');

function toggleMode() {
    body.classList.toggle('light-mode');
    if (body.classList.contains('light-mode')) {
        btn.innerText = 'Dark Mode';
        nameText.innerText = 'Chipbong gay';
    } else {
        btn.innerText = 'Light Mode';
        nameText.innerText = 'Neath gay';
    }
}