const watches = [
{name:"Classic Silver Watch",brand:"ALBETO",price:4500,old:6000,category:"Men",image:"https://images.pexels.com/photos/125779/pexels-photo-125779.jpeg?auto=compress&cs=tinysrgb&w=900"},
{name:"Elegant Vintage Watch",brand:"ALBETO",price:5200,old:7000,category:"Women",image:"https://images.pexels.com/photos/128621/pexels-photo-128621.jpeg?auto=compress&cs=tinysrgb&w=900"},
{name:"Modern Black Watch",brand:"ALBETO",price:3900,old:5000,category:"Casual",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85"},
{name:"Premium Leather Watch",brand:"ALBETO",price:6500,old:8000,category:"Men",image:"https://images.pexels.com/photos/190819/pexels-photo-190819.jpeg?auto=compress&cs=tinysrgb&w=900"},
{name:"Rose Gold Style Watch",brand:"ALBETO",price:5800,old:7500,category:"Women",image:"https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85"},
{name:"Sporty Everyday Watch",brand:"ALBETO",price:3200,old:4200,category:"Casual",image:"https://images.pexels.com/photos/277390/pexels-photo-277390.jpeg?auto=compress&cs=tinysrgb&w=900"},
{name:"Silver Steel Watch",brand:"ALBETO",price:4900,old:6200,category:"Men",image:"https://images.pexels.com/photos/1697214/pexels-photo-1697214.jpeg?auto=compress&cs=tinysrgb&w=900"},
{name:"Elegant Ladies Watch",brand:"ALBETO",price:7200,old:9000,category:"Women",image:"https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=85"}
];
let cart = Number(localStorage.getItem("albetoCart") || 0);
function updateCart(){document.querySelectorAll("#cartCount").forEach(el=>el.textContent=cart);}
function addToCart(){cart++;localStorage.setItem("albetoCart",cart);updateCart();alert("Watch added to your cart!");}
function productCard(w){return `<div class="card"><img src="${w.image}" alt="${w.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85'"><div class="details"><p class="brand">${w.brand}</p><h3>${w.name}</h3><p class="price">Rs. ${w.price.toLocaleString("en-PK")} <span class="old">Rs. ${w.old.toLocaleString("en-PK")}</span></p></div><button class="add" onclick="addToCart()">ADD TO CART</button></div>`;}
function showProducts(){
 const list=document.getElementById("productList"); if(!list)return;
 const q=(document.getElementById("searchInput")?.value || "").toLowerCase(), sort=document.getElementById("sortSelect")?.value || "default";
 let data=watches.filter(w=>(window.selectedCategory==="All"||w.category===window.selectedCategory)&&(w.name.toLowerCase().includes(q)||w.brand.toLowerCase().includes(q)));
 if(sort==="low")data.sort((a,b)=>a.price-b.price);if(sort==="high")data.sort((a,b)=>b.price-a.price);if(sort==="name")data.sort((a,b)=>a.name.localeCompare(b.name));
 list.innerHTML=data.length?data.map(productCard).join(""):'<p>No watches found.</p>';
}
window.selectedCategory=document.body.dataset.category || "All";
function filterCategory(cat,btn){window.selectedCategory=cat;document.querySelectorAll(".categories button").forEach(b=>b.classList.remove("active"));btn.classList.add("active");showProducts();}
const featured=document.getElementById("featuredProducts");if(featured)featured.innerHTML=watches.slice(0,4).map(productCard).join("");
if(document.getElementById("searchInput")){document.getElementById("searchInput").addEventListener("input",showProducts);document.getElementById("sortSelect").addEventListener("change",showProducts);showProducts();}
function sendMessage(e){e.preventDefault();alert("Thank you! Your demo message has been submitted.");e.target.reset();}
updateCart();
