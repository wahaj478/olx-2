let allProducts = [];

async function data() {
    let res = await fetch('https://dummyjson.com/products');
    let { products } = await res.json();
    allProducts = products;
    console.log(products);
    product(products);
}

data();

function searchProduct() {
    const value = document.getElementById("input").value.toLowerCase();

    if (value === "") {
        product(allProducts);
        return;
    }

    const filtered = allProducts.filter((item) => {
        return item.title.toLowerCase().includes(value);
    });

    product(filtered);
}

const product = (products) => {
    let container = document.getElementById('container');
    container.innerHTML = '';

    products.map((item) => {
        const { thumbnail, price,  description, title, id } = item
        container.innerHTML += `
        
        <div class="card">
    
    <div class="card-img">
        <img src="${thumbnail}" alt="">
        <span class="badge">Featured</span>
        <span class="fav">♡</span>
    </div>

    <div class="card-body">
        <div class="price">${price}</div>
        <div class="title">${title}</div>
        <div class="desc">${description}</div>

        <div class="card-footer">
            <span class="location">Karachi</span>
            <span class="time">2 days ago</span>
        </div>

        <button onclick = "buyProduct(${id})"class="btn">View Details</button>
    </div>

</div>

        
        `;
    });
};

const buyProduct = (id) => {
    console.log(`Product with id ${id} has been added to your cart!`);
    window.location.href = `singleProduct.html?id=${id}`;
}