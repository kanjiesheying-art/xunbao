/* 公共脚本：按 config 生成二维码、校验通关口令，二维码仅在验证/工作人员密码通过后才生成 */
function pageUrl(page){
  var base=(window.SITE.BASE_URL||"").replace(/\/+$/,"");
  if(base.indexOf("http")!==0){base="https://请改成你的域名";}
  return base+"/"+page+".html";
}
function makeQR(page,id){
  var el=document.getElementById(id); if(!el)return;
  el.innerHTML="";
  new QRCode(el,{text:pageUrl(page),width:190,height:190,correctLevel:QRCode.CorrectLevel.M});
}
/* 只有通过校验或工作人员密码后，才生成并显示下一关二维码 */
function revealNext(){
  var box=document.getElementById("nextblock"), qr=document.getElementById("qr");
  if(!box||!qr) return;
  if(!qr.getAttribute("data-done")){
    var page=qr.getAttribute("data-next");
    if(page){ makeQR(page,"qr"); qr.setAttribute("data-done","1"); }
  }
  box.classList.add("show");
}
/* 通关后放出本关碎片卡入口（背面显示密码的一段） */
function showFragment(cur){
  var frag=(window.SITE.FRAGMENTS||{})[cur];
  if(!frag)return;
  var box=document.getElementById("nextblock");
  if(!box||box.querySelector(".fraglink"))return;
  var a=document.createElement("a");
  a.className="btn fraglink";
  a.href=frag+".html";
  a.style.cssText="display:block;text-align:center;text-decoration:none;margin-top:10px";
  a.textContent="🧩 领取本关碎片卡（背面有密码段）";
  box.appendChild(a);
}
function checkAnswer(cur){
  var ans=(window.SITE.ANSWERS||{})[cur]||"";
  var box=document.getElementById("nextblock"), inp=document.getElementById("ans"), msg=document.getElementById("msg");
  var v=(inp.value||"").trim();
  if(v&&v===ans){msg.className="msg ok";msg.textContent="通关成功！下方即为下一关线索，扫码继续寻宝。";revealNext();showFragment(cur);}
  else{msg.className="msg err";msg.textContent="口令不对，再想想线索卡上的提示～";}
}
function staffReveal(cur){
  var pwd=prompt("请输入工作人员密码：");
  if(pwd===null)return;
  if(pwd.trim()!=="hmnb123"){alert("密码错误，无法进入工作人员模式。");return;}
  var msg=document.getElementById("msg");
  revealNext();msg.className="msg ok";msg.textContent="已放行（工作人员模式）。";
  if(cur)showFragment(cur);
}
