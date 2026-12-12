var e=e=>new Promise(t=>setTimeout(t,e)),t=e=>new Promise(t=>setTimeout(t,e)),n=new Set,r,i=class{message;options;el;timeoutId;constructor(e,t={}){let{timeout:r=0,action:i,type:a=`default`,cancel:o,maxWidth:s}=t;this.message=e,this.options={timeout:r,action:i,type:a,cancel:o,maxWidth:s},this.setContainer(),this.insert(),n.add(this)}insert(){let e=document.createElement(`div`);e.className=`toast`,e.setAttribute(`aria-live`,`assertive`),e.setAttribute(`aria-atomic`,`true`),e.setAttribute(`aria-hidden`,`false`);let n=s(this.options.maxWidth);n&&e.style.setProperty(`--toast-width`,n);let{action:i,type:a,cancel:c}=this.options,l=document.createElement(`div`);l.className=`toast-inner`;let u=document.createElement(`div`);if(u.className=`toast-text`,l.classList.add(a),typeof this.message==`string`?this.message.trim().startsWith(`<`)?u.innerHTML=this.message:u.textContent=this.message:u.appendChild(this.message),l.appendChild(u),c){let e=document.createElement(`button`);e.className=`toast-button cancel-button`,e.textContent=c,e.type=`button`,e.onclick=()=>this.destroy(),l.appendChild(e)}if(i){let e=document.createElement(`button`);e.className=`toast-button`,e.textContent=i.text,e.type=`button`,e.onclick=()=>{this.stopTimer(),i.callback?i.callback(this):this.destroy()},l.appendChild(e)}e.appendChild(l),this.startTimer(),this.el=e,r.appendChild(e),t(50).then(o)}destroy(){let{el:e}=this;e&&(e.style.opacity=`0`,e.style.visibility=`hidden`,e.style.transform=`translate3d(-50%, 10px, 0)`,this.stopTimer(),setTimeout(()=>{r.removeChild(e),n.delete(this),o()},150))}destory(){c(`destory`),this.destroy()}setContainer(){r=document.querySelector(`.toast-container`),r||(r=document.createElement(`div`),r.className=`toast-container`,document.body.appendChild(r)),r.addEventListener(`mouseenter`,()=>{n.forEach(e=>e.stopTimer())}),r.addEventListener(`mouseleave`,()=>{n.forEach(e=>e.startTimer())})}startTimer(){this.options.timeout&&!this.timeoutId&&(this.timeoutId=self.setTimeout(()=>this.destroy(),this.options.timeout))}stopTimer(){this.timeoutId&&=(clearTimeout(this.timeoutId),void 0)}};function a(e,t){return new i(e,t)}function o(){let e=Array.from(n).reverse().slice(0,4);if(e.length===0){r?.style.removeProperty(`--toast-stack-width`);return}let t=[],i=0;e.forEach((e,n)=>{let r=n+1,a=e.el,o=+(a.getAttribute(`data-height`)||0)||a.clientHeight,s=a.offsetWidth;if(t.push(o),i=Math.max(i,s),a.className=`toast toast-${r}`,a.dataset.height=`${o}`,a.style.setProperty(`--index`,`${r}`),a.style.setProperty(`--height`,`${o}px`),a.style.setProperty(`--front-height`,`${t[0]}px`),r>1){let e=t.slice(0,r-1).reduce((e,t)=>e+=t,0);a.style.setProperty(`--hover-offset-y`,`-${e}px`)}else a.style.removeProperty(`--hover-offset-y`)}),r.style.setProperty(`--toast-stack-width`,`${i}px`)}function s(e){if(typeof e==`number`)return`${e}px`;if(typeof e==`string`&&e.trim())return e}function c(e){console.warn(`[vercel-toast]:`,`\`${e}\` is a typo function, please use \`${e.replace(`or`,`ro`)}\``)}var l=document.documentElement.lang,u=document.querySelector(`form`),d=u?.querySelector(`button[type=submit]`),f=document.getElementById(`aurora`),p=class extends HTMLElement{connectedCallback(){let{successText:t}=this.dataset;t?u?.addEventListener(`submit`,async n=>{n.preventDefault(),d&&(d.setAttribute(`disabled`,`true`),d.innerHTML=`<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="stroke: var(--color-zinc-500)">
                                        <style>
                                            .spinner_V8m1 {
                                                transform-origin: center;
                                                animation: spinner_zKoa 2s linear infinite;
                                            }
                                            .spinner_V8m1 circle {
                                                stroke-linecap: round;
                                                animation: spinner_YpZS 1.5s ease-in-out infinite;
                                            }
                                            @keyframes spinner_zKoa {
                                                100% {
                                                    transform: rotate(360deg);
                                                }
                                            }
                                            @keyframes spinner_YpZS {
                                                0% {
                                                    stroke-dasharray: 0 150;
                                                    stroke-dashoffset: 0;
                                                }
                                                47.5% {
                                                    stroke-dasharray: 42 150;
                                                    stroke-dashoffset: -16;
                                                }
                                                95%,
                                                100% {
                                                    stroke-dasharray: 42 150;
                                                    stroke-dashoffset: -59;
                                                }
                                            }
                                        </style>
                                        <g class="spinner_V8m1"><circle cx="12" cy="12" r="9.5" fill="none" stroke-width="1.5"></circle></g>
                                    </svg>`);let r=new FormData(u),i=new URLSearchParams(r),o=await fetch(`https://app.loops.so/api/newsletter-form/cmnee2mmg00rh0izq5nhths4l`,{method:`POST`,body:i.toString(),headers:{"Content-Type":`application/x-www-form-urlencoded`}}),s=await o.json();if(d&&(d.removeAttribute(`disabled`),d.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-5 w-5">
                                        <path d="M5 12h14M12 5l7 7-7 7"></path>
                                    </svg>`),!o.ok||s.success===!1){let e=s.message??`An error occurred.`;a(`<div class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
                </svg>
                <p>${o.status===429?`Too many signups, please try again in a little while.`:e}</p>
            </div>`,{timeout:7e3})}else a(`<div class="flex items-center space-x-2">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
                <p>${t}</p>
            </div>`,{timeout:7e3,maxWidth:l===`de`?560:460}),u?.querySelectorAll(`input, button`).forEach(e=>{e.setAttribute(`disabled`,`true`)}),f&&(f.style.display=`block`,await e(50),f.style.opacity=`1`,await e(1e4),f.style.opacity=`0`,await e(7e3),f.style.display=`none`)}):console.error(`Toast: Missing required data attributes.`)}};customElements.define(`astro-newsletter-form`,p);