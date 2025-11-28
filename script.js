// demo data and simple rendering + small interactivity
const categories = [
  {icon:'🍕', title:'Pizza'},
  {icon:'🍔', title:'Burgers'},
  {icon:'🍣', title:'Sushi'},
  {icon:'🍱', title:'Indian'},
  {icon:'🥟', title:'Chinese'},
  {icon:'🧁', title:'Desserts'}
];

const restaurants = [
  {name:'Pizza Palace', tags:'Pizza, Italian', rating:4.8, img:'https://images.unsplash.com/photo-1541544180-1c70cb9817bf?auto=format&fit=crop&w=1200&q=60'},
  {name:'Burger Barn', tags:'Burgers, Fast Food', rating:4.6, img:'https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1200&q=60'},
  {name:'Sushi World', tags:'Sushi, Japanese', rating:4.7, img:'https://images.unsplash.com/photo-1547592166-6e6e78d7a0d1?auto=format&fit=crop&w=1200&q=60'},
  {name:'Spice Route', tags:'Indian, Curry', rating:4.5, img:'https://images.unsplash.com/photo-1604908177522-0c5b66b8a7b4?auto=format&fit=crop&w=1200&q=60'}
];

const promos = [
  {text:'Get 30% OFF on your first order!','emoji':'🎉'},
  {text:'Free delivery on orders above $20','emoji':'🚚'},
  {text:'Buy 1 Get 1 Free on Burgers every Friday','emoji':'🍔'}
];

const testimonials = [
  {name:'Sarah M.', text:'"Foodie makes ordering food so easy and quick! The delivery is always on time and the food is hot."', img:'https://randomuser.me/api/portraits/women/44.jpg', stars:5},
  {name:'James L.', text:'"Great selection of restaurants and amazing offers. Highly recommend to all food lovers!"', img:'https://randomuser.me/api/portraits/men/34.jpg', stars:5},
  {name:'Priya S.', text:'"The app is super user-friendly and the customer support is fantastic. Love Foodie!"', img:'https://randomuser.me/api/portraits/women/65.jpg', stars:5}
];

// render categories
const categoriesRoot = document.getElementById('categories');
categories.forEach(c=>{
  const div = document.createElement('div');
  div.className = 'card';
  div.innerHTML = <div class="cat-emoji">${c.icon}</div><div class="cat-title">${c.title}</div>;
  categoriesRoot.appendChild(div);
});

// render restaurants
const restaurantsRoot = document.getElementById('restaurants');
restaurants.forEach(r=>{
  const el = document.createElement('div');
  el.className = 'restaurant';
  el.innerHTML = `
    <img src="${r.img}" alt="${r.name}">
    <div class="restaurant-body">
      <h3>${r.name}</h3>
      <p>${r.tags}</p>
      <div class="rating">★ ${r.rating}</div>
    </div>
  `;
  restaurantsRoot.appendChild(el);
});

// promos
const promosRoot = document.getElementById('promos');
promos.forEach(p=>{
  const d = document.createElement('div');
  d.className = 'card';
  d.innerHTML = <div class="cat-emoji">${p.emoji}</div><div><p>${p.text}</p></div>;
  promosRoot.appendChild(d);
});

// testimonials
const testRoot = document.getElementById('testimonials');
testimonials.forEach(t=>{
  const d = document.createElement('div');
  d.className = 'testimonial';
  d.innerHTML = <img src="${t.img}" alt="${t.name}"><div class="rating">★ ★ ★ ★ ★</div><p class="quote">${t.text}</p><strong>${t.name}</strong>;
  testRoot.appendChild(d);
});

// Simple interactions: search and mobile menu
document.getElementById('searchBtn').addEventListener('click', ()=>{
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  if(!q){ alert('Type something to search (demo)'); return; }
  // simple client-side filter demo
  const filtered = restaurants.filter(r => r.name.toLowerCase().includes(q) || r.tags.toLowerCase().includes(q));
  if(filtered.length===0){ alert('No results (demo)'); return; }
  // show first match
  alert('Search demo: found ' + filtered.length + ' result(s). Showing first: ' + filtered[0].name);
});

// mobile menu toggle (simple)
const menuBtn = document.getElementById('menuBtn');
menuBtn.addEventListener('click', ()=>{
  alert('Menu pressed (demo). You can implement a sidebar here.');
});