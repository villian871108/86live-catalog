/* 86livemall 试用版购物车：选颜色/尺码/数量 → 购物车按商品(Reel)分组 → 复制留言并打开 FB Reel */
(function(){
var P=window.TC_PRODUCTS||[],BY={};P.forEach(function(p){BY[p.code]=p});
var K='86testcart_fb_v1';
function ld(){try{var s=JSON.parse(localStorage.getItem(K)||'{}');s.items=Array.isArray(s.items)?s.items:[];s.copied=s.copied||{};return s}catch(e){return {items:[],copied:{}}}}
function sv(s){try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}badge()}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function orderCode(p,col,sz){return p.sizes&&p.sizes.length?p.codes[col+'|'+sz]:p.codes[col]}
function lineText(it){return it.oc+' +'+it.n}
function groups(s){var g=[],m={};s.items.forEach(function(it,i){it._i=i;if(!m[it.code]){m[it.code]={code:it.code,lines:[]};g.push(m[it.code])}m[it.code].lines.push(it)});return g}
function groupText(gr){return gr.lines.map(lineText).join('\n')}
function count(s){var n=0;s.items.forEach(function(x){n+=x.n});return n}

var css=''+
'.tcbar{background:#fff7e6;color:#a15c00;font-size:12px;text-align:center;padding:5px 8px;border-bottom:1px solid #ffe1a8}'+
'.tcadd{display:block;width:calc(100% - 18px);margin:0 9px 9px;padding:7px 0;border:0;border-radius:16px;background:linear-gradient(90deg,#f29bb0,#e0527f);color:#fff;font-size:13px;font-weight:700;cursor:pointer}'+
'.tcov{position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:9600;display:none}.tcov.on{display:block}'+
'.tcsheet{position:fixed;left:0;right:0;bottom:0;z-index:9601;background:#fff;border-radius:16px 16px 0 0;max-width:560px;margin:0 auto;max-height:88vh;display:none;flex-direction:column;padding-bottom:env(safe-area-inset-bottom)}.tcsheet.on{display:flex}'+
'.tchd{display:flex;align-items:center;gap:10px;padding:14px 14px 10px;border-bottom:1px solid #f0f0f0}.tchd img{width:72px;height:96px;object-fit:cover;border-radius:8px;background:#f2f2f2;flex:none}.tchd .t{flex:1;min-width:0}.tchd .t b{display:block;font-size:15px;line-height:1.35}.tchd .t .p{display:block;color:#ff5000;font-weight:800;font-size:20px;margin-top:4px}.tchd .t .p i{font-style:normal;font-size:12px}'+
'.tcx{position:absolute;right:10px;top:8px;border:0;background:none;font-size:26px;color:#999;line-height:1;cursor:pointer;padding:4px 6px}'+
'.tcbd{overflow-y:auto;padding:4px 14px 10px;-webkit-overflow-scrolling:touch}'+
'.tclb{font-size:14px;font-weight:700;margin:12px 0 8px;color:#333}.tclb small{font-weight:400;color:#999;margin-left:6px}'+
'.tcop{display:flex;flex-wrap:wrap;gap:8px}.tcop button{border:1px solid #eee;background:#f5f5f5;border-radius:8px;padding:8px 14px;font-size:14px;color:#333;cursor:pointer;min-width:56px}.tcop button.on{border-color:#e0527f;background:#fff0f5;color:#e0527f;font-weight:700}'+
'.tcq{display:flex;align-items:center;gap:0}.tcq button{width:34px;height:34px;border:1px solid #e5e5e5;background:#f7f7f7;font-size:18px;color:#333;cursor:pointer}.tcq button:first-child{border-radius:8px 0 0 8px}.tcq button:last-child{border-radius:0 8px 8px 0}.tcq span{min-width:44px;height:34px;line-height:32px;text-align:center;border-top:1px solid #e5e5e5;border-bottom:1px solid #e5e5e5;font-weight:700}'+
'.tcft{padding:10px 14px 12px;border-top:1px solid #f0f0f0}.tcft .tcprev{font-size:13px;color:#666;margin-bottom:8px}.tcft .tcprev b{color:#e0527f}'+
'.tcmain{display:block;width:100%;border:0;border-radius:22px;padding:12px 0;background:linear-gradient(90deg,#f29bb0,#e0527f);color:#fff;font-size:16px;font-weight:700;cursor:pointer}'+
'/* cart page */'+'#tccart{position:fixed;inset:0;z-index:9550;background:#f5f5f5;display:none;flex-direction:column}#tccart.on{display:flex}'+
'.tcch{background:linear-gradient(180deg,#5b3c9a,#8a4fb8);color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px;font-size:17px;font-weight:800}.tcch button{border:0;background:none;color:#fff;font-size:22px;cursor:pointer;padding:0 4px}.tcch .clr{margin-left:auto;font-size:13px;font-weight:400;opacity:.9}'+
'.tccc{flex:1;overflow-y:auto;padding:10px 10px 30px;-webkit-overflow-scrolling:touch}'+
'.tcnote{font-size:12px;color:#777;background:#fff;border-radius:10px;padding:8px 10px;margin-bottom:10px;line-height:1.5}'+
'.tcg{background:#fff;border-radius:10px;padding:10px;margin-bottom:10px}.tcg .gh{display:flex;gap:10px;align-items:center}.tcg .gh img{width:48px;height:64px;object-fit:cover;border-radius:6px;background:#f2f2f2}.tcg .gh b{font-size:14px;line-height:1.35}.tcg .gh small{display:block;color:#999;font-size:12px;margin-top:2px;font-weight:400}'+
'.tcl{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid #f3f3f3;font-size:14px}.tcl .d{flex:1;min-width:0}.tcl .d b{color:#111}.tcl .d small{display:block;color:#8a8f99;font-size:12px}.tcl .rm{border:0;background:none;color:#aaa;font-size:12px;cursor:pointer}'+
'.tcl .tcq button{width:28px;height:28px;font-size:16px}.tcl .tcq span{min-width:34px;height:28px;line-height:26px}'+
'.tcct{margin-top:10px;font-size:13px;color:#555}.tcct pre,.tcct textarea{display:block;width:100%;margin:6px 0 0;background:#f7f7f7;border:1px dashed #ddd;border-radius:8px;padding:8px 10px;font:600 15px/1.5 -apple-system,"PingFang SC","Microsoft YaHei",sans-serif;color:#111;white-space:pre-wrap;word-break:break-all;resize:none;-webkit-user-select:text;user-select:text}'+
'.tcfb{display:block;width:100%;margin-top:10px;border:0;border-radius:22px;padding:12px 0;background:#1877f2;color:#fff;font-size:16px;font-weight:700;cursor:pointer;text-align:center}'+
'.tchint{font-size:13px;color:#666;text-align:center;margin-top:6px}.tcok{display:none;margin-top:6px;font-size:13px;color:#1a8f3c;text-align:center;font-weight:700}.tcg.copied .tcok{display:block}.tcg.copied .tcfb{background:#4a8fe0}'+
'.tcfail{display:none;margin-top:6px;font-size:13px;color:#c0392b;text-align:center}.tcg.fail .tcfail{display:block}'+
'.tcempty{text-align:center;color:#999;padding:60px 10px;font-size:15px}.tcempty button{margin-top:14px;border:1px solid #e0527f;background:#fff;color:#e0527f;border-radius:18px;padding:8px 20px;font-size:14px}'+
'#tctoast{position:fixed;left:50%;bottom:90px;transform:translateX(-50%);background:rgba(0,0,0,.8);color:#fff;padding:9px 16px;border-radius:20px;z-index:9900;font-size:14px;display:none;max-width:90vw;text-align:center}';
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

function el(h){var d=document.createElement('div');d.innerHTML=h;return d.firstChild}
var toastT;function toast(m){var t=document.getElementById('tctoast');if(!t){t=el('<div id="tctoast"></div>');document.body.appendChild(t)}t.textContent=m;t.style.display='block';clearTimeout(toastT);toastT=setTimeout(function(){t.style.display='none'},2200)}
function badge(){var n=count(ld()),e=document.getElementById('cn');if(e){e.textContent=n;e.style.display=n?'':'none'}}

/* ---------- add-to-cart buttons on cards ---------- */
function addButtons(){document.querySelectorAll('#list a.pc').forEach(function(a){var em=a.querySelector('.nm em');if(!em)return;var code=em.textContent.trim();if(!BY[code]||a.querySelector('.tcadd'))return;var b=document.createElement('button');b.type='button';b.className='tcadd';b.textContent='加入购物车';b.dataset.code=code;a.appendChild(b)})}

/* ---------- option sheet ---------- */
var ov,sheet,cur=null,sel={col:null,sz:null,n:1};
function mountSheet(){ov=el('<div class="tcov"></div>');sheet=el('<div class="tcsheet" role="dialog" aria-modal="true"></div>');document.body.appendChild(ov);document.body.appendChild(sheet);ov.onclick=closeSheet;
sheet.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;
if(b.classList.contains('tcx')){closeSheet();return}
if(b.dataset.col){sel.col=b.dataset.col;renderSheet();return}
if(b.dataset.sz){sel.sz=b.dataset.sz;renderSheet();return}
if(b.dataset.q){sel.n=Math.max(1,Math.min(99,sel.n+ +b.dataset.q));renderSheet();return}
if(b.id==='tcconfirm'){confirmAdd()}})}
function openSheet(code){cur=BY[code];sel={col:cur.colours.length===1?cur.colours[0]:null,sz:(cur.sizes&&cur.sizes.length===1)?cur.sizes[0]:null,n:1};renderSheet();ov.classList.add('on');sheet.classList.add('on');document.body.style.overflow='hidden'}
function closeSheet(){ov.classList.remove('on');sheet.classList.remove('on');document.body.style.overflow=''}
function renderSheet(){var p=cur,h='<button type="button" class="tcx" aria-label="关闭">×</button>';
h+='<div class="tchd"><img src="'+esc(p.img)+'" alt=""><div class="t"><b>'+esc(p.title)+'</b><span class="p"><i>RM</i>'+esc(p.price)+'</span></div></div>';
h+='<div class="tcbd"><div class="tclb">颜色</div><div class="tcop">'+p.colours.map(function(c){return '<button type="button" data-col="'+esc(c)+'"'+(sel.col===c?' class="on"':'')+'>'+esc(c)+'</button>'}).join('')+'</div>';
if(p.sizes&&p.sizes.length){h+='<div class="tclb">尺码</div><div class="tcop">'+p.sizes.map(function(z){return '<button type="button" data-sz="'+esc(z)+'"'+(sel.sz===z?' class="on"':'')+'>'+esc(z)+'</button>'}).join('')+'</div>'}
else if(p.sizeNote){h+='<div class="tclb">尺码<small>'+esc(p.sizeNote)+'</small></div>'}
h+='<div class="tclb">数量</div><div class="tcq"><button type="button" data-q="-1">−</button><span>'+sel.n+'</span><button type="button" data-q="1">+</button></div></div>';
var oc=(sel.col&&(!(p.sizes&&p.sizes.length)||sel.sz))?orderCode(p,sel.col,sel.sz):null;
h+='<div class="tcft"><div class="tcprev">'+(oc?'留言内容：<b>'+esc(oc+' +'+sel.n)+'</b>':'请先选择'+(sel.col?'尺码':'颜色'+(p.sizes&&p.sizes.length?'和尺码':'')))+'</div><button type="button" class="tcmain" id="tcconfirm">加入购物车</button></div>';
sheet.innerHTML=h}
function confirmAdd(){var p=cur;if(!sel.col){toast('请先选择颜色');return}if(p.sizes&&p.sizes.length&&!sel.sz){toast('请先选择尺码');return}
var oc=orderCode(p,sel.col,sel.sz);if(!oc){toast('这个颜色/尺码暂时不能选');return}
var s=ld(),f=null;s.items.forEach(function(x){if(x.oc===oc)f=x});
if(f)f.n=Math.min(99,f.n+sel.n);else s.items.push({code:p.code,col:sel.col,sz:sel.sz||'',oc:oc,n:sel.n});
delete s.copied[p.code];sv(s);closeSheet();toast('✅ 已加入购物车：'+oc+' +'+sel.n)}

/* ---------- cart view ---------- */
var cart;
function mountCart(){cart=el('<div id="tccart"><div class="tcch"><button type="button" id="tcback" aria-label="返回">‹</button>🛒 购物车<button type="button" class="clr" id="tcclear">清空</button></div><div class="tccc" id="tccc"></div></div>');document.body.appendChild(cart);
cart.addEventListener('click',function(e){var b=e.target.closest('button,a');if(!b)return;
if(b.id==='tcback'||b.id==='tcgo'){closeCart();return}
if(b.id==='tcclear'){if(confirm('确定清空购物车？')){sv({items:[],copied:{}});renderCart()}return}
if(b.dataset.d!=null){var s=ld(),x=s.items[+b.dataset.d];if(x){x.n=Math.max(1,Math.min(99,x.n+ +b.dataset.v));delete s.copied[x.code];sv(s);renderCart()}return}
if(b.dataset.r!=null){var s2=ld(),y=s2.items[+b.dataset.r];if(y){s2.items.splice(+b.dataset.r,1);delete s2.copied[y.code];sv(s2);renderCart()}return}
if(b.classList.contains('tcfb')){e.preventDefault();copyAndOpen(b.dataset.g,b)}})}
function openCart(){renderCart();cart.classList.add('on');document.body.style.overflow='hidden';try{history.pushState({tccart:1},'')}catch(e){}}
function closeCart(){cart.classList.remove('on');document.body.style.overflow=''}
addEventListener('popstate',function(){if(cart&&cart.classList.contains('on'))closeCart()});
function renderCart(){var s=ld(),c=document.getElementById('tccc'),g=groups(s);
if(!g.length){c.innerHTML='<div class="tcempty">购物车是空的<br><button type="button" id="tcgo">去逛逛</button></div>';return}
var h='<div class="tcnote">每个商品要在它自己的 Facebook Reel 留言区下单。按下面每一组的留言内容，点「复制留言并打开 FB」，到留言区贴上、发送。</div>';
g.forEach(function(gr){var p=BY[gr.code]||{},txt=groupText(gr),cp=s.copied[gr.code]===txt;
h+='<div class="tcg'+(cp?' copied':'')+'" data-code="'+esc(gr.code)+'"><div class="gh"><img src="'+esc(p.img||'')+'" alt=""><div><b>'+esc(p.title||gr.code)+'</b><small>在这个商品的 FB Reel 留言下单</small></div></div>';
gr.lines.forEach(function(it){h+='<div class="tcl"><div class="d"><b>'+esc(it.oc)+'</b><small>'+esc(it.col)+(it.sz?' · 尺码 '+esc(it.sz):'')+' · RM'+esc(p.price||'')+'</small></div><div class="tcq"><button type="button" data-d="'+it._i+'" data-v="-1">−</button><span>'+it.n+'</span><button type="button" data-d="'+it._i+'" data-v="1">+</button></div><button type="button" class="rm" data-r="'+it._i+'">删除</button></div>'});
h+='<div class="tcct">要复制的留言：<textarea readonly rows="'+gr.lines.length+'" data-txt="'+esc(gr.code)+'">'+esc(txt)+'</textarea></div>';
h+='<button type="button" class="tcfb" data-g="'+esc(gr.code)+'">'+(cp?'✓ 已复制 · 再复制并打开 FB':'复制留言并打开 FB')+'</button>';
h+='<div class="tchint">到留言区贴上、发送</div><div class="tcok">✓ 已复制留言，从 FB 回来后购物车还在</div><div class="tcfail">没能自动复制，请长按上面的留言文字 → 拷贝，再打开 FB：<a href="'+esc(p.reel)+'" target="_blank" rel="noopener" style="color:#1877f2;text-decoration:underline">打开 FB Reel</a></div></div>'});
c.innerHTML=h}

/* ---------- clipboard (sync, inside the tap) ---------- */
function copySync(text,ta){var ok=false;
try{var t=ta;var tmp=false;if(!t){t=document.createElement('textarea');t.value=text;document.body.appendChild(t);tmp=true}
var ro=t.hasAttribute('readonly');t.removeAttribute('readonly');t.contentEditable='true';
var ios=/ipad|iphone|ipod/i.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
t.focus({preventScroll:true});
if(ios){var r=document.createRange();r.selectNodeContents(t);var s=window.getSelection();s.removeAllRanges();s.addRange(r);t.setSelectionRange(0,text.length)}else{t.select();t.setSelectionRange(0,text.length)}
ok=document.execCommand('copy');
if(tmp)document.body.removeChild(t);else{if(ro)t.setAttribute('readonly','');t.blur()}}catch(e){ok=false}
return ok}
function copyAndOpen(code,btn){var s=ld(),gr=groups(s).filter(function(x){return x.code===code})[0];if(!gr)return;var p=BY[code],txt=groupText(gr);
var box=cart.querySelector('.tcg[data-code="'+code+'"]'),ta=box&&box.querySelector('textarea');
var ok=copySync(txt,ta);
if(!ok&&navigator.clipboard&&navigator.clipboard.writeText){try{navigator.clipboard.writeText(txt)}catch(e){}}
if(ok){s=ld();s.copied[code]=txt;sv(s)}
else{box&&box.classList.add('fail');if(ta){ta.focus();ta.select()}}
btn.textContent=ok?'✓ 已复制 · 再复制并打开 FB':btn.textContent;if(ok&&box)box.classList.add('copied');
/* open FB in the same tap; if popups are blocked, go in the same tab (cart stays in localStorage) */
if(!ok)return;
var w=null;try{w=window.open(p.reel,'_blank')}catch(e){}
if(!w){location.href=p.reel}}

/* ---------- wire up ---------- */
function init(){mountSheet();mountCart();addButtons();badge();window.upd=badge;setInterval(badge,700);
var bar=document.createElement('div');bar.className='tcbar';bar.textContent='试用版购物车页面 · 正式网站不受影响';var top=document.querySelector('.top');top&&top.parentNode.insertBefore(bar,top);
document.addEventListener('click',function(e){var b=e.target.closest('.tcadd');if(b){e.preventDefault();e.stopPropagation();openSheet(b.dataset.code);return}
var cb=e.target.closest('.bar a');if(cb&&/购物车/.test(cb.textContent)){e.preventDefault();e.stopPropagation();openCart()}},true);
addEventListener('pageshow',function(){badge();if(cart.classList.contains('on'))renderCart()});
addEventListener('storage',function(e){if(e.key===K){badge();if(cart.classList.contains('on'))renderCart()}});
if(typeof window.wf==='function')window.wf();addEventListener('load',function(){if(typeof window.wf==='function')window.wf()})}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
