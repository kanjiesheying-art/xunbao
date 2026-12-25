/* 公共脚本：按 config 生成二维码、校验通关口令，二维码仅在验证/工作人员密码通过后才生成 */
/* ===== 活动时间锁：下午 1:30 之前扫码进入的页面会被拦截 ===== */
var START_MIN = 13 * 60 + 30;
window.__TIMELOCK__ = false;
(function(){
  var now = new Date();
  if(now.getHours() * 60 + now.getMinutes() >= START_MIN) return;
  window.__TIMELOCK__ = true;
  var ov = document.createElement("div");
  ov.id = "timelock";
  ov.style.cssText = "position:fixed;inset:0;z-index:99999;background:linear-gradient(160deg,#0b2545,#13315c 60%,#134074);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;text-align:center;padding:40px;font-family:'PingFang SC','Microsoft YaHei',system-ui,sans-serif;";
  ov.innerHTML = '<div style="font-size:64px;margin-bottom:18px">⏰</div>'
    + '<div style="font-size:26px;font-weight:800;letter-spacing:1px">活动尚未开始</div>'
    + '<div style="font-size:16px;opacity:.85;margin-top:14px;line-height:1.7">寻宝活动将于 <b style="color:#ffb703">下午 1:30</b> 正式开始<br>请届时再扫码进入</div>'
    + '<button id="timelock-staff" style="margin-top:26px;padding:10px 22px;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.12);color:#fff;border-radius:10px;font-size:14px;cursor:pointer">工作人员入口</button>';
  document.body.appendChild(ov);
  var btn = document.getElementById("timelock-staff");
  if(btn){
    btn.onclick = function(){
      var pwd = prompt("请输入工作人员密码：");
      if(pwd === null) return;
      if(pwd.trim() === "hmnb123"){
        window.__TIMELOCK__ = false;
        ov.remove();
      } else { alert("密码错误，无法进入工作人员模式。"); }
    };
  }
  // 到点后自动移除遮罩，无需手动刷新
  setInterval(function(){
    var n = new Date();
    if(n.getHours() * 60 + n.getMinutes() >= START_MIN){
      window.__TIMELOCK__ = false;
      if(ov.parentNode) ov.remove();
    }
  }, 30000);
})();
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
  if(window.__TIMELOCK__)return;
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
