const menuButton=document.querySelector(".menu-toggle");const nav=document.querySelector("#nav");menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));document.querySelector("#year").textContent=new Date().getFullYear();document.querySelector("#requestForm").addEventListener("submit",event=>{event.preventDefault();document.querySelector("#formMessage").textContent="This is a preview only. No request was sent. A secure intake and response process must be connected before launch.";});

/* Interactive essentials planner from the original JustIn Case prototype */
const NEED_GROUPS=[
 {title:"Food & water",icon:"◌",items:["Ready-to-eat food","Groceries","Drinking water","Baby food or formula"]},
 {title:"Hygiene & personal care",icon:"✧",items:["Soap or body wash","Toothbrush and toothpaste","Deodorant","Menstrual products","Shampoo or conditioner","Wipes"]},
 {title:"Clothing & weather",icon:"◇",items:["Socks and underwear","Everyday clothing","Coat or warm layers","Shoes","Blanket"]},
 {title:"Children & family",icon:"♡",items:["Diapers","Wipes","Children's clothing","School supplies","Baby-care essentials"]},
 {title:"Rest & daily essentials",icon:"☾",items:["Sleeping bag or blanket","Towel","Laundry supplies","Reusable bag","Basic first-aid supplies"]},
 {title:"Getting where you need to go",icon:"➶",items:["Transit information","Phone charging","Work or interview essentials","Document replacement information"]}
];
const checksRoot=document.querySelector("#needChecks");
if(checksRoot){
 const safe=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 checksRoot.innerHTML=NEED_GROUPS.map((group,index)=>`<article class="need-group"><div class="group-icon">${group.icon}</div><h3>${safe(group.title)}</h3><div class="need-checks">${group.items.map(item=>`<label class="need-check"><input type="checkbox" value="${safe(item)}"><span>${safe(item)}</span></label>`).join("")}</div></article>`).join("");
 const selected=()=>[...checksRoot.querySelectorAll("input:checked")].map(input=>input.value);
 const count=document.querySelector("#selectedCount");
 const updateCount=()=>{const n=selected().length;if(count)count.textContent=`Selected: ${n} item${n===1?"":"s"}. This is a personal planning tool, not a submitted request.`;};
 checksRoot.addEventListener("change",updateCount);
 document.querySelector("#clearList")?.addEventListener("click",()=>{checksRoot.querySelectorAll("input").forEach(input=>input.checked=false);const notes=document.querySelector("#listNotes");if(notes)notes.value="";updateCount();});
 document.querySelector("#copyList")?.addEventListener("click",async()=>{
   const notes=document.querySelector("#listNotes")?.value.trim()||"";
   const output=["JUSTIN CASE — MY ESSENTIALS LIST","No purchase required. This is a personal planning list, not a submitted aid request.","",...selected().map(item=>"• "+item),notes?"\nNotes: "+notes:""].join("\n");
   const button=document.querySelector("#copyList");
   try{await navigator.clipboard.writeText(output);if(button){const old=button.textContent;button.textContent="Copied!";setTimeout(()=>button.textContent=old,1800);}}
   catch(error){window.prompt("Copy your essentials list:",output);}
 });
 updateCount();
}
