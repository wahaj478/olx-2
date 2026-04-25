const getUrl = () => {
    let url = new URLSearchParams(window.location.search);
    let id = url.get('id');
    getProduct(id);
    console.log(id);
}

getUrl();

async function getProduct(id) {
    let res = await fetch(`https://dummyjson.com/products/${id}`);
    let product = await res.json();
    console.log(product);
    displayProduct(product);
};

const displayProduct = (product) => {
    let container = document.getElementById('container');

    const { thumbnail, price, rating, description, title } = product;

    container.innerHTML = `
    
    <div class="product-wrapper">

        <!-- IMAGE -->
        <div class="product-img">
            <img src="${thumbnail}" alt="">
        </div>

        <!-- DETAILS -->
        <div class="product-details">
            <h2 class="title">${title}</h2>

            <div class="price">PKR ${price}</div>

            <div class="rating">⭐ ${rating} / 5</div>

            <p class="desc">${description}</p>

            <div class="meta">
                <span>📍 Karachi</span>
                <span>⏱ 2 days ago</span>
            </div>

            <div class="actions">
                <button class="btn buy">Buy Now</button>
                <button class="btn cart">Add to Cart</button>
            </div>
        </div>

    </div>

    `;
};