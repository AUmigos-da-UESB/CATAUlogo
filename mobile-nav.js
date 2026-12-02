/* Navegação inferior exclusiva da versão mobile. */
(function(){
 "use strict";
 const nav=document.querySelector(".mobile-bottom-nav");
 if(!nav)return;
 const links=[...nav.querySelectorAll("a[data-mobile-nav]")];
 const sections=links.map(a=>document.getElementById(a.dataset.mobileNav)).filter(Boolean);
 function active(id){links.forEach(a=>{if(a.dataset.mobileNav===id)a.setAttribute("aria-current","page");else a.removeAttribute("aria-current")})}
 const observer=new IntersectionObserver(entries=>{
  const visible=entries.filter(e=>e.isIntersecting).sort((a,b)=>b.intersectionRatio-a.intersectionRatio);
  if(visible[0])active(visible[0].target.id);
 },{rootMargin:"-18% 0px -58% 0px",threshold:[0,.1,.25,.5]});
 sections.forEach(section=>observer.observe(section));
 links.forEach(a=>a.addEventListener("click",()=>active(a.dataset.mobileNav)));
 window.addEventListener("hashchange",()=>{const id=location.hash.slice(1);if(links.some(a=>a.dataset.mobileNav===id))active(id)});
})();
