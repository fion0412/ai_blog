const menuButton=document.querySelector("#menuButton");
const sidebar=document.querySelector("#sidebar");
const themeButton=document.querySelector("#themeToggle");
menuButton?.addEventListener("click",()=>{const open=sidebar.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open))});
sidebar?.querySelectorAll("a").forEach(link=>link.addEventListener("click",()=>{sidebar.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}));
document.addEventListener("keydown",event=>{if(event.key==="Escape"){sidebar?.classList.remove("open");menuButton?.setAttribute("aria-expanded","false")}});
const themeKey="smartech-ai-theme";
try{if(localStorage.getItem(themeKey)==="dark"){document.body.classList.add("dark");themeButton.textContent="☀"}}catch{}
themeButton?.addEventListener("click",()=>{document.body.classList.toggle("dark");const dark=document.body.classList.contains("dark");themeButton.textContent=dark?"☀":"☾";try{localStorage.setItem(themeKey,dark?"dark":"light")}catch{}});

document.querySelectorAll(".copy-prompt").forEach(button=>button.addEventListener("click",async()=>{const text=button.closest(".prompt-box")?.querySelector("pre")?.textContent?.trim();if(!text)return;try{if(navigator.clipboard&&window.isSecureContext){await navigator.clipboard.writeText(text)}else{const area=document.createElement("textarea");area.value=text;area.setAttribute("readonly","");area.style.position="fixed";area.style.opacity="0";document.body.append(area);area.select();const copied=document.execCommand("copy");area.remove();if(!copied)throw new Error("copy-failed")}button.textContent="已复制";setTimeout(()=>button.textContent="复制提示词",2200)}catch{button.textContent="请手动复制"}}));