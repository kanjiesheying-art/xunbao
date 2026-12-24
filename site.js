/* 公共脚本：按 config 生成二维码、校验通关口令 */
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
function checkAnswer(cur){
  var ans=(window.SITE.ANSWERS||{})[cur]||"";
  var box=document.getElementById("nextblock"), inp=document.getElementById("ans"), msg=document.getElementById("msg");
  var v=(inp.value||"").trim();
  if(v&&v===ans){msg.className="msg ok";msg.textContent="通关成功！下方即为下一关线索，扫码继续寻宝。";box.classList.add("show");}
  else{msg.className="msg err";msg.textContent="口令不对，再想想线索卡上的提示～";}
}
function staffReveal(){
  var pwd=prompt("请输入工作人员密码：");
  if(pwd===null)return;
  if(pwd.trim()!=="hmnb123"){alert("密码错误，无法进入工作人员模式。");return;}
  var box=document.getElementById("nextblock"),msg=document.getElementById("msg");
  box.classList.add("show");msg.className="msg ok";msg.textContent="已放行（工作人员模式）。";
}
