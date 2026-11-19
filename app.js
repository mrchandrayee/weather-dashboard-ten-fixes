const card=document.getElementById("weatherCard");
const fixes=[ 
 "Make the temperature huge.",
 "Align every section to one left edge.",
 "Use a consistent spacing rhythm.",
 "Use one consistent text style.",
 "Choose one accent color.",
 "Make grey text readable.",
 "Use one consistent weather icon set.",
 "Group related information into cards.",
 "Show temperature ranges with bars, not only text.",
 "Make the sky feel alive with subtle motion."
];
let currentFix=1,mode="after";
function setFix(n){
 currentFix=n;
 card.className="weather-card fix-"+n;
 if(mode==="before")card.classList.add("before-view");
 document.querySelectorAll(".fix").forEach(btn=>btn.classList.toggle("active",Number(btn.dataset.fix)===n));
 document.getElementById("fixCounter").textContent=String(n).padStart(2,"0")+" / 10";
 document.getElementById("fixProgress").style.width=(n*10)+"%";
 document.getElementById("fixCaption").textContent=String(n).padStart(2,"0")+" — "+fixes[n-1];
}
document.querySelectorAll(".fix").forEach(btn=>btn.addEventListener("click",()=>setFix(Number(btn.dataset.fix))));
document.querySelectorAll(".switch").forEach(btn=>btn.addEventListener("click",()=>{
 mode=btn.dataset.mode;
 document.body.classList.toggle("before",mode==="before");
 document.querySelectorAll(".switch").forEach(b=>b.classList.toggle("active",b===btn));
 document.getElementById("statePill")?.remove();
}));
setFix(1);
