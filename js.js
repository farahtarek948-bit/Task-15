const productsContainer = document.getElementById("products");

// Get products from API
fetch("https://fakestoreapi.com/products")
.then(response => response.json())
.then(data => {

    // Display only 5 products
    const products = data.slice(0, 5);

    products.forEach(product => {

        productsContainer.innerHTML += `
         
            <div class="product-card"
                 onclick="openProduct(${product.id})">

                <img src="${product.image}" alt="${product.title}">

                <h3>${product.title}</h3>

                <p>$${product.price}</p>

            </div>

            `;

    });

})
.catch(error => {
    console.log("Error:", error);
});


// Open single product page
function openProduct(id) {

    window.location.href = `sin.html?id=${id}`;

}