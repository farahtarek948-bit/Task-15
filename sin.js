const singleProduct = document.getElementById("singleProduct");

// Get product ID from URL
const params = new URLSearchParams(window.location.search);

const id = params.get("id");

// Get selected product from API
if (id) {

    fetch(`https://fakestoreapi.com/products/${id}`)

    .then(response => {

        if (!response.ok) {
            throw new Error("Product not found");
        }

        return response.json();

    })

    .then(product => {

        singleProduct.innerHTML = `

            <img src="${product.image}" alt="${product.title}">

            <div class="product-info">

                <h2>${product.title}</h2>

                <p>${product.description}</p>

                <p class="price">$${product.price}</p>

                <p>Category: ${product.category}</p>

                <p>Rating: ${product.rating.rate} / 5</p>

                <p>Count: ${product.rating.count}</p>

            </div>
            
       `;

    })

    .catch(error => {

        singleProduct.innerHTML = "<h2>Product not found!</h2>";

        console.log(error);

    });

} else {

    singleProduct.innerHTML = "<h2>No product selected!</h2>";

}