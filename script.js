const demoItems = [
  {id:1,type:"found",title:"Black leather wallet",category:"Accessories",description:"A black wallet was found near the cafeteria seating area.",location:"Cafeteria",date:"2026-12-08",image:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=80",owner:"Rafi"},
  {id:2,type:"lost",title:"Silver Apple-style earbuds",category:"Electronics",description:"Small silver wireless earbuds in a white charging case.",location:"Library",date:"2026-12-09",image:"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800&q=80",owner:"Nadia"},
  {id:3,type:"found",title:"Blue water bottle",category:"Personal Items",description:"Reusable blue bottle left on a classroom desk.",location:"Academic Building",date:"2026-12-07",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&q=80",owner:"Sami"},
  {id:4,type:"lost",title:"Calculus notebook",category:"Books & Notes",description:"A spiral notebook with handwritten calculus notes.",location:"Academic Building",date:"2026-12-10",image:"https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800&q=80",owner:"Maliha"},
  {id:5,type:"found",title:"Set of two keys",category:"Keys",description:"Two keys attached to a small blue keychain.",location:"Parking Area",date:"2026-12-06",image:"https://images.unsplash.com/photo-1582139329536-e7284fece509?w=800&q=80",owner:"Tanim"},
  {id:6,type:"lost",title:"Black smart watch",category:"Electronics",description:"Black watch with a dark silicone strap.",location:"Auditorium",date:"2026-12-08",image:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80",owner:"Ishrat"},
  {id:7,type:"found",title:"Student ID card holder",category:"Accessories",description:"Transparent card holder with a blue lanyard.",location:"Library",date:"2026-12-05",image:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",owner:"Fahim"},
  {id:8,type:"lost",title:"Brown sunglasses",category:"Accessories",description:"Brown framed sunglasses, possibly left on a bench.",location:"Cafeteria",date:"2026-12-09",image:"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&q=80",owner:"Anika"},
  {id:9,type:"found",title:"USB flash drive",category:"Electronics",description:"Small black USB drive found outside a lab.",location:"Academic Building",date:"2026-12-04",image:"https://images.unsplash.com/photo-1618410320928-25228d811631?w=800&q=80",owner:"Nabil"},
  {id:10,type:"lost",title:"Grey backpack",category:"Personal Items",description:"Grey backpack with notebooks inside.",location:"Library",date:"2026-12-10",image:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",owner:"Sadia"},
  {id:11,type:"found",title:"Red umbrella",category:"Other",description:"Compact red umbrella left near the main entrance.",location:"Auditorium",date:"2026-12-03",image:"https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=800&q=80",owner:"Riyad"},
  {id:12,type:"lost",title:"Chemistry lab coat",category:"Personal Items",description:"White lab coat with initials stitched inside.",location:"Academic Building",date:"2026-12-07",image:"https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80",owner:"Mehjabin"}
];

const storageKey = "findit_items_v1";
let items = JSON.parse(localStorage.getItem(storageKey) || "null") || demoItems;
let activeType = "all";
let visibleCount = 6;

const grid = document.getElementById("itemsGrid");
const modal = document.getElementById("reportModal");
const form = document.getElementById("reportForm");
const toast = document.getElementById("toast");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");

function saveItems(){ localStorage.setItem(storageKey, JSON.stringify(items)); }
function formatDate(value){
  if(!value) return "";
  return new Date(value+"T00:00:00").toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
}
function showToast(message){
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(()=>toast.classList.remove("show"),2800);
}
function getFilteredItems(){
  const term = searchInput.value.trim().toLowerCase();
  return items.filter(item=>{
    const matchesType = activeType==="all" || item.type===activeType;
    const haystack = [item.title,item.description,item.location,item.category].join(" ").toLowerCase();
    return matchesType && (!term || haystack.includes(term)) &&
      (!categoryFilter.value || item.category===categoryFilter.value) &&
      (!locationFilter.value || item.location===locationFilter.value);
  }).sort((a,b)=>b.id-a.id);
}
function render(){
  const filtered = getFilteredItems();
  const shown = filtered.slice(0,visibleCount);
  grid.innerHTML = shown.map(item=>`
    <article class="item-card">
      <div class="item-image">
        ${item.image ? `<img src="${escapeHTML(item.image)}" alt="${escapeHTML(item.title)}" loading="lazy" onerror="this.style.display='none';this.nextElementSibling.style.display='grid'">` : ""}
        <div class="item-placeholder" style="${item.image?'display:none':''}">⌑</div>
        <span class="status-pill ${item.type==="lost"?"status-lost":"status-found"}">${item.type.toUpperCase()} ITEM</span>
      </div>
      <div class="item-body">
        <div class="item-topline"><span class="category-label">${escapeHTML(item.category)}</span><span>${formatDate(item.date)}</span></div>
        <h3>${escapeHTML(item.title)}</h3>
        <p class="item-desc">${escapeHTML(item.description)}</p>
        <div class="item-meta"><span>⌖ ${escapeHTML(item.location)}</span><button class="item-action" data-id="${item.id}">View details →</button></div>
      </div>
    </article>`).join("");
  document.getElementById("emptyState").classList.toggle("hidden",shown.length!==0);
  document.getElementById("loadMoreBtn").style.display = filtered.length>visibleCount ? "inline-flex":"none";
  document.getElementById("allCount").textContent=items.length;
  document.getElementById("lostCount").textContent=items.filter(x=>x.type==="lost").length;
  document.getElementById("foundCount").textContent=items.filter(x=>x.type==="found").length;
  document.getElementById("heroCount").textContent=items.length;
}
function escapeHTML(value){
  return String(value??"").replace(/[&<>"']/g, ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function openModal(type="lost"){
  modal.classList.remove("hidden");
  form.elements.type.value=type;
  document.getElementById("modalTitle").textContent=type==="lost"?"Report a lost item":"Report a found item";
  form.elements.date.value=new Date().toISOString().slice(0,10);
  document.body.style.overflow="hidden";
}
function closeModal(){modal.classList.add("hidden");document.body.style.overflow="";}
document.getElementById("headerReportBtn").addEventListener("click",()=>openModal());
document.getElementById("heroLostBtn").addEventListener("click",()=>openModal("lost"));
document.getElementById("heroFoundBtn").addEventListener("click",()=>openModal("found"));
document.getElementById("closeModal").addEventListener("click",closeModal);
document.getElementById("cancelReport").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
form.querySelectorAll('input[name="type"]').forEach(input=>input.addEventListener("change",()=>{
  document.getElementById("modalTitle").textContent=input.value==="lost"?"Report a lost item":"Report a found item";
}));
form.addEventListener("submit",e=>{
  e.preventDefault();
  const data=new FormData(form);
  const item={
    id:Date.now(),type:data.get("type"),title:data.get("title").trim(),category:data.get("category"),
    description:data.get("description").trim(),location:data.get("location"),date:data.get("date"),
    contact:data.get("contact").trim(),image:data.get("image").trim(),owner:"You",status:"active"
  };
  items.unshift(item);saveItems();form.reset();closeModal();activeType="all";visibleCount=6;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.type==="all"));
  searchInput.value="";categoryFilter.value="";locationFilter.value="";
  render();showToast("Your report has been published!");
  document.getElementById("browse").scrollIntoView({behavior:"smooth"});
});
document.querySelectorAll(".tab").forEach(tab=>tab.addEventListener("click",()=>{
  activeType=tab.dataset.type;visibleCount=6;
  document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t===tab));
  render();
}));
[searchInput,categoryFilter,locationFilter].forEach(el=>el.addEventListener(el===searchInput?"input":"change",()=>{visibleCount=6;render();}));
document.getElementById("searchBtn").addEventListener("click",()=>{visibleCount=6;render();});
document.getElementById("viewAllBtn").addEventListener("click",()=>{activeType="all";searchInput.value="";categoryFilter.value="";locationFilter.value="";visibleCount=items.length;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.type==="all"));render();});
document.getElementById("loadMoreBtn").addEventListener("click",()=>{visibleCount+=6;render();});
document.getElementById("clearFiltersBtn").addEventListener("click",()=>{searchInput.value="";categoryFilter.value="";locationFilter.value="";activeType="all";visibleCount=6;document.querySelectorAll(".tab").forEach(t=>t.classList.toggle("active",t.dataset.type==="all"));render();});
grid.addEventListener("click",e=>{
  const btn=e.target.closest(".item-action");if(!btn)return;
  const item=items.find(x=>x.id==btn.dataset.id);if(!item)return;
  showToast(`${item.title} · ${item.type.toUpperCase()} · ${item.location}. Sign in to submit a claim.`);
});
document.getElementById("loginBtn").addEventListener("click",()=>showToast("Login and registration will be connected in the PHP backend."));
document.getElementById("mobileMenu").addEventListener("click",()=>document.querySelector(".main-nav").classList.toggle("open"));
document.querySelectorAll(".main-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".main-nav").classList.remove("open")));

render();
