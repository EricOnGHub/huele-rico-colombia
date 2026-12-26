(()=>{"use strict";
const items=window.HUELE_COLOMBIA_CATALOG||[];let category="Todas";
const selected=new Set();const $=s=>document.querySelector(s);
function norm(s){return String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();}
function el(tag,attrs={},txt){const n=document.createElement(tag);for(const [k,v] of Object.entries(attrs)){if(k==="className")n.className=v;else n.setAttribute(k,v)}if(txt!==undefined)n.textContent=txt;return n;}
function draw(){
 const q=norm($("#search").value.trim());const subset=items.filter(p=>(category==="Todas"||p.category===category)&&norm(p.brand+" "+p.name+" "+p.notes).includes(q));
 const root=$("#products");root.replaceChildren();$("#count").textContent=subset.length+" FRAGANCIAS";
 if(!subset.length){root.append(el("p",{},"No encontramos fragancias. Prueba otra búsqueda."));return;}
 for(const p of subset){
 const card=el("article",{className:"product"}),visual=el("div",{className:"product-visual"});
 // Keep imagery clean: brand and fragrance name are already visible beneath the photo.
 // If a third-party photo fails, retain a neutral background instead of repeating text over the bottle.
 const fallback=el("div",{className:"product-fallback", "aria-hidden":"true"});
 visual.append(fallback);
 if(p.photo){const img=el("img",{src:p.photo,loading:"lazy",alt:p.brand+" "+p.name+", fotografía de referencia",referrerpolicy:"no-referrer"});img.addEventListener("load",()=>fallback.hidden=true);img.addEventListener("error",()=>img.remove());visual.append(img);}
 const info=el("div",{className:"product-info"});info.append(el("p",{className:"product-brand"},p.brand.toUpperCase()),el("h3",{},p.name));
 const btn=el("button",{type:"button",className:selected.has(p.id)?"active":""},selected.has(p.id)?"♥ Me interesa ✓":"♡ Me interesa");
 btn.addEventListener("click",()=>{selected.has(p.id)?selected.delete(p.id):selected.add(p.id);$("#selectedCount").textContent=selected.size;btn.textContent=selected.has(p.id)?"♥ Me interesa ✓":"♡ Me interesa";btn.classList.toggle("active",selected.has(p.id));});
 info.append(btn);card.append(visual,info);root.append(card);
 }
}
document.querySelectorAll("[data-cat]").forEach(b=>b.addEventListener("click",()=>{category=b.dataset.cat;document.querySelectorAll("[data-cat]").forEach(x=>x.classList.toggle("selected",x===b));draw();}));
$("#search").addEventListener("input",draw);
document.querySelectorAll("[data-featured-id]").forEach(b=>b.addEventListener("click",()=>{
 const id=b.dataset.featuredId;if(selected.has(id))selected.delete(id);else selected.add(id);
 $("#selectedCount").textContent=selected.size;
 document.querySelectorAll("[data-featured-id]").forEach(btn=>{
 const active=selected.has(btn.dataset.featuredId);btn.classList.toggle("active",active);btn.textContent=active?"♥ Seleccionado para entrega a domicilio":"♡ Me interesa recibirlo a domicilio";
 });
 draw();location.hash="interes";
}));

const campaignParams=new URLSearchParams(location.search);
const campaignAttribution={};
for(const key of ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"]){
 const value=campaignParams.get(key);if(value)campaignAttribution[key]=value.slice(0,120);
}
const LEAD_ENDPOINT="https://huele-rico-colombia-leads.esarabia07.workers.dev/"; // Public HTTPS Worker. Secret Resend key stays in Cloudflare.
$("#interestForm").addEventListener("submit",async e=>{
 e.preventDefault();const form=e.currentTarget,status=$("#formStatus");status.textContent="";status.classList.remove("is-success");
 const email=$("#email");if(!email.checkValidity()){email.reportValidity();return}
 if(!$("#consent").checked){status.textContent="Debes autorizar el tratamiento de tus datos para registrarte.";return}
 if(form.querySelector('[name="website"]')?.value)return; // Honeypot; production Turnstile validation still recommended.
 const payload={email:email.value.trim(),ciudad:$("#city").value,intereses:[...form.querySelectorAll('input[name="intereses"]:checked')].map(e=>e.value),fragancias:items.filter(p=>selected.has(p.id)).map(p=>p.brand+" "+p.name),autorizacion:true,fecha:new Date().toISOString(),origen:"huele-rico-colombia",servicio_interes:"compra_online_entrega_a_domicilio",campaña:campaignAttribution};
 const btn=$("#submitBtn");btn.disabled=true;
 try{const response=await fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});const result=await response.json().catch(()=>({}));if(!response.ok||result.success!==true)throw Error(result.error||"No confirmado");status.textContent="¡Gracias por registrarte! Tu interés fue enviado correctamente. Te compartiremos novedades cuando estén disponibles.";status.classList.add("is-success");window.dataLayer?.push({event:"huelerico_lead_success",lead_city:$("#city").value});form.reset();selected.clear();$("#selectedCount").textContent="0";document.querySelectorAll("[data-featured-id]").forEach(btn=>{btn.classList.remove("active");btn.textContent="♡ Me interesa recibirlo a domicilio";});draw();}
 catch{status.textContent="No pudimos confirmar el envío de tu interés. Inténtalo de nuevo más tarde."}finally{btn.disabled=false}
});
$("#year").textContent=new Date().getFullYear();draw();
})();