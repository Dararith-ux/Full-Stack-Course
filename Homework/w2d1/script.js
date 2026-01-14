// Select and log all headings (h1, h2, h3)

const header = document.querySelectorAll('h1 ,h2, h3');
header.forEach(eachHeader => {
    const text = eachHeader.textContent;
    console.log(text);
});

// Find all elements with specific classes

const classHighlight = document.querySelectorAll('.highlight');
console.log(`There are ${classHighlight.length} elements with the class 'highlight'. 
    They are: ${classHighlight[0].tagName} tag and ${classHighlight[1].tagName} tag.`);


// Navigate from deepest nested element to root

let deepestElement = document.querySelector('.deepest');
while (deepestElement && deepestElement !== document.body){
    console.log(deepestElement.tagName);
    deepestElement = deepestElement.parentElement;
    if (deepestElement == document.body) console.log("Reached the body element.");
}

// Select all list items and log hierarchy level
function getHierarchyLevel(element) {
    let level = 0;
    let currentElement = element;
    while (currentElement.parentElement) {
        level++;
        currentElement = currentElement.parentElement;
    }
    return level;
}
const listItems = document.querySelectorAll('li');
listItems.forEach(item => {
    const level = getHierarchyLevel(item);
    console.log(`Item: ${item.textContent}, Hierarchy Level ( depth ): ${level}`);
})

// Find all paragraphs in a specific section
const sections = document.querySelectorAll('section');
sections.forEach(section => {
    paragraph = section.querySelectorAll('p');
    if (paragraph.length < 0) {
        skip;}
    console.log(`Section ID: '${section.id}', Number of paragraphs: ${paragraph.length} such as "${paragraph.forEach(p => console.log(p.textContent))}"`);
});

// Get all children of a specific parent
const parent = document.querySelector('#about');
const children = parent.children;
Array.from(children).forEach(child => {
    if (child.textContent == null) {
        skip;}
    console.log(`Child Tag: ${child.tagName}, Text: ${child.textContent}`);
});