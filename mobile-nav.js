/* Navegação mobile por abas, baseada na estrutura real do CATAUlogo. */
(function(){
 "use strict";
 const nav=document.querySelector(".mobile-bottom-nav");
 const app=document.getElementById("app");
 if(!nav||!app)return;
 const links=[...nav.querySelectorAll("a[data-mobile-nav]")];
 const panels={
  inicio:["inicio"],
  catalogo:["catalogo"],
  voluntarios:["voluntarios"],
  documentario:["vem-ai"],
  sobre:["sobre","footer"]
 };
 const hashToTab={
  inicio:"inicio",
  catalogo:"catalogo",
  ajudar:"sobre",
  sobre:"sobre",
  voluntarios:"voluntarios",
  "vem-ai":"documentario",
  documentario:"documentario"
 };
 let activeTab="inicio";
 function setActive(tab,scroll=true){
  if(!panels[tab])return;
  activeTab=tab;
  Object.values(panels).flat().forEach(id=>{
   const el=id==="footer"?app.querySelector(":scope > footer"):document.getElementById(id);
   if(el)el.classList.remove("mobile-tab-active");
  });
  panels[tab].forEach(id=>{
   const el=id==="footer"?app.querySelector(":scope > footer"):document.getElementById(id);
   if(el)el.classList.add("mobile-tab-active");
  });
  links.forEach(a=>{
   if(a.dataset.mobileNav===tab)a.setAttribute("aria-current","page");
   else a.removeAttribute("aria-current");
  });
  if(scroll){
   const first=panels[tab][0];
   const target=first==="footer"?app.querySelector(":scope > footer"):document.getElementById(first);
   if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
  }
 }

 // Controle administrativo mobile: delegação no documento para não depender
 // da inicialização de outros módulos do aplicativo.
 document.addEventListener("click",function(e){
  const toggle=e.target.closest("#mobile-admin-controls-toggle");
  if(!toggle)return;
  if(!document.body.classList.contains("isadm"))return;
  const hidden=document.body.classList.toggle("mobile-admin-controls-hidden");
  toggle.setAttribute("aria-pressed",String(hidden));
  const label=hidden?"Exibir controles administrativos":"Ocultar controles administrativos";
  toggle.setAttribute("aria-label",label);
  toggle.setAttribute("title",label);
 },true);
 function refresh(){
  const hash=location.hash.replace(/^#\/?/,"").split("/")[0];
  const fromHash=hashToTab[hash];
  setActive(fromHash||activeTab,false);
 }
 links.forEach(a=>a.addEventListener("click",e=>{
  e.preventDefault();
  const tab=a.dataset.mobileNav;
  const target=tab==="documentario"?"vem-ai":tab;
  history.replaceState(null,"","#"+target);
  setActive(tab,true);
 }));
 document.addEventListener("click",e=>{
  const a=e.target.closest("a[href^='#']");
  if(!a||a.closest(".mobile-bottom-nav"))return;
  const raw=a.getAttribute("href").slice(1);
  if(!hashToTab[raw])return;
  e.preventDefault();
  history.replaceState(null,"","#"+raw);
  setActive(hashToTab[raw],false);
  const target=document.getElementById(raw);
  if(target)target.scrollIntoView({behavior:"smooth",block:"start"});
 });
 const observer=new MutationObserver(()=>refresh());
 observer.observe(app,{childList:true,subtree:true});
 window.addEventListener("hashchange",refresh);
 refresh();
})();
