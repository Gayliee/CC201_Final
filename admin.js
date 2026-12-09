new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
/* ================= SAMPLE DATA =================
   Edit, add or remove items here. Each bag needs: name, region, material, status ("Published" or "Draft"), saves. */
const STORAGE_KEY = "habinatin_bags";

const defaultBags = [
  { id: "ilocano-inabel", name: "Ilocano Inabel", region: "Ilocos Norte", material: "Cotton, Inabel weave", desc: "Crisp plaid handwoven on traditional wooden looms.", img: "images/bag-ilocano-inabel-cutout.png", status: "Published", saves: 95 },
  { id: "igorot-weave", name: "Igorot Weaving Traditions", region: "Cordillera", material: "Cotton, Igorot weave", desc: "Bold mountain stripes carried from the Cordillera highlands.", img: "images/bag-igorot-weave-cutout.png", status: "Published", saves: 89 },
  { id: "bicolano-abaca", name: "Bicolano Abaca", region: "Bicol", material: "Abaca fiber", desc: "Sturdy abaca fiber with hand-strung wooden bead handles.", img: "images/bag-bicolano-abaca-cutout.png", status: "Published", saves: 168 },
  { id: "samar-tikog", name: "Banig Tote", region: "Samar", material: "Tikog grass", desc: "Handwoven tikog grass tote from Basey.", img: "images/bag-samar-tikog.png", status: "Published", saves: 214 },
  { id: "tnalak-clutch", name: "T'nalak Clutch", region: "South Cotabato", material: "Abaca, T'boli weave", desc: "Traditional dream-woven T'nalak clutch.", img: "images/bag-southcotabato-t'nalak.png", status: "Published", saves: 302 }
];
const bags = defaultBags.map(b => ({ ...b }));   // the working list the tables show and edit

const inquiries=[
  {name:"Maria Santos",msg:"Do you ship the Banig Tote to Cebu?",status:"New"},
  {name:"James Cole",msg:"Can I visit the T'nalak weavers in Lake Sebu?",status:"New"},
  {name:"Ana Reyes",msg:"Bulk order of 20 bayong for a wedding",status:"Replied"},
  {name:"Kenji Mori",msg:"How do I care for an abaca bag?",status:"New"},
  {name:"Liza Cruz",msg:"Is the Inabel bag available in blue?",status:"Closed"},
  {name:"Paolo Dizon",msg:"Partnership with our souvenir shop",status:"New"},
];
/* Inquiries sent from the bag popup on bag.html are kept in this browser under this key.
   They are listed first; status changes and deletes on them are saved back. */
const INQUIRY_KEY="habinatin-inquiries";
const INQ_TYPES={buy:"Wants to buy",custom:"Custom/bulk order",shipping:"Shipping question",story:"About the weaver/story"};
function loadSentInquiries(){try{return JSON.parse(localStorage.getItem(INQUIRY_KEY))||[]}catch(e){return []}}
function saveSentInquiries(){try{localStorage.setItem(INQUIRY_KEY,JSON.stringify(inquiries.filter(q=>q.sent).map(q=>q.sent)))}catch(e){}}
loadSentInquiries().reverse().forEach(s=>inquiries.unshift({
  name:s.name,status:s.status||"New",sent:s,
  msg:`${s.bag} · ${INQ_TYPES[s.type]||s.type} · qty ${s.qty}${s.message?" · "+s.message:""} · ${s.email}`
}));
const posts=[
  {title:"Meet the Banig Weavers of Basey",date:"Dec 2, 2026"},
  {title:"From Abaca Plant to Bag: How It Is Made",date:"Nov 24, 2026"},
  {title:"T'nalak: Dream Weaving of the T'boli",date:"Nov 15, 2026"},
  {title:"5 Ways to Care for Your Woven Bag",date:"Nov 3, 2026"},
];
const STATUSES=["New","Replied","Closed"];   // inquiry dropdown options
const PER_PAGE=5;                             // bags shown per table page

/* ================= STATE (what is currently shown) ================= */
let filter="All",page=1,query="",onSubmit=null;
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();

/* Woven-pattern placeholder image (orange). Replace with <img src="..."> when you have photos. */
const weave=i=>{const g=["#f8c99a","#f2b072","#eaa05e","#f5bd85"][i%4];return `<svg class="thumb" viewBox="0 0 44 44" aria-hidden="true"><rect width="44" height="44" fill="${g}"/>${[0,1,2,3,4,5].map(k=>`<path d="M0 ${k*8+4}h44" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-dasharray="${k%2?'6 4':'4 6'}"/>`).join("")}</svg>`};

/* ================= RENDER FUNCTIONS ================= */
function renderStats(){
  $("stBags").textContent=bags.length;
  $("stBagsSub").textContent=bags.filter(b=>b.status==="Published").length+" published";
  $("stInq").textContent=inquiries.filter(q=>q.status==="New").length;
  $("stPosts").textContent=posts.length;
  const top=[...bags].sort((a,b)=>b.saves-a.saves)[0];
  $("stSaved").textContent=top?top.name:"—";
  $("stSavedSub").textContent=top?top.saves+" saves":"";
}
function renderBags(){
  const list=bags.map((b,i)=>({...b,i}))
    .filter(b=>filter==="All"||b.status===filter)
    .filter(b=>(b.name+b.region+b.material).toLowerCase().includes(query));
  const pages=Math.max(1,Math.ceil(list.length/PER_PAGE));
  page=Math.min(page,pages);
  const rows=list.slice((page-1)*PER_PAGE,page*PER_PAGE);
  $("bagRows").innerHTML=rows.length?rows.map(b=>`<tr>
      <td>${weave(b.i)}</td>
      <td class="name"><b>${esc(b.name)}</b><small>${esc(b.material)}</small></td>
      <td>${esc(b.region)}</td>
      <td><span class="status ${b.status}">${b.status}</span></td>
      <td><div class="actions"><button class="btn sm" data-edit="${b.i}">Edit</button><button class="btn sm" data-del="${b.i}">Delete</button></div></td>
    </tr>`).join(""):`<tr><td colspan="5" class="empty">No bags match.</td></tr>`;
  $("pager").innerHTML=Array.from({length:pages},(_,k)=>`<button class="${k+1===page?"on":""}" data-page-n="${k+1}" aria-label="Page ${k+1}">${k+1}</button>`).join("");
}
function renderInquiries(){
  $("inqList").innerHTML=inquiries.map((q,i)=>`<div class="row">
      <div class="circle">${esc(initials(q.name))}</div>
      <div class="txt"><b>${esc(q.name)}</b><small>${esc(q.msg)}</small></div>
      <select data-inq="${i}" aria-label="Status for ${esc(q.name)}">${STATUSES.map(s=>`<option${s===q.status?" selected":""}>${s}</option>`).join("")}</select>
      <button class="btn sm" data-del-inq="${i}" aria-label="Delete inquiry from ${esc(q.name)}">Delete</button>
    </div>`).join("")||`<p class="empty">No inquiries yet.</p>`;
}
function renderPosts(){
  $("postList").innerHTML=posts.map((p,i)=>`<div class="row">
      ${weave(i+2)}
      <div class="txt"><b>${esc(p.title)}</b><small>${esc(p.date)}</small></div>
      <button class="btn sm" data-post="${i}">Edit</button>
    </div>`).join("");
}
function renderRegions(){
  const counts={};bags.forEach(b=>counts[b.region]=(counts[b.region]||0)+1);
  $("regionList").innerHTML=Object.entries(counts).map(([r,n])=>`<div class="row"><div class="circle">${esc(initials(r))}</div><div class="txt"><b>${esc(r)}</b><small>${n} bag${n>1?"s":""}</small></div></div>`).join("");
}
function render(){renderStats();renderBags();renderInquiries();renderPosts();renderRegions()}

/* ================= TOAST (small message at the bottom) ================= */
let tTimer;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove("show"),2200)}

/* ================= MODAL =================
   openModal(title, innerHTML, okLabel, onOk)  -> onOk(form) runs on Save. */
function openModal(title,html,ok,fn){
  $("mTitle").textContent=title;$("mBody").innerHTML=html;$("mOk").textContent=ok;onSubmit=fn;
  $("overlay").classList.add("open");
  setTimeout(()=>($("mBody").querySelector("input,textarea,select")||$("mOk")).focus(),30);
}
function closeModal(){$("overlay").classList.remove("open");onSubmit=null}
const field=(label,name,val="",type="input")=>type==="textarea"
  ?`<label>${label}<textarea name="${name}" rows="3">${esc(val)}</textarea></label>`
  :`<label>${label}<input name="${name}" value="${esc(val)}" required></label>`;
const statusSelect=v=>`<label>Status<select name="status">${["Published","Draft"].map(s=>`<option${s===v?" selected":""}>${s}</option>`).join("")}</select></label>`;

/* Bag form: used by "+ Add New" and each "Edit" button */
function bagForm(i){
  const b=i==null?{name:"",region:"",material:"",status:"Draft"}:bags[i];
  openModal(i==null?"Add New Bag":"Edit Bag",
    `<div style="display:grid;gap:12px">${field("Bag name","name",b.name)}${field("Region","region",b.region)}${field("Material","material",b.material)}${statusSelect(b.status)}</div>`,
    i==null?"Add Bag":"Save",
    f=>{const d={name:f.name.value.trim(),region:f.region.value.trim(),material:f.material.value.trim(),status:f.status.value};
      if(i==null){bags.unshift({...d,saves:0});page=1;toast("Bag added")}else{Object.assign(bags[i],d);toast("Bag updated")}
      render()});
}
/* Blog post form: used by "+ New Post" and each post "Edit" button */
function postForm(i){
  const p=i==null?{title:"",date:""}:posts[i];
  openModal(i==null?"New Blog Post":"Edit Blog Post",
    `<div style="display:grid;gap:12px">${field("Title","title",p.title)}${field("Story","body","","textarea")}</div>`,
    i==null?"Publish":"Save",
    f=>{const t=f.title.value.trim();
      if(i==null){posts.unshift({title:t,date:new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"})});toast("Post published")}
      else{posts[i].title=t;toast("Post updated")}
      render()});
}

/* ================= PAGE SWITCHING (sidebar) =================
   Bags / Inquiries / Blog show the matching dashboard panel on its own. */
const TITLES={dashboard:"Dashboard",bags:"Bags",regions:"Regions",inquiries:"Inquiries",blog:"Blog Posts",translations:"Translations",pages:"Pages"};
function showView(v){
  document.querySelectorAll(".nav[data-view]").forEach(n=>n.classList.toggle("on",n.dataset.view===v));
  $("pageTitle").textContent=TITLES[v].toUpperCase();
  const dash=document.querySelector('[data-page="dashboard"]');
  const usesDash=["dashboard","bags","inquiries","blog"].includes(v);
  document.querySelectorAll("[data-page]").forEach(s=>s.classList.toggle("hide",s.dataset.page!==v&&!(usesDash&&s===dash)));
  // inside the dashboard section, hide parts that the chosen page does not need
  dash.querySelector(".stats").classList.toggle("hide",v!=="dashboard");
  $("bagsPanel").classList.toggle("hide",!["dashboard","bags"].includes(v));
  const two=dash.querySelector(".two"),[inqP,postP]=two.children;
  two.classList.toggle("hide",!["dashboard","inquiries","blog"].includes(v));
  inqP.classList.toggle("hide",v==="blog");postP.classList.toggle("hide",v==="inquiries");
  two.style.gridTemplateColumns=v==="dashboard"?"":"minmax(0,1fr)";
  $("viewAllInq").classList.toggle("hide",v==="inquiries");
}

/* ================= EVENTS (what each click does) ================= */
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;
  if(t.dataset.view){showView(t.dataset.view);return}
  if(t.dataset.f){filter=t.dataset.f;page=1;document.querySelectorAll(".pill").forEach(p=>p.classList.toggle("on",p===t));renderBags();return}
  if(t.dataset.pageN){page=+t.dataset.pageN;renderBags();return}
  if(t.dataset.edit){bagForm(+t.dataset.edit);return}
  if(t.dataset.del){const i=+t.dataset.del;
    openModal("Delete Bag?",`<p>Remove <b>${esc(bags[i].name)}</b> from the catalogue? This cannot be undone.</p>`,"Delete",()=>{bags.splice(i,1);render();toast("Bag deleted")});return}
  if(t.dataset.delInq){const i=+t.dataset.delInq;
    openModal("Delete Inquiry?",`<p>Delete the inquiry from <b>${esc(inquiries[i].name)}</b>? This cannot be undone.</p>`,"Delete",()=>{inquiries.splice(i,1);saveSentInquiries();renderInquiries();renderStats();toast("Inquiry deleted")});return}
  if(t.dataset.post){postForm(+t.dataset.post);return}
  if(t.dataset.add==="region"){openModal("Add Region",field("Region name","region"),"Add",f=>toast(`Region "${f.region.value.trim()}" added (link it to a bag to list it)`));return}
  switch(t.id){
    case "addNew":bagForm(null);break;
    case "newPost":postForm(null);break;
    case "viewAllInq":showView("inquiries");break;
    case "logout":openModal("Log Out?","<p>You will need to sign in again to manage HabiNatin.</p>","Log Out",()=>{toast("Logged out successfully");setTimeout(()=>location.href="index.html",1500)});break;
    case "mCancel":closeModal();break;
  }
});
/* Inquiry status dropdowns */
document.addEventListener("change",e=>{
  const s=e.target.closest("[data-inq]");if(!s)return;
  const q=inquiries[+s.dataset.inq];q.status=s.value;if(q.sent){q.sent.status=s.value;saveSentInquiries()}renderStats();toast(`Marked as ${s.value}`);
});
/* Header search filters the bags table as you type */
$("search").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();page=1;renderBags()});
/* Modal: submit, click outside, Escape */
$("modal").addEventListener("submit",e=>{e.preventDefault();const fn=onSubmit;closeModal();fn&&fn(e.target)});
$("overlay").addEventListener("click",e=>{if(e.target.id==="overlay")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});

render();
}
