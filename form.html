<!DOCTYPE html>
<html lang="zh-Hant"><head><meta http-equiv="Content-Type" content="text/html; charset=UTF-8">
<!-- This site is hosted on Netlify. Anyone can build and deploy a site
     like this one for free: https://netlify.new/?utm_campaign=loops&utm_source=ai-legible&utm_medium=owned&utm_content=comment&utm_id=f85b6a28-206b-4846-b199-3cfe13e1f855
     Netlify hosting facts for this site: static/SSR served via Netlify Edge. -->
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>維護日誌</title>
<style>
:root{--bg:#f4f6f9;--c:#fff;--t:#1b2430;--b:#d5dbe3;--a:#1f6feb}
@media(prefers-color-scheme:dark){:root{--bg:#10151c;--c:#1a212b;--t:#e8edf3;--b:#2f3946;--a:#5b9dff;color-scheme:dark}}
*{box-sizing:border-box}
body{margin:0;padding:12px 12px 40px;background:var(--bg);color:var(--t);font:16px/1.5 -apple-system,"PingFang TC","Microsoft JhengHei",sans-serif}
label{display:block;font-size:13px;opacity:.7;margin:10px 0 3px}
input,select,textarea,button{width:100%;font:inherit;color:var(--t);background:var(--c);border:1px solid var(--b);border-radius:8px;padding:10px}
.r{display:flex;gap:8px}.r>div{flex:1;min-width:0}
button{background:var(--a);color:#fff;border-color:var(--a);font-weight:600;margin-top:16px;padding:13px}
button:disabled{opacity:.5}
#m{margin-top:12px;white-space:pre-wrap}
.roc{color:#1a7f4b;font-size:13px}
</style></head><body>
<h3>維護日誌</h3>
<div id="pc" style="font-size: 14px; margin-bottom: 6px; color: rgb(26, 127, 75);">🟢 公司電腦在線</div>
<div class="r"><div><label>部門</label><input id="dept" value="Y642"></div>
<div><label>股別</label><select id="team"><option value="A">A股</option><option value="B">B股</option><option value="C">C股</option><option value="D">D股</option><option value="E">E股</option><option value="F">F股</option></select></div></div>
<label>日期 <span class="roc" id="roc">→ 1151222</span></label><input type="date" id="date">
<div class="r"><div><label>開始</label><input id="fr" value="0730" maxlength="4" inputmode="numeric"></div>
<div><label>結束</label><input id="to" value="1630" maxlength="4" inputmode="numeric"></div></div>
<label>工作類別</label><select id="wt">
<option value="A">A 計劃性停機</option><option value="B">B 設備故障搶修</option><option value="C">C 非設備自身因素損壞維修</option>
<option value="D">D 異況查修</option><option value="E" selected="">E 線外修護</option><option value="F">F 例行性點檢</option>
<option value="G">G 專案及新增工程</option><option value="I">I 現場巡視/安全觀察</option><option value="H">H 其他</option></select>
<label>主題（必填）</label><textarea id="title" rows="2"></textarea>
<label>問題描述（非必填）</label><textarea id="q" rows="3"></textarea>
<label>處置過程與結果（必填）</label><textarea id="c" rows="8"></textarea>
<label>交接事項（非必填）</label><textarea id="h" rows="3"></textarea>
<label>實施人 1</label><select id="e1"><option value="219691">張育嘉 219691</option><option value="181479">蔡錱 181479</option><option value="199059">張志弘 199059</option><option value="206946">余君鴻 206946</option></select>
<label>實施人 2（可不選）</label><select id="e2"><option value="">（不選）</option><option value="219691">張育嘉 219691</option><option value="181479">蔡錱 181479</option><option value="199059">張志弘 199059</option><option value="206946">余君鴻 206946</option></select>
<label>附件（圖片、PDF、文件，最多 5 個）</label>
<input type="file" id="files" multiple="" accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv">
<div id="fl" class="roc"></div>
<button id="fclr" type="button" style="margin-top:6px;background:var(--c);color:var(--t);border-color:var(--b);padding:6px;font-weight:400">清除附件</button>
<button id="go">送出到維護日誌</button><div id="m"></div>
<script>
var $=function(i){return document.getElementById(i)};
function p2(n){return n<10?"0"+n:""+n}
function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}}
// 設定：由管理者提供的連結 form.html#t=主題&k=密碼 帶入，只存在手機瀏覽器
var hm=location.hash.match(/t=([\w-]+)&k=([\w-]+)/);
if(hm){ls("topic",hm[1]);ls("key",hm[2]);history.replaceState(null,"",location.pathname)}
var ids=["dept","team","fr","to","wt","title","q","c","h","e1","e2"];
var n=new Date();$("date").value=n.getFullYear()+"-"+p2(n.getMonth()+1)+"-"+p2(n.getDate());
function roc(){var v=$("date").value;if(!v)return"";var p=v.split("-");return(+p[0]-1911)+p[1]+p[2]}
function showRoc(){$("roc").textContent=roc()?"→ "+roc():""}showRoc();$("date").addEventListener("input",showRoc);
// 草稿：保留到每天 16:30，過了就自動清空（只清文字欄位與附件，部門、時間、實施人等選項保留）
var CUT_H=16,CUT_M=30,TXT=["title","q","c","h"];
function cutoff(){var n=new Date(),c=new Date(n.getFullYear(),n.getMonth(),n.getDate(),CUT_H,CUT_M,0);if(n<c)c.setDate(c.getDate()-1);return c.getTime()}
function save(){var o={};ids.forEach(function(k){o[k]=$(k).value});o._t=Date.now();ls("d",JSON.stringify(o))}
try{
 var s=JSON.parse(ls("d")||"{}"),fresh=!!s._t&&s._t>=cutoff(),hadText=false;
 ids.forEach(function(i){
  if(s[i]==null)return;
  if(TXT.indexOf(i)>=0&&!fresh){if(s[i])hadText=true;return}
  $(i).value=s[i]});
 if(!fresh){save();if(hadText)msg("已過 16:30，上次未送出的內容已自動清空")}
}catch(e){}
ids.forEach(function(i){$(i).addEventListener("input",save)});
var lastCut=cutoff();
function checkCut(){var c=cutoff();if(c!==lastCut){lastCut=c;TXT.forEach(function(i){$(i).value=""});sel=[];$("files").value="";showFiles();save();msg("已過 16:30，內容已自動清空")}}
setInterval(checkCut,30000);
document.addEventListener("visibilitychange",function(){if(!document.hidden)checkCut()});
function msg(t){$("m").textContent=t}
function checkPc(){
 var topic=ls("topic");if(!topic)return Promise.resolve(null);
 return fetch("https://ntfy.sh/"+topic+"-h/json?poll=1&since=15m").then(function(r){return r.text()}).then(function(t){
  var last=0;t.split("\n").forEach(function(l){try{var m=JSON.parse(l);if(m.event==="message"&&m.time>last)last=m.time}catch(e){}});
  var on=last>0&&(Date.now()/1000-last)<480;
  $("pc").textContent=on?"🟢 公司電腦在線":"🔴 公司電腦目前未在線（送出後會先暫存，電腦程式啟動後才處理）";
  $("pc").style.color=on?"#1a7f4b":"#c0392b";return on}).catch(function(){return null})}
checkPc();setInterval(checkPc,60000);

async function enc(obj,pass){
 var raw=new TextEncoder().encode(JSON.stringify(obj));
 var comp=new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer());
 var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 var km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
 var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:100000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt"]);
 var ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,comp));
 var out=new Uint8Array(28+ct.length);out.set(salt,0);out.set(iv,16);out.set(ct,28);
 var b="";out.forEach(function(x){b+=String.fromCharCode(x)});return btoa(b)}

var sel=[];
function showFiles(){$("fl").textContent=sel.length?sel.map(function(f){return f.name+"（"+Math.round(f.size/1024)+" KB）"}).join("\n"):"";$("fl").style.whiteSpace="pre-wrap"}
$("files").addEventListener("change",function(){
 var a=Array.prototype.slice.call(this.files,0,5),ok=[];
 a.forEach(function(f){if(f.size>15*1024*1024)msg("「"+f.name+"」超過 15 MB，已略過");else ok.push(f)});
 sel=ok;showFiles()});
$("fclr").addEventListener("click",function(){sel=[];$("files").value="";showFiles()});
async function shrink(f){
 if(!/^image\/(jpeg|png|webp)$/.test(f.type)||f.size<300000)return f;
 try{var bm=await createImageBitmap(f);var s=Math.min(1,1600/Math.max(bm.width,bm.height));
  var cv=document.createElement("canvas");cv.width=Math.round(bm.width*s);cv.height=Math.round(bm.height*s);
  cv.getContext("2d").drawImage(bm,0,0,cv.width,cv.height);
  var b=await new Promise(function(r){cv.toBlob(r,"image/jpeg",0.82)});
  if(b&&b.size<f.size)return new File([b],f.name.replace(/\.\w+$/,"")+".jpg",{type:"image/jpeg"})}catch(e){}
 return f}
async function encRaw(u8,pass){
 var salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
 var km=await crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveKey"]);
 var key=await crypto.subtle.deriveKey({name:"PBKDF2",salt:salt,iterations:100000,hash:"SHA-256"},km,{name:"AES-GCM",length:256},false,["encrypt"]);
 var ct=new Uint8Array(await crypto.subtle.encrypt({name:"AES-GCM",iv:iv},key,u8));
 var out=new Uint8Array(28+ct.length);out.set(salt,0);out.set(iv,16);out.set(ct,28);return out}

function poll(topic,jid,k){
 fetch("https://ntfy.sh/"+topic+"-r/json?poll=1&since=15m").then(function(r){return r.text()}).then(function(t){
  var hit=null;
  t.split("\n").forEach(function(l){try{var m=JSON.parse(l);if(m.event==="message"){var o=JSON.parse(m.message);if(o.jid===jid)hit=o}}catch(e){}});
  if(hit){msg((hit.st==="done"?"✅ ":"❌ ")+hit.msg);$("go").disabled=false}
  else if(k<24)setTimeout(function(){poll(topic,jid,k+1)},5000);
  else{msg("資料已送出，但 2 分鐘內沒有收到電腦回報。請稍後到維護日誌確認，或聯絡管理者。");$("go").disabled=false}
 }).catch(function(){setTimeout(function(){poll(topic,jid,k+1)},5000)})}

$("go").onclick=async function(){
 var topic=ls("topic"),pass=ls("key");
 if(!topic||!pass){msg("尚未設定，請使用管理者提供的完整連結開啟本頁");return}
 var o={};ids.forEach(function(i){o[i]=$(i).value});o.date=roc();
 if(!o.title.trim()||!o.c.trim()||!o.date){msg("日期、主題、處置內容為必填");return}
 if(!/^\d{3,4}$/.test(o.fr)||!/^\d{3,4}$/.test(o.to)){msg("時間請填 4 位數，例如 0730");return}
 var on=await checkPc();
 if(on===false&&!confirm("公司電腦程式目前沒有回應（可能未開機或未執行）。\n資料會先暫存，最多保留 12 小時，等電腦程式啟動後才會處理。\n仍要送出嗎？"+(sel.length?"\n（附件只保留 3 小時，超過會失效）":"")))return;
 if(on!==false&&!confirm("確定送出？"))return;
 o.jid=Math.random().toString(36).slice(2,10);
 $("go").disabled=true;msg("加密並送出中…");
 try{
  if(sel.length){o.files=[];
   for(var i=0;i<sel.length;i++){
    msg("上傳附件 "+(i+1)+"/"+sel.length+"…");
    var f=await shrink(sel[i]);
    var eb=await encRaw(new Uint8Array(await f.arrayBuffer()),pass);
    if(eb.length>2*1024*1024)throw new Error("「"+f.name+"」超過 2 MB，請縮小或移除");
    var rr=await fetch("/relay?topic="+topic,{method:"POST",body:new Blob([eb])});
    if(!rr.ok)throw new Error("附件 HTTP "+rr.status);
    var jj=await rr.json();
    if(!jj.attachment)throw new Error("附件未被接受（可能超過大小限制）");
    o.files.push({u:jj.attachment.url,n:f.name})}}
  var body=await enc(o,pass);
  if(body.length>3900){msg("內容太長，請精簡後再送");$("go").disabled=false;return}
  var r=await fetch("/relay?topic="+topic,{method:"POST",body:body});
  if(!r.ok)throw new Error("HTTP "+r.status);
  sel=[];$("files").value="";showFiles();
  if(on===false){msg("已送出並暫存。電腦程式啟動後會自動處理，不需要在此等待。（最多保留 12 小時）");$("go").disabled=false;return}
  msg("已送出，等待公司電腦處理…（約 20～60 秒）");poll(topic,o.jid,0)
 }catch(e){msg("❌ 送出失敗："+e);$("go").disabled=false}};
</script>
</body></html>