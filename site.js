/* Shared by every page: bubbles, footer, and the inquiry form */
(function(){
  // floating bubbles
  const layer=document.createElement("div");layer.id="bubbles";layer.setAttribute("aria-hidden","true");
  const N=matchMedia("(max-width:760px)").matches?9:16;
  for(let i=0;i<N;i++){
    const b=document.createElement("i");b.className="bub";
    const s=28+Math.random()*Math.random()*190;
    b.style.cssText=`width:${s}px;height:${s}px;left:${Math.random()*96}%;--dx:${(Math.random()-.5)*120}px;--t:${16+Math.random()*22}s;--d:${-Math.random()*30}s;--y:${Math.random()*85}vh`;
    layer.appendChild(b);
  }
  document.body.prepend(layer);

  // footer bits
  const ig=document.getElementById("ig");if(ig)ig.href=INSTAGRAM_URL;
  const yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();

  // inquiry dialog (sends to Formspree)
  const dlg=document.createElement("dialog");
  dlg.innerHTML=`<form id="frm" novalidate><h3>Inquire</h3><p class="for" id="for"></p>
  <label>Your name<input id="n" name="name" required autocomplete="name"></label>
  <label>Your email<input id="e" name="email" type="email" required autocomplete="email"></label>
  <label>Message<textarea id="m" name="message" placeholder="I'm interested in this artwork and would love to know more about the next steps toward bringing it into my home. I have a few questions..."></textarea></label>
  <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
  <p class="status" id="st" role="status"></p>
  <div class="actions"><button class="btn" type="submit" id="go">Send inquiry</button><button class="link" type="button" id="cancel">Cancel</button></div></form>
  <div class="thanks" id="ok" hidden><h3>Thank you!</h3><p>Your inquiry is on its way to Bubbles. You’ll hear back by email soon.</p><button class="btn" type="button" id="done">Close</button></div>`;
  document.body.appendChild(dlg);
  const $=q=>dlg.querySelector(q),form=$("#frm"),f=$("#for"),st=$("#st"),ok=$("#ok"),go=$("#go");
  function open(t){form.hidden=false;ok.hidden=true;st.textContent="";st.className="status";go.disabled=false;f.textContent=t;dlg.showModal();$("#n").focus()}
  document.addEventListener("click",e=>{const b=e.target.closest("[data-inquire]");if(b)open(b.dataset.inquire)});
  $("#cancel").onclick=()=>dlg.close();
  $("#done").onclick=()=>{dlg.close();form.reset()};
  dlg.addEventListener("click",e=>{if(e.target===dlg)dlg.close()});
  form.addEventListener("submit",async e=>{
    e.preventDefault();
    if(!form.reportValidity())return;
    const data=new FormData(form);
    data.append("artwork",f.textContent);
    data.append("_subject","Inquiry: "+f.textContent);
    go.disabled=true;st.className="status";st.textContent="Sending…";
    try{
      const r=await fetch(FORMSPREE_URL,{method:"POST",body:data,headers:{Accept:"application/json"}});
      if(r.ok){form.hidden=true;ok.hidden=false;form.reset()}
      else throw new Error();
    }catch(_){st.className="status err";st.textContent="Sorry, that didn’t send. Please try again in a moment.";go.disabled=false}
  });
})();
