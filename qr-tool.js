(()=>{'use strict';function init(){const rail=document.querySelector('body > .ct-tools');if(!rail)return;const button=document.createElement('button');button.type='button';button.id='ctQR';button.title='QR 링크 인스펙터';button.setAttribute('aria-label','QR 링크 인스펙터');button.setAttribute('aria-expanded','false');button.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="2" width="8" height="8" rx="1"/><rect x="14" y="2" width="8" height="8" rx="1"/><rect x="2" y="14" width="8" height="8" rx="1"/><path d="M5 5h2v2H5zm12 0h2v2h-2zM5 17h2v2H5zm9-3h4v4h-4zm8 0v4m-8 4h4m4-2v2"/></svg><span>QR코드</span>';rail.append(button);const host=document.createElement('section');host.id='ctQRPanel';host.hidden=true;host.setAttribute('aria-label','QR 링크 인스펙터');const root=host.attachShadow({mode:'open'});root.innerHTML="<style>\n:host{font-family:system-ui,-apple-system,BlinkMacSystemFont,\"Apple SD Gothic Neo\",\"Malgun Gothic\",sans-serif;color:#1c2945;background:#f4f7fc;font-synthesis:none}\n*{box-sizing:border-box}.qr-content{margin:0;background:radial-gradient(ellipse 85% 34% at 85% 0%,#e6e9ff 0,transparent 70%),radial-gradient(ellipse 65% 30% at 0% 70%,#e7f8f1 0,transparent 70%),#f6f8fc}\nbutton{font:inherit;cursor:pointer;border:0}button:focus-visible,[tabindex]:focus-visible{outline:3px solid #8591ff;outline-offset:3px}button:disabled{opacity:.48;cursor:not-allowed}button:active:not(:disabled){transform:translateY(1px)}\n.shell{max-width:1040px;margin:auto;padding:24px 22px 42px}.top{display:flex;align-items:center;justify-content:space-between;gap:12px}.brand{display:flex;align-items:center;gap:10px;font-weight:850;font-size:17px;letter-spacing:-.5px}.brand-mark{width:41px;height:41px;border-radius:13px;background:#4958d8;color:#fff;display:grid;place-items:center;box-shadow:0 6px 15px #6573dd30}.tag{border-radius:100px;padding:8px 13px;background:#ecf9f1;color:#27845b;font-weight:700;font-size:12px;white-space:nowrap}\n.hero{text-align:center;margin:36px 0 28px}.eyebrow{display:inline-block;font-size:12px;letter-spacing:1.4px;font-weight:850;color:#5a65c4;margin-bottom:11px}.hero h1{font-size:clamp(26px,4.5vw,41px);letter-spacing:-1.5px;margin:0 0 11px;line-height:1.3}.hero p{font-size:15px;color:#6a7895;margin:0;line-height:1.8}\n.panel{background:#fff;border:1px solid #e3e8f5;border-radius:24px;box-shadow:0 14px 45px #33496f0c;padding:23px}.drop{display:flex;align-items:center;flex-direction:column;justify-content:center;text-align:center;border:2px dashed #bdc9ea;background:linear-gradient(145deg,#fcfdff,#f6f8ff);border-radius:19px;min-height:340px;padding:32px 20px;transition:border-color .2s,background .2s}.drop.dragging{border-color:#5262e2;background:#e9edff}.drop:focus{outline:none}.graphic{width:86px;height:86px;border-radius:23px;background:#e9edff;display:grid;place-items:center;margin-bottom:17px;color:#4c5ddb}.graphic svg{width:53px;height:53px}.drop h2{font-size:20px;letter-spacing:-.6px;margin:0 0 9px}.drop p{margin:0;color:#73819d;line-height:1.8;font-size:13px}.actions{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:19px 0 12px}.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border-radius:11px;font-size:13px;font-weight:800;padding:12px 19px;min-height:43px}.primary{background:#4c5bdc;color:#fff;box-shadow:0 5px 15px #4958d329}.primary:hover:not(:disabled){background:#3a4ac8}.secondary{background:#e9edf9;color:#41547c}.secondary:hover:not(:disabled){background:#dfe5f6}.ghost{background:#fff;border:1px solid #dbe3f1;color:#5c6980}.ghost:hover:not(:disabled){background:#f7f9fd}.small{font-size:11px!important;color:#98a4b7!important}.preview-wrap{display:none;width:100%;align-items:center;justify-content:center;max-height:290px;margin-bottom:16px;overflow:hidden}.preview-wrap.visible{display:flex}.preview-wrap img{display:block;max-width:100%;max-height:290px;border-radius:13px;object-fit:contain;box-shadow:0 6px 20px #27366c1b}\n.steps{display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin:18px 0 10px;color:#697b9a;font-size:12px}.step{display:flex;gap:7px;align-items:center}.step b{display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#e8edfa;color:#4759c0;font-size:11px}\n.result{margin-top:19px;padding:24px}.result-head{display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:14px}.result-head h2{font-size:17px;letter-spacing:-.4px;margin:0}.status{font-size:11px;font-weight:800;background:#edf1f7;color:#7b89a1;border-radius:8px;padding:7px 10px;white-space:nowrap}.status.good{background:#dff8eb;color:#177a53}.status.warn{background:#fff1d8;color:#a56318}.status.error{background:#ffebee;color:#b3334b}\n.url-label{display:block;color:#7b89a2;font-size:12px;font-weight:750;margin-bottom:9px}.url{background:#f7f9fd;border:1px solid #e5eaf4;border-radius:12px;min-height:68px;display:flex;align-items:center;padding:15px 16px;overflow-wrap:anywhere;word-break:break-word;font-family:ui-monospace,SFMono-Regular,Consolas,monospace;font-size:14px;line-height:1.65;color:#8290a7;white-space:pre-wrap}.url.active{color:#243e76;font-weight:650}.msg{margin:12px 0 0;font-size:13px;line-height:1.7;color:#677895}.notice{display:none;margin-top:13px}.notice.visible{display:block}.warning{font-size:12px;line-height:1.7;color:#935d1c;background:#fff5e5;border-left:3px solid #efa439;padding:9px 12px;border-radius:8px;margin:7px 0}.warning.high{color:#aa3346;background:#fff0f2;border-color:#e36b7a}.warning.info{color:#4e6497;background:#eef3ff;border-color:#8397e4}.result-actions{display:none;gap:9px;flex-wrap:wrap;margin-top:16px}.result-actions.visible{display:flex}.foot{font-size:12px;line-height:1.8;color:#8b97ab;margin:17px 2px 0}.foot strong{color:#637590}.summary-bar{display:flex;align-items:center;gap:9px;font-size:12px;min-height:28px;color:#7383a1;margin-top:13px}.spin{width:14px;height:14px;border:2px solid #d1d8fb;border-top-color:#4c5bdc;border-radius:50%;animation:turn .8s linear infinite;display:none}.spin.visible{display:inline-block}@keyframes turn{to{transform:rotate(360deg)}}\n@media(max-width:600px){.shell{padding:15px 12px 30px}.brand{font-size:15px}.brand-mark{width:36px;height:36px}.tag{font-size:10px;padding:7px 9px}.hero{margin:32px 4px 21px}.hero p{font-size:13px}.panel{padding:14px;border-radius:18px}.drop{min-height:325px;padding:22px 12px}.drop h2{font-size:18px}.result{padding:18px}.result-head h2{font-size:16px}.steps{font-size:11px}}\n\n:host{font:14px/1.5 system-ui,sans-serif;color:var(--ink,#203b4c);background:var(--surface,#fff);display:block;position:fixed;z-index:2147483001;width:min(520px,calc(100vw - 16px));max-height:calc(100dvh - 16px);border:1px solid var(--line,#cbdfe9);border-radius:24px;box-shadow:0 24px 80px #17283d40;overflow:hidden;box-sizing:border-box} :host([hidden]){display:none!important}\n.qr-head{display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--soft,#e4f3fa);padding:12px 16px;border-bottom:1px solid var(--line,#cbdfe9);cursor:grab;touch-action:none;user-select:none}.qr-head strong{display:block;font-size:17px}.qr-head small{display:block;font-size:11px;color:var(--muted,#526d7e)}.qr-head .grip{font-size:25px;color:var(--accent,#087eab)}.qr-head .group{display:flex;align-items:center;gap:9px}.qr-head button{background:var(--surface,#fff);color:var(--ink,#203b4c);border:1px solid var(--line,#cbdfe9);width:36px;height:36px;border-radius:11px;font-size:21px}.qr-content{background:var(--surface,#fff);padding:14px;max-height:calc(100dvh - 82px);overflow:auto;overscroll-behavior:contain}.panel{background:var(--surface,#fff);border-color:var(--line,#cbdfe9);border-radius:16px;padding:12px;box-shadow:none}.drop{min-height:0;padding:18px 10px;background:var(--bg,#eef7fb);border-color:var(--line,#cbdfe9);border-radius:14px}.drop.dragging{background:var(--soft);border-color:var(--accent)}.graphic{width:50px;height:50px;border-radius:14px;margin-bottom:10px;background:var(--soft);color:var(--accent)}.graphic svg{width:32px;height:32px}.drop h2{font-size:16px}.drop p,.summary-bar,.msg,.foot,.url-label{color:var(--muted,#526d7e)}.actions{margin:12px 0 6px;gap:6px}.btn{padding:9px 12px;min-height:39px}.primary,.primary:hover:not(:disabled){background:var(--accent,#087eab);color:white;box-shadow:none}.secondary,.secondary:hover:not(:disabled){background:var(--soft);color:var(--accent-dark,#087eab)}.ghost{background:var(--surface);color:var(--ink);border-color:var(--line)}.preview-wrap,.preview-wrap img{max-height:130px}.steps{display:none}.result{margin-top:10px}.url{background:var(--bg);border-color:var(--line);min-height:48px;padding:10px;color:var(--muted)}.url.active{color:var(--ink)}.result-head{margin-bottom:8px}.foot{margin-top:10px;font-size:11px}.result-head h2{font-size:15px}.result-actions{margin-top:10px}.qr-content>p.foot{margin-bottom:0}@media(max-width:600px){.qr-content{padding:10px}.drop{min-height:0}.panel{padding:10px}.drop h2{font-size:15px}}@media print{:host{display:none!important}}\n</style><div class=\"qr-head\"><div class=\"group\"><span class=\"grip\" aria-hidden=\"true\">⠿</span><div><strong>QR 링크 인스펙터</strong><small>잡아서 이동 · 이미지 기기 내 분석</small></div></div><div class=\"group\"><button type=\"button\" id=\"qrCenter\" title=\"중앙으로 이동\" aria-label=\"중앙으로 이동\">⌖</button><button type=\"button\" id=\"qrClose\" aria-label=\"닫기\">×</button></div></div><div class=\"qr-content\"><section class=\"panel\" aria-label=\"QR 이미지 입력\">\n    <div class=\"drop\" id=\"drop\" tabindex=\"0\" role=\"button\" aria-label=\"QR 이미지 추가, 클릭하거나 드래그 앤 드롭하세요\">\n      <div class=\"graphic\" id=\"graphic\"><svg viewBox=\"0 0 48 48\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"16\" height=\"16\" rx=\"1.5\"/><rect x=\"29\" y=\"3\" width=\"16\" height=\"16\" rx=\"1.5\"/><rect x=\"3\" y=\"29\" width=\"16\" height=\"16\" rx=\"1.5\"/><path d=\"M8 8h6v6H8zM34 8h6v6h-6zM8 34h6v6H8z\" fill=\"currentColor\" stroke=\"none\"/><path d=\"M29 29h7v7h-7zM40 29h5m-5 5h5m-16 6h7m4 0h5m-3-6v9\"/></svg></div>\n      <div class=\"preview-wrap\" id=\"previewWrap\"><img id=\"preview\" alt=\"분석 중인 QR 이미지 미리보기\"></div>\n      <h2 id=\"dropTitle\">여기에 QR 이미지를 놓아주세요</h2>\n      <p>이미지를 드래그 앤 드롭하거나,<br>복사한 이미지를 <b>Ctrl + V</b> / <b>⌘ + V</b>로 붙여넣으세요.</p>\n      <div class=\"actions\"><button type=\"button\" class=\"btn primary\" id=\"upload\">↥ 이미지 선택</button><button type=\"button\" class=\"btn secondary\" id=\"paste\">▣ 클립보드 붙여넣기</button><button type=\"button\" class=\"btn ghost\" id=\"clear\" style=\"display:none\">↻ 초기화</button></div>\n      <p class=\"small\">PNG · JPG · WEBP · GIF · BMP 등 이미지 파일</p>\n    </div>\n    <input type=\"file\" id=\"file\" accept=\"image/*\" hidden>\n    <div class=\"steps\" aria-hidden=\"true\"><span class=\"step\"><b>1</b> 이미지 넣기</span><span class=\"step\"><b>2</b> QR 읽기</span><span class=\"step\"><b>3</b> 주소 확인하기</span></div>\n    <div class=\"summary-bar\" aria-live=\"polite\"><span class=\"spin\" id=\"spin\"></span><span id=\"progress\">🔎 QR 이미지를 입력하면 자동으로 분석합니다.</span></div>\n  </section>\n  <section class=\"panel result\" id=\"result\" aria-label=\"QR 분석 결과\" aria-live=\"polite\">\n    <div class=\"result-head\"><h2>분석 결과 · 추출한 주소</h2><span class=\"status\" id=\"status\">입력 대기</span></div>\n    <span class=\"url-label\">QR 데이터 / URL</span>\n    <div class=\"url\" id=\"urlText\">QR코드를 입력하면 여기에 주소가 표시됩니다.</div>\n    <p class=\"msg\" id=\"message\">주소가 자동으로 열리지 않으므로 먼저 확인할 수 있습니다.</p>\n    <div class=\"notice\" id=\"notices\"></div>\n    <div class=\"result-actions\" id=\"resultActions\"><button type=\"button\" class=\"btn primary\" id=\"copy\">⧉ 주소 복사</button><button type=\"button\" class=\"btn secondary\" id=\"open\">↗ 주소 열기</button></div>\n    <p class=\"foot\"><strong>알림:</strong> 이 도구는 QR 이미지에 들어 있는 문자열과 URL의 일부 특징을 확인합니다. 피싱 여부를 완전히 판정하거나 방문 사이트의 안전을 보증할 수는 없습니다. 비밀번호·인증번호 입력 전에 공식 주소인지 직접 확인하세요.</p>\n  </section>\n  <p class=\"foot\" style=\"text-align:center\">이미지는 이 웹앱에서 직접 분석하며 외부 서버에 전송하지 않습니다. 일부 브라우저에서는 QR 해독 라이브러리를 불러오기 위해 인터넷 연결이 필요합니다.</p>\n</div>";document.body.append(host);
const content=root.querySelector('.qr-content');
const read=document.createElement('div');read.id='qrReadView';while(content.firstChild)read.append(content.firstChild);
const tabs=document.createElement('div');tabs.className='qr-tabs';tabs.innerHTML='<button type="button" id="qrReadTab" aria-pressed="true">⌕ QR 읽기</button><button type="button" id="qrGenTab" aria-pressed="false">＋ QR 생성</button>';
const gen=document.createElement('section');gen.id='qrGenView';gen.hidden=true;gen.innerHTML=`<form id="qrGenForm"><label for="qrAddress">학생들에게 공유할 웹주소</label><input id="qrAddress" type="text" inputmode="url" placeholder="https://example.com" required maxlength="3000" autocomplete="off"><div class="gen-buttons"><button type="button" class="btn secondary" id="qrCurrent">현재 페이지 주소</button><button class="btn primary">QR 생성</button></div></form><p id="qrGenStatus" role="status" class="msg">주소를 입력하면 QR코드를 만들 수 있어요.</p><div id="qrOutput" hidden><div class="qr-paper"><canvas id="qrCanvas" aria-label="생성된 QR코드"></canvas></div><p id="qrGeneratedURL" class="gen-url"></p><div class="gen-buttons"><button type="button" class="btn primary" id="qrExpand">⛶ 크게 보기</button><button type="button" class="btn secondary" id="qrDownload">PNG 저장</button></div></div><p class="foot">QR은 주소를 담습니다. 학생 기기에서 접근 가능한 공개 웹주소를 사용하세요. 로컬에 저장된 학급 데이터는 공유되지 않습니다.</p>`;
content.append(tabs,read,gen);
const style=document.createElement('style');style.textContent=`[hidden]{display:none!important}.qr-tabs{display:flex;gap:5px;background:var(--bg,#eef7fb);padding:5px;border-radius:13px;margin-bottom:12px}.qr-tabs button{flex:1;padding:10px;border-radius:10px;color:var(--muted,#526d7e);background:transparent;font-weight:750}.qr-tabs button[aria-pressed=true]{background:var(--surface,#fff);color:var(--accent,#087eab);box-shadow:0 2px 8px #0001}#qrGenView label{display:block;font-weight:750;margin:8px 0}#qrAddress{width:100%;font:inherit;padding:13px;border:1px solid var(--line,#cbdfe9);border-radius:12px;background:var(--surface,#fff);color:var(--ink,#203b4c)}.gen-buttons{display:flex;gap:8px;margin:12px 0;flex-wrap:wrap}.gen-buttons button{flex:1}.qr-paper{background:#fff;padding:10px;border-radius:16px;text-align:center;border:1px solid #dce3e9;margin-top:12px}.qr-paper canvas{width:min(100%,260px);height:auto;image-rendering:pixelated;display:block;margin:auto}.gen-url{overflow-wrap:anywhere;text-align:center;color:var(--muted,#526d7e);font-size:12px}.qr-projector{position:fixed;inset:0;z-index:2147483646;background:#fff;color:#142033;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:12px;font:16px system-ui,sans-serif}.qr-projector canvas{width:min(85vw,69dvh);height:auto;image-rendering:pixelated}.qr-projector p{max-width:90vw;overflow-wrap:anywhere;text-align:center;margin:0;font-size:clamp(12px,2vw,22px);max-height:8vh;overflow:auto}.qr-projector h2{margin:0;font-size:clamp(18px,3vw,36px)}.qr-projector button{position:absolute;top:12px;right:12px;padding:10px 16px;border-radius:12px;background:#edf2f5;color:#203b4c;font-weight:750}@media print{.qr-projector{display:none!important}}`;root.append(style);
const g=id=>root.getElementById(id);let generated='';
function tab(isGen){read.hidden=isGen;gen.hidden=!isGen;g('qrReadTab').setAttribute('aria-pressed',String(!isGen));g('qrGenTab').setAttribute('aria-pressed',String(isGen));place();if(isGen)g('qrAddress').focus({preventScroll:true});else g('drop').focus({preventScroll:true})}
g('qrReadTab').onclick=()=>tab(false);g('qrGenTab').onclick=()=>tab(true);
function invalidate(){generated='';g('qrOutput').hidden=true;g('qrGenStatus').textContent='QR 생성 버튼을 눌러 주세요.'}g('qrAddress').oninput=invalidate;
g('qrCurrent').onclick=()=>{g('qrAddress').value=location.href;invalidate();if(!/^https?:$/.test(location.protocol))g('qrGenStatus').textContent='로컬 파일 주소는 학생 기기에서 열 수 없습니다. 공개 주소를 입력하세요.'};
function paint(canvas,q){const n=q.getModuleCount(),scale=Math.max(4,Math.floor(1200/(n+8)));canvas.width=canvas.height=(n+8)*scale;const ctx=canvas.getContext('2d');ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.fillStyle='#000';for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(q.isDark(r,c))ctx.fillRect((c+4)*scale,(r+4)*scale,scale,scale)}
g('qrGenForm').onsubmit=e=>{e.preventDefault();invalidate();try{let raw=g('qrAddress').value.trim();if(!raw)throw Error('웹주소를 입력하세요.');if(!/^[a-z][a-z0-9+.-]*:/i.test(raw))raw='https://'+raw;const u=new URL(raw);if(!['https:','http:'].includes(u.protocol)||!u.hostname||u.username||u.password)throw Error('HTTP 또는 HTTPS 웹주소를 입력하세요.');const url=u.href;if(url.length>2300)throw Error('주소가 너무 깁니다. 더 짧은 주소를 이용하세요.');const q=window.ClassroomQR(url);paint(g('qrCanvas'),q);generated=url;g('qrGeneratedURL').textContent=url;g('qrOutput').hidden=false;g('qrGenStatus').textContent='QR 생성 완료 · 학생들에게 보여 주세요.';place()}catch(err){g('qrGenStatus').textContent='생성 실패: '+err.message}};
const projection=document.createElement('div');projection.className='qr-projector';projection.hidden=true;projection.innerHTML='<button type="button">× 닫기 (Esc)</button><h2>카메라로 QR코드를 스캔하세요</h2><canvas aria-label="확대한 QR코드"></canvas><p></p>';root.append(projection);function closeProjection(){projection.hidden=true;host.style.removeProperty('overflow');host.style.removeProperty('max-height');host.style.removeProperty('width');host.style.removeProperty('height');host.style.removeProperty('left');host.style.removeProperty('top');host.style.removeProperty('border-radius');host.style.removeProperty('z-index');place();g('qrExpand').focus({preventScroll:true})}projection.querySelector('button').onclick=closeProjection;
g('qrExpand').onclick=()=>{if(!generated)return;const src=g('qrCanvas'),dst=projection.querySelector('canvas');dst.width=src.width;dst.height=src.height;dst.getContext('2d').drawImage(src,0,0);projection.querySelector('p').textContent=generated;projection.hidden=false;Object.assign(host.style,{overflow:'visible',maxHeight:'none',width:'100vw',height:'100dvh',left:'0px',top:'0px',borderRadius:'0',zIndex:'2147483646'});projection.querySelector('button').focus()};
g('qrDownload').onclick=()=>{if(!generated)return;g('qrCanvas').toBlob(blob=>{if(!blob)return;const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download='classroom-qr.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),1500)},'image/png')};
let pos=null,drag=null;function place(){if(host.hidden||!projection.hidden)return;const w=host.offsetWidth,h=host.offsetHeight;host.style.left=Math.max(8,Math.min(innerWidth-w-8,pos?.x??(innerWidth-w)/2))+'px';host.style.top=Math.max(8,Math.min(innerHeight-h-8,pos?.y??(innerHeight-h)/2))+'px'}function toggle(open){host.hidden=!open;button.setAttribute('aria-expanded',String(open));if(open){place();(read.hidden?g('qrAddress'):g('drop')).focus({preventScroll:true})}else button.focus()}button.onclick=()=>toggle(host.hidden);root.getElementById('qrClose').onclick=()=>toggle(false);root.getElementById('qrCenter').onclick=()=>{pos=null;place()};host.addEventListener('keydown',e=>{if(e.key==='Escape'){e.stopPropagation();if(!projection.hidden)closeProjection();else toggle(false)}});const head=root.querySelector('.qr-head');head.addEventListener('pointerdown',e=>{if(e.button!==0||e.target.closest('button'))return;const r=host.getBoundingClientRect();drag={id:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top};head.setPointerCapture(e.pointerId);e.preventDefault()});head.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;pos={x:e.clientX-drag.dx,y:e.clientY-drag.dy};place()});for(const event of ['pointerup','pointercancel','lostpointercapture'])head.addEventListener(event,e=>{if(drag?.id!==e.pointerId)return;drag=null;const r=host.getBoundingClientRect();pos={x:r.left,y:r.top}});window.addEventListener('resize',place);if(window.ResizeObserver)new ResizeObserver(place).observe(host);

(()=>{'use strict';
  const $=id=>root.getElementById(id);
  const els={drop:$('drop'),file:$('file'),upload:$('upload'),paste:$('paste'),clear:$('clear'),graphic:$('graphic'),previewWrap:$('previewWrap'),preview:$('preview'),dropTitle:$('dropTitle'),spin:$('spin'),progress:$('progress'),status:$('status'),urlText:$('urlText'),message:$('message'),notices:$('notices'),resultActions:$('resultActions'),copy:$('copy'),open:$('open')};
  let latestURL='',latestWarnings=[],task=0,lastObjectUrl=null,decoderPromise=null;
  const showProgress=(value,loading=false)=>{els.progress.textContent=value;els.spin.classList.toggle('visible',loading)};
  function result(kind,label,data,msg,notes=[],link=''){
    els.status.className='status'+(kind?' '+kind:'');els.status.textContent=label;
    els.urlText.textContent=data||'QR코드를 입력하면 여기에 주소가 표시됩니다.';
    els.urlText.classList.toggle('active',!!data);
    els.message.textContent=msg;
    els.notices.replaceChildren();
    for(const note of notes){const div=document.createElement('div');div.className='warning'+(note.kind==='high'?' high':note.kind==='info'?' info':'');div.textContent='⚠ '+note.text;els.notices.append(div);}
    els.notices.classList.toggle('visible',notes.length>0);latestWarnings=notes;
    latestURL=link;els.resultActions.classList.toggle('visible',!!link);
  }
  function safeText(s){return String(s||'').trim();}
  function classify(raw){
    const text=safeText(raw);
    if(!text)return {ok:false,data:'(비어 있는 QR 데이터)',msg:'QR코드에 내용이 없습니다.',notes:[]};
    let candidate=text,assumed=false;
    if(!/^[a-z][\w+.-]*:/i.test(text)&&(/^(www\.)/i.test(text)||/^[a-z0-9-]+(?:\.[a-z0-9-]+)+(?:[\/:?#][^\s]*)?$/i.test(text))){candidate='https://'+text;assumed=true;}
    let url;
    try{url=new URL(candidate)}catch(_e){}
    if(!url||!['http:','https:'].includes(url.protocol)||!url.hostname){
      const blocked=/^[a-z][\w+.-]*:/i.test(text)&&!/^https?:/i.test(text);
      return {ok:false,data:text,msg:blocked?'QR코드를 읽었지만 웹주소가 아닌 형식입니다. 바로 열지 않습니다.':'QR코드는 읽혔지만 정상적인 웹사이트 주소가 아닙니다.',notes:[{text:blocked?'전화·문자·앱 실행 등 다른 동작을 지시하는 QR일 수 있습니다.':'웹주소 대신 텍스트·Wi-Fi 정보 등 다른 QR 데이터일 수 있습니다.',kind:'info'}]};
    }
    const host=url.hostname.toLowerCase();
    const notes=[];
    if(assumed)notes.push({text:'프로토콜이 없어 https://를 임시로 붙여 해석했습니다.',kind:'info'});
    if(url.protocol==='http:')notes.push({text:'HTTPS 암호화 연결이 아닌 HTTP 주소입니다.',kind:'high'});
    if(url.username||url.password)notes.push({text:'주소에 @ 표기 또는 사용자 정보가 있어 실제 도메인을 착각하기 쉽습니다.',kind:'high'});
    if(host.includes('xn--'))notes.push({text:'국제화 도메인(Punycode)이 사용되었습니다. 비슷한 철자의 사칭 주소인지 확인하세요.'});
    if(/^(?:\d{1,3}\.){3}\d{1,3}$/.test(host)||host.startsWith('[')||host==='localhost'||host.endsWith('.local'))notes.push({text:'일반적인 공개 웹사이트 도메인 대신 IP 또는 로컬 주소를 사용합니다.'});
    const shortHosts=new Set(['bit.ly','tinyurl.com','t.co','goo.gl','is.gd','cutt.ly','shorturl.at','rebrand.ly','tiny.cc','url.kr','han.gl','naver.me','ow.ly','buff.ly']);
    if(shortHosts.has(host))notes.push({text:'단축 URL이라 최종 연결되는 주소를 바로 확인하기 어렵습니다.'});
    if(host.split('.').length>=5)notes.push({text:'하위 도메인이 여러 단계입니다. 주소의 실제 소유 도메인을 확인하세요.'});
    if(/[\u200b-\u200f\u202a-\u202e\u2066-\u2069]/.test(text))notes.push({text:'보이지 않거나 글자 방향을 바꾸는 특수문자가 포함되어 있습니다.',kind:'high'});
    for(const key of ['redirect','redirect_url','url','next','target','return']){
      const val=url.searchParams.get(key);
      if(val&&/^https?:\/\//i.test(val)){notes.push({text:'주소 안에 다른 웹주소로 이동하는 매개변수가 포함되어 있습니다.'});break;}
    }
    const severe=notes.some(n=>n.kind==='high');
    return {ok:true,data:url.href,link:url.href,notes,kind:severe?'error':notes.length?'warn':'good',label:severe?'주의 신호 발견':notes.length?'확인 필요':'주소 추출 성공',msg:severe?'주의해야 할 주소 특징이 발견되었습니다. 연결하기 전에 출처와 도메인을 확인하세요.':notes.length?'QR코드를 읽었습니다. 아래 주의 사항을 확인한 뒤 주소를 여세요.':'QR코드에서 주소를 추출했습니다. 눈에 띄는 형식상 주의 신호는 없지만 사이트의 안전을 보증하지 않습니다.'};
  }
  function getImage(items,files){
    if(items)for(const item of items){if(item.kind==='file'&&item.type.startsWith('image/')){const f=item.getAsFile();if(f)return f}}
    if(files)for(const f of files)if(f.type.startsWith('image/'))return f;
    return null;
  }
  async function drawImage(file){
    const image=await new Promise((resolve,reject)=>{
      const img=new Image();const temporary=URL.createObjectURL(file);
      img.onload=()=>{URL.revokeObjectURL(temporary);resolve(img)};
      img.onerror=()=>{URL.revokeObjectURL(temporary);reject(new Error('이미지 파일을 불러오지 못했습니다.'))};
      img.src=temporary;
    });
    const canvas=document.createElement('canvas');
    const scale=Math.min(1,2000/Math.max(image.naturalWidth,image.naturalHeight));
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    if(!ctx)throw new Error('이미지 분석용 화면을 만들 수 없습니다.');
    ctx.drawImage(image,0,0,canvas.width,canvas.height);return {canvas,ctx};
  }
  function loadScript(src,timeoutMs=7000){
    return new Promise((resolve,reject)=>{
      const script=document.createElement('script');let settled=false;
      const finish=(ok)=>{if(settled)return;settled=true;clearTimeout(timer);if(!ok)script.remove();ok?resolve():reject(new Error('라이브러리 불러오기 실패'))};
      const timer=setTimeout(()=>finish(false),timeoutMs);
      script.async=true;script.src=src;script.onload=()=>finish(typeof window.jsQR==='function');script.onerror=()=>finish(false);
      document.head.appendChild(script);
    });
  }
  async function getJSQR(){
    if(typeof window.jsQR==='function')return true;
    if(!decoderPromise)decoderPromise=(async()=>{
      for(const src of ['https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js','https://unpkg.com/jsqr@1.4.0/dist/jsQR.js']){
        try{await loadScript(src);return true;}catch(_e){}
      }
      return false;
    })();
    const loaded=await decoderPromise;if(!loaded)decoderPromise=null;return loaded;
  }
  async function decode(canvas,ctx){
    let nativeSupported=false;
    if(typeof window.BarcodeDetector==='function'){
      try{const det=new BarcodeDetector({formats:['qr_code']});nativeSupported=true;const codes=await det.detect(canvas);if(codes.length&&codes[0].rawValue)return {data:codes[0].rawValue,available:true};}catch(_e){}
    }
    if(await getJSQR()){
      const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
      const code=window.jsQR(pixels.data,pixels.width,pixels.height,{inversionAttempts:'attemptBoth'});
      return {data:code?.data||'',available:true};
    }
    return {data:'',available:nativeSupported};
  }
  async function process(file){
    if(!file||!file.type.startsWith('image/')){
      showProgress('이미지 파일만 사용할 수 있습니다.');result('error','파일 형식 오류','', 'PNG, JPG, WEBP 등의 이미지를 선택하세요.');return;
    }
    if(file.size>30*1024*1024){showProgress('파일 크기가 너무 큽니다.');result('error','파일 크기 초과','','30MB 이하 이미지를 이용해 주세요.');return;}
    const id=++task;
    result('','분석 중','','QR코드 이미지를 살펴보고 있습니다.');showProgress('QR코드를 인식하고 있습니다…',true);
    if(lastObjectUrl)URL.revokeObjectURL(lastObjectUrl);
    lastObjectUrl=URL.createObjectURL(file);els.preview.src=lastObjectUrl;
    els.previewWrap.classList.add('visible');els.graphic.style.display='none';els.dropTitle.textContent='다른 QR 이미지로 다시 검사할 수 있어요';els.clear.style.display='inline-flex';
    try{
      const {canvas,ctx}=await drawImage(file);
      const info=await decode(canvas,ctx);if(id!==task)return;
      if(!info.available){
        showProgress('QR 해독 기능을 불러오지 못했습니다.');
        result('error','인식 기능 오류','','현재 브라우저에서 QR 읽기를 지원하지 않거나 라이브러리를 불러오지 못했습니다. 인터넷 연결을 확인하고 다시 시도해 주세요.',[{text:'브라우저에 내장된 QR 리더가 없는 경우 최초 분석에 인터넷 연결이 필요할 수 있습니다.',kind:'info'}]);return;
      }
      if(!info.data){showProgress('QR코드를 찾지 못했습니다.');result('error','QR 인식 실패','','QR 그림이 흐리거나 잘렸거나 실제 QR코드가 아닐 수 있습니다. 더 선명한 이미지를 이용해 주세요.',[{text:'인식 실패만으로 QR이 가짜라고 단정할 수 없습니다. 원본을 확인하세요.',kind:'info'}]);return;}
      const val=classify(info.data);
      if(!val.ok){showProgress('QR코드를 읽었지만 일반 웹주소가 아닙니다.');result('warn','웹주소 아님',val.data,val.msg,val.notes);return;}
      showProgress(val.notes.length?'QR코드를 읽었습니다. 주의 신호를 확인하세요.':'QR코드 인식과 주소 추출이 완료되었습니다.');
      result(val.kind,val.label,val.data,val.msg,val.notes,val.link);
    }catch(err){if(id!==task)return;showProgress('이미지 처리에 실패했습니다.');result('error','분석 오류','',err.message||'이미지를 읽는 중 문제가 생겼습니다.');}
    finally{if(id===task)els.spin.classList.remove('visible')}
  }
  els.upload.addEventListener('click',()=>els.file.click());
  els.file.addEventListener('change',()=>{if(els.file.files[0])process(els.file.files[0]);els.file.value=''});
  els.drop.addEventListener('click',e=>{if(!e.target.closest('button'))els.file.click()});
  els.drop.addEventListener('keydown',e=>{if(e.target===els.drop&&(e.key==='Enter'||e.key===' ')){e.preventDefault();els.file.click()}});
  ['dragenter','dragover'].forEach(type=>els.drop.addEventListener(type,e=>{e.preventDefault();e.stopPropagation();els.drop.classList.add('dragging')}));
  ['dragleave','drop'].forEach(type=>els.drop.addEventListener(type,e=>{e.preventDefault();e.stopPropagation();els.drop.classList.remove('dragging')}));
  els.drop.addEventListener('drop',e=>{const img=getImage(e.dataTransfer?.items,e.dataTransfer?.files);if(img)process(img);else showProgress('드롭한 항목에서 이미지 파일을 찾지 못했습니다.')});
  document.addEventListener('paste',e=>{if(host.hidden||read.hidden||e.defaultPrevented)return;const img=getImage(e.clipboardData?.items,e.clipboardData?.files);if(img){e.preventDefault();process(img)}});
  els.paste.addEventListener('click',async()=>{
    if(!navigator.clipboard?.read){showProgress('브라우저에서 직접 붙여넣기를 제한합니다. Ctrl + V / ⌘ + V를 사용하세요.');return;}
    try{const items=await navigator.clipboard.read();for(const item of items){const type=item.types.find(t=>t.startsWith('image/'));if(type){const blob=await item.getType(type);process(new File([blob],'clipboard-image',{type}));return}}
      showProgress('클립보드에서 이미지가 발견되지 않았습니다.');
    }catch(_e){showProgress('클립보드 접근이 제한되었습니다. Ctrl + V / ⌘ + V를 이용해 주세요.')}
  });
  els.clear.addEventListener('click',()=>{
    ++task;els.preview.removeAttribute('src');els.previewWrap.classList.remove('visible');els.graphic.style.display='grid';els.dropTitle.textContent='여기에 QR 이미지를 놓아주세요';els.clear.style.display='none';
    if(lastObjectUrl){URL.revokeObjectURL(lastObjectUrl);lastObjectUrl=null;}
    showProgress('🔎 QR 이미지를 입력하면 자동으로 분석합니다.');result('','입력 대기','', '주소가 자동으로 열리지 않으므로 먼저 확인할 수 있습니다.');
  });
  els.copy.addEventListener('click',async()=>{
    if(!latestURL)return;
    try{await navigator.clipboard.writeText(latestURL)}catch(_e){
      const t=document.createElement('textarea');t.value=latestURL;t.style.position='fixed';t.style.left='-9999px';document.body.appendChild(t);t.select();const ok=document.execCommand('copy');t.remove();if(!ok){showProgress('자동 복사가 지원되지 않습니다. 표시된 주소를 선택해 복사하세요.');return;}
    }
    els.copy.textContent='✓ 복사 완료';setTimeout(()=>{els.copy.textContent='⧉ 주소 복사'},1600);
  });
  els.open.addEventListener('click',()=>{
    if(!latestURL)return;
    if(latestWarnings.length&&!window.confirm('주소에 주의·확인 항목이 있습니다.\n\n'+latestURL+'\n\n정말 이 주소를 열까요?'))return;
    const url=new URL(latestURL);if(url.protocol!=='http:'&&url.protocol!=='https:')return;
    const a=document.createElement('a');a.href=url.href;a.target='_blank';a.rel='noopener noreferrer';a.style.display='none';document.body.appendChild(a);a.click();a.remove();
  });
})();

}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();