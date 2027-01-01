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
    {id:"building-capacity-upgrades", title:"Shared capacity upgrade costs", file:"building-capacity-upgrades.md", group:"BUILDINGS"},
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
{id:"achievement-a-well-stocked-pantry", title:"A Well-Stocked Pantry", file:"achievement-a-well-stocked-pantry.md", group:"ACHIEVEMENTS"},
{id:"achievement-the-food-store-overflows", title:"The Food Store Overflows", file:"achievement-the-food-store-overflows.md", group:"ACHIEVEMENTS"},
{id:"achievement-a-small-larval-reserve", title:"A Small Larval Reserve", file:"achievement-a-small-larval-reserve.md", group:"ACHIEVEMENTS"},
{id:"achievement-a-sea-of-larvae", title:"A Sea of Larvae", file:"achievement-a-sea-of-larvae.md", group:"ACHIEVEMENTS"},
    {id:"achievement-first-steps", title:"First Steps", file:"achievement-first-steps.md", group:"ACHIEVEMENTS"},
    {id:"achievement-small-collector", title:"Small Collector", file:"achievement-small-collector.md", group:"ACHIEVEMENTS"},
    {id:"achievement-small-ant-state", title:"Small Ant State", file:"achievement-small-ant-state.md", group:"ACHIEVEMENTS"},
    {id:"achievement-building-the-colony", title:"Building the Colony", file:"achievement-building-the-colony.md", group:"ACHIEVEMENTS"},
    {id:"achievement-knowledge-is-power", title:"Knowledge Is Power", file:"achievement-knowledge-is-power.md", group:"ACHIEVEMENTS"},
    {id:"achievement-the-golden-age", title:"The Golden Age", file:"achievement-the-golden-age.md", group:"ACHIEVEMENTS"},
    {id:"achievement-queen-colony", title:"Queen Colony", file:"achievement-queen-colony.md", group:"ACHIEVEMENTS"},
    {id:"achievement-growing-queen-colony", title:"Growing Queen Colony", file:"achievement-growing-queen-colony.md", group:"ACHIEVEMENTS"},
    {id:"achievement-queen-dominion", title:"Queen Dominion", file:"achievement-queen-dominion.md", group:"ACHIEVEMENTS"},
    {id:"achievement-queen-dynasty", title:"Queen Dynasty", file:"achievement-queen-dynasty.md", group:"ACHIEVEMENTS"},
    {id:"achievement-royal-court", title:"Royal Court", file:"achievement-royal-court.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-realm-of-queens", title:"A Realm of Queens", file:"achievement-a-realm-of-queens.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-novice", title:"Mushroom Farm Novice", file:"achievement-mushroom-farm-novice.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-pioneer", title:"Mushroom Farm Pioneer", file:"achievement-mushroom-farm-pioneer.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-expansion", title:"Mushroom Farm Expansion", file:"achievement-mushroom-farm-expansion.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-empire", title:"Mushroom Farm Empire", file:"achievement-mushroom-farm-empire.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-master", title:"Mushroom Farm Master", file:"achievement-mushroom-farm-master.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-enterprise", title:"Mushroom Farm Enterprise", file:"achievement-mushroom-farm-enterprise.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-tycoon", title:"Mushroom Farm Tycoon", file:"achievement-mushroom-farm-tycoon.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-legend", title:"Mushroom Farm Legend", file:"achievement-mushroom-farm-legend.md", group:"ACHIEVEMENTS"},
    {id:"achievement-first-lumberjack", title:"First Lumberjack", file:"achievement-first-lumberjack.md", group:"ACHIEVEMENTS"},
    {id:"achievement-woodcutter-settlement", title:"Woodcutter Settlement", file:"achievement-woodcutter-settlement.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-settlement", title:"Mushroom Farm Settlement", file:"achievement-mushroom-farm-settlement.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-farm-metropolis", title:"Mushroom Farm Metropolis", file:"achievement-mushroom-farm-metropolis.md", group:"ACHIEVEMENTS"},
    {id:"achievement-first-ant-trained", title:"First Ant Trained", file:"achievement-first-ant-trained.md", group:"ACHIEVEMENTS"},
    {id:"achievement-ten-trained-ants", title:"Ten Trained Ants", file:"achievement-ten-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-fifty-trained-ants", title:"Fifty Trained Ants", file:"achievement-fifty-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-one-hundred-trained-ants", title:"One Hundred Trained Ants", file:"achievement-one-hundred-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-two-hundred-fifty-trained-ants", title:"Two Hundred Fifty Trained Ants", file:"achievement-two-hundred-fifty-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-five-hundred-trained-ants", title:"Five Hundred Trained Ants", file:"achievement-five-hundred-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-thousand-trained-ants", title:"A Thousand Trained Ants", file:"achievement-a-thousand-trained-ants.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-whole-swarm", title:"A Whole Swarm", file:"achievement-a-whole-swarm.md", group:"ACHIEVEMENTS"},
    {id:"achievement-an-unstoppable-colony", title:"An Unstoppable Colony", file:"achievement-an-unstoppable-colony.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-collector-apprentice", title:"Mushroom Collector Apprentice", file:"achievement-mushroom-collector-apprentice.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-collector-specialist", title:"Mushroom Collector Specialist", file:"achievement-mushroom-collector-specialist.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-collector-master", title:"Mushroom Collector Master", file:"achievement-mushroom-collector-master.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-collector-expert", title:"Mushroom Collector Expert", file:"achievement-mushroom-collector-expert.md", group:"ACHIEVEMENTS"},
    {id:"achievement-mushroom-collector-legend", title:"Mushroom Collector Legend", file:"achievement-mushroom-collector-legend.md", group:"ACHIEVEMENTS"},
    {id:"achievement-diligent-harvesters", title:"Diligent Harvesters", file:"achievement-diligent-harvesters.md", group:"ACHIEVEMENTS"},
    {id:"achievement-the-great-harvest", title:"The Great Harvest", file:"achievement-the-great-harvest.md", group:"ACHIEVEMENTS"},
    {id:"achievement-expedition-veteran", title:"Expedition Veteran", file:"achievement-expedition-veteran.md", group:"ACHIEVEMENTS"},
    {id:"achievement-swift-paws", title:"Swift Paws", file:"achievement-swift-paws.md", group:"ACHIEVEMENTS"},
    {id:"achievement-expedition-command", title:"Expedition Command", file:"achievement-expedition-command.md", group:"ACHIEVEMENTS"},
    {id:"achievement-expedition-master", title:"Expedition Master", file:"achievement-expedition-master.md", group:"ACHIEVEMENTS"},
    {id:"achievement-ant-rescuer", title:"Ant Rescuer", file:"achievement-ant-rescuer.md", group:"ACHIEVEMENTS"},
    {id:"achievement-unlucky-bird", title:"Unlucky Bird", file:"achievement-unlucky-bird.md", group:"ACHIEVEMENTS"},
    {id:"achievement-master-of-misfortune", title:"Master of Misfortune", file:"achievement-master-of-misfortune.md", group:"ACHIEVEMENTS"},
    {id:"achievement-unlucky-legend", title:"Unlucky Legend", file:"achievement-unlucky-legend.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-well-travelled-colony", title:"A Well-Travelled Colony", file:"achievement-a-well-travelled-colony.md", group:"ACHIEVEMENTS"},
    {id:"achievement-world-spanning-exploration", title:"World-Spanning Exploration", file:"achievement-world-spanning-exploration.md", group:"ACHIEVEMENTS"},
    {id:"achievement-master-of-good-fortune", title:"Master of Good Fortune", file:"achievement-master-of-good-fortune.md", group:"ACHIEVEMENTS"},
    {id:"achievement-unbelievable-luck", title:"Unbelievable Luck", file:"achievement-unbelievable-luck.md", group:"ACHIEVEMENTS"},
    {id:"achievement-colony-rescuer", title:"Colony Rescuer", file:"achievement-colony-rescuer.md", group:"ACHIEVEMENTS"},
    {id:"achievement-initial-education", title:"Initial Education", file:"achievement-initial-education.md", group:"ACHIEVEMENTS"},
    {id:"achievement-the-first-spark", title:"The First Spark", file:"achievement-the-first-spark.md", group:"ACHIEVEMENTS"},
    {id:"achievement-more-to-come", title:"More to Come", file:"achievement-more-to-come.md", group:"ACHIEVEMENTS"},
    {id:"achievement-on-track", title:"On Track", file:"achievement-on-track.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-small-treasure", title:"A Small Treasure", file:"achievement-a-small-treasure.md", group:"ACHIEVEMENTS"},
    {id:"achievement-successful", title:"Successful", file:"achievement-successful.md", group:"ACHIEVEMENTS"},
    {id:"achievement-a-big-step", title:"A Big Step", file:"achievement-a-big-step.md", group:"ACHIEVEMENTS"},
    {id:"achievement-achievement-collector", title:"Achievement Collector", file:"achievement-achievement-collector.md", group:"ACHIEVEMENTS"},
    {id:"achievement-legendary-status", title:"Legendary Status", file:"achievement-legendary-status.md", group:"ACHIEVEMENTS"},
    {id:"resources", title:"Resources", file:"resources.md", group:"REFERENCE"},
    {id:"expeditions", title:"Expeditions", file:"expeditions.md", group:"REFERENCE"},
    {id:"mechanics", title:"Game mechanics", file:"mechanics.md", group:"REFERENCE"},
    {id:"game-rules", title:"Game Rules", file:"game-rules.md", group:"REFERENCE"},
    {id:"bonuses", title:"Production and Capacity Bonuses", file:"bonuses.md", group:"REFERENCE"},
    {id:"game-features", title:"Game Features", file:"game-features.md", group:"REFERENCE"},
    {id:"prestige", title:"Prestige", file:"prestige.md", group:"REFERENCE"},
    {id:"expeditions-food", title:"Food Expedition Rewards", file:"expeditions-food.md", group:"EXPEDITIONS"},
    {id:"expeditions-wood", title:"Wood Expedition Rewards", file:"expeditions-wood.md", group:"EXPEDITIONS"}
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
      ["♟","Units","Recruitment, upkeep, housing, abilities and limits.","units"],
      ["⌂","Buildings","Construction costs, timers, production and capacity.","buildings"],
      ["⚗","Research","Prerequisites, RP costs, duration and upgrade effects.","research"],
      ["✧","Achievements","Requirements, EP rewards and gameplay effects.","achievements"],
      ["◈","Resources","Production, consumption, storage and capacity.","resources"],
      ["⌘","Game mechanics","Formulas and rules behind the colony economy.","mechanics"],
      ["✦","Bonuses","Production boosts, discounts and storage multipliers.","bonuses"],
      ["➶","Expeditions","Food and Wood Expedition rewards, odds and rare finds.","expeditions"],
      ["◇","Prestige","Achievement Point conversion and progression.","prestige"],
      ["⚙","Game Features","Statistics, Logbook, Options and progression gates.","game-features"],
      ["▤","Game Rules","Starting colony, offline progress, housing and batch rules.","game-rules"]
    ].map(v=>'<a class="feature-card" href="#'+v[3]+'"><span class="feature-icon">'+v[0]+'</span><span class="feature-title">'+v[1]+'</span><span>'+v[2]+'</span><b>Explore →</b></a>').join("")+'</div>';active("");return;}
    const page=pages.find(p=>p.id===id);if(!page){location.hash="#home";return;}
    hero.hidden=true;results.hidden=true;active(id);content.innerHTML='<p class="empty">Loading reference…</p>';
    try{const md=await getPage(page);content.innerHTML=markdown(md);document.title=page.title+" · Idle Ant Empire";if(anchor){const target=document.getElementById(decodeURIComponent(anchor));if(target)target.scrollIntoView({block:"start"});}}catch(err){content.innerHTML='<p class="empty">This article could not be loaded. Return to the Wiki overview and try again.</p>';}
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