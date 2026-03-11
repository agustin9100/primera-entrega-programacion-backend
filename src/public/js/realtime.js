const socket = io();

const productList = document.getElementById("productList");

socket.on("updateProducts", (products) => {
  productList.innerHTML = "";

  products.forEach(product => {
    const li = document.createElement("li");
    li.innerHTML = `${product.id} - ${product.title} - $${product.price}`;
    productList.appendChild(li);
  });
});

document.getElementById("productForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const product = {
    title: document.getElementById("title").value,
    price: document.getElementById("price").value
  };

  fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(product)
  });
});

document.getElementById("deleteBtn").addEventListener("click", () => {
  const id = document.getElementById("deleteId").value;

  fetch(`/api/products/${id}`, {
    method: "DELETE"
  });
});