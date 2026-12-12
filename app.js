
const products = [
  {
    id: 1,
    name: "ASUS Zenbook 14",
    category: "laptop",
    price: 12490000,
    image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500"
  },
  {
    id: 2,
    name: "MacBook Air",
    category: "laptop",
    price: 13990000,
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500"
  },
  {
    id: 3,
    name: "Gaming PC",
    category: "pc",
    price: 18990000,
    image: "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=500"
  },
  {
    id: 4,
    name: "LG UltraWide",
    category: "monitor",
    price: 3290000,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=500"
  },
  {
    id: 5,
    name: "Logitech Mouse",
    category: "accessory",
    price: 590000,
    image: "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500"
  },
  {
    id: 6,
    name: "Lenovo Legion",
    category: "laptop",
    price: 15990000,
    image: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500"
  },
  {
    id: 7,
    name: "Mechanical Keyboard",
    category: "accessory",
    price: 890000,
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500"
  },
  {
    id: 8,
    name: "Creator Computer",
    category: "pc",
    price: 21990000,
    image: "https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=500"
  }
];

let cart = [];
let currentCategory = "all";

const grid = document.getElementById("productGrid");

function formatPrice(price) {
  return new Intl.NumberFormat("uz-UZ").format(price) + " so‘m";
}

function renderProducts() {
  const search = document.getElementById("search").value.toLowerCase();

  const filtered = products.filter(p => {
    const categoryMatch =
      currentCategory === "all" ||
      p.category === currentCategory;

    const searchMatch =
      p.name.toLowerCase().includes(search);

    return categoryMatch && searchMatch;
  });

  grid.innerHTML = "";

  if (!filtered.length) {
    grid.innerHTML = "<p>Mahsulot topilmadi.</p>";
    return;
  }

  filtered.forEach(product => {
    grid.innerHTML += `
      <article class="product">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p>${product.category}</p>
        <div class="product-bottom">
          <strong>${formatPrice(product.price)}</strong>
          <button class="add" data-id="${product.id}">+</button>
        </div>
      </article>
    `;
  });
}

function renderCart() {
  const container = document.getElementById("cartItems");

  document.getElementById("count").textContent = cart.length;

  container.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;

    container.innerHTML += `
      <div class="cart-row">
        <div>
          <strong>${item.name}</strong>
          <p>${formatPrice(item.price)}</p>
        </div>
        <button data-remove="${index}">O‘chirish</button>
      </div>
    `;
  });

  document.getElementById("total").textContent =
    formatPrice(total);

  if (!cart.length) {
    container.innerHTML = "<p style='padding:20px 0'>Savatingiz bo‘sh.</p>";
  }
}

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-id]");
  if (!button) return;

  const id = Number(button.dataset.id);
  const product = products.find(p => p.id === id);

  cart.push(product);
  renderCart();
  alert("Mahsulot savatga qo‘shildi!");
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (!button) return;

  cart.splice(Number(button.dataset.remove), 1);
  renderCart();
});

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b =>
      b.classList.remove("active")
    );

    button.classList.add("active");
    currentCategory = button.dataset.category;
    renderProducts();
  });
});

document.getElementById("search").addEventListener("input", renderProducts);

document.getElementById("theme").addEventListener("click", () => {
  document.body.classList.toggle("dark");

  document.getElementById("theme").textContent =
    document.body.classList.contains("dark") ? "☀" : "☾";
});

document.getElementById("cartBtn").addEventListener("click", () => {
  document.getElementById("cart").classList.add("open");
  document.getElementById("overlay").classList.add("show");
});

function closeCart() {
  document.getElementById("cart").classList.remove("open");
  document.getElementById("overlay").classList.remove("show");
}

document.getElementById("closeCart").addEventListener("click", closeCart);
document.getElementById("overlay").addEventListener("click", closeCart);

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("nav").classList.remove("open");
  });
});

document.getElementById("checkout").addEventListener("click", () => {
  if (!cart.length) {
    alert("Avval savatga mahsulot qo‘shing!");
    return;
  }

  const name = prompt("Ismingizni kiriting:");
  if (!name || !name.trim()) return;

  const phone = prompt("Telefon raqamingizni kiriting:");
  if (!phone || !phone.trim()) return;

  alert(
    `Rahmat, ${name}! Buyurtmangiz demo tarzida qabul qilindi.`
  );

  cart = [];
  renderCart();
  closeCart();
});

renderProducts();
renderCart();
