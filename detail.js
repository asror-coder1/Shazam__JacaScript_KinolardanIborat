let url = new URLSearchParams(window.location.search);

let productBox = document.querySelector(".product-box");
let productId = url.get("id");

let product = films.find((el) => el.id === Number(productId));

function renderProducts(obj) {
  productBox.innerHTML = `
    <img width="400" src="${obj.poster}" alt="${obj.title}" />
    <h2>${obj.title}</h2>
    <p><b>Tili:</b> ${obj.lang}</p>
    <p><b>Janrlar:</b> ${obj.genres.join(", ")}</p>
    <p><b>Reyting:</b> ${obj.rating}</p>
    <p><b>Yil:</b> ${obj.year}</p>
    <button>Sotib olish</button>
    <button>Savatga qo‘shish</button>
    <br /><br />
    <a href="./index.html" style="color:yellow;">⬅ Orqaga qaytish</a>
  `;
}

if (product) {
  renderProducts(product);
}

