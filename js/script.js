/* ALBERTO CLOCKS — enhanced academic frontend demonstration */
const products = [
  {
    "id": 1,
    "name": "Aurelia Gold",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 185000,
    "badge": "Signature",
    "desc": "A refined gold-tone statement with a timeless dial.",
    "image": "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 2,
    "name": "Celeste Silver",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 210000,
    "badge": "New arrival",
    "desc": "Sculpted silver lines with a polished finish.",
    "image": "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 3,
    "name": "Élan Rose",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 198000,
    "badge": "Premium edit",
    "desc": "Rose-gold elegance with a warm minimalist dial.",
    "image": "https://images.unsplash.com/photo-1524805444758-089113d48a6d?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 4,
    "name": "Monarch Noir",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 225000,
    "badge": "Limited style",
    "desc": "A dramatic dark dial with a refined metal case.",
    "image": "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 5,
    "name": "Opaline",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 172000,
    "badge": "Bestseller",
    "desc": "A clean ivory dial framed by a champagne finish.",
    "image": "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 6,
    "name": "Sovereign",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 239000,
    "badge": "Signature",
    "desc": "A bold silhouette designed for formal occasions.",
    "image": "https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 7,
    "name": "Lumière",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 205000,
    "badge": "New season",
    "desc": "A delicate profile with subtle metallic details.",
    "image": "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 8,
    "name": "Regalia",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 248000,
    "badge": "Collector edit",
    "desc": "A statement timepiece with a classic profile.",
    "image": "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 9,
    "name": "Aurum Classic",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 190000,
    "badge": "Curated",
    "desc": "A balanced blend of gold tone and understated design.",
    "image": "https://images.unsplash.com/photo-1573261821759-fdd1b36d9ca5?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 10,
    "name": "Serene Pearl",
    "category": "Luxury",
    "brand": "Alberto",
    "price": 180000,
    "badge": "Elegant choice",
    "desc": "A soft pearl-inspired dial with polished detailing.",
    "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 11,
    "name": "Heritage Noir",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 92000,
    "badge": "Vintage edit",
    "desc": "Classic proportions with understated character.",
    "image": "https://images.unsplash.com/photo-1772638904164-eed7c6b1e57e?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 12,
    "name": "Midnight Heritage",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 110000,
    "badge": "Curated",
    "desc": "A vintage-inspired silhouette with modern finish.",
    "image": "https://images.unsplash.com/photo-1565593342443-ef01bfb8b907?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 13,
    "name": "Old Town",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 88000,
    "badge": "Archive style",
    "desc": "A warm leather strap and traditional dial.",
    "image": "https://images.unsplash.com/photo-1704783558972-ebddedaed363?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 14,
    "name": "The Regent",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 105000,
    "badge": "Heritage pick",
    "desc": "A refined profile inspired by timeless design.",
    "image": "https://images.unsplash.com/photo-1715776314938-c7b1ab69ad80?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 15,
    "name": "Classic Roman",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 97000,
    "badge": "Roman dial",
    "desc": "Roman markers and a traditional case shape.",
    "image": "https://images.unsplash.com/photo-1770068753173-be09b0fdb43c?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 16,
    "name": "Portofino",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 115000,
    "badge": "Vintage mood",
    "desc": "A graceful dress watch with a deep dial.",
    "image": "https://images.unsplash.com/photo-1773414753637-2738750cfbb6?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 17,
    "name": "Brownstone",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 84000,
    "badge": "Leather edit",
    "desc": "A rich brown strap and clean analogue face.",
    "image": "https://images.unsplash.com/photo-1651735060117-db464f215a6c?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 18,
    "name": "Antique Gold",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 119000,
    "badge": "Collector style",
    "desc": "A gold-tone case with nostalgic character.",
    "image": "https://images.unsplash.com/photo-1696430257997-470acf236b1b?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 19,
    "name": "Westminster",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 99000,
    "badge": "Heritage",
    "desc": "A balanced design for everyday formal wear.",
    "image": "https://images.unsplash.com/photo-1722156465633-0be603df7f8c?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 20,
    "name": "Old Money",
    "category": "Vintage",
    "brand": "Alberto",
    "price": 125000,
    "badge": "Signature vintage",
    "desc": "A quiet, classic statement with leather styling.",
    "image": "https://images.unsplash.com/photo-1780721653236-22b53a1ed0e0?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 21,
    "name": "Chrono One",
    "category": "Classic",
    "brand": "Alberto",
    "price": 125000,
    "badge": "Bestseller",
    "desc": "A confident chronograph-inspired profile.",
    "image": "https://images.unsplash.com/photo-1769240186303-d7fb5cf4a8be?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 22,
    "name": "Classic Reserve",
    "category": "Classic",
    "brand": "Alberto",
    "price": 65000,
    "badge": "Essential",
    "desc": "A versatile classic for everyday wear.",
    "image": "https://images.unsplash.com/photo-1767009951352-a271b6155eeb?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 23,
    "name": "Meridian",
    "category": "Classic",
    "brand": "Alberto",
    "price": 72000,
    "badge": "Everyday",
    "desc": "A crisp dial with a stainless-steel bracelet.",
    "image": "https://images.unsplash.com/photo-1763672087522-ab306ef0089d?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 24,
    "name": "Atlas",
    "category": "Classic",
    "brand": "Alberto",
    "price": 79000,
    "badge": "Popular",
    "desc": "A strong, balanced everyday timepiece.",
    "image": "https://images.unsplash.com/photo-1786284684790-8313a9ce79c8?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 25,
    "name": "Crownline",
    "category": "Classic",
    "brand": "Alberto",
    "price": 68000,
    "badge": "Minimal",
    "desc": "A clean dial with simple markers.",
    "image": "https://images.unsplash.com/photo-1642134506276-f9c0d089306f?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 26,
    "name": "Noble Steel",
    "category": "Classic",
    "brand": "Alberto",
    "price": 89000,
    "badge": "New arrival",
    "desc": "A polished steel look with a modern profile.",
    "image": "https://images.unsplash.com/photo-1774744287122-4a0c96786dbd?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 27,
    "name": "Daymark",
    "category": "Classic",
    "brand": "Alberto",
    "price": 76000,
    "badge": "Daily wear",
    "desc": "A practical design with a clear analogue face.",
    "image": "https://images.unsplash.com/photo-1766595898967-22c61e0be796?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 28,
    "name": "Caspian",
    "category": "Classic",
    "brand": "Alberto",
    "price": 94000,
    "badge": "Refined",
    "desc": "A smart-casual silhouette with a dark dial.",
    "image": "https://images.unsplash.com/photo-1663861536241-2b54d239286e?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 29,
    "name": "Evermore",
    "category": "Classic",
    "brand": "Alberto",
    "price": 83000,
    "badge": "Timeless",
    "desc": "A versatile profile designed to stay in style.",
    "image": "https://images.unsplash.com/photo-1619225379807-e9002c44c462?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 30,
    "name": "Signature 40",
    "category": "Classic",
    "brand": "Alberto",
    "price": 99000,
    "badge": "Alberto edit",
    "desc": "A restrained classic with thoughtful detailing.",
    "image": "https://images.unsplash.com/photo-1636639821444-479368c96514?auto=format&fit=crop&w=900&q=85",
    "movement": "Quartz",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 31,
    "name": "Nova Connect",
    "category": "Smart",
    "brand": "Alberto",
    "price": 78000,
    "badge": "Smart choice",
    "desc": "A modern everyday companion with a clean look.",
    "image": "https://images.unsplash.com/photo-1786052346150-fecdd9527a92?auto=format&fit=crop&w=900&q=85",
    "movement": "Digital",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 32,
    "name": "Pulse Active",
    "category": "Smart",
    "brand": "Alberto",
    "price": 54000,
    "badge": "Modern life",
    "desc": "A sporty digital look for an active routine.",
    "image": "https://images.unsplash.com/photo-1704783375536-243454eb0760?auto=format&fit=crop&w=900&q=85",
    "movement": "Digital",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 33,
    "name": "Orbit Pro",
    "category": "Smart",
    "brand": "Alberto",
    "price": 89000,
    "badge": "Connected",
    "desc": "A crisp smart display with a refined strap.",
    "image": "https://images.unsplash.com/photo-1661030418924-52142661241d?auto=format&fit=crop&w=900&q=85",
    "movement": "Digital",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 34,
    "name": "Sync One",
    "category": "Smart",
    "brand": "Alberto",
    "price": 62000,
    "badge": "Daily tech",
    "desc": "A versatile smart companion for daily tasks.",
    "image": "https://images.unsplash.com/photo-1762331209443-5622649215e8?auto=format&fit=crop&w=900&q=85",
    "movement": "Digital",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 35,
    "name": "Vantage Fit",
    "category": "Smart",
    "brand": "Alberto",
    "price": 58000,
    "badge": "Active edit",
    "desc": "A lightweight design for everyday movement.",
    "image": "https://images.unsplash.com/photo-1676701497146-c11ddfe7c0c5?auto=format&fit=crop&w=900&q=85",
    "movement": "Digital",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 36,
    "name": "Aero Digital",
    "category": "Smart",
    "brand": "Alberto",
    "price": 67000,
    "badge": "New arrival",
    "desc": "A modern digital face with a streamlined case.",
    "image": "images/smart-watch-02.jpg",
    "movement": "Digital",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 37,
    "name": "Halo Watch",
    "category": "Smart",
    "brand": "Alberto",
    "price": 74000,
    "badge": "Lifestyle",
    "desc": "A contemporary wearable with a clean profile.",
    "image": "images/smart-watch-04.jpg",
    "movement": "Digital",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 38,
    "name": "Motion X",
    "category": "Smart",
    "brand": "Alberto",
    "price": 69000,
    "badge": "Sport",
    "desc": "A bold sport-inspired smart design.",
    "image": "images/smart-watch-05.jpg",
    "movement": "Digital",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  },
  {
    "id": 39,
    "name": "Pulse Mini",
    "category": "Smart",
    "brand": "Alberto",
    "price": 49000,
    "badge": "Compact",
    "desc": "A compact smart style with a simple display.",
    "image": "images/smart-watch-06.jpg",
    "movement": "Digital",
    "material": "Stainless steel",
    "water": "Check product specification",
    "gender": "Men"
  },
  {
    "id": 40,
    "name": "Connect Luxe",
    "category": "Smart",
    "brand": "Alberto",
    "price": 95000,
    "badge": "Premium smart",
    "desc": "A premium finish paired with connected features.",
    "image": "images/smart-watch-08.jpg",
    "movement": "Digital",
    "material": "Leather / alloy",
    "water": "Check product specification",
    "gender": "Women"
  }
];
const money = n => "Rs. " + Number(n).toLocaleString("en-PK");
const getStore = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch(e) { return fallback; } };
let cart=getStore('albertoCart',[]), wishlist=getStore('albertoWishlist',[]), activeCategory='All', activeGender='All', maxPrice=260000;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
function persist(){localStorage.setItem('albertoCart',JSON.stringify(cart));localStorage.setItem('albertoWishlist',JSON.stringify(wishlist));counts()}
function counts(){let n=cart.reduce((a,x)=>a+x.qty,0);$('#cartCount')&&($('#cartCount').textContent=n);$('#wishCount')&&($('#wishCount').textContent=wishlist.length)}
function toast(msg){let el=$('#toastMessage');if(el){el.textContent=msg;bootstrap.Toast.getOrCreateInstance($('#siteToast')).show()}}
let showAllOnHome=false;
function renderProducts(){
 let grid=$('#productGrid');if(!grid)return;
 let term=($('#productSearch')?.value||'').trim().toLowerCase();
 let list=products.filter(p=>{
  const text=(p.name+' '+p.category+' '+p.desc+' '+p.gender+' '+p.brand).toLowerCase();
  const genderMatch=activeGender==='All'||p.gender===activeGender;
  const categoryMatch=activeCategory==='All'||p.category===activeCategory;
  return genderMatch&&categoryMatch&&p.price<=maxPrice&&text.includes(term);
 });
 let sort=$('#sortProducts')?.value||'featured';
 if(sort==='low')list.sort((a,b)=>a.price-b.price);if(sort==='high')list.sort((a,b)=>b.price-a.price);if(sort==='name')list.sort((a,b)=>a.name.localeCompare(b.name));
 const isHome=!!$('#showAllProducts');
 const visibleList=(isHome&&!showAllOnHome)?list.slice(0,8):list;
 grid.innerHTML=visibleList.map(p=>`<div class="col-sm-6 col-lg-3"><article class="product-card reveal-card"><div class="product-image-wrap"><img src="${p.image}" alt="${p.gender} ${p.category.toLowerCase()} watch ${p.name}" loading="lazy"><span class="product-badge">${p.badge}</span><button class="product-heart ${wishlist.includes(p.id)?'active':''}" data-wish="${p.id}" aria-label="Save ${p.name}"><i class="bi ${wishlist.includes(p.id)?'bi-heart-fill':'bi-heart'}"></i></button><button class="quick-view" data-details="${p.id}">Quick view</button></div><div class="product-info"><span class="product-category">${p.gender} / ${p.category}</span><h3 class="product-name">${p.name}</h3><p class="product-desc">${p.desc}</p><div class="product-bottom"><span class="product-price">${money(p.price)}</span><button class="add-button" data-add="${p.id}"><i class="bi bi-bag-plus"></i> Add to bag</button></div></div></article></div>`).join('');
 $('#productCount')&&($('#productCount').textContent=list.length+' pieces');
 $('#emptyProducts')?.classList.toggle('d-none',list.length>0);
 const more=$('#showAllProducts');if(more){more.classList.toggle('d-none',list.length<=8);more.innerHTML=showAllOnHome?'View less <i class="bi bi-arrow-up"></i>':'View all timepieces <i class="bi bi-arrow-right"></i>';}
 grid.querySelectorAll('.product-card').forEach(card=>{card.classList.add('visible');card.addEventListener('mouseenter',()=>{card.classList.remove('replay');void card.offsetWidth;card.classList.add('replay')})});
}
function renderPriceList(){const body=$('#priceListBody');if(!body)return;body.innerHTML=products.map(p=>`<tr><td>${p.name}</td><td>${p.gender}</td><td>${p.category}</td><td>${money(p.price)}</td></tr>`).join('');}

function applyCategoryFromHash(){const key=(location.hash||'').replace('#','').toLowerCase();const map={luxury:'Luxury',vintage:'Vintage',classic:'Classic',smart:'Smart',men:'Men',women:'Women'};if(map[key]){if(key==='men'||key==='women'){activeGender=map[key];activeCategory='All';$$('#genderFilters [data-gender]').forEach(b=>b.classList.toggle('active',b.dataset.gender===activeGender));$$('#categoryFilters [data-category]').forEach(b=>b.classList.toggle('active',b.dataset.category==='All'));}else{activeCategory=map[key];$$('#categoryFilters [data-category]').forEach(b=>b.classList.toggle('active',b.dataset.category===activeCategory));}renderProducts();setTimeout(()=>$('#productGrid')?.scrollIntoView({behavior:'smooth',block:'start'}),180)}}
function updateLiveClock(){const el=$('#tickerText');if(!el)return;const now=new Date();const date=new Intl.DateTimeFormat('en-PK',{timeZone:'Asia/Karachi',weekday:'short',day:'2-digit',month:'short',year:'numeric'}).format(now);const time=new Intl.DateTimeFormat('en-PK',{timeZone:'Asia/Karachi',hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:true}).format(now);const loc=el.dataset.location||'KARACHI, PAKISTAN';const line=`${loc.toUpperCase()}  ·  ${date.toUpperCase()}  ·  ${time.toUpperCase()}`;el.textContent=line;const copy=$('#tickerTextCopy');if(copy)copy.textContent=line;}
function addToCart(id){let p=products.find(x=>x.id===id);if(!p)return;let found=cart.find(x=>x.id===id);found?found.qty++:cart.push({id,qty:1});persist();renderCart();toast(p.name+' added to your bag')}
function toggleWish(id){wishlist=wishlist.includes(id)?wishlist.filter(x=>x!==id):[...wishlist,id];persist();renderProducts();toast(wishlist.includes(id)?'Saved to wishlist':'Removed from wishlist')}
function renderCart(){let wrap=$('#cartItems');if(!wrap)return;$('#cartEmpty').classList.toggle('d-none',cart.length>0);$('#cartSummary').classList.toggle('d-none',cart.length===0);wrap.innerHTML=cart.map(it=>{let p=products.find(x=>x.id===it.id);return p?`<div class="cart-item"><img src="${p.image}" alt="${p.name}"><div class="cart-item-info"><strong>${p.name}</strong><small>${money(p.price)}</small><div class="quantity-control"><button data-qty="${p.id}" data-change="-1">−</button><span>${it.qty}</span><button data-qty="${p.id}" data-change="1">+</button></div></div><button class="remove-cart" data-remove="${p.id}" aria-label="Remove ${p.name}"><i class="bi bi-trash"></i></button></div>`:''}).join('');let total=cart.reduce((a,it)=>a+(products.find(p=>p.id===it.id)?.price||0)*it.qty,0);$('#cartSubtotal').textContent=money(total);counts()}
function showProduct(id){let p=products.find(x=>x.id===id);if(!p)return;$('#productModalBody').innerHTML=`<div class="modal-product-layout"><img src="${p.image}" alt="${p.name}"><div><p class="eyebrow">${p.gender.toUpperCase()} · ${p.category.toUpperCase()} COLLECTION</p><h3>${p.name}</h3><p>${p.desc}</p><h4>${money(p.price)}</h4><p><b>Movement:</b> ${p.movement}<br><b>Material:</b> ${p.material}<br><b>Water resistance:</b> ${p.water}</p><small class="demo-note">Illustrative student-project catalogue. Confirm specifications before real-world use.</small><button class="btn btn-gold mt-3" data-add="${p.id}">Add to bag</button></div></div>`;bootstrap.Modal.getOrCreateInstance($('#productModal')).show()}
function validateForm(form){form.classList.add('was-validated');const valid=form.checkValidity();if(!valid){const first=form.querySelector(':invalid');first?.focus();}return valid}
document.addEventListener('click',e=>{if(e.target.closest('#showStyleMatches')){$('#collections')?.scrollIntoView({behavior:'smooth',block:'start'});return}let a=e.target.closest('[data-add]');if(a){addToCart(+a.dataset.add);return}let w=e.target.closest('[data-wish]');if(w){toggleWish(+w.dataset.wish);return}let d=e.target.closest('[data-details]');if(d){showProduct(+d.dataset.details);return}let q=e.target.closest('[data-qty]');if(q){let it=cart.find(x=>x.id===+q.dataset.qty);if(it){it.qty+=+q.dataset.change;if(it.qty<1)cart=cart.filter(x=>x!==it);persist();renderCart()}return}let r=e.target.closest('[data-remove]');if(r){cart=cart.filter(x=>x.id!==+r.dataset.remove);persist();renderCart();return}let g=e.target.closest('[data-gallery]');if(g){$('#galleryModalImage').src=g.dataset.gallery;bootstrap.Modal.getOrCreateInstance($('#galleryModal')).show()}});
document.addEventListener('DOMContentLoaded',()=>{
 counts();renderProducts();renderCart();$('#yearNow')&&($('#yearNow').textContent=new Date().getFullYear());updateLiveClock();setInterval(updateLiveClock,1000);applyCategoryFromHash();renderPriceList();
 $$('#categoryFilters [data-category]').forEach(b=>b.addEventListener('click',()=>{activeCategory=b.dataset.category;showAllOnHome=false;$$('#categoryFilters button').forEach(x=>x.classList.toggle('active',x===b));renderProducts()}));
 $$('#genderFilters [data-gender]').forEach(b=>b.addEventListener('click',()=>{activeGender=b.dataset.gender;showAllOnHome=false;$$('#genderFilters button').forEach(x=>x.classList.toggle('active',x===b));renderProducts()}));
 $('#productSearch')?.addEventListener('input',()=>{showAllOnHome=false;renderProducts()});$('#sortProducts')?.addEventListener('change',renderProducts);
 $('#showAllProducts')?.addEventListener('click',()=>{showAllOnHome=!showAllOnHome;renderProducts();if(!showAllOnHome)$('#collections')?.scrollIntoView({behavior:'smooth',block:'start'})});
 $$('#quiz .quiz-options [data-style]').forEach(btn=>btn.addEventListener('click',()=>{const style=btn.dataset.style;const map={Luxury:'Luxury',Smart:'Smart',Classic:'Classic',Vintage:'Vintage'};activeCategory=map[style]||'All';activeGender='All';showAllOnHome=true;$$('#quiz .quiz-options button').forEach(x=>x.classList.toggle('selected',x===btn));const result=$('#quizResult');if(result)result.innerHTML=`Your match: <strong>${activeCategory} watches</strong>. <button type="button" class="quiz-result-link" id="showStyleMatches">Explore your matches <i class="bi bi-arrow-right"></i></button>`;renderProducts();setTimeout(()=>$('#collections')?.scrollIntoView({behavior:'smooth',block:'start'}),100)}));
 $('#maxPrice')?.addEventListener('input',e=>{maxPrice=+e.target.value;$('#maxPriceLabel').textContent=money(maxPrice);renderProducts()});
 window.addEventListener('hashchange',applyCategoryFromHash);
 $('#cartOpen')?.addEventListener('click',()=>bootstrap.Offcanvas.getOrCreateInstance($('#cartPanel')).show());
 $('#wishlistOpen')?.addEventListener('click',()=>{let names=wishlist.map(id=>products.find(p=>p.id===id)?.name).filter(Boolean);if($('#wishlistItems'))$('#wishlistItems').innerHTML=names.length?names.map(n=>`<li>${n}</li>`).join(''):'<li>Your wishlist is empty.</li>';$('#wishlistModal')&&bootstrap.Modal.getOrCreateInstance($('#wishlistModal')).show()});
 $('#themeToggle')?.addEventListener('click',()=>{document.documentElement.classList.toggle('light-theme');let light=document.documentElement.classList.contains('light-theme');localStorage.setItem('albertoTheme',light?'light':'dark');$('#themeToggle i').className=light?'bi bi-moon':'bi bi-sun'});if(localStorage.getItem('albertoTheme')==='light')document.documentElement.classList.add('light-theme');
 $('#checkoutOpen')?.addEventListener('click',()=>{bootstrap.Offcanvas.getOrCreateInstance($('#cartPanel')).hide();bootstrap.Modal.getOrCreateInstance($('#checkoutModal')).show()});
 $('#checkoutForm')?.addEventListener('submit',e=>{e.preventDefault();if(!validateForm(e.target))return;const success=$('#checkoutSuccess')||$('#orderSuccess');if(success)success.classList.remove('d-none');e.target.classList.add('d-none');cart=[];persist();renderCart()});
 $('#newsletterForm')?.addEventListener('submit',e=>{e.preventDefault();if(!validateForm(e.target))return;const msg=$('#newsletterMessage');if(msg)msg.textContent='Thank you for subscribing (demo).';e.target.reset();e.target.classList.remove('was-validated')});
 $('#contactForm')?.addEventListener('submit',e=>{e.preventDefault();const form=e.target,feedback=$('#contactFormFeedback');if(!validateForm(form)){feedback.textContent='Please correct the highlighted fields. Name needs at least 3 letters, email must be valid, and message must contain at least 15 characters.';feedback.className='form-feedback form-feedback-error';toast('Please correct the highlighted contact fields.');return;}feedback.textContent='Your message details are valid! This is a demo form, so no email has been sent. A backend/email service is needed to receive messages.';feedback.className='form-feedback form-feedback-success';toast('Message validated successfully. Demo only — no email was sent.');});
 $('#backToTop')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));window.addEventListener('scroll',()=>$('#backToTop')?.classList.toggle('show',scrollY>450));
 const reveal=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('visible');reveal.unobserve(x.target)}}),{threshold:.12});$$('.reveal,.reveal-card').forEach(x=>reveal.observe(x));
});

/* Visitor counter: local browser count for this academic frontend demo (not server-wide analytics). */
function initVisitorCounter(){
 const el=document.querySelector('#visitorCount');
 if(!el)return;
 try{
   const key='albertoVisitCount';
   const sessionKey='albertoCountedThisSession';
   let count=Number(localStorage.getItem(key)||0);
   if(!sessionStorage.getItem(sessionKey)){
     count+=1; localStorage.setItem(key,String(count));
     sessionStorage.setItem(sessionKey,'1');
   }
   el.textContent=count.toLocaleString('en-PK');
 }catch(e){el.textContent='—';}
}
/* Location ticker: use browser permission only; otherwise retain Karachi as the project default. */
function initTickerLocation(){
 const el=document.querySelector('#tickerText');if(!el)return;
 if(!('geolocation' in navigator))return;
 navigator.geolocation.getCurrentPosition(pos=>{
   const lat=pos.coords.latitude.toFixed(2), lon=pos.coords.longitude.toFixed(2);
   el.dataset.location=`LOCATION SHARED (${lat}, ${lon})`;
 },()=>{ /* permission denied: keep the Karachi default ticker */ },
 {enableHighAccuracy:false,timeout:5000,maximumAge:600000});
}
document.addEventListener('DOMContentLoaded',()=>{initVisitorCounter();initTickerLocation();});
