const box = document.querySelector('div');

box.addEventListener('click', function() {
    console.log('Box clicked!');
});

box.addEventListener('mouseover', function() {
    console.log("Mouse over"); // Change to a lighter blue on hover
});

box.addEventListener('mouseout', function() {
    console.log("mouse out"); // Revert to original blue when not hovering
});

box.addEventListener('dblclick', function() {
    box.style.backgroundColor = '#10b981';
    console.log("change box color to green")// Change to green on double click
});

box.addEventListener('contextmenu', function(event) {
    event.preventDefault(); // Prevent the default context menu
    box.style.backgroundColor = '#ef4444'; // Change to red on right click
});

box.addEventListener('mouseleave', function() {
    box.style.backgroundColor = '#2563eb'; // Revert to original blue when mouse leaves
});

box.addEventListener('mousemove', function(event) {
    console.log(`X: ${event.clientX}, Y: ${event.clientY}`); // Log mouse coordinates
});


const keyboardInput = document.getElementById('keyboardInput');

keyboardInput.addEventListener('keydown', (e)=>{
    console.log(`Key down: ${e.key}`); // Log key pressed
    if(e.key === 'ArrowUp'){
        if(keyboardInput.value === ''){
            keyboardInput.value = 0;
        }
    keyboardInput.value = Number(keyboardInput.value) + 1;
    }
    if (e.key === 'ArrowDown'){
        if(keyboardInput.value === ''){
            keyboardInput.value = 0;
        }
    keyboardInput.value = Number(keyboardInput.value) - 1;}
});

keyboardInput.addEventListener('keyup', (e)=>{
    console.log(`Key up: ${e.key}`); // Log key released
});