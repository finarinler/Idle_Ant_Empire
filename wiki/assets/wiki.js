(() => {
  "use strict";
  const pages = [
    {id:"units", title:"Units", file:"units.md", group:"THE COLONY"},
    {id:"unit-normal-ant", title:"Normal Ant", file:"unit-normal-ant.md", group:"UNITS"},
    {id:"unit-queen", title:"Queen", file:"unit-queen.md", group:"UNITS"},
    {id:"unit-collector", title:"Collector", file:"unit-collector.md", group:"UNITS"},
    {id:"unit-builder", title:"Builder", file:"unit-builder.md", group:"UNITS"},
    {id:"unit-brood-expert", title:"Brood Expert", file:"unit-brood-expert.md", group:"UNITS"},
    {id:"unit-storage-keeper", title:"Storage Keeper", file:"unit-storage-keeper.md", group:"UNITS"},
    {id:"unit-grand-nurse", title:"Grand Nurse", file:"unit-grand-nurse.md", group:"UNITS"},
    {id:"unit-scout", title:"Scout", file:"unit-scout.md", group:"UNITS"},
    {id:"unit-wood-ranger", title:"Wood Ranger", file:"unit-wood-ranger.md", group:"UNITS"},
    {id:"unit-wood-warden", title:"Wood Warden", file:"unit-wood-warden.md", group:"UNITS"},
    {id:"building-mushroom-farm", title:"Mushroom Farm", file:"building-mushroom-farm.md", group:"BUILDINGS"},
    {id:"building-woodcutters-hut", title:"Woodcutter's Hut", file:"building-woodcutters-hut.md", group:"BUILDINGS"},
    {id:"building-housing-chamber", title:"Housing Chamber", file:"building-housing-chamber.md", group:"BUILDINGS"},
    {id:"building-queen-chamber", title:"Queen Chamber", file:"building-queen-chamber.md", group:"BUILDINGS"},
    {id:"building-storage-room", title:"Storage Room", file:"building-storage-room.md", group:"BUILDINGS"},
    {id:"building-brood-chamber", title:"Brood Chamber", file:"building-brood-chamber.md", group:"BUILDINGS"},
    {id:"building-wood-chamber", title:"Wood Chamber", file:"building-wood-chamber.md", group:"BUILDINGS"},
    {id:"building-construction-chamber", title:"Construction Chamber", file:"building-construction-chamber.md", group:"BUILDINGS"},
    {id:"building-research-school", title:"Research School", file:"building-research-school.md", group:"BUILDINGS"},
    {id:"building-university", title:"University", file:"building-university.md", group:"BUILDINGS"},
    {id:"building-research-laboratory", title:"Research Laboratory", file:"building-research-laboratory.md", group:"BUILDINGS"},
    {id:"buildings", title:"Buildings", file:"buildings.md", group:"THE COLONY"},
    {id:"research", title:"Research", file:"research.md", group:"THE COLONY"},
    {id:"research-foundations", title:"Research foundations", file:"research-foundations.md", group:"RESEARCH"},
    {id:"research-construction-chambers", title:"Construction Chamber research", file:"research-construction-chambers.md", group:"RESEARCH"},
    {id:"research-builder-efficiency", title:"Builder Efficiency", file:"research-builder-efficiency.md", group:"RESEARCH"},
    {id:"research-food-storage", title:"Food storage specialization", file:"research-food-storage.md", group:"RESEARCH"},
    {id:"research-larva-storage", title:"Larva storage specialization", file:"research-larva-storage.md", group:"RESEARCH"},
    {id:"research-wood-storage", title:"Wood storage specialization", file:"research-wood-storage.md", group:"RESEARCH"},
    {id:"research-structure-upgrades", title:"Structure upgrade research", file:"research-structure-upgrades.md", group:"RESEARCH"},
    {id:"achievements", title:"Achievements", file:"achievements.md", group:"THE COLONY"},
    {id:"resources", title:"Resources", file:"resources.md", group:"REFERENCE"},
    {id:"expeditions", title:"Expeditions", file:"expeditions.md", group:"REFERENCE"},
    {id:"mechanics", title:"Game mechanics", file:"mechanics.md", group:"REFERENCE"},
    {id:"accuracy", title:"Accuracy & version notes", file:"accuracy.md", group:"REFERENCE"}
  ];
  const content = document.getElementById("content");
  const hero = document.getElementById("hero");
  const search = document.getElementById("search");
  const results = document.getElementById("search-results");
  const nav = document.getElementById("navigation");
  const sidebar = document.getElementById("sidebar");
  const cache = new Map();
  const escapeHtml = value => String(value).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function inline(text) {
    let s = escapeHtml(text);
    s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const internal = href.match(/^([a-z-]+)\.md(#.*)?$/i);
      const safe = href.startsWith("http") ? href : internal ? "#" + internal[1] + (internal[2] || "") : href;
      return '<a href="' + escapeHtml(safe) + '">' + label + '</a>';
    });
    s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/\*(.+?)\*/g, "<em>$1</em>").replace(/`([^`]+)`/g, "<code>$1</code>");
    return s;
  }
  function markdown(md) {
    const lines = md.replace(/\r/g,"").split("\n");
    let html="", paragraph=[], list="", table=[];
    const flushP=()=>{if(paragraph.length){html+="<p>"+inline(paragraph.join(" "))+"</p>";paragraph=[];}};
    const flushL=()=>{if(list){html+="</"+list+">";list="";}};
    const flushT=()=>{if(table.length){const rows=table.filter(row=>!/^\s*\|?\s*:?-{3,}/.test(row));if(rows.length){html+="<table>";rows.forEach((row,i)=>{const cells=row.trim().replace(/^\||\|$/g,"").split("|").map(x=>x.trim());html+=i===0?"<thead><tr>":"<tbody><tr>";cells.forEach(cell=>html+=(i===0?"<th>":"<td>")+inline(cell)+(i===0?"</th>":"</td>"));html+="</tr>";if(i===0)html+="</thead><tbody>";});html+="</tbody></table>";}table=[];}};
    for(let i=0;i<lines.length;i++){
      const line=lines[i], t=line.trim();
      if(!t){flushP();flushL();flushT();continue;}
      if(t.startsWith("```")){flushP();flushL();flushT();let code=[];i++;while(i<lines.length&&!lines[i].trim().startsWith("```"))code.push(lines[i++]);html+="<pre><code>"+escapeHtml(code.join("\n"))+"</code></pre>";continue;}
      if(t.startsWith("|")){flushP();flushL();table.push(t);continue;}
      flushT();
      const heading=t.match(/^(#{1,4})\s+(.+)$/);if(heading){flushP();flushL();const level=heading[1].length;const text=heading[2].replace(/\s+#+$/,"");const id=text.toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");html+="<h"+level+" id=\""+id+"\">"+inline(text)+"</h"+level+">";continue;}
      if(t==="---"){flushP();flushL();html+="<hr>";continue;}
      if(t.startsWith(">")){flushP();flushL();html+="<blockquote>"+inline(t.replace(/^>\s?/,""))+"</blockquote>";continue;}
      const ul=t.match(/^[-*]\s+(.+)$/), ol=t.match(/^\d+\.\s+(.+)$/);
      if(ul||ol){flushP();const wanted=ul?"ul":"ol";if(list!==wanted){flushL();list=wanted;html+="<"+list+">";}html+="<li>"+inline((ul||ol)[1])+"</li>";continue;}
      flushL();paragraph.push(t);
    }
    flushP();flushL();flushT();return html;
  }
  async function getPage(page){if(cache.has(page.id))return cache.get(page.id);const res=await fetch(page.file);if(!res.ok)throw new Error("Could not load "+page.file);const text=await res.text();cache.set(page.id,text);return text;}
  function active(id){nav.querySelectorAll("a[data-page]").forEach(a=>a.classList.toggle("active",a.dataset.page===id));}
  async function render(){
    const rawHash=location.hash.slice(1)||"home";
    const [id,anchor]=rawHash.split("#",2);
    if(id==="home"){hero.hidden=false;results.hidden=true;content.innerHTML=document.querySelector(".welcome-grid")?"":"";content.innerHTML='<div class="welcome-grid">'+[
      ["♟","Units","Recruitment, upkeep, housing, abilities and limits."],["⌂","Buildings","Construction costs, timers, production and capacity."],["⚗","Research","Prerequisites, RP costs, duration and upgrade effects."],["✧","Achievements","Exact requirements, EP rewards and gameplay effects."],["◈","Resources","Production, consumption, storage and capacity bonuses."],["⌘","Game mechanics","Formulas and rules behind the colony economy."]
    ].map((v,i)=>'<a class="feature-card" href="#'+["units","buildings","research","achievements","resources","mechanics"][i]+'"><span class="feature-icon">'+v[0]+'</span><span class="feature-title">'+v[1]+'</span><span>'+v[2]+'</span><b>Explore →</b></a>').join("")+'</div><section class="notice"><strong>About this reference</strong><p>The current <code>work</code> branch is the documentation source. The live game may be behind it. Values marked <b>Provisional</b> are implemented but subject to balancing.</p></section>';active("");return;}
    const page=pages.find(p=>p.id===id);if(!page){location.hash="#home";return;}
    hero.hidden=true;results.hidden=true;active(id);content.innerHTML='<p class="empty">Loading reference…</p>';
    try{const md=await getPage(page);content.innerHTML=markdown(md);document.title=page.title+" · Idle Ant Empire";if(anchor){const target=document.getElementById(decodeURIComponent(anchor));if(target)target.scrollIntoView({block:"start"});}}catch(err){content.innerHTML='<p class="empty">This article could not be loaded. Open the wiki source to inspect the Markdown file.</p>';}
    sidebar.classList.remove("open");
  }
  let searchTimer;
  search.addEventListener("input",()=>{
    clearTimeout(searchTimer);searchTimer=setTimeout(async()=>{
      const q=search.value.trim().toLowerCase();if(!q){results.hidden=true;return;}
      hero.hidden=true;results.hidden=false;results.innerHTML="<h2>Search results</h2>";
      const docs=await Promise.all(pages.map(async p=>({page:p,text:await getPage(p).catch(()=> "")})));
      const hits=docs.map(d=>({page:d.page,text:d.text,idx:d.text.toLowerCase().indexOf(q)})).filter(d=>d.idx>=0).sort((a,b)=>a.idx-b.idx);
      if(!hits.length){results.innerHTML+='<p class="empty">No matches found.</p>';return;}
      results.innerHTML+=hits.map(h=>{const excerpt=h.text.slice(Math.max(0,h.idx-75),Math.min(h.text.length,h.idx+180)).replace(/\s+/g," ");return '<a class="search-hit" href="#'+h.page.id+'"><strong>'+h.page.title+'</strong><span>'+escapeHtml(excerpt)+'</span></a>';}).join("");
    },180);
  });
  document.getElementById("menu-toggle").addEventListener("click",()=>sidebar.classList.toggle("open"));
  window.addEventListener("hashchange",render);
  render();
})();