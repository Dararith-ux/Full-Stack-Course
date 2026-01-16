const productcontainer = document.getElementById('product-container');

const products = [
    { id: 1, name: 'Laptop', price: 999, image: 'https://via.placeholder.com/200' },
    { id: 2, name: 'Phone', price: 699, image: 'https://via.placeholder.com/200' },
    { id: 3, name: 'Tablet', price: 499, image: 'https://via.placeholder.com/200' },
    { id: 4, name: 'Watch', price: 299, image: 'https://via.placeholder.com/200' },
    { id: 5, name: 'Headphones', price: 199, image: 'https://via.placeholder.com/200' }
];

function createProducts(product) {
    const productcard = document.createElement('div');
    productcard.className = 'max-w-sm rounded overflow-hidden shadow-lg m-4';
    
    const productimg = document.createElement('img');
    productimg.className = 'w-full';
    productimg.src = product.image;
    productimg.alt = product.name;
    productcard.appendChild(productimg);
    
    const productname = document.createElement('p');
    productname.className = 'font-bold text-xl mb-2 p-4';
    productname.textContent = product.name;
    productcard.appendChild(productname);
    
    const productprice = document.createElement('p');
    productprice.className = 'text-gray-700 text-base p-4';
    productprice.textContent = `$${product.price}`;
    productcard.appendChild(productprice);
    
    const removebtn = document.createElement('button');
    removebtn.className = 'bg-red-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded m-4';
    removebtn.textContent = 'Remove';
    removebtn.onclick = () => {
        productcontainer.removeChild(productcard);
    };
    productcard.appendChild(removebtn);
    return productcard;
}
products.forEach(product => {
    const productElement = createProducts(product);
    productcontainer.appendChild(productElement);
});


const addbtn = document.getElementById('add-btn');

