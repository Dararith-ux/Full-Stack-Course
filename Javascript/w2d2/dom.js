const paragraph = document.querySelector('p');
console.log(paragraph.innerHTML); // innerHTML and textcontent get the exact content of the element
console.log(paragraph.textContent);
console.log(paragraph.innerText); // innerText gets the visible text of the element in the live server



const btn = document.querySelector('button');
btn.addEventListener('click', () =>{
    paragraph.classList.toggle('text-orange-400'); // toggles action is when clicked it adds the class if not present and removes if present
})

const darkmode = document.querySelector('.btn2');
const body = document.querySelector('body');
darkmode.addEventListener('click', () =>{
    body.classList.toggle('bg-gradient-to-b');
    body.classList.toggle('from-orange-900');
    body.classList.toggle('to-orange-400');
})


const input = document.querySelector('input');
const send = document.querySelector('.send-btn');
const errormsg = document.querySelector('.error-msg');
send.addEventListener('click', () =>{
    if (input.value === "") {
        errormsg.classList.remove('hidden');
        console.log("Input field is empty");
        return;
    }
    errormsg.classList.add('hidden');
    console.log(input.value);
    input.value= '' // to get the value of input field
})

const addChildBtn = document.querySelector('#add-child-btn');
const removeChildBtn = document.querySelector('#remove-child-btn');
const childContainer = document.querySelector('#child-container');

addChildBtn.addEventListener('click', () => {
    const newChild = document.createElement('p');
    newChild.textContent = `This is a new child added at ${new Date().toLocaleTimeString()}`;
    newChild.classList.add('text-lg', 'text-green-700');
    childContainer.appendChild(newChild);
});

removeChildBtn.addEventListener('click', () => {
    if (childContainer.lastChild) {
        childContainer.removeChild(childContainer.lastChild);
    }
});