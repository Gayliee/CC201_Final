new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});
{
/* =====================================================
   admin.js - the HabiNatin admin dashboard.
   It is connected to the real website:
     - Bags       come from bags-data.js (the same catalog bag.html and the
                  homepage use). Add / edit / delete is saved right away.
     - Blog posts come from blog-data.js (the same posts blog.html and the
                  homepage use). Add / edit / delete is saved right away.
     - Inquiries  are the ones sent from the bag popup on bag.html.
     - Regions    are the region list used by the Bags page filters.
   Everything is saved in this browser (localStorage). Open the website in
   the same browser to see the changes.
   ===================================================== */

/* ================= DATA (loaded from the shared files) ================= */
let bags=window.HabiBags.all();
let regions=window.HabiBags.regions();
let posts=window.HabiPosts.all();

function saveBags(){window.HabiBags.save(bags)||toast("Could not save: the browser storage is full")}
function saveRegions(){window.HabiBags.saveRegions(regions)}
function savePosts(){window.HabiPosts.save(posts)||toast("Could not save: the browser storage is full")}

/* Inquiries: the ones sent from bag.html are stored under INQUIRY_KEY.
   The sample inquiries below are examples; their status changes and deletes are saved too. */
const INQUIRY_KEY="habinatin-inquiries";
const SAMPLE_KEY="habinatin-sample-inquiries";
const INQ_TYPES={buy:"Wants to buy",custom:"Custom/bulk order",shipping:"Shipping question",story:"About the weaver/story"};
const SAMPLE_INQUIRIES=[
  {name:"Maria Santos",msg:"Do you ship the Banig Tote to Cebu?",status:"New"},
  {name:"James Cole",msg:"Can I visit the T'nalak weavers in Lake Sebu?",status:"New"},
  {name:"Ana Reyes",msg:"Bulk order of 20 bayong for a wedding",status:"Replied"},
  {name:"Kenji Mori",msg:"How do I care for an abaca bag?",status:"New"},
  {name:"Liza Cruz",msg:"Is the Inabel bag available in blue?",status:"Closed"},
  {name:"Paolo Dizon",msg:"Partnership with our souvenir shop",status:"New"},
];
const readJSON=(k,f)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?f:v}catch(e){return f}};
const writeJSON=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const inquiries=[
  ...readJSON(INQUIRY_KEY,[]).slice().reverse().map(s=>({
    name:s.name,status:s.status||"New",sent:s,
    msg:`${s.bag} · ${INQ_TYPES[s.type]||s.type} · qty ${s.qty}${s.message?" · "+s.message:""} · ${s.email}`})),
  ...readJSON(SAMPLE_KEY,SAMPLE_INQUIRIES).map(q=>({...q,sample:true}))
];
function saveInquiries(){
  writeJSON(INQUIRY_KEY,inquiries.filter(q=>q.sent).map(q=>q.sent).reverse());
  writeJSON(SAMPLE_KEY,inquiries.filter(q=>q.sample).map(({name,msg,status})=>({name,msg,status})));
}

const STATUSES=["New","Replied","Closed"];   // inquiry dropdown options
const PER_PAGE=6;                             // bags shown per table page

/* ================= STATE (what is currently shown) ================= */
let filter="All",page=1,query="",onSubmit=null,view="dashboard";
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const initials=n=>n.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
const peso=n=>"₱"+Number(n||0).toLocaleString("en-PH");
const thumb=(src,cut)=>`<img class="thumb${cut?" cut":""}" src="${esc(src)}" alt="" loading="lazy" referrerpolicy="no-referrer">`;

/* ================= RENDER FUNCTIONS ================= */
function renderStats(){
  $("stBags").textContent=bags.length;
  $("stBagsSub").textContent=bags.filter(b=>b.status==="Published").length+" published · "+bags.filter(b=>b.featured).length+" on homepage";
  $("stInq").textContent=inquiries.filter(q=>q.status==="New").length;
  $("stPosts").textContent=posts.length;
  // bags saved with the heart buttons on the website (in this browser)
  const saved=readJSON("habinatin-saved",[]).map(id=>bags.find(b=>b.id===id)).filter(Boolean);
  $("stSaved").textContent=saved.length;
  $("stSavedSub").textContent=saved.length?saved.slice(0,2).map(b=>b.name).join(", ")+(saved.length>2?"…":""):"No hearts yet";
}
function renderBags(){
  const list=bags.map((b,i)=>({...b,i}))
    .filter(b=>filter==="All"||(filter==="Featured"?b.featured:b.status===filter))
    .filter(b=>(b.name+b.region+b.material).toLowerCase().includes(query));
  const pages=Math.max(1,Math.ceil(list.length/PER_PAGE));
  page=Math.min(page,pages);
  const rows=list.slice((page-1)*PER_PAGE,page*PER_PAGE);
  $("bagRows").innerHTML=rows.length?rows.map(b=>`<tr>
      <td>${thumb(b.image,b.cutout)}</td>
      <td class="name"><b>${esc(b.name)}</b><small>${esc(b.material)} · ${peso(b.price)}</small></td>
      <td>${esc(b.region)}</td>
      <td><span class="status ${b.status}">${b.status}</span>${b.featured?' <span class="flag">Homepage</span>':""}</td>
      <td><div class="actions"><a class="btn sm" href="bag.html#bag=${encodeURIComponent(b.id)}" target="_blank" rel="noopener"${b.status==="Draft"?' hidden':''}>View</a><button class="btn sm" data-edit="${b.i}">Edit</button><button class="btn sm" data-del="${b.i}">Delete</button></div></td>
    </tr>`).join(""):`<tr><td colspan="5" class="empty">No bags match.</td></tr>`;
  $("pager").innerHTML=pages>1?Array.from({length:pages},(_,k)=>`<button class="${k+1===page?"on":""}" data-page-n="${k+1}" aria-label="Page ${k+1}">${k+1}</button>`).join(""):"";
}
function renderInquiries(){
  $("inqList").innerHTML=inquiries.map((q,i)=>`<div class="row">
      <div class="circle">${esc(initials(q.name))}</div>
      <div class="txt"><b>${esc(q.name)}${q.sample?' <span class="flag">Sample</span>':""}</b><small>${esc(q.msg)}</small></div>
      <select data-inq="${i}" aria-label="Status for ${esc(q.name)}">${STATUSES.map(s=>`<option${s===q.status?" selected":""}>${s}</option>`).join("")}</select>
      <button class="btn sm" data-del-inq="${i}" aria-label="Delete inquiry from ${esc(q.name)}">Delete</button>
    </div>`).join("")||`<p class="empty">No inquiries yet.</p>`;
}
function renderPosts(){
  const list=posts.map((p,i)=>({...p,i})).filter(p=>view!=="blog"||(p.title+p.source+p.tag).toLowerCase().includes(query));
  $("postList").innerHTML=list.map(p=>`<div class="row">
      ${thumb(p.image)}
      <div class="txt"><b>${esc(p.title)}</b><small>${esc(p.source)} · ${esc(p.date)}${p.featured?" · Top of blog":""}${p.home?" · On homepage":""}</small></div>
      <button class="btn sm" data-post="${p.i}">Edit</button>
      <button class="btn sm" data-del-post="${p.i}" aria-label="Delete ${esc(p.title)}">Delete</button>
    </div>`).join("")||`<p class="empty">No blog posts.</p>`;
}
function renderRegions(){
  $("regionList").innerHTML=regions.map((r,i)=>{
    const n=bags.filter(b=>b.region===r).length;
    return `<div class="row"><div class="circle">${esc(initials(r))}</div><div class="txt"><b>${esc(r)}</b><small>${n} bag${n===1?"":"s"}</small></div>${n?"":`<button class="btn sm" data-del-region="${i}">Delete</button>`}</div>`;
  }).join("");
}
function render(){renderStats();renderBags();renderInquiries();renderPosts();renderRegions()}

/* ================= TOAST (small message at the bottom) ================= */
let tTimer;
function toast(msg){const t=$("toast");t.textContent=msg;t.classList.add("show");clearTimeout(tTimer);tTimer=setTimeout(()=>t.classList.remove("show"),2400)}

/* ================= MODAL =================
   openModal(title, innerHTML, okLabel, onOk, wide)  -> onOk(form) runs on Save.
   onOk can return false to keep the dialog open (e.g. a missing field). */
function openModal(title,html,ok,fn,wide){
  $("mTitle").textContent=title;$("mBody").innerHTML=html;$("mOk").textContent=ok;onSubmit=fn;
  $("modal").classList.toggle("wide",!!wide);
  $("overlay").classList.add("open");
  setTimeout(()=>($("mBody").querySelector("input,textarea,select")||$("mOk")).focus(),30);
}
function closeModal(){$("overlay").classList.remove("open");onSubmit=null}
const field=(label,name,val="",opts={})=>opts.textarea
  ?`<label class="${opts.full?"full":""}">${label}<textarea name="${name}" rows="${opts.rows||3}">${esc(val)}</textarea></label>`
  :`<label class="${opts.full?"full":""}">${label}<input name="${name}" value="${esc(val)}" type="${opts.type||"text"}"${opts.required?" required":""}${opts.min!=null?` min="${opts.min}"`:""}${opts.placeholder?` placeholder="${esc(opts.placeholder)}"`:""}></label>`;
const check=(label,name,on)=>`<label class="check"><input type="checkbox" name="${name}"${on?" checked":""}> ${label}</label>`;
const select=(label,name,options,val)=>`<label>${label}<select name="${name}">${options.map(o=>`<option${o===val?" selected":""}>${esc(o)}</option>`).join("")}</select></label>`;

/* Photo picker: a link/path box, or upload a photo from the computer.
   Uploaded photos are shrunk (max 700px) and saved inside the bag, so they still show after a refresh. */
function photoField(src,name="image"){
  return `<div class="full photo-field">
    <img class="preview" id="photoPreview" src="${esc(src||"")}" alt=""${src?"":" hidden"}>
    <div>
      <label>Photo (path or link)<input name="${name}" id="photoInput" value="${esc(src&&!src.startsWith("data:")?src:"")}" placeholder="images/my-bag.png"></label>
      <label class="upload">…or upload a photo<input type="file" accept="image/*" id="photoFile"></label>
      <input type="hidden" name="${name}Data" id="photoData" value="${src&&src.startsWith("data:")?"1":""}">
    </div>
  </div>`;
}
let uploadedPhoto=null;
function wirePhotoField(){
  uploadedPhoto=null;
  const prev=$("photoPreview"),input=$("photoInput"),file=$("photoFile");
  input.addEventListener("input",()=>{uploadedPhoto=null;prev.src=input.value.trim();prev.hidden=!input.value.trim()});
  file.addEventListener("change",()=>{
    const f=file.files[0];if(!f)return;
    const img=new Image(),url=URL.createObjectURL(f);
    img.onload=()=>{
      const scale=Math.min(1,700/Math.max(img.width,img.height));
      const c=document.createElement("canvas");c.width=Math.round(img.width*scale);c.height=Math.round(img.height*scale);
      c.getContext("2d").drawImage(img,0,0,c.width,c.height);
      uploadedPhoto=c.toDataURL("image/webp",0.85);
      prev.src=uploadedPhoto;prev.hidden=false;input.value="";URL.revokeObjectURL(url);
    };
    img.src=url;
  });
}
// the photo the form ends up with: a new upload, the typed path, or the old uploaded photo
const chosenPhoto=(f,old)=>uploadedPhoto||f.image.value.trim()||(f.imageData.value&&old)||"";

/* Bag form: used by "+ Add New" and each "Edit" button */
function bagForm(i){
  const b=i==null?{name:"",region:regions[0]||"",material:"",price:"",status:"Draft",featured:false,image:"",cutout:true,alt:"",desc:["",""],days:"",weaver:["",""],technique:["",""],pattern:["",""]}:bags[i];
  const regionOptions=regions.includes(b.region)||!b.region?regions:[...regions,b.region];
  openModal(i==null?"Add New Bag":"Edit Bag",
    `<div class="form-grid">
      ${field("Bag name","name",b.name,{required:true})}
      ${select("Region","region",regionOptions,b.region)}
      ${field("Material","material",b.material,{required:true,placeholder:"Abaca"})}
      ${field("Price (₱)","price",b.price,{type:"number",min:0,required:true})}
      ${select("Status","status",["Published","Draft"],b.status)}
      ${field("Days to make","days",b.days||"",{type:"number",min:0})}
      <div class="full checks">${check("Show on the homepage (Featured Bags)","featured",b.featured)}${check("Photo has no background (cut-out)","cutout",b.cutout)}</div>
      ${photoField(b.image)}
      ${field("Photo description (for screen readers)","alt",b.alt,{full:true})}
      ${field("Short description, English (homepage card)","descEn",b.desc[0],{full:true})}
      ${field("Short description, Filipino","descFil",b.desc[1],{full:true})}
      ${field("Woven by, English","weaverEn",b.weaver[0])}
      ${field("Woven by, Filipino","weaverFil",b.weaver[1])}
      ${field("Technique, English","techniqueEn",b.technique[0])}
      ${field("Technique, Filipino","techniqueFil",b.technique[1])}
      ${field("What the pattern means, English","patternEn",b.pattern[0],{textarea:true,full:true})}
      ${field("What the pattern means, Filipino","patternFil",b.pattern[1],{textarea:true,full:true})}
    </div>`,
    i==null?"Add Bag":"Save",
    f=>{
      const image=chosenPhoto(f,b.image);
      const d={name:f.name.value.trim(),region:f.region.value,material:f.material.value.trim(),price:Number(f.price.value)||0,
        status:f.status.value,featured:f.featured.checked,image,cutout:f.cutout.checked,alt:f.alt.value.trim(),
        desc:[f.descEn.value.trim(),f.descFil.value.trim()],days:Number(f.days.value)||0,
        weaver:[f.weaverEn.value.trim(),f.weaverFil.value.trim()],technique:[f.techniqueEn.value.trim(),f.techniqueFil.value.trim()],
        pattern:[f.patternEn.value.trim(),f.patternFil.value.trim()]};
      if(!d.name||!d.material){toast("Please fill in the bag name and material");return false}
      if(i==null){bags.unshift({...d,id:window.HabiBags.makeId(d.name,bags)});page=1;filter="All";syncPills()}
      else Object.assign(bags[i],d);
      saveBags();bags=window.HabiBags.all();render();
      toast(i==null?"Bag added and saved":"Bag saved");
    },true);
  wirePhotoField();
}

/* Blog post form: used by "+ New Post" and each post "Edit" button */
function postForm(i){
  const today=new Date().toLocaleDateString("en-US",{month:"short",day:"numeric",year:"numeric"});
  const p=i==null?{title:"",text:"",titleFil:"",textFil:"",tagFil:"",category:"bags",tag:"",date:today,source:"",link:"",image:"",featured:false,home:false}:posts[i];
  openModal(i==null?"New Blog Post":"Edit Blog Post",
    `<div class="form-grid">
      ${field("Title","title",p.title,{required:true,full:true})}
      ${field("Summary","text",p.text,{textarea:true,full:true})}
      ${select("Category","category",window.HabiPosts.CATEGORIES,p.category)}
      ${field("Label","tag",p.tag,{placeholder:"Bag trends"})}
      ${field("Date","date",p.date)}
      ${field("Source (news outlet)","source",p.source,{placeholder:"GMA News"})}
      ${field("Link to the article","link",p.link,{full:true,placeholder:"https://…"})}
      ${photoField(p.image)}
      ${field("Title in Filipino (shown when FIL is picked)","titleFil",p.titleFil,{full:true})}
      ${field("Summary in Filipino","textFil",p.textFil,{textarea:true,full:true})}
      ${field("Label in Filipino","tagFil",p.tagFil,{placeholder:"Uso sa bag"})}
      <div class="full checks">${check("Big story at the top of the blog","featured",p.featured)}${check("Show on the homepage (From the blog, first 3)","home",p.home)}</div>
    </div>`,
    i==null?"Publish":"Save",
    f=>{
      const d={title:f.title.value.trim(),text:f.text.value.trim(),category:f.category.value,tag:f.tag.value.trim(),date:f.date.value.trim(),
        source:f.source.value.trim(),link:f.link.value.trim(),image:chosenPhoto(f,p.image),titleFil:f.titleFil.value.trim(),textFil:f.textFil.value.trim(),tagFil:f.tagFil.value.trim(),
        featured:f.featured.checked,home:f.home.checked};
      if(!d.title){toast("Please add a title");return false}
      if(d.featured)posts.forEach(x=>x.featured=false);   // only one big story
      if(i==null)posts.unshift({...d,id:window.HabiPosts.makeId(d.title,posts)});else Object.assign(posts[i],d);
      savePosts();posts=window.HabiPosts.all();render();
      toast(i==null?"Post published and saved":"Post saved");
    },true);
  wirePhotoField();
}

/* ================= PAGE SWITCHING (sidebar) =================
   Bags / Inquiries / Blog show the matching dashboard panel on its own. */
const TITLES={dashboard:"Dashboard",bags:"Bags",regions:"Regions",inquiries:"Inquiries",blog:"Blog Posts",translations:"Translations",pages:"Pages"};
function showView(v){
  view=v;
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
  // the header search and "+ Add New" follow the page
  $("search").placeholder=v==="blog"?"Search posts…":"Search bags…";
  $("addNew").textContent=v==="blog"?"+ New Post":v==="regions"?"+ Add Region":"+ Add New";
  renderPosts();
}
function syncPills(){document.querySelectorAll(".pill").forEach(p=>p.classList.toggle("on",p.dataset.f===filter))}
function addRegion(){
  openModal("Add Region",field("Region name","region","",{required:true}),"Add",f=>{
    const r=f.region.value.trim();
    if(!r)return false;
    if(regions.some(x=>x.toLowerCase()===r.toLowerCase())){toast(`"${r}" is already in the list`);return false}
    regions.push(r);saveRegions();render();toast(`Region "${r}" added and saved`);
  });
}

/* ================= EVENTS (what each click does) ================= */
document.addEventListener("click",e=>{
  const t=e.target.closest("button,a");if(!t)return;
  if(t.dataset.view){showView(t.dataset.view);return}
  if(t.dataset.f){filter=t.dataset.f;page=1;syncPills();renderBags();return}
  if(t.dataset.pageN){page=+t.dataset.pageN;renderBags();return}
  if(t.dataset.edit){bagForm(+t.dataset.edit);return}
  if(t.dataset.del){const i=+t.dataset.del;
    openModal("Delete Bag?",`<p>Remove <b>${esc(bags[i].name)}</b> from the catalogue? It will disappear from the website. This cannot be undone.</p>`,"Delete",()=>{bags.splice(i,1);saveBags();render();toast("Bag deleted")});return}
  if(t.dataset.delInq){const i=+t.dataset.delInq;
    openModal("Delete Inquiry?",`<p>Delete the inquiry from <b>${esc(inquiries[i].name)}</b>? This cannot be undone.</p>`,"Delete",()=>{inquiries.splice(i,1);saveInquiries();renderInquiries();renderStats();toast("Inquiry deleted")});return}
  if(t.dataset.post){postForm(+t.dataset.post);return}
  if(t.dataset.delPost){const i=+t.dataset.delPost;
    openModal("Delete Post?",`<p>Delete <b>${esc(posts[i].title)}</b>? It will disappear from the blog. This cannot be undone.</p>`,"Delete",()=>{posts.splice(i,1);savePosts();render();toast("Post deleted")});return}
  if(t.dataset.delRegion){const i=+t.dataset.delRegion;regions.splice(i,1);saveRegions();render();toast("Region deleted");return}
  if(t.dataset.add==="region"){addRegion();return}
  if(t.dataset.reset){
    const what=t.dataset.reset;
    openModal("Reset to original?",`<p>This removes every change you made to the ${what==="bags"?"bags and regions":"blog posts"} and brings back the original list.</p>`,"Reset",()=>{
      if(what==="bags"){window.HabiBags.reset();bags=window.HabiBags.all();regions=window.HabiBags.regions()}
      else{window.HabiPosts.reset();posts=window.HabiPosts.all()}
      render();toast("Original list restored");
    });return}
  switch(t.id){
    case "addNew":view==="blog"?postForm(null):view==="regions"?addRegion():bagForm(null);break;
    case "newPost":postForm(null);break;
    case "viewAllInq":showView("inquiries");break;
    case "logout":openModal("Log Out?","<p>You will need to sign in again to manage HabiNatin.</p>","Log Out",()=>{toast("Logged out successfully");setTimeout(()=>location.href="index.html",1500)});break;
    case "mCancel":closeModal();break;
  }
});
/* Inquiry status dropdowns */
document.addEventListener("change",e=>{
  const s=e.target.closest("[data-inq]");if(!s)return;
  const q=inquiries[+s.dataset.inq];q.status=s.value;if(q.sent)q.sent.status=s.value;
  saveInquiries();renderStats();toast(`Marked as ${s.value}`);
});
/* Header search filters the bags table (or the posts on the Blog Posts page) as you type */
$("search").addEventListener("input",e=>{query=e.target.value.toLowerCase().trim();page=1;renderBags();renderPosts()});
/* Modal: submit, click outside, Escape */
$("modal").addEventListener("submit",e=>{e.preventDefault();const fn=onSubmit;if(fn&&fn(e.target)===false)return;closeModal()});
$("overlay").addEventListener("click",e=>{if(e.target.id==="overlay")closeModal()});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal()});
/* If the website changes something in another tab (a heart, an inquiry), refresh the numbers */
window.addEventListener("storage",()=>{bags=window.HabiBags.all();posts=window.HabiPosts.all();render()});

render();
}
