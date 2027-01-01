const products = [
 {id:1,name:"Nova X5 5G Smartphone (128 GB)",category:"Mobiles",price:14999,old:19999,discount:"25% off",rating:"★ 4.4",image:"https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600"},
 {id:2,name:"ProBook Slim Laptop 15.6 inch",category:"Electronics",price:42990,old:55990,discount:"23% off",rating:"★ 4.3",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600"},
 {id:3,name:"Wireless Noise Cancelling Headphones",category:"Electronics",price:2499,old:4999,discount:"50% off",rating:"★ 4.2",image:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600"},
 {id:4,name:"Classic Everyday Running Shoes",category:"Fashion",price:1799,old:2999,discount:"40% off",rating:"★ 4.1",image:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"},
 {id:5,name:"Minimal Ceramic Table Lamp",category:"Home",price:1299,old:1999,discount:"35% off",rating:"★ 4.5",image:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600"},
 {id:6,name:"Smart Fitness Watch with AMOLED Display",category:"Electronics",price:3299,old:5999,discount:"45% off",rating:"★ 4.2",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"},
 {id:7,name:"Everyday Travel Backpack",category:"Fashion",price:999,old:1599,discount:"37% off",rating:"★ 4.0",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600"},
 {id:8,name:"Automatic Coffee Maker",category:"Appliances",price:4599,old:6999,discount:"34% off",rating:"★ 4.3",image:"https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=600"},
 {id:9,name:"Daily Hydration Skincare Set",category:"Beauty",price:799,old:1199,discount:"33% off",rating:"★ 4.1",image:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600"},
 {id:10,name:"Bluetooth Portable Speaker",category:"Electronics",price:1899,old:2999,discount:"36% off",rating:"★ 4.4",image:"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"},
 {id:11,name:"Cotton Casual Shirt",category:"Fashion",price:699,old:1199,discount:"42% off",rating:"★ 4.0",image:"https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=600"},
 {id:12,name:"Modern Lounge Chair",category:"Home",price:8499,old:11999,discount:"29% off",rating:"★ 4.6",image:"https://images.unsplash.com/photo-1503602642458-232111445657?w=600"}
];
const cart = new Map();
let activeCategory = "All";
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("searchInput");
const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const money = value => "₹" + value.toLocaleString("en-IN");

function renderProducts(){
 const term = searchInput.value.trim().toLowerCase();
 const filtered = products.filter(p => (activeCategory === "All" || p.category === activeCategory) && (p.name.toLowerCase().includes(term) || p.category.toLowerCase().includes(term)));
 document.getElementById("resultCount").textContent = filtered.length + " items";
 document.getElementById("emptyState").hidden = filtered.length !== 0;
 grid.innerHTML = filtered.map(p => `
  <article class="product-card">
   <div class="product-image"><img src="${p.image}" alt="${p.name}" loading="lazy"></div>
   <div class="product-info">
    <span class="product-category">${p.category}</span><h3>${p.name}</h3>
    <span class="rating">${p.rating} · Demo rating</span>
    <div class="price-row"><span class="price">${money(p.price)}</span><span class="old-price">${money(p.old)}</span><span class="discount">${p.discount}</span></div>
    <button class="add-btn" data-add="${p.id}">ADD TO CART</button>
   </div>
  </article>`).join("");
}
function renderCart(){
 const entries = [...cart.entries()];
 const count = entries.reduce((sum,[,qty]) => sum + qty,0);
 const total = entries.reduce((sum,[id,qty]) => sum + products.find(p=>p.id===id).price*qty,0);
 document.getElementById("cartCount").textContent = count;
 document.getElementById("cartTotal").textContent = money(total);
 document.getElementById("cartItems").innerHTML = entries.length ? entries.map(([id,qty])=>{
  const p=products.find(item=>item.id===id);
  return `<div class="cart-line"><img src="${p.image}" alt=""><div><h4>${p.name}</h4><p>${money(p.price)}</p><div class="quantity"><button data-qty="${id}" data-change="-1" aria-label="Decrease quantity">−</button><span>${qty}</span><button data-qty="${id}" data-change="1" aria-label="Increase quantity">+</button></div><button class="remove-btn" data-remove="${id}">Remove</button></div><strong>${money(p.price*qty)}</strong></div>`;
 }).join("") : '<div class="cart-empty"><div style="font-size:42px">🛍️</div><h3>Your cart is empty</h3><p>Add something you like to get started.</p></div>';
 document.getElementById("checkoutBtn").disabled = count === 0;
}
function openCart(){cartDrawer.classList.add("open");overlay.classList.add("show");cartDrawer.setAttribute("aria-hidden","false")}
function closeCart(){cartDrawer.classList.remove("open");overlay.classList.remove("show");cartDrawer.setAttribute("aria-hidden","true")}
let toastTimer;
function toast(message){const el=document.getElementById("toast");el.textContent=message;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2400)}

grid.addEventListener("click",event=>{
 const button=event.target.closest("[data-add]");if(!button)return;
 const id=Number(button.dataset.add);cart.set(id,(cart.get(id)||0)+1);renderCart();toast("Added to your cart");
});
document.getElementById("cartItems").addEventListener("click",event=>{
 const qtyButton=event.target.closest("[data-qty]");
 const removeButton=event.target.closest("[data-remove]");
 if(qtyButton){const id=Number(qtyButton.dataset.qty);const next=(cart.get(id)||0)+Number(qtyButton.dataset.change);if(next<=0)cart.delete(id);else cart.set(id,next);renderCart()}
 if(removeButton){cart.delete(Number(removeButton.dataset.remove));renderCart();toast("Item removed")}
});
document.querySelector(".categories").addEventListener("click",event=>{
 const button=event.target.closest("[data-category]");if(!button)return;
 activeCategory=button.dataset.category;
 document.querySelectorAll(".category").forEach(el=>el.classList.toggle("active",el===button));
 renderProducts();
});
searchInput.addEventListener("input",renderProducts);
document.getElementById("searchBtn").addEventListener("click",()=>{renderProducts();document.getElementById("products").scrollIntoView({behavior:"smooth"})});
document.getElementById("cartToggle").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",closeCart);
document.addEventListener("keydown",event=>{if(event.key==="Escape")closeCart()});
document.getElementById("loginBtn").addEventListener("click",()=>toast("Demo project: login is not connected"));
document.getElementById("checkoutBtn").addEventListener("click",()=>{
 if(cart.size===0)return;
 const total=[...cart.entries()].reduce((sum,[id,qty])=>sum+products.find(p=>p.id===id).price*qty,0);
 cart.clear();renderCart();closeCart();toast("Demo order placed! Total: "+money(total));
});
renderProducts();renderCart();
