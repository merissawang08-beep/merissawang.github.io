(() => {
const d=window.PORTFOLIO;
const routes=[["home","Home"],["about","About"],["research","Research"],["projects","Projects"],["publications","Publications"],["blog","Blog"],["cv","CV"],["contact","Contact"]];
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeURL=x=>{try{const u=new URL(x,location.href);return ["https:","http:","mailto:"].includes(u.protocol)?esc(x):""}catch{return ""}};
const tags=items=>'<div class="tags">'+items.map(x=>'<span class="tag">'+esc(x)+'</span>').join('')+'</div>';
const empty=(h,p)=>'<div class="empty"><h3>'+esc(h)+'</h3><p>'+esc(p)+'</p></div>';
const links=items=>'<div class="inline-links">'+items.filter(x=>x.url&&safeURL(x.url)).map(x=>'<a href="'+safeURL(x.url)+'" target="_blank" rel="noopener noreferrer">'+esc(x.label)+'</a>').join('')+'</div>';
const entries=(items,section)=>items.map(x=>'<article class="entry"><div class="meta">'+esc(x.category||x.role||x.date||"")+(x.status?' <span class="status">· '+esc(x.status)+'</span>':'')+'</div><h3><a href="#'+section+'/'+encodeURIComponent(x.id)+'">'+esc(x.title)+'</a></h3><p>'+esc(x.summary)+'</p>'+tags(x.methods||x.tags||[])+'</article>').join('');
const pubEntry=x=>'<article class="entry"><h3>'+esc(x.title)+'</h3><p>'+esc(x.authors)+' · '+esc(x.venue)+' · '+esc(x.year)+'</p>'+links(x.links||[])+'</article>';
const section=(title,body,href,label)=>'<section class="section"><div class="section-head"><h2>'+title+'</h2>'+(href?'<a href="#'+href+'">'+(label||'View all')+'</a>':'')+'</div>'+body+'</section>';
const title=(h,p)=>'<h1>'+esc(h)+'</h1>'+(p?'<p class="lead">'+esc(p)+'</p>':'');
const pages={
home:()=>'<p class="eyebrow">Academic portfolio</p>'+title("Hi, I’m "+d.name+".",d.headline)+'<p>'+esc(d.about)+'</p><div class="actions"><a class="button" href="#research">Explore my research</a><a class="button secondary" href="#cv">View CV</a></div>'+section("Research interests",tags(d.interests),"about","About me")+section("Featured project",d.projects.length?entries(d.projects.slice(0,2),"projects"):empty("Projects","Project details will be added here."),"projects")+section("Publications",d.publications.length?d.publications.slice(0,2).map(pubEntry).join(''): '<p class="fine">No publications listed yet.</p>',"publications")+section("Latest writing",d.posts.length?entries(d.posts.slice(0,2),"blog"):'<p class="fine">No blog posts yet.</p>',"blog"),
about:()=>title("About me",d.headline)+'<div class="prose"><p>'+esc(d.about)+'</p><p>I am particularly interested in the intersection of biology, statistics, and computer science, and I hope to pursue further research in computational biology.</p></div>'+section("Education",'<h3>'+esc(d.education)+'</h3><p>Undergraduate · '+esc(d.major)+'<br>Minor in '+esc(d.minor)+'</p>')+section("Research interests",tags(d.interests))+section("Technical skills",tags(d.skills)),
research:()=>title("Research","Research interests, ongoing work, and scientific questions.")+(d.research.length?entries(d.research,"research"):empty("Research","Research experience will appear here.")),
projects:()=>title("Projects","A collection of computational and academic projects.")+'<div class="form-row"><input id="search" type="search" aria-label="Search projects" placeholder="Search projects"><select id="category" aria-label="Project category"><option value="">All categories</option>'+[...new Set(d.projects.map(x=>x.category))].map(x=>'<option>'+esc(x)+'</option>').join('')+'</select></div><div id="results">'+entries(d.projects,"projects")+'</div>',
publications:()=>title("Publications","Papers, preprints, posters, and academic contributions.")+(d.publications.length?d.publications.map(pubEntry).join(''):empty("No publications listed yet","Publication details, citations, DOI links, and manuscripts will be added here when available.")),
blog:()=>title("Blog","Notes on bioinformatics, programming, research, and academic life.")+(d.posts.length?entries(d.posts,"blog"):empty("No posts yet","Future articles and research notes will appear here.")),
cv:()=>title("Curriculum vitae","Education, research experience, and technical skills.")+(d.cv?'<a class="button" href="'+safeURL(d.cv)+'">Download CV (PDF)</a>':'<p class="fine">PDF CV will be added when available.</p>')+section("Education",'<h3>'+esc(d.education)+'</h3><p>Bioinformatics · Minor in Computer Science</p>')+section("Research experience",entries(d.research,"research"))+section("Technical skills",tags(d.skills))+'<div class="actions"><button id="print" class="button secondary">Print this page</button></div>',
contact:()=>title("Contact","Academic and research inquiries.")+([d.email,d.github,d.linkedin,d.scholar].some(Boolean)?links([{label:"Email",url:d.email?"mailto:"+d.email:""},{label:"GitHub",url:d.github},{label:"LinkedIn",url:d.linkedin},{label:"Google Scholar",url:d.scholar}]):empty("Contact details","Email and professional profile links will be added here."))
};
const nav=document.getElementById("nav"),main=document.getElementById("main"),menu=document.querySelector(".menu-toggle");
document.getElementById("profile").innerHTML='<div class="avatar" aria-label="Initials">'+esc(d.initials)+'</div><div><h2>'+esc(d.name)+'</h2><p>'+esc(d.major)+' undergraduate</p><p class="affiliation">UC San Diego</p></div><div class="profile-links"><a href="#about">About me</a><a href="#cv">Curriculum vitae</a><a href="#contact">Contact</a>'+links([{label:"GitHub",url:d.github},{label:"LinkedIn",url:d.linkedin}])+'</div>';
menu.addEventListener("click",()=>{const opened=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(opened))});
const render=()=>{
let [page,id]=(location.hash.slice(1)||"home").split("/");
if(page==="main")return;
if(!pages[page])page="home";
nav.innerHTML=routes.map(([key,label])=>'<a href="#'+key+'"'+(page===key?' aria-current="page"':'')+'>'+label+'</a>').join('');
if(id&&["research","projects","blog"].includes(page)){
let item=d[page==="blog"?"posts":page].find(x=>encodeURIComponent(x.id)===id);main.innerHTML='<a class="breadcrumb" href="#'+page+'">‹ Back to '+routes.find(x=>x[0]===page)[1]+'</a>'+(item?title(item.title,item.summary)+'<p class="meta">'+esc(item.status||item.date||"")+'</p><div class="prose">'+esc(item.description||item.body||"").split("\n\n").map(p=>'<p>'+p+'</p>').join('')+'</div>'+tags(item.methods||item.tags||[])+links(item.links||[]):empty("Not found","This entry is not available."));
}else main.innerHTML=pages[page]();
document.title=routes.find(x=>x[0]===page)[1]+' | '+d.name;
nav.classList.remove("open");menu.setAttribute("aria-expanded","false");
const search=document.getElementById("search"),category=document.getElementById("category");
if(search&&category){const update=()=>{const q=search.value.toLowerCase().trim();const filtered=d.projects.filter(p=>(!category.value||p.category===category.value)&&[p.title,p.summary,p.category,...(p.methods||[])].join(" ").toLowerCase().includes(q));document.getElementById("results").innerHTML=filtered.length?entries(filtered,"projects"):empty("No matching projects","Try a different search or category.")};search.addEventListener("input",update);category.addEventListener("change",update)}
document.getElementById("print")?.addEventListener("click",()=>window.print());
window.scrollTo(0,0);
};
window.addEventListener("hashchange",()=>{render();if(location.hash!=="#main")main.focus({preventScroll:true})});render();
})();
