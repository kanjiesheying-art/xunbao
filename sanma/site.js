/* ===== 散码积分核心逻辑：设备身份 + 计分 + 防刷 ===== */
(function(){
  var C = window.SANMA_CONFIG || {};
  var MODE = (C.MODE || (C.BACKEND_URL ? 'server' : 'local'));
  var TOKEN_KEY='sanma_token', FOUND_KEY='sanma_found';
  function uid(){return 'u'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);}
  function token(){var t=localStorage.getItem(TOKEN_KEY);if(!t){t=uid();localStorage.setItem(TOKEN_KEY,t);}return t;}
  function foundList(){try{return JSON.parse(localStorage.getItem(FOUND_KEY)||'[]');}catch(e){return [];}}
  function addFound(code){var f=foundList();if(f.indexOf(code)<0){f.push(code);localStorage.setItem(FOUND_KEY,JSON.stringify(f));}return f;}
  function qp(n){var m=new RegExp('[?&]'+n+'=([^&#]*)').exec(location.search);return m?decodeURIComponent(m[1]):'';}
  function codeUrl(code){return (C.BASE_URL||'')+'scan.html?c='+encodeURIComponent(code);}
  window.SANMA={
    mode:MODE, codes:C.CODES||[], token:token, foundList:foundList,
    addFound:addFound, qp:qp, codeUrl:codeUrl,
    score:function(){return (C.POINTS_PER_CODE||1)*foundList().length;},
    // 记录一次扫码，返回 Promise<{ordinal,distinct,already,local?}>
    register:function(code){
      if(MODE==='server'){
        return fetch(C.BACKEND_URL,{method:'POST',headers:{'Content-Type':'application/json'},
          body:JSON.stringify({action:'scan',token:token(),code:code})})
          .then(function(r){return r.json();})
          .then(function(d){if(d.added!==false)addFound(code);return d;})
          .catch(function(){var f=addFound(code);return {ordinal:f.length,distinct:f.length,already:false,fallback:true};});
      }
      var f=foundList();var already=f.indexOf(code)>=0;addFound(code);var nf=foundList();
      return Promise.resolve({ordinal:nf.length,distinct:nf.length,already:already,local:true});
    }
  };
})();
