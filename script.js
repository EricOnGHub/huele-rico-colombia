(()=>{"use strict";
const $=sel=>document.querySelector(sel);
const campaignParams=new URLSearchParams(location.search),campaignAttribution={};
for(const key of ["utm_source","utm_medium","utm_campaign","utm_term","utm_content"]){const value=campaignParams.get(key);if(value)campaignAttribution[key]=value.slice(0,120);}
const LEAD_ENDPOINT="https://huele-rico-colombia-leads.esarabia07.workers.dev/";
const form=$("#interestForm");
form?.addEventListener("submit",async event=>{
event.preventDefault();const status=$("#formStatus"),email=$("#email"),consent=$("#consent"),btn=$("#submitBtn");status.textContent="";status.classList.remove("is-success");
if(!email.checkValidity()){email.reportValidity();return;}
if(!consent.checked){status.textContent="Debes autorizar el tratamiento de tus datos para registrarte.";return;}
if(form.querySelector('[name="website"]')?.value)return;
const payload={email:email.value.trim(),ciudad:"Cali",intereses:[],fragancias:[],autorizacion:true,fecha:new Date().toISOString(),origen:"huele-rico-colombia",servicio_interes:"compra_online_entrega_a_domicilio",campaña:campaignAttribution};
btn.disabled=true;
try{const response=await fetch(LEAD_ENDPOINT,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}),result=await response.json().catch(()=>({}));if(!response.ok||result.success!==true)throw Error(result.error||"No confirmado");
status.textContent="¡Gracias por registrarte! Recibirás novedades cuando estén disponibles.";status.classList.add("is-success");window.dataLayer?.push({event:"huelerico_lead_success",lead_city:"Cali"});form.reset();}
catch{status.textContent="No pudimos confirmar el registro. Inténtalo de nuevo más tarde.";}finally{btn.disabled=false;}
});
const year=$("#year");if(year)year.textContent=new Date().getFullYear();
})();