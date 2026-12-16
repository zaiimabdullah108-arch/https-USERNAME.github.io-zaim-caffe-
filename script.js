const products=[
{name:"Espresso",cat:"Kopi",desc:"Kopi pekat dengan karakter kuat.",price:15000,img:"assets/coffee-menu.jpg"},
{name:"Cappuccino",cat:"Kopi",desc:"Espresso, susu, dan foam lembut.",price:22000,img:"assets/barista.jpg"},
{name:"Cafe Latte",cat:"Kopi",desc:"Perpaduan kopi dan susu yang creamy.",price:23000,img:"assets/coffee-menu.jpg"},
{name:"Americano",cat:"Kopi",desc:"Kopi hitam ringan dan menyegarkan.",price:18000,img:"assets/coffee-menu.jpg"},
{name:"Matcha Latte",cat:"Non-Kopi",desc:"Matcha pilihan dengan susu segar.",price:24000,img:"assets/coffee-menu.jpg"},
{name:"Chocolate",cat:"Non-Kopi",desc:"Cokelat hangat yang kaya rasa.",price:22000,img:"assets/coffee-menu.jpg"},
{name:"French Fries",cat:"Makanan",desc:"Kentang goreng renyah teman ngobrol.",price:18000,img:"assets/lounge.jpg"},
{name:"Chicken Sandwich",cat:"Makanan",desc:"Roti isi ayam dan sayuran segar.",price:28000,img:"assets/lounge.jpg"}
];
let cart=[];
const rupiah=n=>"Rp"+n.toLocaleString("id-ID");
function render(filter="Semua"){document.getElementById("menu-grid").innerHTML=products.filter(p=>filter==="Semua"||p.cat===filter).map(p=>`<article class="menu-card"><img src="${p.img}" alt="${p.name}" loading="lazy"><div class="menu-card-body"><small>${p.cat.toUpperCase()}</small><h3>${p.name}</h3><p>${p.desc}</p><div class="menu-bottom"><span class="price">${rupiah(p.price)}</span><button class="add" aria-label="Tambah ${p.name}" onclick="addToCart('${p.name}')">+</button></div></div></article>`).join("")}
function addToCart(name){const p=products.find(x=>x.name===name);const item=cart.find(x=>x.name===name);if(item)item.qty++;else cart.push({...p,qty:1});updateCart()}
function updateCart(){let count=cart.reduce((s,x)=>s+x.qty,0),total=cart.reduce((s,x)=>s+x.price*x.qty,0);document.getElementById("cart-count").textContent=count;document.getElementById("cart-total").textContent=rupiah(total);document.getElementById("cart-float").style.display=count?"flex":"none"}
function checkout(){if(!cart.length)return;let lines=cart.map(x=>`${x.name} x${x.qty} = ${rupiah(x.price*x.qty)}`).join("%0A");let total=cart.reduce((s,x)=>s+x.price*x.qty,0);let phone="6281234567890";window.open(`https://wa.me/${phone}?text=Halo%20Zaim%20Caffe,%20saya%20ingin%20memesan:%0A${lines}%0A Total:%20${rupiah(total)}. Mohon%20konfirmasi%20pesanan%20saya.`,"_blank")}
document.querySelectorAll(".filter").forEach(b=>b.addEventListener("click",()=>{document.querySelector(".filter.active").classList.remove("active");b.classList.add("active");render(b.dataset.filter)}));
document.getElementById("contact-wa").href="https://wa.me/6281234567890?text=Halo%20Zaim%20Caffe";
document.getElementById("year").textContent=new Date().getFullYear();render();