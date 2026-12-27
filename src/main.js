import * as THREE from 'three';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const app=document.getElementById('app');
app.innerHTML=`<style>
*{box-sizing:border-box}html,body,#app{margin:0;width:100%;height:100%;overflow:hidden;background:#09070d;font-family:Bahnschrift,"DIN Alternate","Arial Narrow",Inter,Arial,sans-serif;color:#eee8f8}canvas{display:block}
#hud{position:absolute;inset:0;pointer-events:none;text-shadow:0 1px 4px rgba(0,0,0,.85)}
.top{position:absolute;left:24px;right:24px;top:18px;display:flex;justify-content:space-between;align-items:flex-start}.brand{font-weight:800;letter-spacing:4px;font-size:13px;color:#ddd4ef}.brand b{color:#b99ae8}.mission{font-size:11px;letter-spacing:2.5px;text-align:right;color:#bfb2d6}.score{font-size:24px;font-weight:900;color:#d0b2ff;letter-spacing:1px}
#exitMenu{position:absolute;left:24px;top:58px;pointer-events:auto;border:1px solid rgba(194,174,232,.48);background:linear-gradient(135deg,rgba(42,32,64,.92),rgba(18,13,31,.92));color:#eee8f8;font-family:inherit;font-size:11px;font-weight:900;letter-spacing:1.4px;padding:9px 12px;cursor:pointer;box-shadow:0 4px 14px rgba(12,7,25,.55)}#exitMenu:hover{border-color:#d6baff;color:#dac7ff}
.bottom{position:absolute;left:24px;bottom:24px;width:310px}.healthLabel{display:flex;justify-content:space-between;font-size:10px;letter-spacing:2.5px;margin-bottom:7px;color:#d3c9e7}.bar{height:8px;background:rgba(17,12,29,.78);border:1px solid rgba(193,176,224,.36);overflow:hidden}.fill{height:100%;width:100%;background:linear-gradient(90deg,#7652a8,#b89ade,#ddd0f7);box-shadow:0 0 12px rgba(187,145,238,.58);transition:width .15s}.ammo{margin-top:12px;font-size:28px;font-weight:900;letter-spacing:1px}.ammo span{font-size:11px;color:#aaa0bd;font-weight:600}
.weapons{position:absolute;right:24px;bottom:24px;display:flex;gap:8px}.weapon{border:1px solid rgba(188,169,219,.34);background:linear-gradient(135deg,rgba(43,32,65,.88),rgba(15,12,25,.88));padding:9px 12px;font-size:11px;letter-spacing:1.2px;color:#c0b4d3}.weapon.active{border-color:#c69dff;color:#dfcaff;box-shadow:inset 0 0 14px rgba(174,122,228,.24),0 0 8px rgba(173,126,226,.12)}
#previewAvatar{width:min(320px,70vw);height:220px;margin:8px auto 6px;border:1px solid rgba(194,174,232,.34);border-radius:12px;overflow:hidden;background:radial-gradient(circle at 50% 42%,rgba(139,105,177,.52),rgba(24,16,41,.92) 72%);box-shadow:inset 0 0 28px rgba(9,5,18,.7),0 10px 24px rgba(8,5,16,.38);cursor:grab;touch-action:none;user-select:none}#previewAvatar.dragging{cursor:grabbing}#previewAvatar canvas{width:100%!important;height:100%!important}
#panel{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 38%,rgba(91,64,125,.58),rgba(24,16,41,.78) 48%,rgba(7,5,14,.96) 78%);backdrop-filter:blur(3px)}.modeChoice.active,.charChoice.active,.characterCategory.active{outline:3px solid #dfc6ff;filter:brightness(1.12)}#avatarSelect{display:none}.panelBack{background:transparent!important;border:0!important;box-shadow:none!important;color:#cfc3df!important;padding:8px!important;letter-spacing:1.5px!important}.card{text-align:center;max-width:590px;padding:32px}.eyebrow{color:#c7a8ed;font-size:11px;letter-spacing:4px}.card h1{font-size:58px;line-height:.92;margin:16px 0;letter-spacing:-2px;font-weight:900;color:#f1eaff;text-shadow:0 6px 24px rgba(22,10,42,.85)}.card p{color:#cfc4df;line-height:1.6;font-size:17px}.card button{pointer-events:auto;margin-top:18px;border:1px solid #d6baff;background:linear-gradient(180deg,#bd9ae9,#8060aa);color:#120c1d;font-weight:900;letter-spacing:2.5px;padding:15px 30px;cursor:pointer;box-shadow:0 6px 20px rgba(12,7,25,.55)}.card button:hover{filter:brightness(1.12)}.controls{margin-top:20px;font-size:10px;color:#aaa0bd;letter-spacing:1.2px;line-height:1.8}
.wave{position:absolute;top:86px;width:100%;text-align:center;font-weight:900;letter-spacing:4px;font-size:13px;color:#d5baff;text-shadow:0 2px 8px rgba(0,0,0,.8)}#damage{position:absolute;inset:0;border:0 solid rgba(190,42,30,.85);pointer-events:none;transition:border-width .12s}
#touch{display:none}.playerControls{position:absolute;pointer-events:none}.stick,.touchBtn{position:absolute;border-radius:50%;touch-action:none;pointer-events:auto;user-select:none;-webkit-user-select:none}.stick{width:112px;height:112px;bottom:max(26px,env(safe-area-inset-bottom));border:1px solid rgba(201,181,236,.5);background:radial-gradient(circle,rgba(68,48,94,.48),rgba(18,13,31,.66));backdrop-filter:blur(2px)}.stick:after{content:'';position:absolute;width:46px;height:46px;border-radius:50%;left:50%;top:50%;margin:-23px 0 0 -23px;transform:translate(var(--knob-x,0px),var(--knob-y,0px));background:radial-gradient(circle at 35% 30%,#decaff,#9472bd);border:1px solid rgba(237,225,255,.72);box-shadow:0 2px 10px rgba(0,0,0,.55)}
.touchBtn{border:1px solid rgba(190,162,230,.68);background:linear-gradient(135deg,rgba(52,38,76,.92),rgba(19,14,31,.92));color:#dbc5fa;text-align:center;font-weight:900;font-family:inherit;box-shadow:0 2px 10px rgba(0,0,0,.4)}.reload,.bomb,.change{width:44px;height:44px;bottom:max(144px,calc(env(safe-area-inset-bottom) + 144px));padding:0;display:flex;align-items:center;justify-content:center;flex-direction:column;line-height:1.05;font-size:8px}.reload{right:max(6px,calc(env(safe-area-inset-right) + 6px));border-color:rgba(210,196,230,.58);color:#e6def4}.bomb{right:max(54px,calc(env(safe-area-inset-right) + 54px));border-color:rgba(196,151,224,.78);color:#edcef8}.change{right:max(102px,calc(env(safe-area-inset-right) + 102px));border-color:rgba(153,123,205,.78);color:#cbb8ed}.bomb b,.change b{font-size:7.5px;letter-spacing:.2px}.bomb span,.change span{font-size:9.5px;color:#fff;margin-top:2px}.bomb.cooling,.change.cooling{opacity:.6;border-color:#81709a;color:#bfb0cc;background:#15111ff0}.bomb.empty{opacity:.45}.touchBtn:active{transform:scale(.94)}
@media(max-width:700px),(pointer:coarse){.card h1{font-size:40px}.bottom{left:14px;bottom:156px;width:210px}.top{left:14px;right:14px}.weapons{display:none}.brand{font-size:11px}.mission{display:block}.weapon{padding:8px}.controls{display:none}#touch{display:block}.ammo{font-size:20px}.score{font-size:18px}.card{padding:22px}.card p{font-size:14px}.bottom{padding-bottom:env(safe-area-inset-bottom)}}
@media(max-height:500px){.card h1{font-size:34px}.card p{margin:8px}.bottom{bottom:130px}.stick{width:94px;height:94px}.stick:after{width:38px;height:38px;margin:-19px 0 0 -19px}.reload,.bomb,.change{bottom:max(126px,calc(env(safe-area-inset-bottom) + 126px))}}
</style><div id="hud"><button type="button" id="exitMenu">ESCI</button><div class="top"><div class="brand"><b>IL MIO PROD È</b> GHEY</div><div class="mission">ONDATA <span id="waveNum">1</span> / 3<br><span class="score" id="score">000000</span></div></div><div class="wave" id="waveText">SETTORE SICURO</div><div class="bottom"><div class="healthLabel"><span>SALUTE</span><span id="hpText">100</span></div><div class="bar"><div class="fill" id="hpFill"></div></div><div class="ammo" id="ammo">30 <span>/ 180</span></div></div><div class="weapons"><div class="weapon active" id="w1">01 CARABINA</div><div class="weapon" id="w2">02 ROTAIA</div><div class="weapon" id="w3" style="display:none">03 TRIADE</div></div><div id="touch"><div class="playerControls" id="p1Controls"><div class="stick" id="moveStick" style="left:20px"></div><div class="stick" id="aimStick" style="right:20px"></div><div class="touchBtn reload" id="mobileReload">RIC.</div><div class="touchBtn change" id="mobileChange"><b>CAMBIA</b><span id="changeTimer">PRONTO</span></div><div class="touchBtn bomb" id="mobileBomb"><b id="actionLabel">BOMBA</b><span id="bombTimer">PRONTO</span></div></div><div class="playerControls" id="p2Controls" style="display:none"><div class="stick" id="moveStick2" style="left:20px"></div><div class="stick" id="aimStick2" style="right:20px"></div><div class="touchBtn reload" id="mobileReload2">RIC.</div><div class="touchBtn change" id="mobileChange2"><b>CAMBIA</b><span id="changeTimer2">PRONTO</span></div><div class="touchBtn bomb" id="mobileBomb2"><b>AZIONE</b><span id="bombTimer2">PRONTO</span></div></div></div><div id="damage"></div></div><div id="panel"><div class="card"><div class="eyebrow">MI COLO</div><h1>il mio prod<br>è ghey</h1><p id="panelSubtitle">scegli la modalità di gioco</p>
<div id="modeSelect"><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" class="modeChoice" data-mode="singleplayer">SINGLEPLAYER</button><button type="button" class="modeChoice" data-mode="offline">MULTIPLAYER OFFLINE</button><button type="button" id="openControls">COMANDI</button><button type="button" id="openOptions">OPZIONI</button></div></div>
<div id="avatarSelect" style="display:none"><div id="playerChoiceLabel" style="margin-bottom:8px;color:#c7a8ed;letter-spacing:2px"></div><div style="display:flex;gap:8px;justify-content:center;margin-top:8px"><button type="button" class="characterCategory active" data-category="unemployed">UNEMPLOYED</button><button type="button" class="characterCategory" data-category="prod">PROD</button><button type="button" class="characterCategory" data-category="animals">ANIMALI</button></div><div id="characterResults" style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;margin-top:12px"></div><button id="modeBack" class="panelBack" type="button">← MODALITÀ</button></div>
<div id="charPreview" style="display:none"><h2 id="previewName" style="margin:14px 0 8px;font-size:24px;color:#dfcaff"></h2><div id="previewAvatar" aria-label="Anteprima dell'avatar"></div><p id="previewText" style="max-width:520px;margin:0 auto;font-size:15px"></p><div style="display:flex;gap:8px;justify-content:center"><button type="button" id="confirmChar">SCEGLI</button><button type="button" id="previewBack" class="panelBack">← INDIETRO</button></div></div>
<div id="controlsSelect" style="display:none"><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button type="button" id="phoneControls">TELEFONO</button><button type="button" id="pcControls">PC</button></div><button type="button" id="controlsBack" class="panelBack">← TORNA INDIETRO</button></div>
<div id="controlsInfo" style="display:none"><p id="controlsText"></p><button type="button" id="controlsInfoBack" class="panelBack">← TORNA INDIETRO</button></div>
<div id="optionsSelect" style="display:none"><div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0"><label for="musicVolume">MUSICA</label><input id="musicVolume" type="range" min="0" max="100" step="1" aria-label="Volume musica" style="width:min(220px,45vw);accent-color:#bd9ae9"><output id="musicVolumeValue" for="musicVolume" style="min-width:42px;text-align:right">100%</output></div><div style="display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0"><label for="soundVolume">SUONI</label><input id="soundVolume" type="range" min="0" max="100" step="1" aria-label="Volume effetti sonori" style="width:min(220px,45vw);accent-color:#bd9ae9"><output id="soundVolumeValue" for="soundVolume" style="min-width:42px;text-align:right">100%</output></div><button type="button" id="optionsBack" class="panelBack">← TORNA INDIETRO</button></div>
</div></div>`;

const isTouchLayout=()=>matchMedia('(pointer:coarse)').matches||innerWidth<=700;
const coarse=matchMedia('(pointer:coarse)').matches;
function probeGPU(){try{const c=document.createElement('canvas');const g=c.getContext('webgl2')||c.getContext('webgl');const e=g?.getExtension('WEBGL_debug_renderer_info');const n=String(e?g.getParameter(e.UNMASKED_RENDERER_WEBGL):'');g?.getExtension('WEBGL_lose_context')?.loseContext();return n;}catch{return '';}}
const gpuName=probeGPU();
const softwareGL=/swiftshader|llvmpipe|software|basic render/i.test(gpuName);
let webglAvailable=true;
function createRenderer(options={}){
  try{return new THREE.WebGLRenderer(options);}
  catch(error){
    webglAvailable=false;
    console.warn('WebGL non disponibile: interfaccia e menu restano utilizzabili, ma la scena 3D non verrà renderizzata.',error);
    const canvas=document.createElement('canvas');
    canvas.setAttribute('aria-hidden','true');
    canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;background:radial-gradient(ellipse at 50% 45%,#34433b,#151b22 72%,#09070d)';
    return {
      domElement:canvas,
      capabilities:{getMaxAnisotropy:()=>1},
      shadowMap:{enabled:false,type:null},
      setPixelRatio(){},
      setSize(width,height,updateStyle=true){canvas.width=Math.max(1,Math.floor(width));canvas.height=Math.max(1,Math.floor(height));if(updateStyle){canvas.style.width=`${width}px`;canvas.style.height=`${height}px`;}},
      setViewport(){},setScissor(){},setScissorTest(){},render(){}
    };
  }
}
const renderer=createRenderer({antialias:!softwareGL,powerPreference:'high-performance'});
renderer.setPixelRatio(softwareGL?.62:Math.min(window.devicePixelRatio||1,coarse?1.75:2));
renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=!softwareGL;
renderer.shadowMap.type=THREE.PCFShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure=1.06;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.domElement.style.touchAction='none';
app.prepend(renderer.domElement);
const maxAniso=Math.min(8,renderer.capabilities.getMaxAnisotropy());

let _seed=0x9e3779b9;
function rnd(){_seed=(Math.imul(_seed,1664525)+1013904223)>>>0;return _seed/4294967296;}
function makeCanvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);return c;}
function addGrain(ctx,w,h,amount=18){const img=ctx.getImageData(0,0,w,h),d=img.data;for(let i=0;i<d.length;i+=4){const n=(rnd()-.5)*amount;d[i]=Math.max(0,Math.min(255,d[i]+n));d[i+1]=Math.max(0,Math.min(255,d[i+1]+n));d[i+2]=Math.max(0,Math.min(255,d[i+2]+n));}ctx.putImageData(img,0,0);}
function drawWrapped(ctx,w,h,x,y,fn,pad=0){for(const ox of [-w,0,w])for(const oy of [-h,0,h]){const px=x+ox,py=y+oy;if(px<-pad||px>w+pad||py<-pad||py>h+pad)continue;ctx.save();ctx.translate(px,py);fn(ctx);ctx.restore();}}
function texFrom(canvas,{repeat=[1,1],srgb=true}={}){const t=new THREE.CanvasTexture(canvas);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(repeat[0],repeat[1]);t.anisotropy=maxAniso;if(srgb)t.colorSpace=THREE.SRGBColorSpace;return t;}

function makeSkyTexture(){
  const c=makeCanvas(1024,512,(ctx,w,h)=>{
    const g=ctx.createLinearGradient(0,0,0,h);
    g.addColorStop(0,'#17132f');g.addColorStop(.36,'#51406d');g.addColorStop(.54,'#9a7bb1');g.addColorStop(.62,'#c39ac8');g.addColorStop(.76,'#685778');g.addColorStop(1,'#372d48');
    ctx.fillStyle=g;ctx.fillRect(0,0,w,h);
    const sx=w*.84,sy=h*.42,sg=ctx.createRadialGradient(sx,sy,0,sx,sy,w*.28);
    sg.addColorStop(0,'rgba(255,218,155,.95)');sg.addColorStop(.07,'rgba(255,184,106,.68)');sg.addColorStop(.36,'rgba(230,140,80,.18)');sg.addColorStop(1,'rgba(230,140,80,0)');
    ctx.fillStyle=sg;ctx.fillRect(0,0,w,h);
    for(let i=0;i<46;i++){
      const x=rnd()*w,y=h*(.12+rnd()*.4),rw=90+rnd()*260,rh=12+rnd()*42,light=i%4===0;
      for(const ox of [-w,0,w]){
        const cg=ctx.createRadialGradient(x+ox,y,0,x+ox,y,rw);
        cg.addColorStop(0,light?'rgba(226,184,144,.14)':'rgba(24,29,37,.24)');cg.addColorStop(1,'rgba(0,0,0,0)');
        ctx.save();ctx.translate(x+ox,y);ctx.scale(1,rh/rw);ctx.translate(-(x+ox),-y);ctx.fillStyle=cg;ctx.fillRect(x+ox-rw,y-rw,rw*2,rw*2);ctx.restore();
      }
    }
    const hz=ctx.createLinearGradient(0,h*.46,0,h*.7);hz.addColorStop(0,'rgba(212,166,118,0)');hz.addColorStop(.5,'rgba(212,166,118,.3)');hz.addColorStop(1,'rgba(90,74,60,0)');ctx.fillStyle=hz;ctx.fillRect(0,h*.46,w,h*.24);
    addGrain(ctx,w,h,8);
  });
  const t=new THREE.CanvasTexture(c);t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;return t;
}

const scene=new THREE.Scene();
scene.fog=new THREE.Fog(0x75658f,26,82);
const skyTex=makeSkyTexture();
scene.background=skyTex;
const pmrem=new THREE.PMREMGenerator(renderer);
if(!softwareGL){
  const envRT=pmrem.fromEquirectangular(skyTex);
  scene.environment=envRT.texture;
  scene.environmentIntensity=.55;
}
pmrem.dispose();

const camera=new THREE.PerspectiveCamera(56,innerWidth/innerHeight,.1,180);

const hemi=new THREE.HemisphereLight(0xb4a8d8,0x352b48,softwareGL?1.55:.9);scene.add(hemi);
const sun=new THREE.DirectionalLight(0xd1b3ff,3.3);
sun.position.set(-16,15,-9);sun.target.position.set(0,0,0);scene.add(sun.target);
sun.castShadow=!softwareGL;
const shadowRes=1024;
sun.shadow.mapSize.set(shadowRes,shadowRes);
sun.shadow.camera.left=-15;sun.shadow.camera.right=15;sun.shadow.camera.top=15;sun.shadow.camera.bottom=-15;
sun.shadow.camera.near=2;sun.shadow.camera.far=58;
sun.shadow.bias=-.0005;sun.shadow.normalBias=.04;
scene.add(sun);
const fxLight=new THREE.PointLight(0xffa040,0,30,2);fxLight.position.set(0,2,0);scene.add(fxLight);

const asphaltCanvas=makeCanvas(512,512,(ctx,W,H)=>{
  ctx.fillStyle='#3a3748';ctx.fillRect(0,0,W,H);
  for(let i=0;i<48;i++){
    const x=rnd()*W,y=rnd()*H,r=30+rnd()*95,light=i%2===0;
    const g=ctx.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,light?'rgba(137,126,164,.11)':'rgba(10,10,9,.16)');g.addColorStop(1,'rgba(0,0,0,0)');
    drawWrapped(ctx,W,H,x,y,c=>{c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();},r+10);
  }
  for(let i=0;i<2600;i++){
    const x=rnd()*W,y=rnd()*H,r=.5+rnd()*1.4,light=rnd()>.55;
    ctx.fillStyle=light?'rgba(170,158,138,'+(.05+rnd()*.16)+')':'rgba(8,8,8,'+(.08+rnd()*.2)+')';
    ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  }
  addGrain(ctx,W,H,24);
  for(let i=0;i<18;i++){
    const x0=rnd()*W,y0=rnd()*H,a0=rnd()*6.28,len=50+rnd()*160,width=.8+rnd()*1.4,pts=[[0,0]];let x=0,y=0,a=a0;
    for(let s=0;s<len;s+=9){a+=(rnd()-.5)*1;x+=Math.cos(a)*9;y+=Math.sin(a)*9;pts.push([x,y]);}
    drawWrapped(ctx,W,H,x0,y0,c=>{
      c.beginPath();c.moveTo(pts[0][0],pts[0][1]);for(let k=1;k<pts.length;k++)c.lineTo(pts[k][0],pts[k][1]);
      c.strokeStyle='rgba(12,11,10,.6)';c.lineWidth=width;c.stroke();c.strokeStyle='rgba(168,158,140,.12)';c.lineWidth=.6;c.stroke();
    },len);
  }
  for(let i=0;i<6;i++){
    const x=rnd()*W,y=rnd()*H,rw=10+rnd()*40,rh=30+rnd()*90,m=Math.max(rw,rh),g=ctx.createRadialGradient(0,0,0,0,0,m);
    g.addColorStop(0,'rgba(8,8,8,.22)');g.addColorStop(1,'rgba(8,8,8,0)');
    drawWrapped(ctx,W,H,x,y,c=>{c.save();c.scale(rw/m,rh/m);c.fillStyle=g;c.beginPath();c.arc(0,0,m,0,7);c.fill();c.restore();},m+10);
  }
});
const concreteCanvas=makeCanvas(512,512,(ctx,W,H)=>{
  ctx.fillStyle='#77708a';ctx.fillRect(0,0,W,H);
  for(let i=0;i<35;i++){
    const x=rnd()*W,y=rnd()*H,r=40+rnd()*120,g=ctx.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,i%2?'rgba(50,47,41,.09)':'rgba(205,196,178,.07)');g.addColorStop(1,'rgba(0,0,0,0)');
    drawWrapped(ctx,W,H,x,y,c=>{c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();},r+10);
  }
  addGrain(ctx,W,H,17);
  for(const yy of [0,256]){ctx.fillStyle='rgba(26,24,21,.45)';ctx.fillRect(0,yy-2,W,4);ctx.fillStyle='rgba(230,222,205,.18)';ctx.fillRect(0,yy+2,W,2);}
  for(const xx of [0,256]){ctx.fillStyle='rgba(26,24,21,.38)';ctx.fillRect(xx-2,0,4,H);ctx.fillStyle='rgba(230,222,205,.14)';ctx.fillRect(xx+2,0,2,H);}
  for(const x of [64,192,320,448])for(const y of [64,192,320,448]){
    ctx.fillStyle='rgba(222,214,196,.28)';ctx.beginPath();ctx.arc(x,y,8,0,7);ctx.fill();
    ctx.fillStyle='rgba(30,27,23,.65)';ctx.beginPath();ctx.arc(x,y,4.5,0,7);ctx.fill();
  }
  for(let i=0;i<26;i++){
    const x=rnd()*W,y=i%3===0?256:0,len=40+rnd()*160,ww=3+rnd()*16,g=ctx.createLinearGradient(0,y,0,y+len);
    g.addColorStop(0,'rgba(42,38,32,.22)');g.addColorStop(1,'rgba(42,38,32,0)');
    drawWrapped(ctx,W,H,x,y,c=>{c.fillStyle=g;c.fillRect(-ww/2,0,ww,len);},ww+10);
  }
  const gg=ctx.createLinearGradient(0,H-150,0,H);gg.addColorStop(0,'rgba(48,42,33,0)');gg.addColorStop(1,'rgba(48,42,33,.25)');ctx.fillStyle=gg;ctx.fillRect(0,H-150,W,150);
  for(let i=0;i<12;i++){
    const x=rnd()*W,y=rnd()*H,r=2+rnd()*8;
    ctx.fillStyle='rgba(35,32,27,.5)';ctx.beginPath();ctx.arc(x,y,r*(.6+rnd()),0,7);ctx.fill();
    ctx.fillStyle='rgba(218,210,192,.25)';ctx.beginPath();ctx.arc(x-r*.4,y-r*.4,r*.5,0,7);ctx.fill();
  }
  for(let i=0;i<7;i++){
    let x=rnd()*W,y=rnd()*H,a=rnd()*6.28;ctx.beginPath();ctx.moveTo(x,y);
    for(let s=0;s<6;s++){a+=(rnd()-.5)*1.1;x+=Math.cos(a)*10;y+=Math.sin(a)*10;ctx.lineTo(x,y);}
    ctx.strokeStyle='rgba(25,23,20,.5)';ctx.lineWidth=1+rnd();ctx.stroke();
  }
  ctx.save();ctx.globalAlpha=.22;ctx.fillStyle='#efe7d6';ctx.font='900 44px Arial';ctx.textAlign='center';ctx.fillText('B-04',W*.5,H*.5+16);ctx.restore();
});
const woodCanvas=makeCanvas(256,256,(ctx,W,H)=>{
  ctx.fillStyle='#80613d';ctx.fillRect(0,0,W,H);
  for(let p=0;p<4;p++){
    const y=p*64,g=ctx.createLinearGradient(0,y,0,y+64);
    g.addColorStop(0,'rgba(255,220,170,.12)');g.addColorStop(.5,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.15)');ctx.fillStyle=g;ctx.fillRect(0,y,W,64);
    ctx.fillStyle='rgba(28,18,10,.55)';ctx.fillRect(0,y,W,2);ctx.fillStyle='rgba(235,205,160,.14)';ctx.fillRect(0,y+2,W,1);
    for(let i=0;i<24;i++){
      const yy=y+6+rnd()*52;ctx.beginPath();ctx.moveTo(0,yy);for(let x=0;x<=W;x+=16)ctx.lineTo(x,yy+Math.sin(x*.06+rnd()*6)*2);
      ctx.strokeStyle=rnd()>.5?'rgba(50,32,16,.16)':'rgba(230,195,145,.10)';ctx.lineWidth=.6+rnd();ctx.stroke();
    }
    for(const x of [10,W-10]){ctx.fillStyle='rgba(32,30,27,.85)';ctx.beginPath();ctx.arc(x,y+8,2.6,0,7);ctx.fill();ctx.beginPath();ctx.arc(x,y+56,2.6,0,7);ctx.fill();ctx.fillStyle='rgba(200,190,170,.35)';ctx.beginPath();ctx.arc(x-.8,y+7.2,1,0,7);ctx.fill();}
  }
  addGrain(ctx,W,H,14);
  ctx.strokeStyle='rgba(30,20,12,.65)';ctx.lineWidth=12;ctx.strokeRect(6,6,W-12,H-12);
  ctx.strokeStyle='rgba(220,185,135,.15)';ctx.lineWidth=2;ctx.strokeRect(13,13,W-26,H-26);
  ctx.save();ctx.translate(W/2,H/2);ctx.rotate(-.05);ctx.globalAlpha=.32;ctx.fillStyle='#efe5cf';ctx.font='900 34px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText('CARICO',0,-9);ctx.font='700 15px Arial';ctx.fillText('N. 07 — MILITARE',0,20);ctx.restore();
});
const rustCanvas=makeCanvas(256,256,(ctx,W,H)=>{
  ctx.fillStyle='#54534d';ctx.fillRect(0,0,W,H);addGrain(ctx,W,H,18);
  for(let i=0;i<30;i++){
    const x=rnd()*W,y=rnd()*H,r=8+rnd()*36,g=ctx.createRadialGradient(0,0,0,0,0,r);
    g.addColorStop(0,i%3!==0?'rgba(128,65,28,.45)':'rgba(185,175,152,.16)');g.addColorStop(1,'rgba(0,0,0,0)');
    drawWrapped(ctx,W,H,x,y,c=>{c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,7);c.fill();},r+5);
  }
  for(let i=0;i<8;i++){const x=rnd()*W,y=rnd()*H,len=30+rnd()*100,g=ctx.createLinearGradient(0,y,0,y+len);g.addColorStop(0,'rgba(110,55,22,.35)');g.addColorStop(1,'rgba(110,55,22,0)');ctx.fillStyle=g;ctx.fillRect(x,y,2+rnd()*5,len);}
  for(const y of [40,128,216]){ctx.fillStyle='rgba(20,20,18,.5)';ctx.fillRect(0,y,W,3);ctx.fillStyle='rgba(220,210,190,.16)';ctx.fillRect(0,y+3,W,1);}
});
const burlapCanvas=makeCanvas(128,128,(ctx,W,H)=>{
  ctx.fillStyle='#8a7959';ctx.fillRect(0,0,W,H);addGrain(ctx,W,H,26);
  for(let i=0;i<W;i+=4){ctx.fillStyle='rgba(45,35,20,.12)';ctx.fillRect(i,0,1,H);ctx.fillStyle='rgba(240,220,175,.09)';ctx.fillRect(0,i,W,1);}
  for(let i=0;i<20;i++){ctx.fillStyle='rgba(40,30,18,.14)';ctx.fillRect(rnd()*W,rnd()*H,10+rnd()*30,2);}
});
function makeFacadeTextures(){
  const W=256,H=512,c=document.createElement('canvas');c.width=W;c.height=H;const ctx=c.getContext('2d');
  const e=document.createElement('canvas');e.width=W;e.height=H;const ec=e.getContext('2d');
  ctx.fillStyle='#3d3949';ctx.fillRect(0,0,W,H);addGrain(ctx,W,H,13);
  for(let i=0;i<24;i++){const x=rnd()*W,y=rnd()*H,r=15+rnd()*60,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(18,16,14,.2)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
  for(let f=0;f<8;f++){const y=14+f*66;ctx.fillStyle='rgba(18,18,20,.5)';ctx.fillRect(0,y,W,2);ctx.fillStyle='rgba(190,180,160,.09)';ctx.fillRect(0,y+2,W,1);}
  ec.fillStyle='#000';ec.fillRect(0,0,W,H);
  const cols=4,rows=7,padX=22,padY=20,gapX=14,gapY=16,cw=(W-padX*2-gapX*(cols-1))/cols,ch=(H-padY*2-gapY*(rows-1))/rows;
  for(let r=0;r<rows;r++)for(let col=0;col<cols;col++){
    const x=padX+col*(cw+gapX),y=padY+r*(ch+gapY);
    ctx.fillStyle='rgba(188,178,158,.28)';ctx.fillRect(x-3,y+ch,cw+6,3);
    ctx.fillStyle='#181a1d';ctx.fillRect(x,y,cw,ch);
    const g=ctx.createLinearGradient(x,y,x+cw,y+ch);g.addColorStop(0,'#55506a');g.addColorStop(.55,'#302d43');g.addColorStop(1,'#1a1828');ctx.fillStyle=g;ctx.fillRect(x+3,y+3,cw-6,ch-6);
    if(rnd()<.17){
      const wg=ctx.createLinearGradient(x,y,x,y+ch);wg.addColorStop(0,'#f2b765');wg.addColorStop(1,'#9f5c25');ctx.fillStyle=wg;ctx.fillRect(x+3,y+3,cw-6,ch-6);
      ctx.fillStyle='rgba(20,16,12,.35)';ctx.fillRect(x+3,y+ch*.6,cw-6,ch*.4);
      const eg=ec.createLinearGradient(x,y,x,y+ch);eg.addColorStop(0,'#c47a2c');eg.addColorStop(1,'#6d3a11');ec.fillStyle=eg;ec.fillRect(x+3,y+3,cw-6,ch-6);
    }
    ctx.fillStyle='#15171a';ctx.fillRect(x+cw/2-1,y+3,2,ch-6);ctx.fillRect(x+3,y+ch/2-1,cw-6,2);
    ec.fillStyle='#000';ec.fillRect(x+cw/2-1,y+3,2,ch-6);ec.fillRect(x+3,y+ch/2-1,cw-6,2);
  }
  return {map:texFrom(c),emissiveMap:texFrom(e)};
}
const smokeTex=texFrom(makeCanvas(128,128,(ctx,W,H)=>{
  ctx.clearRect(0,0,W,H);
  for(let i=0;i<18;i++){const x=W/2+(rnd()-.5)*44,y=H/2+(rnd()-.5)*44,r=26+rnd()*32,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba(255,255,255,.26)');g.addColorStop(.55,'rgba(255,255,255,.12)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();}
}),{srgb:false});
smokeTex.wrapS=smokeTex.wrapT=THREE.ClampToEdgeWrapping;
const dotTex=texFrom(makeCanvas(64,64,(ctx)=>{const g=ctx.createRadialGradient(32,32,0,32,32,30);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.4,'rgba(255,255,255,.5)');g.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=g;ctx.fillRect(0,0,64,64);}),{srgb:false});
dotTex.wrapS=dotTex.wrapT=THREE.ClampToEdgeWrapping;
const flashTex=texFrom(makeCanvas(128,128,(ctx,W,H)=>{
  const g=ctx.createRadialGradient(64,64,0,64,64,62);g.addColorStop(0,'rgba(255,255,240,1)');g.addColorStop(.2,'rgba(255,214,130,.95)');g.addColorStop(.5,'rgba(255,150,50,.35)');g.addColorStop(1,'rgba(255,120,20,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  ctx.translate(64,64);ctx.fillStyle='rgba(255,230,170,.75)';
  for(let i=0;i<6;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(-4,0);ctx.lineTo(0,-58);ctx.lineTo(4,0);ctx.lineTo(0,58);ctx.closePath();ctx.fill();}
}),{srgb:false});
const fireTex=texFrom(makeCanvas(128,128,(ctx,W,H)=>{
  ctx.clearRect(0,0,W,H);
  for(let i=0;i<14;i++){
    const x=64+(rnd()-.5)*42,y=64+(rnd()-.5)*42,r=18+rnd()*26,g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(255,246,214,.95)');g.addColorStop(.22,'rgba(255,196,92,.88)');g.addColorStop(.52,'rgba(232,96,28,.52)');g.addColorStop(.8,'rgba(96,28,6,.18)');g.addColorStop(1,'rgba(50,12,0,0)');
    ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,r,0,7);ctx.fill();
  }
}),{srgb:false});
fireTex.wrapS=fireTex.wrapT=THREE.ClampToEdgeWrapping;

function texturedBox(w,h,d,tileU=2,tileV=2){
  const g=new THREE.BoxGeometry(w,h,d),uv=g.attributes.uv,dims=[[d,h],[d,h],[w,d],[w,d],[w,h],[w,h]];
  for(let f=0;f<6;f++){const [hu,hv]=dims[f];for(let v=0;v<4;v++){const i=f*4+v;uv.setXY(i,uv.getX(i)*hu/tileU,uv.getY(i)*hv/tileV);}}
  uv.needsUpdate=true;return g;
}
function addMesh(parent,geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,cast=true,receive=true){const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.set(rx,ry,rz);m.castShadow=cast;m.receiveShadow=receive;parent.add(m);return m;}

const asphaltTex=texFrom(asphaltCanvas,{repeat:[18,18]});
const concreteTex=texFrom(concreteCanvas);
const woodTex=texFrom(woodCanvas);
const rustTex=texFrom(rustCanvas,{repeat:[2,1]});
const burlapTex=texFrom(burlapCanvas,{repeat:[2,2]});
const facadeTex=makeFacadeTextures();

const groundMat=new THREE.MeshStandardMaterial({map:asphaltTex,bumpMap:asphaltTex,bumpScale:.045,roughness:.9,metalness:.04});
const concreteMat=new THREE.MeshStandardMaterial({map:concreteTex,bumpMap:concreteTex,bumpScale:.035,roughness:.93,metalness:.02});
const concreteDarkMat=new THREE.MeshStandardMaterial({map:concreteTex,bumpMap:concreteTex,bumpScale:.03,roughness:.95,metalness:.02,color:0xa59bb2});
const woodMat=new THREE.MeshStandardMaterial({map:woodTex,bumpMap:woodTex,bumpScale:.02,roughness:.82,metalness:.02});
const rustMat=new THREE.MeshStandardMaterial({map:rustTex,bumpMap:rustTex,bumpScale:.025,roughness:.6,metalness:.58});
const burlapMat=new THREE.MeshStandardMaterial({map:burlapTex,bumpMap:burlapTex,bumpScale:.03,roughness:1,metalness:0});
const ironMat=new THREE.MeshStandardMaterial({color:0x2c2e2d,metalness:.78,roughness:.5});
const blackMetalMat=new THREE.MeshStandardMaterial({color:0x181a19,metalness:.7,roughness:.42});
const brassMat=new THREE.MeshStandardMaterial({color:0xb68a45,metalness:.85,roughness:.32});
const scorchGeo=new THREE.CircleGeometry(1,28);
const scorchMatBomb=new THREE.MeshBasicMaterial({color:0x0a0908,transparent:true,opacity:.52,depthWrite:false});
const scorchMatPoop=new THREE.MeshBasicMaterial({color:0x2b1a0c,transparent:true,opacity:.48,depthWrite:false});

// ---------- Ambient compound ----------
const ground=new THREE.Mesh(new THREE.PlaneGeometry(150,150),groundMat);
ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);

const marksCanvas=makeCanvas(512,512,(ctx,W,H)=>{
  ctx.clearRect(0,0,W,H);
  // faded lavender lane dashes
  ctx.strokeStyle='rgba(174,154,210,.55)';ctx.lineWidth=4;
  for(let y=16;y<H;y+=54){ctx.beginPath();ctx.moveTo(256,y);ctx.lineTo(256,Math.min(H,y+30));ctx.stroke();}
  // parking bays on the east side
  ctx.strokeStyle='rgba(192,184,212,.46)';ctx.lineWidth=3;
  for(let y=44;y<=H-38;y+=56){ctx.beginPath();ctx.moveTo(350,y);ctx.lineTo(488,y);ctx.stroke();}
  ctx.beginPath();ctx.moveTo(350,44);ctx.lineTo(350,H-38);ctx.stroke();
  // hatched loading zone
  ctx.save();ctx.beginPath();ctx.rect(26,H-140,104,108);ctx.clip();ctx.strokeStyle='rgba(168,150,205,.5)';ctx.lineWidth=7;
  for(let i=-120;i<180;i+=26){ctx.beginPath();ctx.moveTo(20+i,H-140);ctx.lineTo(120+i,H-32);ctx.stroke();}
  ctx.restore();
  ctx.strokeStyle='rgba(192,184,212,.42)';ctx.lineWidth=3;ctx.strokeRect(26,H-140,104,108);
  // direction arrow near north entry
  ctx.fillStyle='rgba(214,207,229,.38)';
  ctx.beginPath();ctx.moveTo(256,60);ctx.lineTo(282,104);ctx.lineTo(265,100);ctx.lineTo(265,126);ctx.lineTo(247,126);ctx.lineTo(247,100);ctx.lineTo(230,104);ctx.closePath();ctx.fill();
  // wear it down
  ctx.globalCompositeOperation='destination-out';
  for(let i=0;i<1700;i++){ctx.fillStyle='rgba(0,0,0,'+(.15+rnd()*.5)+')';ctx.beginPath();ctx.arc(rnd()*W,rnd()*H,.6+rnd()*2.2,0,7);ctx.fill();}
});
const marksTex=texFrom(marksCanvas);
const groundMarks=new THREE.Mesh(new THREE.PlaneGeometry(25,25),new THREE.MeshStandardMaterial({map:marksTex,transparent:true,roughness:.92,metalness:.02,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));
groundMarks.rotation.x=-Math.PI/2;groundMarks.position.y=.012;groundMarks.receiveShadow=true;scene.add(groundMarks);

for(const [x,z] of [[-4.6,3.4],[5.2,-5.8],[8.2,7.8]]){
  const lid=addMesh(scene,new THREE.CylinderGeometry(.52,.52,.035,24),ironMat,x,.02,z,0,0,0,false,true);
  const rim=addMesh(scene,new THREE.TorusGeometry(.48,.025,6,24),blackMetalMat,x,.042,z,Math.PI/2,0,0,false,true);
  for(let i=-2;i<=2;i++)addMesh(scene,new THREE.BoxGeometry(.7,.012,.035),blackMetalMat,x,.045,z+i*.13,0,0,0,false,true);
}

function arenaLimitLine(){
  const pts=[];
  const lineMat=new THREE.LineBasicMaterial({color:0xd4c7e8,transparent:true,opacity:.72});
  for(const z of [-12.5,12.5])pts.push(new THREE.Vector3(-12.5,.075,z),new THREE.Vector3(12.5,.075,z));
  for(const x of [-12.5,12.5])pts.push(new THREE.Vector3(x,.075,-12.5),new THREE.Vector3(x,.075,12.5));
  scene.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts),lineMat));
}
arenaLimitLine();
for(const sx of [-1,1]){
  for(const sz of [-1,1]){
  }
  for(const a of [-1.95,1.95]){
    addMesh(scene,texturedBox(1.05,2.05,1.05,4,2),concreteMat,a,1.025,sx*12.5);
    addMesh(scene,texturedBox(1.17,.15,1.17,4,2),concreteDarkMat,a,2.12,sx*12.5);
    addMesh(scene,texturedBox(1.05,2.05,1.05,4,2),concreteMat,sx*12.5,1.025,a);
    addMesh(scene,texturedBox(1.17,.15,1.17,4,2),concreteDarkMat,sx*12.5,2.12,a);
  }
}
const solidColliders=[];
const destroyableObstacles=[];
// scattered low cover blocks — reduced for more open movement
for(const [x,z,w,d,rot] of [[2.9,1.4,1.8,.45,.24],[-3.4,-2.1,1.7,.45,-.38]]){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
  addMesh(g,texturedBox(w,.8,d,4,2),concreteMat,0,.4,0);
  addMesh(g,texturedBox(w+.1,.1,d+.18,4,2),concreteDarkMat,0,.85,0);
  addMesh(g,texturedBox(w+.2,.16,d+.18,4,2),concreteDarkMat,0,.08,0);
  const collider={x,z,hx:w*.5,hz:d*.5,rotation:rot};
  solidColliders.push(collider);
  destroyableObstacles.push({mesh:g,x,z,hx:w*.5,hz:d*.5,rotation:rot,collider,destroyed:false});
}

function addBoxCollider(x,z,hx,hz,rotation=0){solidColliders.push({x,z,hx,hz,rotation});}
function pointBlocked(x,z,radius=.52){
  if(Math.abs(x)>11.55||Math.abs(z)>11.55)return true;
  for(const c of solidColliders){
    const cos=Math.cos(-c.rotation),sin=Math.sin(-c.rotation),dx=x-c.x,dz=z-c.z;
    const lx=c.x+(dx*cos-dz*sin),lz=c.z+(dx*sin+dz*cos);
    if(Math.abs(lx-c.x)<=c.hx+radius&&Math.abs(lz-c.z)<=c.hz+radius)return true;
  }
  return false;
}
function moveBlocked(entity,delta,radius=.52){
  const oldX=entity.position.x,oldZ=entity.position.z;
  const mammothP1=entity===player&&form==='melzi'&&reversdLevelP1===2;
  const mammothP2=entity===player2&&selectedMode==='offline'&&player2Form==='melzi'&&reversdLevelP2===2;
  if(mammothP1||mammothP2)destroyCratesWithMammoth(entity);
  entity.position.x=THREE.MathUtils.clamp(oldX+delta.x,-11.55,11.55);
  if(mammothP1||mammothP2)destroyCratesWithMammoth(entity);
  if(pointBlocked(entity.position.x,oldZ,radius)){entity.position.x=oldX;}
  entity.position.z=THREE.MathUtils.clamp(entity.position.z+delta.z,-11.55,11.55);
  if(mammothP1||mammothP2)destroyCratesWithMammoth(entity);
  if(pointBlocked(entity.position.x,entity.position.z,radius)){entity.position.z=oldZ;}
}
const crateSpecs=[[-7.4,-6.6,1.55,.08,true],[6.6,-6.4,1.55,-.1,true],[-8.4,4.2,1.55,.06,true],[4.5,6.2,1.45,-.12,true],[-2.6,5.7,1.05,.4,false]];
const destroyableCrates=[];
function buildCrate(spec){
  const [x,z,s,rot,stacked]=spec,g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
  const h=1.15;
  addMesh(g,texturedBox(s,h,s,s,h),woodMat,0,h/2,0);
  const bracketGeo=new THREE.BoxGeometry(.075,h+.02,.075);
  for(const bx of [-1,1])for(const bz of [-1,1])addMesh(g,bracketGeo,blackMetalMat,bx*(s/2-.02),h/2,bz*(s/2-.02),0,0,0,false,true);
  addMesh(g,new THREE.BoxGeometry(s+.02,.055,s+.02),blackMetalMat,0,h*.66,0,0,0,0,false,true);
  addMesh(g,new THREE.BoxGeometry(s+.02,.055,s+.02),blackMetalMat,0,h*.25,0,0,0,0,false,true);
  if(stacked){
    const ts=.88,th=.72;
    addMesh(g,texturedBox(ts,th,ts,ts,th),woodMat,.06,h+th/2,-.04,0,.22,0);
    addMesh(g,new THREE.BoxGeometry(ts+.02,.045,ts+.02),blackMetalMat,.06,h+th*.68,-.04,0,.22,0,false,true);
  }
  const collider={x,z,hx:s*.58,hz:s*.58,rotation:rot};
  solidColliders.push(collider);
  destroyableCrates.push({mesh:g,x,z,s,rot,collider,destroyed:false});
}
crateSpecs.forEach(buildCrate);

function animateMammothImpact(obstacle,entity){
  const dx=obstacle.x-entity.position.x,dz=obstacle.z-entity.position.z;
  const rot=obstacle.rot||obstacle.rotation||0;
  const localX=dx*Math.cos(rot)-dz*Math.sin(rot);
  const localZ=dx*Math.sin(rot)+dz*Math.cos(rot);
  mammothFalls.push({
    mesh:obstacle.mesh,elapsed:0,duration:1.05,
    axis:Math.abs(localX)>=Math.abs(localZ)?'z':'x',
    direction:Math.abs(localX)>=Math.abs(localZ)?Math.sign(localX||1):-Math.sign(localZ||1),
    startPositionX:obstacle.mesh.position.x,startPositionY:obstacle.mesh.position.y,startPositionZ:obstacle.mesh.position.z,
    startRotationX:obstacle.mesh.rotation.x,startRotationZ:obstacle.mesh.rotation.z
  });
}
function destroyObstacleWithMammoth(obstacle,entity,radius=.82){
  if(obstacle.destroyed)return false;
  const dx=entity.position.x-obstacle.x,dz=entity.position.z-obstacle.z;
  const rot=obstacle.rot||obstacle.rotation||0;
  const cos=Math.cos(-rot),sin=Math.sin(-rot);
  const lx=obstacle.x+(dx*cos-dz*sin),lz=obstacle.z+(dx*sin+dz*cos);
  const hx=obstacle.hx||obstacle.s*.58,hz=obstacle.hz||obstacle.s*.58;
  if(Math.abs(lx-obstacle.x)<=hx+radius&&Math.abs(lz-obstacle.z)<=hz+radius){
    obstacle.destroyed=true;
    const colliderIndex=solidColliders.indexOf(obstacle.collider);
    if(colliderIndex>=0)solidColliders.splice(colliderIndex,1);
    animateMammothImpact(obstacle,entity);
    shake=Math.max(shake,.22);
    return true;
  }
  return false;
}
function destroyCratesWithMammoth(entity){
  for(let i=destroyableCrates.length-1;i>=0;i--)destroyObstacleWithMammoth(destroyableCrates[i],entity);
  for(let i=destroyableObstacles.length-1;i>=0;i--)destroyObstacleWithMammoth(destroyableObstacles[i],entity);
}

const bagGeo=new THREE.CapsuleGeometry(.2,.55,4,8);bagGeo.rotateZ(Math.PI/2);
function sandbagWall(x,z,rot=0){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
  const rows=[3,2,1];
  rows.forEach((count,r)=>{
    for(let i=0;i<count;i++){
      const bag=addMesh(g,bagGeo,burlapMat,(i-(count-1)/2)*.88+(r%2?.12:-.04),.17+r*.29,(rnd()-.5)*.1,0,(rnd()-.5)*.16,0);
      bag.scale.set(1,.8,.94);
    }
  });
  const collider={x,z,hx:1.75,hz:.42,rotation:rot};
  solidColliders.push(collider);
  destroyableObstacles.push({mesh:g,x,z,hx:1.75,hz:.42,rotation:rot,collider,destroyed:false});
}
sandbagWall(-4.3,1.6,.08);

const drumBody=new THREE.CylinderGeometry(.35,.35,.95,16);
const drumLid=new THREE.CylinderGeometry(.33,.33,.035,16);
const drumRib=new THREE.TorusGeometry(.362,.024,6,16);
function drum(x,z){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rnd()*6.28;scene.add(g);
  addMesh(g,drumBody,rustMat,0,.48,0);
  addMesh(g,drumLid,blackMetalMat,0,.965,0,0,0,0,false,true);
  addMesh(g,drumLid,blackMetalMat,0,.005,0,0,0,0,false,true);
  addMesh(g,drumRib,blackMetalMat,0,.32,0,Math.PI/2,0,0,false,true);
  addMesh(g,drumRib,blackMetalMat,0,.66,0,Math.PI/2,0,0,false,true);
}
for(const [x,z] of [[-9.3,9.0],[-8.45,9.6],[9.4,-9.1],[8.65,-9.65],[-9.9,-2.2],[10.1,4.2]])drum(x,z);

const chunkGeo=new THREE.DodecahedronGeometry(.35,0);
for(let i=0;i<14;i++){
  const a=rnd()*6.28,r=10.6+rnd()*1.5,m=addMesh(scene,chunkGeo,concreteDarkMat,Math.cos(a)*r,.12+rnd()*.12,Math.sin(a)*r,rnd()*3,rnd()*3,rnd()*3);
  m.scale.set(.6+rnd()*1.3,.4+rnd()*.6,.6+rnd()*1.2);
}

const bulbMat=new THREE.MeshStandardMaterial({color:0xe0cffc,emissive:0x8260bb,emissiveIntensity:2.8,roughness:.4});
function streetLamp(x,z){
  const len=Math.hypot(x,z),ux=-x/len,uz=-z/len,ang=Math.atan2(-uz,ux),ex=x+ux*1.2,ez=z+uz*1.2;
  addMesh(scene,new THREE.CylinderGeometry(.2,.26,.25,10),concreteDarkMat,x,.125,z);
  addMesh(scene,new THREE.CylinderGeometry(.075,.11,4.4,10),ironMat,x,2.2,z);
  addMesh(scene,new THREE.BoxGeometry(1.35,.08,.08),ironMat,x+ux*.62,4.2,z+uz*.62,0,ang,0);
  addMesh(scene,new THREE.BoxGeometry(.58,.13,.3),ironMat,ex,4.1,ez,0,ang,0);
  addMesh(scene,new THREE.BoxGeometry(.44,.035,.2),bulbMat,ex,4.02,ez,0,ang,0,false,false);
  const l=new THREE.PointLight(0xc3a4ef,30,15,2);l.position.set(ex,3.9,ez);if(!softwareGL)scene.add(l);
}
streetLamp(-10.9,-10.9);streetLamp(10.9,-10.9);

// Green park on the east side of the wider arena.
const grassMat=new THREE.MeshStandardMaterial({color:0x557b45,roughness:.95,metalness:0});
const park=new THREE.Mesh(new THREE.CircleGeometry(6.8,48),grassMat);
park.rotation.x=-Math.PI/2;park.position.set(9.2,0.018,4.8);park.scale.set(1,.72,1);park.receiveShadow=true;scene.add(park);
const pathMat=new THREE.MeshStandardMaterial({color:0xa9a18d,roughness:1,metalness:0});
const parkPath=new THREE.Mesh(new THREE.BoxGeometry(2.0,.025,11),pathMat);
parkPath.position.set(9.2,.035,4.8);parkPath.receiveShadow=true;scene.add(parkPath);
for(let i=0;i<34;i++){
  const angle=rnd()*Math.PI*2,r=1.2+rnd()*5.0;
  const blade=new THREE.Mesh(new THREE.ConeGeometry(.025,.22+rnd()*.28,5),new THREE.MeshStandardMaterial({color:i%3===0?0x6f9654:0x47723a,roughness:1}));
  blade.position.set(9.2+Math.cos(angle)*r, .12,4.8+Math.sin(angle)*r*.72);blade.rotation.z=(rnd()-.5)*.18;scene.add(blade);
}
function addBench(x,z,rot=0){
  const g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=rot;scene.add(g);
  const woodBench=new THREE.MeshStandardMaterial({color:0x7a4d2c,roughness:.82,metalness:.02});
  addMesh(g,new THREE.BoxGeometry(2.1,.12,.48),woodBench,0,.55,0);
  addMesh(g,new THREE.BoxGeometry(2.1,.12,.12),woodBench,0,1.02,-.25);
  for(const lx of [-.82,.82]){addMesh(g,new THREE.BoxGeometry(.12,.55,.12),ironMat,lx,.28,.12);addMesh(g,new THREE.BoxGeometry(.12,.55,.12),ironMat,lx,.28,-.12);}
  const collider={x,z,hx:1.05,hz:.38,rotation:rot};
  solidColliders.push(collider);
  destroyableObstacles.push({mesh:g,x,z,hx:1.05,hz:.38,rotation:rot,collider,destroyed:false});
}
addBench(6.8,7.8,-.18);addBench(10.8,2.0,Math.PI/2);addBench(7.2,1.1,.28);

const facadeMat=new THREE.MeshStandardMaterial({map:facadeTex.map,emissive:new THREE.Color(0x8164b2),emissiveMap:facadeTex.emissiveMap,emissiveIntensity:1.05,roughness:.92,metalness:.02});
const acMat=new THREE.MeshStandardMaterial({color:0x4a4657,metalness:.45,roughness:.62});
const buildingSpecs=[[-9.5,-24,8,12,7],[.5,-27,8,16,8],[10.5,-24,7,10,7],[-25.5,-9,8,11,8],[-27,3,9,15,8],[-24.5,14,8,9,7],[25,-10,8,13,8],[26.5,2,9,10,8],[24.5,14,8,14,7],[-9,32,9,11,8],[7,33,9,13,8]];
buildingSpecs.forEach(([x,z,w,h,d],i)=>{
  const g=texturedBox(w,h,d,4,8);
  const b=new THREE.Mesh(g,facadeMat);
  b.position.set(x,h/2,z);b.receiveShadow=true;scene.add(b);
  addMesh(scene,new THREE.BoxGeometry(w+.06,.3,d+.06),concreteDarkMat,x,h+.15,z);
  const ax=((i*37)%100)/100*(w*.5-1.3)- (w*.5-1.3)*.5,az=((i*53)%100)/100*(d*.5-1.2)-(d*.5-1.2)*.5;
  addMesh(scene,new THREE.BoxGeometry(1.5,.6,1.0),acMat,x+ax,h+.3,z+az,0,0,0,false,true);
  addMesh(scene,new THREE.BoxGeometry(.9,.42,.75),acMat,x-ax*.7,h+.21,z-az*.8,0,.25,0,false,true);
  if(i===1||i===6){
    addMesh(scene,new THREE.CylinderGeometry(.85,.85,1.9,14),rustMat,x+.4,h+1.35,z+.5,0,0,0,false,true);
    addMesh(scene,new THREE.ConeGeometry(.95,.55,14),ironMat,x+.4,h+2.57,z+.5,0,0,0,false,true);
    const legGeo=new THREE.CylinderGeometry(.06,.06,.85,6);
    for(const [lx,lz] of [[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]])addMesh(scene,legGeo,ironMat,x+.4+lx,h+.42,z+.5+lz,0,0,0,false,true);
  }
});

const dustCount=200,dustPos=new Float32Array(dustCount*3),dustVel=new Float32Array(dustCount*3);
for(let i=0;i<dustCount;i++){
  dustPos[i*3]=(rnd()-.5)*32;dustPos[i*3+1]=.2+rnd()*6.2;dustPos[i*3+2]=(rnd()-.5)*32;
  dustVel[i*3]=.12+rnd()*.22;dustVel[i*3+1]=(rnd()-.5)*.06;dustVel[i*3+2]=-.1-rnd()*.16;
}
const dustGeo=new THREE.BufferGeometry();dustGeo.setAttribute('position',new THREE.BufferAttribute(dustPos,3));
const dust=new THREE.Points(dustGeo,new THREE.PointsMaterial({map:dotTex,color:0xd0b9df,size:.11,transparent:true,opacity:.34,depthWrite:false,sizeAttenuation:true}));
dust.frustumCulled=false;scene.add(dust);

// Merge all static opaque environment meshes by material to keep draw calls low.
function mergeStaticScene(){
  scene.updateMatrixWorld(true);
  const buckets=new Map(),remove=[];
  scene.traverse(o=>{
    if(!o.isMesh||Array.isArray(o.material)||!o.material.isMeshStandardMaterial||o.material.transparent)return;
    const key=o.material.uuid+'|'+o.castShadow+'|'+o.receiveShadow;
    let g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();
    for(const name of Object.keys(g.attributes))if(!['position','normal','uv'].includes(name))g.deleteAttribute(name);
    g.applyMatrix4(o.matrixWorld);
    let b=buckets.get(key);if(!b){b={mat:o.material,cast:o.castShadow,receive:o.receiveShadow,geos:[]};buckets.set(key,b);}
    b.geos.push(g);remove.push(o);
  });
  for(const o of remove)o.parent.remove(o);
  for(const b of buckets.values()){
    if(!b.geos.length)continue;
    const geo=mergeGeometries(b.geos,false);b.geos.forEach(g=>g.dispose());
    if(!geo)continue;
    const m=new THREE.Mesh(geo,b.mat);m.castShadow=b.cast;m.receiveShadow=b.receive;m.matrixAutoUpdate=false;scene.add(m);
  }
}
mergeStaticScene();

// ---------- Player avatars ----------
const armorCanvas=makeCanvas(256,256,(ctx,W,H)=>{
  ctx.fillStyle='#8f7c56';ctx.fillRect(0,0,W,H);addGrain(ctx,W,H,16);
  for(let i=0;i<170;i++){const x=rnd()*W,y=rnd()*H,len=8+rnd()*44,a=(rnd()-.5)*.7;ctx.strokeStyle=rnd()>.5?'rgba(235,215,175,.13)':'rgba(30,24,16,.16)';ctx.lineWidth=.5+rnd();ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);ctx.stroke();}
  for(let i=0;i<14;i++){const x=rnd()*W,y=rnd()*H,r=10+rnd()*38,g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,i%3?'rgba(40,30,18,.2)':'rgba(110,60,25,.24)');g.addColorStop(1,'rgba(0,0,0,0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);}
});
const furCanvas=makeCanvas(256,256,(ctx,W,H)=>{
  ctx.fillStyle='#94643d';ctx.fillRect(0,0,W,H);addGrain(ctx,W,H,20);
  for(let i=0;i<1900;i++){const x=rnd()*W,y=rnd()*H,len=3+rnd()*7,a=1.57+(rnd()-.5)*.9;ctx.strokeStyle=rnd()>.45?'rgba(45,28,15,'+(.1+rnd()*.16)+')':'rgba(232,186,132,'+(.08+rnd()*.14)+')';ctx.lineWidth=.7+rnd()*.8;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);ctx.stroke();}
});
const armorTex=texFrom(armorCanvas);
const furTex=texFrom(furCanvas,{repeat:[2,2]});
const armorMat=new THREE.MeshStandardMaterial({map:armorTex,metalness:.72,roughness:.42});
const armorDarkMat=new THREE.MeshStandardMaterial({map:armorTex,color:0x64605a,metalness:.82,roughness:.36});
const armorLightMat=new THREE.MeshStandardMaterial({map:armorTex,color:0xfff1cf,metalness:.62,roughness:.34});
const gripMat=new THREE.MeshStandardMaterial({color:0x1c1d1a,metalness:.25,roughness:.82});
const eyeCatMat=new THREE.MeshStandardMaterial({color:0xffc35a,emissive:0xff8a1f,emissiveIntensity:2.4,roughness:.25,metalness:.2});
const rifleMetalMat=new THREE.MeshStandardMaterial({color:0x252826,metalness:.78,roughness:.38});
const rifleStockMat=new THREE.MeshStandardMaterial({color:0x3a3127,metalness:.12,roughness:.82});
const rooMat=new THREE.MeshStandardMaterial({map:furTex,roughness:.88,metalness:.02});
const rooDark=new THREE.MeshStandardMaterial({map:furTex,color:0x704c30,roughness:.92,metalness:.02});
const rooLight=new THREE.MeshStandardMaterial({color:0xc7a375,roughness:.9,metalness:.01});
const rooNoseMat=new THREE.MeshStandardMaterial({color:0x1d1511,roughness:.35,metalness:.05});
const rooEyeMat=new THREE.MeshStandardMaterial({color:0x090706,roughness:.12,metalness:.1});
const glintMat=new THREE.MeshBasicMaterial({color:0xf7ebd2});

function makePart(geo,x=0,y=0,z=0,rx=0,ry=0,rz=0){const g=geo;if(rx)g.rotateX(rx);if(ry)g.rotateY(ry);if(rz)g.rotateZ(rz);g.translate(x,y,z);return g;}
const rifleMetalGeo=mergeGeometries([
  makePart(new THREE.BoxGeometry(.12,.14,.62),0,.02,-.08),
  makePart(new THREE.CylinderGeometry(.028,.035,.55,8),0,.04,-.66,Math.PI/2),
  makePart(new THREE.BoxGeometry(.075,.22,.12),0,-.16,-.12,.28),
  makePart(new THREE.BoxGeometry(.045,.075,.22),0,.125,-.12),
  makePart(new THREE.BoxGeometry(.025,.085,.03),0,.12,-.55)
],false);
const rifleStockGeo=mergeGeometries([
  makePart(new THREE.BoxGeometry(.095,.1,.34),0,.015,-.43),
  makePart(new THREE.BoxGeometry(.09,.14,.36),0,-.01,.35),
  makePart(new THREE.BoxGeometry(.075,.19,.09),0,-.14,.07,-.22)
],false);
const enemyRifleMetalGeo=rifleMetalGeo.clone().scale(.95,.95,.95).rotateY(Math.PI).translate(.26,1.33,.25);
const enemyRifleStockGeo=rifleStockGeo.clone().scale(.95,.95,.95).rotateY(Math.PI).translate(.26,1.33,.25);
function createRifle(){
  const g=new THREE.Group();
  addMesh(g,rifleMetalGeo,rifleMetalMat,0,0,0,0,0,0,true,false);
  addMesh(g,rifleStockGeo,rifleStockMat,0,0,0,0,0,0,true,false);
  return g;
}

const player=new THREE.Group();
const avatar=new THREE.Group();player.add(avatar);
const jaguar=new THREE.Group();avatar.add(jaguar);
const jaguarLegs=[];

addMesh(jaguar,new THREE.CapsuleGeometry(.58,1.05,7,14),armorMat,0,1.03,.12,Math.PI/2,0,0);
addMesh(jaguar,new THREE.SphereGeometry(.66,16,12),armorMat,0,1.02,-.6,0,0,0).scale.set(.94,.92,.84);
addMesh(jaguar,new THREE.SphereGeometry(.68,16,12),armorMat,0,.96,.7,0,0,0).scale.set(.96,.9,.92);
addMesh(jaguar,new THREE.BoxGeometry(.56,.2,.98),armorDarkMat,0,.66,.1);
for(const [z,y,w,rx] of [[-.38,1.575,.74,-.05],[.02,1.62,.82,0],[.44,1.59,.74,.06]]){
  addMesh(jaguar,new THREE.BoxGeometry(w,.115,.4),armorLightMat,0,y,z,rx,0,0);
  addMesh(jaguar,new THREE.BoxGeometry(w*.72,.03,.45),armorDarkMat,0,y+.065,z,rx,0,0,false,false);
}
addMesh(jaguar,new THREE.CapsuleGeometry(.3,.35,5,10),armorDarkMat,0,1.16,-1.0,-.75,0,0);
addMesh(jaguar,new THREE.SphereGeometry(.4,16,12),armorMat,0,1.25,-1.42,0,0,0).scale.set(.95,.84,1.08);
addMesh(jaguar,new THREE.SphereGeometry(.26,12,10),armorMat,0,1.13,-1.76,0,0,0).scale.set(1,.72,1.18);
addMesh(jaguar,new THREE.BoxGeometry(.19,.13,.13),armorDarkMat,0,1.2,-2.04);
addMesh(jaguar,new THREE.BoxGeometry(.27,.075,.3),armorDarkMat,0,1.0,-1.74);
for(const s of [-1,1]){
  addMesh(jaguar,new THREE.ConeGeometry(.15,.33,8),armorMat,s*.28,1.62,-1.3,-.12,0,-s*.16);
  addMesh(jaguar,new THREE.ConeGeometry(.085,.2,8),armorDarkMat,s*.28,1.61,-1.345,-.12,0,-s*.16,false,false);
  addMesh(jaguar,new THREE.SphereGeometry(.075,10,8),eyeCatMat,s*.255,1.34,-1.755,0,0,0,false,false);
  addMesh(jaguar,new THREE.BoxGeometry(.23,.07,.23),armorDarkMat,s*.25,1.43,-1.68,0,0,-s*.18,false,false);
  addMesh(jaguar,new THREE.SphereGeometry(.22,10,8),armorDarkMat,s*.34,1.23,-1.4,0,0,0,false,false).scale.set(.42,.9,1.25);
  addMesh(jaguar,new THREE.SphereGeometry(.33,12,8),armorMat,s*.55,1.39,-.54,0,0,0).scale.set(.64,.44,1.0);
  addMesh(jaguar,new THREE.SphereGeometry(.34,12,8),armorDarkMat,s*.57,1.17,.64,0,0,0).scale.set(.44,.8,1.0);
}
function makeCatLeg(sx,z,hind){
  const hip=new THREE.Group();hip.position.set(sx*(hind?.52:.48),hind?.87:.86,z);jaguar.add(hip);jaguarLegs.push(hip);
  addMesh(hip,new THREE.CylinderGeometry(.11,.145,hind?.54:.48,8),armorDarkMat,0,-.25,hind?-.02:.01,hind?.1:0,0,0);
  addMesh(hip,new THREE.SphereGeometry(.145,10,8),armorDarkMat,0,-.5,hind?-.07:.02);
  addMesh(hip,new THREE.CylinderGeometry(.085,.12,.43,8),armorMat,0,-.67,hind?-.07:.02);
  addMesh(hip,new THREE.BoxGeometry(.27,.14,.42),armorDarkMat,0,-.8,hind?-.13:-.07);
  for(const tx of [-.085,0,.085])addMesh(hip,new THREE.BoxGeometry(.06,.065,.11),armorLightMat,tx,-.815,hind?-.32:-.26,0,0,0,false,false);
}
for(const z of [-.62,.72])for(const s of [-1,1])makeCatLeg(s,z,z>.3);
{
  let base=new THREE.Vector3(0,1.25,1.08);
  const radii=[.11,.085,.065],lens=[.44,.4,.34],angles=[1.22,.82,.35];
  for(let i=0;i<3;i++){
    const a=angles[i],dir=new THREE.Vector3(0,Math.cos(a),Math.sin(a)),tot=lens[i]+radii[i]*2,c=base.clone().addScaledVector(dir,tot/2);
    addMesh(jaguar,new THREE.CapsuleGeometry(radii[i],lens[i],4,8),i===2?armorDarkMat:armorMat,c.x,c.y,c.z,a,0,0);
    base.addScaledVector(dir,tot-.06);
  }
}
addMesh(jaguar,new THREE.BoxGeometry(.17,.2,.32),armorDarkMat,.54,1.16,-.42,0,0,0,false,false);
const jaguarRifle=createRifle();jaguarRifle.scale.setScalar(1.12);jaguarRifle.position.set(.56,1.28,-.55);jaguar.add(jaguarRifle);

const kangaroo=new THREE.Group();kangaroo.visible=false;kangaroo.scale.setScalar(.9);avatar.add(kangaroo);
const rooLegs=[];
addMesh(kangaroo,new THREE.CapsuleGeometry(.44,.95,7,12),rooMat,0,1.42,.08,-.1,0,0);
addMesh(kangaroo,new THREE.SphereGeometry(.43,14,10),rooLight,0,1.32,-.23,0,0,0).scale.set(.82,.96,.58);
addMesh(kangaroo,new THREE.SphereGeometry(.39,14,10),rooDark,0,1.01,-.35,0,0,0).scale.set(.88,.68,.34);
addMesh(kangaroo,new THREE.TorusGeometry(.3,.035,6,16,Math.PI),rooDark,0,1.22,-.42,Math.PI/2,0,Math.PI,false,false);
addMesh(kangaroo,new THREE.SphereGeometry(.45,14,10),rooMat,0,.94,.18,0,0,0).scale.set(.96,.82,.9);
addMesh(kangaroo,new THREE.SphereGeometry(.37,16,12),rooMat,0,2.2,-.26,0,0,0).scale.set(.9,1.0,1.12);
addMesh(kangaroo,new THREE.ConeGeometry(.22,.52,12),rooMat,0,2.08,-.76,-Math.PI/2,0,0);
addMesh(kangaroo,new THREE.SphereGeometry(.078,10,8),rooNoseMat,0,2.07,-1.01,0,0,0).scale.set(1.12,.86,.9);
addMesh(kangaroo,new THREE.BoxGeometry(.18,.055,.26),rooLight,0,1.97,-.74,0,0,0,false,false);
for(const s of [-1,1]){
  addMesh(kangaroo,new THREE.SphereGeometry(.155,10,8),rooLight,s*.14,2.03,-.6,0,0,0).scale.set(.9,.7,.95);
  addMesh(kangaroo,new THREE.ConeGeometry(.12,.58,8),rooMat,s*.17,2.72,-.15,-.12,0,-s*.14);
  addMesh(kangaroo,new THREE.ConeGeometry(.065,.4,8),rooLight,s*.175,2.69,-.2,-.12,0,-s*.14,false,false);
  addMesh(kangaroo,new THREE.SphereGeometry(.07,10,8),rooEyeMat,s*.245,2.28,-.53,0,0,0,false,false);
  addMesh(kangaroo,new THREE.SphereGeometry(.021,6,5),glintMat,s*.258,2.305,-.588,0,0,0,false,false);
  addMesh(kangaroo,new THREE.CapsuleGeometry(.09,.3,4,8),rooMat,s*.5,1.45,-.34,.55,0,s*.1);
  addMesh(kangaroo,new THREE.CapsuleGeometry(.075,.27,4,8),rooDark,s*.48,1.18,-.68,1.0,0,0);
  addMesh(kangaroo,new THREE.SphereGeometry(.095,8,6),rooDark,s*.46,1.085,-.8,0,0,0,false,false);
  addMesh(kangaroo,new THREE.ConeGeometry(.03,.11,6),rooNoseMat,s*.46,1.075,-.89,-Math.PI/2,0,0,false,false);
}
addMesh(kangaroo,new THREE.TorusGeometry(.17,.035,6,16),rooDark,0,1.68,-.08,.4,0,0,false,false);
const rooRifle=createRifle();rooRifle.scale.setScalar(.96);rooRifle.position.set(.53,1.5,-.4);kangaroo.add(rooRifle);
function makeRooLeg(s){
  const leg=new THREE.Group();leg.position.set(s*.36,1.02,.28);kangaroo.add(leg);rooLegs.push(leg);
  addMesh(leg,new THREE.CapsuleGeometry(.225,.42,5,10),rooMat,0,-.25,-.05,.25,0,0);
  addMesh(leg,new THREE.SphereGeometry(.16,10,8),rooDark,0,-.46,-.1,0,0,0);
  addMesh(leg,new THREE.CapsuleGeometry(.12,.46,5,8),rooDark,0,-.65,.02,-.55,0,0);
  addMesh(leg,new THREE.BoxGeometry(.29,.15,.72),rooDark,0,-.9,-.16);
  for(const tx of [-.085,0,.085])addMesh(leg,new THREE.BoxGeometry(.065,.07,.13),rooNoseMat,tx,-.925,-.5,0,0,0,false,false);
}
makeRooLeg(-1);makeRooLeg(1);

const human=new THREE.Group();human.visible=false;human.name='Reyes';avatar.add(human);
const humanSkinMat=new THREE.MeshStandardMaterial({color:0x50301f,roughness:.82,metalness:.01});
const humanShirtMat=new THREE.MeshStandardMaterial({color:0x090909,roughness:.74,metalness:.05});
const humanPantMat=new THREE.MeshStandardMaterial({color:0x080808,roughness:.82,metalness:.04});
const humanShoesMat=new THREE.MeshStandardMaterial({color:0x050505,roughness:.58,metalness:.12});
const humanHairMat=new THREE.MeshStandardMaterial({color:0x050505,roughness:.96,metalness:.01});
const humanBackpackMat=new THREE.MeshStandardMaterial({color:0x111114,roughness:.78,metalness:.08});
function addCurlyHair(target,material){
  const crown=addMesh(target,new THREE.SphereGeometry(1,16,12),material,0,2.32,-.08);
  crown.scale.set(.32,.20,.30);
  const curlGeometry=new THREE.SphereGeometry(.115,9,7);
  for(const y of [2.04,2.25]){
    const radiusX=y<2.1?.31:.27,radiusZ=y<2.1?.27:.23;
    for(let i=0;i<13;i++){
      const angle=(Math.PI*2*i)/13;
      if(Math.abs(Math.atan2(Math.sin(angle),Math.cos(angle)))<.68)continue;
      const x=Math.sin(angle)*radiusX,z=-.08-Math.cos(angle)*radiusZ;
      addMesh(target,curlGeometry,material,x,y,z,0,0,0);
    }
  }
  for(const [x,z,r] of [[-.18,-.10,.13],[0,-.12,.14],[.18,-.10,.13],[-.10,.04,.13],[.10,.04,.13],[0,.12,.12]]){
    addMesh(target,new THREE.SphereGeometry(r,9,7),material,x,2.36,z,0,0,0);
  }
}
function addSmoothHair(target,material){
  const crown=addMesh(target,new THREE.SphereGeometry(1,20,14),material,0,2.32,-.08);
  crown.scale.set(.32,.20,.30);
  const back=addMesh(target,new THREE.SphereGeometry(1,16,12),material,0,2.15,.095);
  back.scale.set(.29,.29,.20);
  for(const side of [-1,1]){
    const lock=addMesh(target,new THREE.SphereGeometry(1,14,12),material,side*.245,2.16,-.055);
    lock.scale.set(.105,.22,.21);
  }
}
const humanSharkRedMat=new THREE.MeshStandardMaterial({color:0xc81724,roughness:.65,metalness:.04});
const humanSharkWhiteMat=new THREE.MeshStandardMaterial({color:0xf4f0df,roughness:.48,metalness:.02});
addMesh(human,new THREE.CapsuleGeometry(.42,.72,7,12),humanShirtMat,0,1.28,.05,0,0,0);
addMesh(human,new THREE.SphereGeometry(.35,14,10),humanSkinMat,0,2.04,-.08,0,0,0).scale.set(.9,1.05,.88);
// Ricci neri distribuiti sulla sommità, sui lati e sul retro, lasciando libero il viso.
addCurlyHair(human,humanHairMat);
// Zaino nero con stampa stilizzata della faccia di uno squalo: rosso con denti bianchi.
addMesh(human,new THREE.BoxGeometry(.82,.88,.30),humanBackpackMat,0,1.30,.34,0,0,0);
addMesh(human,new THREE.SphereGeometry(.35,14,8),humanSharkRedMat,0,1.54,.51,0,0,0).scale.set(.82,.72,.12);
addMesh(human,new THREE.ConeGeometry(.09,.22,8),humanSharkRedMat,-.22,1.72,.51,.18,0,-.12,false,false);
addMesh(human,new THREE.ConeGeometry(.09,.22,8),humanSharkRedMat,.22,1.72,.51,.18,0,.12,false,false);
addMesh(human,new THREE.BoxGeometry(.38,.10,.06),humanBackpackMat,0,1.43,.52,0,0,0);
for(const s of [-1,1]){
  addMesh(human,new THREE.SphereGeometry(.035,8,6),humanBackpackMat,s*.14,1.61,.62,0,0,0,false,false);
}
for(const x of [-.16,-.08,0,.08,.16]){
  addMesh(human,new THREE.ConeGeometry(.035,.13,6),humanSharkWhiteMat,x,1.32,.52,0,0,Math.PI,false,false);
}
for(const s of [-1,1]){
  addMesh(human,new THREE.SphereGeometry(.055,8,6),eyeCatMat,s*.13,2.05,-.34,0,0,0,false,false);
  addMesh(human,new THREE.CapsuleGeometry(.095,.52,5,8),humanSkinMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(human,new THREE.CapsuleGeometry(.14,.62,5,8),humanShirtMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(human,new THREE.CapsuleGeometry(.16,.58,5,8),humanPantMat,s*.24,.58,.05,-.08,0,0);
  addMesh(human,new THREE.BoxGeometry(.34,.18,.55),humanShoesMat,s*.24,.12,-.1);
}
// PISCIO: bicchiere con liquido viola nella mano destra.
const humanGlassMat=new THREE.MeshPhysicalMaterial({color:0xd9efff,transparent:true,opacity:.38,roughness:.12,metalness:.05,transmission:.35,thickness:.12});
const humanPurpleMat=new THREE.MeshStandardMaterial({color:0x8f43d7,emissive:0x5a188e,emissiveIntensity:.75,roughness:.28,metalness:.02});
addMesh(human,new THREE.CylinderGeometry(.12,.095,.28,12,1,true),humanGlassMat,.58,.72,-.53,0,0,0);
addMesh(human,new THREE.CircleGeometry(.095,12),humanPurpleMat,.58,.875,-.53,-Math.PI/2,0,0,false,false);
addMesh(human,new THREE.CylinderGeometry(.098,.098,.16,12),humanPurpleMat,.58,.79,-.53,0,0,0);

const lexus=new THREE.Group();lexus.visible=false;lexus.name='Lexus';avatar.add(lexus);
const lexusSkinMat=new THREE.MeshStandardMaterial({color:0xc69a72,roughness:.72,metalness:.02});
const lexusJacketMat=new THREE.MeshStandardMaterial({color:0x08080a,roughness:.68,metalness:.08});
const lexusDarkMat=new THREE.MeshStandardMaterial({color:0x171719,roughness:.72,metalness:.08});
const lexusHairMat=new THREE.MeshStandardMaterial({color:0x050505,roughness:.96,metalness:.01});
const lexusPantMat=new THREE.MeshStandardMaterial({color:0x66666a,roughness:.78,metalness:.05});
addMesh(lexus,new THREE.CapsuleGeometry(.43,.74,7,12),lexusJacketMat,0,1.28,.05,0,0,0);
addMesh(lexus,new THREE.SphereGeometry(.35,14,10),lexusSkinMat,0,2.04,-.08,0,0,0).scale.set(.9,1.05,.88);
// Capelli neri lisci con copertura simile a PISCIO, sopra, sui lati e dietro.
addSmoothHair(lexus,lexusHairMat);
for(const s of [-1,1]){
  addMesh(lexus,new THREE.SphereGeometry(.055,8,6),eyeCatMat,s*.13,2.05,-.34,0,0,0,false,false);
  addMesh(lexus,new THREE.CapsuleGeometry(.095,.52,5,8),lexusSkinMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(lexus,new THREE.CapsuleGeometry(.14,.62,5,8),lexusJacketMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(lexus,new THREE.CapsuleGeometry(.16,.58,5,8),lexusPantMat,s*.24,.58,.05,-.08,0,0);
  addMesh(lexus,new THREE.BoxGeometry(.34,.18,.55),lexusDarkMat,s*.24,.12,-.1);
}
// LEXUS: palla di fuoco nella mano destra e scatola di cartone nell'altra.
const lexusFireMat=new THREE.MeshStandardMaterial({color:0xff7a20,emissive:0xff3b08,emissiveIntensity:2.8,roughness:.22,metalness:.05});
const lexusFireCoreMat=new THREE.MeshStandardMaterial({color:0xfff0a0,emissive:0xffbd3a,emissiveIntensity:3.8,roughness:.18,metalness:.02});
addMesh(lexus,new THREE.SphereGeometry(.18,12,9),lexusFireMat,.58,.82,-.72,0,0,0);
addMesh(lexus,new THREE.SphereGeometry(.09,10,8),lexusFireCoreMat,.58,.82,-.72,0,0,0,false,false);
const lexusCardboardMat=new THREE.MeshStandardMaterial({color:0xb97838,roughness:.9,metalness:0});
const lexusTapeMat=new THREE.MeshStandardMaterial({color:0xe0b66f,roughness:.82,metalness:0});
addMesh(lexus,new THREE.BoxGeometry(.34,.30,.30),lexusCardboardMat,-.60,.78,-.57,0,0,0);
addMesh(lexus,new THREE.BoxGeometry(.08,.31,.305),lexusTapeMat,-.60,.78,-.57,0,0,0,false,false);
addMesh(lexus,new THREE.BoxGeometry(.34,.045,.305),lexusTapeMat,-.60,.94,-.57,0,0,0,false,false);

const vurro=new THREE.Group();vurro.visible=false;vurro.name='Vickx';avatar.add(vurro);
const vurroSkinMat=new THREE.MeshStandardMaterial({color:0xc99a78,roughness:.78,metalness:.01});
const vurroSweaterMat=new THREE.MeshStandardMaterial({color:0x777775,roughness:.82,metalness:.03});
const vurroPantMat=new THREE.MeshStandardMaterial({color:0x345a8a,roughness:.82,metalness:.03});
const vurroShoesMat=new THREE.MeshStandardMaterial({color:0x090909,roughness:.62,metalness:.08});
const vurroHairMat=new THREE.MeshStandardMaterial({color:0x5a3521,roughness:.96,metalness:.01});
addMesh(vurro,new THREE.CapsuleGeometry(.42,.74,7,12),vurroSweaterMat,0,1.28,.05,0,0,0);
addMesh(vurro,new THREE.SphereGeometry(.35,14,10),vurroSkinMat,0,2.04,-.08,0,0,0).scale.set(.9,1.05,.88);
addSmoothHair(vurro,vurroHairMat);
for(const s of [-1,1]){
  addMesh(vurro,new THREE.SphereGeometry(.055,8,6),eyeCatMat,s*.13,2.05,-.34,0,0,0,false,false);
  addMesh(vurro,new THREE.CapsuleGeometry(.095,.52,5,8),vurroSkinMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(vurro,new THREE.CapsuleGeometry(.14,.62,5,8),vurroSweaterMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(vurro,new THREE.CapsuleGeometry(.16,.58,5,8),vurroPantMat,s*.24,.58,.05,-.08,0,0);
  addMesh(vurro,new THREE.BoxGeometry(.34,.18,.55),vurroShoesMat,s*.24,.12,-.1);
}
const vurroScarfGold=new THREE.MeshStandardMaterial({color:0xd6b84a,emissive:0x4a3608,emissiveIntensity:.35,roughness:.58,metalness:.12});
const vurroScarfWhite=new THREE.MeshStandardMaterial({color:0xf1eee1,roughness:.72,metalness:.02});
addMesh(vurro,new THREE.TorusGeometry(.31,.055,7,18),vurroScarfGold,0,1.72,-.05,Math.PI/2,0,0,false,false);
addMesh(vurro,new THREE.CapsuleGeometry(.055,.72,5,8),vurroScarfWhite,.42,1.43,-.68,.2,0,-.12);

const melzi=new THREE.Group();melzi.visible=false;melzi.name='Reversd';avatar.add(melzi);
const melziSkinMat=new THREE.MeshStandardMaterial({color:0xc99a78,roughness:.78,metalness:.01});
const melziSweaterMat=new THREE.MeshStandardMaterial({color:0x777775,roughness:.82,metalness:.03});
const melziPantMat=new THREE.MeshStandardMaterial({color:0x171719,roughness:.82,metalness:.04});
const melziShoesMat=new THREE.MeshStandardMaterial({color:0xf2f1e9,roughness:.62,metalness:.04});
const melziHairMat=new THREE.MeshStandardMaterial({color:0x5a3521,roughness:.96,metalness:.01});
const melziRider=new THREE.Group();melziRider.name='reversd-rider';melzi.add(melziRider);
addMesh(melziRider,new THREE.CapsuleGeometry(.42,.74,7,12),melziSweaterMat,0,1.28,.05,0,0,0);
addMesh(melziRider,new THREE.SphereGeometry(.35,14,10),melziSkinMat,0,2.04,-.08,0,0,0).scale.set(.9,1.05,.88);
addSmoothHair(melziRider,melziHairMat);
for(const s of [-1,1]){
  addMesh(melziRider,new THREE.SphereGeometry(.055,8,6),eyeCatMat,s*.13,2.05,-.34,0,0,0,false,false);
  addMesh(melziRider,new THREE.CapsuleGeometry(.095,.52,5,8),melziSkinMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(melziRider,new THREE.CapsuleGeometry(.14,.62,5,8),melziSweaterMat,s*.52,1.34,-.12,.22,0,s*.12);
  addMesh(melziRider,new THREE.CapsuleGeometry(.16,.58,5,8),melziPantMat,s*.24,.58,.05,-.08,0,0);
  addMesh(melziRider,new THREE.BoxGeometry(.34,.18,.55),melziShoesMat,s*.24,.12,-.1);
}
const melziMetalMat=new THREE.MeshStandardMaterial({color:0x24282b,metalness:.82,roughness:.24});
const melziChromeMat=new THREE.MeshStandardMaterial({color:0xbfc6c8,metalness:.95,roughness:.18});
const melziRedMat=new THREE.MeshStandardMaterial({color:0xb5121f,metalness:.35,roughness:.32});
const melziLightMat=new THREE.MeshStandardMaterial({color:0xfff1c4,emissive:0xffcf55,emissiveIntensity:3,roughness:.18});
const melziRubberMat=new THREE.MeshStandardMaterial({color:0x080808,roughness:.9,metalness:.02});
// Moto sportiva al livello Base, sotto il pilota umano.
const melziBike=new THREE.Group();melziBike.name='reversd-bike';melzi.add(melziBike);
for(const z of [-.72,.72]){
  addMesh(melziBike,new THREE.TorusGeometry(.39,.105,10,22),melziRubberMat,0,.42,z,Math.PI/2,0,0);
  addMesh(melziBike,new THREE.CylinderGeometry(.12,.12,.09,12),melziChromeMat,0,.42,z,Math.PI/2,0,0);
}
addMesh(melziBike,new THREE.BoxGeometry(.18,.13,1.38),melziRedMat,0,.60,0,0,0,0);
addMesh(melziBike,new THREE.BoxGeometry(.66,.42,.82),melziMetalMat,0,.86,.05,0,0,0).scale.set(1,.72,1);
addMesh(melziBike,new THREE.SphereGeometry(.46,16,10),melziRedMat,0,1.08,-.15,0,0,0).scale.set(.82,.48,.92);
addMesh(melziBike,new THREE.BoxGeometry(.72,.10,.46),melziRedMat,0,1.26,-.18,-.12,0,0);
addMesh(melziBike,new THREE.BoxGeometry(.52,.12,.18),melziMetalMat,0,1.42,.28,0,0,0);
addMesh(melziBike,new THREE.CylinderGeometry(.035,.035,.86,8),melziChromeMat,-.48,.92,-.04,0,0,.16);
addMesh(melziBike,new THREE.CylinderGeometry(.035,.035,.86,8),melziChromeMat,.48,.92,-.04,0,0,-.16);
addMesh(melziBike,new THREE.BoxGeometry(.14,.14,.12),melziLightMat,0,.92,-.62,0,0,0);

// Automobile 4x4 esclusiva del livello Super.
const melziCar=new THREE.Group();melziCar.name='reversd-car';melziCar.visible=false;melzi.add(melziCar);
const automobilePaint=new THREE.MeshStandardMaterial({color:0x1d5f9b,metalness:.72,roughness:.22});
const automobileGlass=new THREE.MeshPhysicalMaterial({color:0x9ad8ea,metalness:.15,roughness:.08,transparent:true,opacity:.78});
for(const z of [-.72,.72])for(const x of [-.62,.62]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.18,18),melziRubberMat);
  wheel.position.set(x,.34,z);wheel.rotation.z=Math.PI/2;melziCar.add(wheel);
  addMesh(melziCar,new THREE.CylinderGeometry(.16,.16,.19,12),melziChromeMat,x,.34,z,0,0,Math.PI/2);
}
addMesh(melziCar,new THREE.BoxGeometry(1.55,.38,2.15),automobilePaint,0,.66,0);
addMesh(melziCar,new THREE.BoxGeometry(1.38,.62,1.18),automobilePaint,0,1.08,-.15);
addMesh(melziCar,new THREE.BoxGeometry(1.16,.42,.72),automobileGlass,0,1.22,-.34);
addMesh(melziCar,new THREE.BoxGeometry(.1,.38,.42),automobilePaint,.69,1.12,-.48);
addMesh(melziCar,new THREE.BoxGeometry(.1,.38,.42),automobilePaint,-.69,1.12,-.48);
for(const x of [-.48,.48])addMesh(melziCar,new THREE.BoxGeometry(.18,.12,.08),melziLightMat,x,.78,-1.09);
addMesh(melziCar,new THREE.BoxGeometry(.42,.12,.08),melziRedMat,0,.73,1.09);
const melziTractor=new THREE.Group();melziTractor.name='reversd-tractor';melziTractor.visible=false;melzi.add(melziTractor);
const mammothFur=new THREE.MeshStandardMaterial({color:0x5a3a24,roughness:.94,metalness:.02});
const mammothDarkFur=new THREE.MeshStandardMaterial({color:0x352214,roughness:.98,metalness:.01});
const mammothSkin=new THREE.MeshStandardMaterial({color:0x74543a,roughness:.88,metalness:.01});
const mammothIvory=new THREE.MeshStandardMaterial({color:0xe6dcc1,roughness:.42,metalness:.08});
const mammothHoof=new THREE.MeshStandardMaterial({color:0x24170f,roughness:.78,metalness:.03});

// Mammut realistico: silhouette massiccia, pelliccia stratificata, quattro arti, testa, orecchie e zanne.
addMesh(melziTractor,new THREE.SphereGeometry(.84,24,16),mammothFur,0,1.05,.05,0,0,0).scale.set(1.18,.82,1.48);
addMesh(melziTractor,new THREE.SphereGeometry(.58,18,12),mammothDarkFur,0,.96,.12,0,0,0).scale.set(.98,.62,1.7);
for(let i=0;i<18;i++){
  const a=i*Math.PI*2/18,r=.68+(i%3)*.06;
  addMesh(melziTractor,new THREE.ConeGeometry(.09,.34,6),mammothDarkFur,Math.cos(a)*r,.8+Math.sin(i*1.7)*.08,-.5+i*.08,Math.PI*.5,0,a);
}
for(const x of [-.58,.58])for(const z of [-.74,.74]){
  addMesh(melziTractor,new THREE.CylinderGeometry(.24,.31,.74,12),mammothFur,x,.61,z,0,0,0);
  addMesh(melziTractor,new THREE.SphereGeometry(.29,14,10),mammothHoof,x,.22,z,0,0,0).scale.set(1,.62,1.18);
}
addMesh(melziTractor,new THREE.SphereGeometry(.52,20,14),mammothSkin,0,1.12,-1.18,0,0,0).scale.set(.96,.82,1.04);
addMesh(melziTractor,new THREE.SphereGeometry(.16,14,10),mammothDarkFur,-.58,1.22,-1.18,0,.18,-.28).scale.set(.55,.88,.22);
addMesh(melziTractor,new THREE.SphereGeometry(.16,14,10),mammothDarkFur,.58,1.22,-1.18,0,-.18,.28).scale.set(.55,.88,.22);
addMesh(melziTractor,new THREE.CapsuleGeometry(.24,.62,7,12),mammothSkin,0,.78,-1.58,Math.PI/2,0,0).scale.set(.88,1,.72);
addMesh(melziTractor,new THREE.SphereGeometry(.30,14,9),mammothSkin,0,.48,-1.78,0,0,0).scale.set(1.05,.72,.72);
for(const x of [-.32,.32]){
  addMesh(melziTractor,new THREE.CapsuleGeometry(.105,.72,7,10),mammothIvory,x,.72,-1.46,.58,0,x<0?-0.18:.18);
}
for(const x of [-.31,.31])for(const z of [-.1,.1]){
  addMesh(melziTractor,new THREE.SphereGeometry(.055,8,6),new THREE.MeshStandardMaterial({color:0x15110e,roughness:.7}),x,1.18,-1.68+z);
}
for(const z of [-.46,.46])addMesh(melziTractor,new THREE.SphereGeometry(.045,8,6),melziLightMat,-.20,.88,z,0,0,0);
const melziUfo=new THREE.Group();melziUfo.name='reversd-ufo';melziUfo.visible=false;melzi.add(melziUfo);
const ufoHull=new THREE.MeshStandardMaterial({color:0x9ba7b2,metalness:.86,roughness:.2});
const ufoGlass=new THREE.MeshPhysicalMaterial({color:0x52dff3,emissive:0x087f9a,emissiveIntensity:.8,metalness:.35,roughness:.12,transparent:true,opacity:.82});
addMesh(melziUfo,new THREE.CylinderGeometry(.92,.67,.22,32),ufoHull,0,.92,0);
addMesh(melziUfo,new THREE.SphereGeometry(.48,20,12,0,Math.PI*2,0,Math.PI/2),ufoGlass,0,1.08,0);
for(let i=0;i<8;i++){const a=i*Math.PI/4;addMesh(melziUfo,new THREE.SphereGeometry(.075,8,6),melziLightMat,Math.cos(a)*.76,.87,Math.sin(a)*.76);}
addMesh(melziUfo,new THREE.CylinderGeometry(.18,.38,.42,16,1,true),new THREE.MeshBasicMaterial({color:0x43ecff,transparent:true,opacity:.25,side:THREE.DoubleSide}),0,.56,0);
// Il pilota umano resta visibile e sale sopra il disco quando Reversd raggiunge il livello 3.
addMesh(melziUfo,new THREE.CapsuleGeometry(.24,.48,7,12),melziSweaterMat,0,1.48,-.04,0,0,0);
addMesh(melziUfo,new THREE.SphereGeometry(.22,14,10),melziSkinMat,0,1.96,-.06,0,0,0).scale.set(.9,1.05,.88);
for(const s of [-1,1])addMesh(melziUfo,new THREE.SphereGeometry(.045,8,6),eyeCatMat,s*.09,1.98,-.25,false,false,false,false);
addSmoothHair(melziUfo,melziHairMat);

{

  let base=new THREE.Vector3(0,.82,.55);
  const radii=[.17,.13,.09],lens=[.5,.42,.34],angles=[1.95,1.65,1.45];
  for(let i=0;i<3;i++){
    const a=angles[i],dir=new THREE.Vector3(0,Math.cos(a),Math.sin(a)),tot=lens[i]+radii[i]*2,c=base.clone().addScaledVector(dir,tot/2);
    addMesh(kangaroo,new THREE.CapsuleGeometry(radii[i],lens[i],5,9),i===2?rooDark:rooMat,c.x,c.y,c.z,a,0,0);
    base.addScaledVector(dir,tot-.06);
  }
}

player.position.set(0,0,8);scene.add(player);

// ---------- Multiplayer offline (player 2) ----------
const player2=new THREE.Group();
const avatar2=avatar.clone(true);player2.add(avatar2);player2.position.set(2,0,8);player2.rotation.y=0;scene.add(player2);
const camera2=new THREE.PerspectiveCamera(56,innerWidth/innerHeight,.1,180);
camera2.position.copy(player2.position).add(new THREE.Vector3(0,10.4,13.4));camera2.lookAt(player2.position.x,1,player2.position.z);
let player2Form='jaguar',player2LastShot=0,player2Ammo=30,player2Reloading=false;

function cameraOffset(){const a=innerWidth/innerHeight;if(a<.72)return new THREE.Vector3(0,13,17.5);if(a<1.05)return new THREE.Vector3(0,11.8,15.5);return new THREE.Vector3(0,10.4,13.4);}
camera.position.copy(player.position).add(cameraOffset());camera.lookAt(player.position.x,1,player.position.z);

// ---------- Fictional mercenary enemies ----------
const enemyUniformBase=new THREE.MeshStandardMaterial({color:0x3d423b,roughness:.86,metalness:.04});
const enemyVestBase=new THREE.MeshStandardMaterial({color:0x242622,roughness:.8,metalness:.08});
const enemyHelmetBase=new THREE.MeshStandardMaterial({color:0x2a2e2a,roughness:.52,metalness:.28});
const enemyMaskMat=new THREE.MeshStandardMaterial({color:0x1a1c1a,roughness:.95});
const enemyAccentBase=new THREE.MeshStandardMaterial({color:0x93322c,emissive:0x240505,emissiveIntensity:.45,roughness:.62});
const enemyGoggleMat=new THREE.MeshStandardMaterial({color:0x171c1f,metalness:.65,roughness:.2,emissive:0x3a2408,emissiveIntensity:.4});
const enemyPouchMat=new THREE.MeshStandardMaterial({color:0x1d1f1c,roughness:.88});
const enemyPackMat=new THREE.MeshStandardMaterial({color:0x33372f,roughness:.9});
const enemyGeos={
  leg:new THREE.CapsuleGeometry(.13,.5,4,8),boot:new THREE.BoxGeometry(.23,.14,.36),torso:new THREE.CapsuleGeometry(.34,.58,5,10),
  vest:new THREE.BoxGeometry(.64,.62,.36),pouch:new THREE.BoxGeometry(.16,.19,.09),pack:new THREE.BoxGeometry(.46,.5,.22),
  belt:new THREE.BoxGeometry(.6,.11,.4),neck:new THREE.CylinderGeometry(.1,.11,.16,8),arm:new THREE.CapsuleGeometry(.1,.5,4,8),
  head:new THREE.SphereGeometry(.21,12,9),helmet:new THREE.SphereGeometry(.27,12,8),goggles:new THREE.BoxGeometry(.28,.085,.08),
  band:new THREE.TorusGeometry(.245,.026,5,16)
};
function spawnEnemy(){
  const e=new THREE.Group();
  const uniformMat=enemyUniformBase.clone(),vestMat=enemyVestBase.clone(),helmetMat=enemyHelmetBase.clone();
  const flashMats=[uniformMat,vestMat,helmetMat];
  const model=new THREE.Group();e.add(model);
  const legL=new THREE.Group();legL.position.set(-.17,.82,0);model.add(legL);
  const legR=new THREE.Group();legR.position.set(.17,.82,0);model.add(legR);
  for(const leg of [legL,legR]){
    addMesh(leg,enemyGeos.leg,uniformMat,0,-.35,0);
    addMesh(leg,enemyGeos.boot,enemyMaskMat,0,-.75,.05);
  }
  addMesh(model,enemyGeos.torso,uniformMat,0,1.27,0);
  addMesh(model,enemyGeos.vest,vestMat,0,1.32,.02);
  for(const px of [-.19,0,.19])addMesh(model,enemyGeos.pouch,enemyPouchMat,px,1.11,.225,0,0,0,false,false);
  addMesh(model,enemyGeos.pack,enemyPackMat,0,1.38,-.25);
  addMesh(model,enemyGeos.belt,enemyMaskMat,0,.94,0,0,0,0,false,false);
  addMesh(model,enemyGeos.neck,enemyMaskMat,0,1.89,.01,0,0,0,false,false);
  const armL=new THREE.Group();armL.position.set(-.45,1.62,.02);model.add(armL);
  const armR=new THREE.Group();armR.position.set(.45,1.62,.02);model.add(armR);
  armL.rotation.x=-.55;armR.rotation.x=-.55;
  addMesh(armL,enemyGeos.arm,uniformMat,0,-.34,0);addMesh(armR,enemyGeos.arm,uniformMat,0,-.34,0);
  addMesh(model,enemyGeos.head,enemyMaskMat,0,2.0,.02,0,0,0,false,false);
  addMesh(model,enemyGeos.helmet,helmetMat,0,2.1,.015,0,0,0).scale.set(1,.82,1.06);
  addMesh(model,enemyGeos.goggles,enemyGoggleMat,0,2.0,.19,0,0,0,false,false);
  addMesh(model,enemyGeos.band,enemyAccentBase,0,2.055,.015,Math.PI/2,0,0,false,false);
  const rifle=createRifle();rifle.scale.setScalar(.95);rifle.rotation.y=Math.PI;rifle.position.set(.26,1.33,.25);model.add(rifle);
  const a=Math.random()*Math.PI*2,r=14.5+Math.random()*4.5;
  e.position.set(Math.cos(a)*r,0,Math.sin(a)*r);
  e.userData={hp:2+Math.floor(wave/3),speed:.9+wave*.12+Math.random()*.35,hit:0,flashUntil:0,flashMats,phase:Math.random()*6.28,walk:0,lane:(Math.random()-.5)*1.1,limbs:{legL,legR,armL,armR}};
  e.lookAt(player.position.x,0,player.position.z);
  scene.add(e);enemies.push(e);
}
function spawnCrocodile(){
  const e=new THREE.Group();
  const skin=new THREE.MeshStandardMaterial({color:0x55743e,roughness:.78,metalness:.03});
  const belly=new THREE.MeshStandardMaterial({color:0x91a56a,roughness:.82,metalness:.01});
  const dark=new THREE.MeshStandardMaterial({color:0x26331f,roughness:.88,metalness:.02});
  const eye=new THREE.MeshStandardMaterial({color:0xe9b82f,roughness:.35,emissive:0x4a3208,emissiveIntensity:.35});
  const tooth=new THREE.MeshStandardMaterial({color:0xf0ead2,roughness:.65,metalness:.01});
  const flashMats=[skin,belly,dark];
  const model=new THREE.Group();e.add(model);

  const body=addMesh(model,new THREE.SphereGeometry(.46,16,10),skin,0,.48,-.12,false,true,false,false);body.scale.set(.82,.48,1.65);
  const chest=addMesh(model,new THREE.SphereGeometry(.42,14,9),belly,0,.42,.28,false,true,false,false);chest.scale.set(.78,.36,1.05);

  const head=addMesh(model,new THREE.BoxGeometry(.82,.32,.72),dark,0,.66,.78,false,true,false,false);head.rotation.x=.03;
  const snout=addMesh(model,new THREE.BoxGeometry(.62,.20,1.02),skin,0,.60,1.32,false,true,false,false);
  const jaw=addMesh(model,new THREE.BoxGeometry(.64,.10,.94),belly,0,.45,1.28,false,true,false,false);
  for(const s of [-1,1]){
    addMesh(model,new THREE.SphereGeometry(.065,8,6),eye,s*.29,.86,.88,false,true,false,false);
    addMesh(model,new THREE.BoxGeometry(.12,.05,.10),dark,s*.31,.86,.89,false,true,false,false);
    const legFront=addMesh(model,new THREE.CapsuleGeometry(.09,.24,5,8),skin,s*.42,.25,.48,-.15,0,s*.15,false,true,false,false);
    legFront.scale.set(.9,.95,.9);
    const legBack=addMesh(model,new THREE.CapsuleGeometry(.11,.28,5,8),skin,s*.47,.20,-.58,.12,0,s*.18,false,true,false,false);
    legBack.scale.set(1.05,1.05,.9);
    for(let row=-1;row<=1;row++)addMesh(model,new THREE.ConeGeometry(.025,.10,5),tooth,s*.29,.55,row*.27+.98,Math.PI,0,0,false,false,false,false);
  }
  for(let i=0;i<7;i++){
    const z=-.72+i*.22;
    addMesh(model,new THREE.ConeGeometry(.08,.18,5),dark,0,.82+Math.sin(i*.7)*.015,z,false,false,false,false);
  }
  const tail=addMesh(model,new THREE.ConeGeometry(.27,.92,7),skin,0,.44,-1.05,-Math.PI/2,0,0,false,true,false,false);
  tail.scale.set(.82,.72,1);

  const a=Math.random()*Math.PI*2,r=14.5+Math.random()*4.5;
  e.position.set(Math.cos(a)*r,0,Math.sin(a)*r);
  const baseSpeed=1.65+wave*.12+Math.random()*.32;
  e.userData={hp:2+Math.floor(wave/3),speed:baseSpeed,hit:0,flashUntil:0,flashMats,phase:Math.random()*6.28,walk:0,lane:(Math.random()-.5)*1.1,limbs:{legL:null,legR:null,armL:null,armR:null},crocodile:true,model};
  e.lookAt(player.position.x,0,player.position.z);
  scene.add(e);enemies.push(e);
}
function spawnWave(){const t=document.getElementById('waveText');t.textContent='ONDATA '+wave+' IN ARRIVO';setTimeout(()=>{if(running&&t.textContent==='ONDATA '+wave+' IN ARRIVO')t.textContent='';},1600);const enemyCount=8+wave*3;for(let i=0;i<enemyCount;i++){const crocodileChance=.16+wave*.07;Math.random()<crocodileChance?spawnCrocodile():spawnEnemy();}}

// ---------- Combat state & effects ----------
let enemies=[],bullets=[],explosions=[],poops=[],smokes=[],fires=[],sparks=[],casings=[],muzzleFlashes=[],scorches=[],vurroScarves=[];
let running=false,wave=1,score=0,hp=100,ammo=30,reserve=180,reloading=false,weapon=0,lastShot=0,keys={},kills=0,weaponLevel=0,freeArena=false;
let player2BombReadyAt=0,player2ChangeReadyAt=0,player2VurroBoostActive=false;
let reversdKillsP1=0,reversdKillsP2=0,reversdLevelP1=0,reversdLevelP2=0;
let reversdHitNextP1=0,reversdHitNextP2=0;
const REVERSD_COLLISION_COOLDOWN=650;
const REVERSD_BIKE_DAMAGE=2;
const REVERSD_TRACTOR_DAMAGE=3;
const REVERSD_UFO_DAMAGE=2;
let vurroBoostActive=false,vurroBoostReadyAt=0,vurroAura=null,player2VurroAura=null;
let player2Lasers=[],p1Lasers=[];
const BOMB_COOLDOWN=10000,BOMB_RADIUS=6.5,BOMB_DAMAGE=6,POOP_RADIUS=1.5,POOP_BLAST_RADIUS=3,POOP_DAMAGE=3,CHANGE_COOLDOWN=5000,JUMP_MAX=7,JUMP_COOLDOWN=10000;
let bombReadyAt=0,form='jaguar',changeReadyAt=0,jumpCharges=JUMP_MAX,jumpRefreshAt=0,jumpState={active:false,t:0,duration:.62,start:null,end:null};
let dashReadyAt=0,shake=0,fxLightTime=0,fxLightMax=.4,fxLightPeak=0,reloadToken=0;
let walkPhase=0,movingAmt=0,selectedMode='singleplayer',selectedChar='jaguar';
let p1CharChosen=false,p2CharChosen=false,selectedP1Char='jaguar',selectedP2Char='jaguar';
const allies=[],flags=[],glassProjectiles=[],lexusCrates=[],lexusFireballs=[],piscioPuddles=[],lexusRabbits=[];
const HUMAN_ACTION_COOLDOWN=8000,HUMAN_ALLY_DURATION=10000,LEXUS_ACTION_COOLDOWN=5000,LEXUS_CRATE_DURATION=5000,LEXUS_CRATE_RADIUS=2.8,LEXUS_RABBIT_DAMAGE=2;
const REVERSD_ACTION_COOLDOWN=10000,REVERSD_CRATE_DURATION=7000,REVERSD_NOTE_DAMAGE=2,REVERSD_NOTE_INTERVAL=.65;
let reversdSubwoofers=[],reversdNotes=[],reversdBombReadyAt=0,player2ReversdBombReadyAt=0;
const glassPurpleMat=new THREE.MeshPhysicalMaterial({color:0xb98cff,transparent:true,opacity:.72,roughness:.12,metalness:.05,transmission:.25});
const liquidPurpleMat=new THREE.MeshStandardMaterial({color:0x6f32ba,emissive:0x35106b,emissiveIntensity:.8,roughness:.25,metalness:.15});
const allyMat=new THREE.MeshStandardMaterial({color:0x9f74ff,roughness:.55,metalness:.18});

function createPiscioPuddle(position,owner='p1'){
  const radius=1.35+weaponLevel*.12;
  const group=new THREE.Group();
  group.position.set(position.x,.025,position.z);
  const stain=new THREE.Mesh(new THREE.CircleGeometry(radius,24),new THREE.MeshBasicMaterial({color:0x8f43d8,transparent:true,opacity:.72,depthWrite:false,side:THREE.DoubleSide}));
  stain.rotation.x=-Math.PI/2;stain.renderOrder=1;group.add(stain);
  const rim=new THREE.Mesh(new THREE.RingGeometry(radius*.82,radius,32),new THREE.MeshBasicMaterial({color:0xc69cff,transparent:true,opacity:.55,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  rim.rotation.x=-Math.PI/2;rim.position.y=.008;rim.renderOrder=2;group.add(rim);
  scene.add(group);
  piscioPuddles.push({group,stain,rim,x:position.x,z:position.z,radius,expires:performance.now()+6000,nextDamage:performance.now()+500,owner});
  if(piscioPuddles.length>10){const old=piscioPuddles.shift();scene.remove(old.group);old.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}
}

const UP=new THREE.Vector3(0,1,0);
const bulletGeo=new THREE.CylinderGeometry(.02,.02,1.15,5);
const bulletMat=new THREE.MeshBasicMaterial({color:0xffc86a,toneMapped:false});
const triadBulletMat=new THREE.MeshBasicMaterial({color:0xffe2a4,toneMapped:false});
const casingGeo=new THREE.CylinderGeometry(.018,.018,.09,6);
const sparkGeo=new THREE.SphereGeometry(.035,5,4);
const sparkMats={orange:new THREE.MeshBasicMaterial({color:0xffa03c,toneMapped:false}),yellow:new THREE.MeshBasicMaterial({color:0xffd98a,toneMapped:false}),brown:new THREE.MeshBasicMaterial({color:0xc7915a,toneMapped:false})};
const smokeBaseMat=new THREE.SpriteMaterial({map:smokeTex,color:0x2d2925,transparent:true,depthWrite:false,opacity:.55});
const fireBaseMat=new THREE.SpriteMaterial({map:fireTex,color:0xffffff,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,opacity:.9});

function spawnSparks(pos,color,count,power){
  const mat=sparkMats[color]||sparkMats.orange;
  for(let i=0;i<count;i++){
    const m=new THREE.Mesh(sparkGeo,mat);m.position.copy(pos);m.scale.setScalar(.7+rnd()*1.3);
    const a=rnd()*6.28,sp=(.35+rnd())*power,life=.22+rnd()*.32;
    sparks.push({mesh:m,vel:new THREE.Vector3(Math.cos(a)*sp,.7+rnd()*power*.75,Math.sin(a)*sp),life,maxLife:life});
    scene.add(m);
    if(sparks.length>190){const old=sparks.shift();scene.remove(old.mesh);}
  }
}
function spawnSmoke(cx,cz,radius,color=0x2d2925,count=6,height=.55){
  for(let i=0;i<count;i++){
    const mat=smokeBaseMat.clone();mat.color.setHex(color);
    const s=new THREE.Sprite(mat),a=rnd()*6.28,r=rnd()*radius*.42;
    s.position.set(cx+Math.cos(a)*r,height+rnd()*.9,cz+Math.sin(a)*r);
    const startScale=.8+rnd()*1.15,life=1.25+rnd()*.85;s.scale.setScalar(startScale);mat.rotation=rnd()*6.28;mat.opacity=0;scene.add(s);
    smokes.push({sprite:s,life,maxLife:life,vel:new THREE.Vector3((rnd()-.5)*.55,.55+rnd()*.65,(rnd()-.5)*.55),startScale,grow:1.2+rnd()*1.2,baseOpacity:.36+rnd()*.2});
  }
}
function addScorch(cx,cz,radius,mat){
  const m=new THREE.Mesh(scorchGeo,mat);m.rotation.x=-Math.PI/2;m.position.set(cx,.018+(scorches.length%10)*.0007,cz);m.scale.setScalar(radius);m.renderOrder=1;scene.add(m);scorches.push(m);
  if(scorches.length>14){const old=scorches.shift();scene.remove(old);}
}
function spawnExplosionVisual(cx,cz,radius,kind){
  playExplosionSound();
  const bomb=kind==='bomb';
  const cfg=bomb?{color:0xff9a3c,core:0xfff1c9,ring:0xffd27a,light:0xff9c45,lightPower:55,sphereScale:1.45,coreScale:.8,maxBlast:.55,maxCore:.95,ring:.52,smokeColor:0x292521,smokeCount:8,smokeRadius:radius*.85,sparkColor:'orange',sparkCount:24,sparkPower:7.5,scorch:scorchMatBomb,shake:.42,lightTime:.45,fireCount:8,fireColor:0xffb15e,fireSpread:radius*.16,fireTint:1.2}
              :{color:0xa5652c,core:0xe2b274,ring:0xc08a4a,light:0xc27a3a,lightPower:34,sphereScale:.75,coreScale:.42,maxBlast:.42,maxCore:.82,ring:.46,smokeColor:0x34271c,smokeCount:6,smokeRadius:radius*.78,sparkColor:'brown',sparkCount:11,sparkPower:4,scorch:scorchMatPoop,shake:.22,lightTime:.32,fireCount:4,fireColor:0x9a6534,fireSpread:radius*.15,fireTint:.9};
  const blast=new THREE.Mesh(new THREE.SphereGeometry(1,20,14),new THREE.MeshBasicMaterial({color:cfg.color,transparent:true,opacity:cfg.maxBlast,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide}));
  blast.position.set(cx,bomb?1.05:.65,cz);blast.scale.setScalar(.25);scene.add(blast);
  const core=new THREE.Mesh(new THREE.SphereGeometry(1,16,10),new THREE.MeshBasicMaterial({color:cfg.core,transparent:true,opacity:cfg.maxCore,blending:THREE.AdditiveBlending,depthWrite:false}));
  core.position.copy(blast.position);core.scale.setScalar(.12);scene.add(core);
  const ring=new THREE.Mesh(new THREE.RingGeometry(.86,1,48),new THREE.MeshBasicMaterial({color:cfg.ring,transparent:true,opacity:.9,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  ring.rotation.x=-Math.PI/2;ring.position.set(cx,.07,cz);ring.scale.setScalar(.4);scene.add(ring);
  explosions.push({blast,core,ring,life:.62,maxLife:.62,radius,sphereScale:cfg.sphereScale,coreScale:cfg.coreScale,maxBlast:cfg.maxBlast,maxCore:cfg.maxCore,maxRing:cfg.ring});
  fxLight.position.set(cx,1.6,cz);fxLight.color.setHex(cfg.light);fxLightPeak=cfg.lightPower;fxLightTime=cfg.lightTime;fxLightMax=cfg.lightTime;
  addScorch(cx,cz,radius*.72,cfg.scorch);
  spawnSmoke(cx,cz,cfg.smokeRadius,cfg.smokeColor,cfg.smokeCount,bomb?.6:.35);
  spawnSparks(new THREE.Vector3(cx,.35,cz),cfg.sparkColor,cfg.sparkCount,cfg.sparkPower);
  for(let i=0;i<cfg.fireCount;i++){
    const mat=fireBaseMat.clone();mat.color.setHex(cfg.fireColor);mat.opacity=0;
    const s=new THREE.Sprite(mat),a=rnd()*6.28,rr=rnd()*cfg.fireSpread;
    s.position.set(cx+Math.cos(a)*rr,(bomb?.95:.6)+rnd()*.35,cz+Math.sin(a)*rr);
    const startScale=.55+rnd()*.55,life=.28+rnd()*.24;s.scale.setScalar(startScale);mat.rotation=rnd()*6.28;scene.add(s);
    fires.push({sprite:s,life,maxLife:life,startScale,grow:(bomb?2.4:1.5)+rnd()*1.1,baseOpacity:.72+rnd()*.22});
  }
  shake=Math.max(shake,cfg.shake);
}
function clearExplosions(){for(const ex of explosions){scene.remove(ex.blast,ex.core,ex.ring);ex.blast.geometry.dispose();ex.blast.material.dispose();ex.core.geometry.dispose();ex.core.material.dispose();ex.ring.geometry.dispose();ex.ring.material.dispose();}explosions=[];}

function shoot(){
  if(!running||reloading)return;
  if(form==='vurro'){
    const now=performance.now();const cooldown=vurroBoostActive?110:220;if(now-lastShot<cooldown)return;lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(0,1.35,0)).addScaledVector(forward,1.15);
    const scarf=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.72,5,8),vurroScarfGold);
    scarf.rotation.z=Math.PI/2;scarf.position.copy(start);scene.add(scarf);
    vurroScarves.push({mesh:scarf,dir:forward.clone(),owner:'p1',ownerPos:player,state:'out',life:3.2,speed:vurroBoostActive?20:13,damage:2,hit:false});
    return;
  }
  if(form==='melzi'){
    if(reversdLevelP1!==3)return;
    const now=performance.now();if(now-lastShot<175)return;lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(0,1.35,0)).addScaledVector(forward,1.45);
    const laser=new THREE.Mesh(new THREE.SphereGeometry(.06,6,4),new THREE.MeshBasicMaterial({color:0xff174f,toneMapped:false}));
    laser.position.copy(start);laser.scale.set(.7,.7,2.4);laser.quaternion.setFromUnitVectors(UP,forward);scene.add(laser);
    bullets.push({mesh:laser,userData:{dir:forward.clone(),life:.9,damage:9999,owner:'p1',laser:true}});
    return;
  }
  if(form==='lexus'){
    const now=performance.now();if(now-lastShot<140)return;
    lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(.28,1.42,0)).addScaledVector(forward,1.35);
    const fireball=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:0xff5a16,toneMapped:false}));
    fireball.position.copy(start);scene.add(fireball);
    const fireballRadius=.22+weaponLevel*.10;
    fireball.scale.setScalar(1+weaponLevel*.32);
    lexusFireballs.push({mesh:fireball,dir:forward.clone(),life:2.1,speed:17,damage:3,nextTick:now,radius:fireballRadius,owner:'p1'});
    const fm=new THREE.SpriteMaterial({map:flashTex,color:0xff681f,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false});
    const fs=new THREE.Sprite(fm);fs.position.copy(start);fs.scale.setScalar(.9);scene.add(fs);muzzleFlashes.push({sprite:fs,life:.06,maxLife:.06,maxScale:.9});
    return;
  }
  if(form==='human'){
    const now=performance.now();if(now-lastShot<150)return;
    lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(.28,1.42,0)).addScaledVector(forward,1.35);
    const cup=new THREE.Group();
    const rim=addMesh(cup,new THREE.TorusGeometry(.12,.025,8,16),glassPurpleMat,0,.16,0,Math.PI/2,0,0,false,false);
    const glass=addMesh(cup,new THREE.CylinderGeometry(.105,.075,.30,12,true),glassPurpleMat,0,0,0,false,false,false,false);
    const liquid=addMesh(cup,new THREE.CylinderGeometry(.074,.068,.08,12),liquidPurpleMat,0,-.10,0,false,false,false,false);
    cup.position.copy(start);cup.quaternion.setFromUnitVectors(UP,forward);scene.add(cup);
    glassProjectiles.push({mesh:cup,dir:forward.clone(),life:1.6,speed:16,damage:1,owner:'p1'});
    const fm=new THREE.SpriteMaterial({map:flashTex,color:0xb67cff,transparent:true,opacity:.9,blending:THREE.AdditiveBlending,depthWrite:false});
    const fs=new THREE.Sprite(fm);fs.position.copy(start);fs.scale.setScalar(.7);scene.add(fs);muzzleFlashes.push({sprite:fs,life:.05,maxLife:.05,maxScale:.7});
    return;
  }
  const now=performance.now();
  if(form==='kangaroo'&&weaponLevel>=3){
    if(now-lastShot<45)return;
    lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(0,1.35,0)).addScaledVector(forward,1.45);
    const laser=new THREE.Mesh(new THREE.SphereGeometry(.06,6,4),new THREE.MeshBasicMaterial({color:0xff174f,toneMapped:false}));
    laser.position.copy(start);laser.scale.set(.7,.7,2.4);laser.quaternion.setFromUnitVectors(UP,forward);scene.add(laser);
    bullets.push({mesh:laser,userData:{dir:forward.clone(),life:.9,damage:4,owner:'p1',laser:true}});
    return;
  }
  if(form==='jaguar'){
    if(now-lastShot<1000)return;
    lastShot=now;
    const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
    const start=player.position.clone().add(new THREE.Vector3(0,1.25,0)).addScaledVector(forward,1.85);
    const shell=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),new THREE.MeshStandardMaterial({color:0xff3b18,emissive:0x771100,emissiveIntensity:1.4,roughness:.35}));
    shell.position.copy(start);scene.add(shell);
    const radius=3+weaponLevel*.35;
    bullets.push({mesh:shell,userData:{dir:forward,life:1.8,damage:6,owner:'p1',rocket:true,radius}});
    const fm=new THREE.SpriteMaterial({map:flashTex,color:0xff7a24,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false});
    const fs=new THREE.Sprite(fm);fs.position.copy(start);fs.scale.setScalar(1.8);scene.add(fs);muzzleFlashes.push({sprite:fs,life:.09,maxLife:.09,maxScale:1.8});
    return;
  }
  const cooldown=weapon===1?430:weapon===2?175:95;
  if(now-lastShot<cooldown)return;
  if(ammo<=0){reload();return;}
  lastShot=now;ammo-=weapon===1?2:1;updateHUD();
  const base=player.rotation.y,forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
  const mDist=form==='kangaroo'?1.45:1.85,mY=form==='kangaroo'?1.35:1.25;
  const start=player.position.clone().add(new THREE.Vector3(0,mY,0)).addScaledVector(forward,mDist);
  const fm=new THREE.SpriteMaterial({map:flashTex,color:weapon===1?0xffe8b8:0xffd18c,transparent:true,opacity:1,blending:THREE.AdditiveBlending,depthWrite:false});
  const fs=new THREE.Sprite(fm);fs.position.copy(start);const fscale=(weapon===1?1.15:1.5)*(.85+rnd()*.3);fs.scale.setScalar(fscale);fm.rotation=rnd()*6.28;scene.add(fs);
  muzzleFlashes.push({sprite:fs,life:.055,maxLife:.055,maxScale:fscale});
  const right=new THREE.Vector3(Math.cos(base),0,-Math.sin(base));
  const casing=new THREE.Mesh(casingGeo,brassMat);casing.position.copy(start).addScaledVector(forward,-.35).addScaledVector(right,.2);casing.rotation.set(rnd()*3,rnd()*3,rnd()*3);scene.add(casing);
  casings.push({mesh:casing,vel:right.clone().multiplyScalar(.9+rnd()*.8).addScaledVector(forward,-.35).add(new THREE.Vector3(0,1.3+rnd()*.6,0)),spin:new THREE.Vector3((rnd()-.5)*16,(rnd()-.5)*16,(rnd()-.5)*16),life:1.1});
  if(casings.length>50){const old=casings.shift();scene.remove(old.mesh);}
  const kangarooLv1=form==='kangaroo'&&weaponLevel===1;
  const kangarooExtra=form==='kangaroo'&&weaponLevel>=2;
  const offsets=kangarooLv1?[-Math.PI/12,Math.PI/12]:kangarooExtra?[-Math.PI/12,-Math.PI/24,Math.PI/24,Math.PI/12]:weapon===2?[-Math.PI/4,0,Math.PI/4]:[0];
  for(const offset of offsets){
    const a=base+offset,dir=new THREE.Vector3(-Math.sin(a),0,-Math.cos(a)).normalize();
    const b=new THREE.Mesh(bulletGeo,weapon===2?triadBulletMat:bulletMat);
    b.quaternion.setFromUnitVectors(UP,dir);b.position.copy(start).addScaledVector(dir,.62);
    b.userData={dir,life:1.15,damage:weapon===1?3:1,owner:'p1'};scene.add(b);bullets.push(b);
  }
}
function reload(){
  if(reloading||reserve<=0||ammo>=(weapon===1?12:30))return;
  reloading=true;const token=++reloadToken;
  setTimeout(()=>{
    if(token!==reloadToken||!running)return;
    const cap=weapon===1?12:30,need=cap-ammo,got=Math.min(need,reserve);ammo+=got;reserve-=got;reloading=false;updateHUD();
  },weapon===1?1400:850);
}
function hurtEnemy(e,dmg){
  e.userData.hp-=dmg;e.userData.flashUntil=performance.now()+115;
  for(const m of e.userData.flashMats){m.emissive.setHex(0xffb36a);m.emissiveIntensity=1.35;}
  return e.userData.hp<=0;
}
function setReversdProgress(owner){
  const isP2=owner==='p2';
  if(isP2){
    if(player2Form!=='melzi')return;
    reversdKillsP2++;
    reversdLevelP2=reversdKillsP2>=30?3:reversdKillsP2>=20?2:reversdKillsP2>=10?1:0;
  }else{
    if(form!=='melzi')return;
    reversdKillsP1++;
    reversdLevelP1=reversdKillsP1>=30?3:reversdKillsP1>=20?2:reversdKillsP1>=10?1:0;
  }
  // Aggiorna modello e HUD nello stesso momento del nuovo livello, senza frame intermedi.
  updateReversdModel(owner);
  updateHUD();
}
function onEnemyKilled(owner='p1'){
  kills++;
  const ownerIsReversd=(owner==='p2'?player2Form==='melzi':form==='melzi');
  let heal=2;
  if(ownerIsReversd){
    const reversdLevel=owner==='p2'?reversdLevelP2:reversdLevelP1;
    heal=3+reversdLevel;
  }
  hp=Math.min(100,hp+heal);
  score+=100*wave;
  if(owner==='p2'){
    setReversdProgress('p2');
  }else{
    setReversdProgress('p1');
  }
  const level=Math.min(3,Math.floor(kills/10));
  if(level>weaponLevel){
    weaponLevel=level;
    const names=['POTENZIAMENTO DA RIMASTI','Potenziamento da Prod Ghey','Potenziamento da Feroci'];
    const title=weaponLevel===1?names[0]:weaponLevel===2?names[1]:names[2];
    const t=document.getElementById('waveText');
    t.textContent=title+' · LIVELLO '+weaponLevel;
    setTimeout(()=>{if(running&&t.textContent.startsWith(title))t.textContent='';},2200);
  }
  updateHUD();
}
function updateHUD(){
  document.getElementById('waveNum').textContent=wave;
  document.getElementById('hpText').textContent=Math.max(0,Math.ceil(hp));
  document.getElementById('hpFill').style.width=Math.max(0,hp)+'%';
  document.getElementById('score').textContent=String(score).padStart(6,'0');
  document.getElementById('ammo').innerHTML=ammo+' <span>/ '+reserve+'</span>';

  const characterData={
    jaguar:['Lanciagranate','Bomba'],
    kangaroo:['Carabina','Salta / Pooo'],
    human:['Bicchieri','Bandiera'],
    lexus:['Palle di fuoco','Coniglio'],
    vurro:['Sciarpa','Boost'],
    melzi:['Moto / Automobile / UFO','Nulla']
  };
  const data=characterData[form]||['Nulla','Nulla'];
  const transformLevel=form==='melzi'?reversdLevelP1:weaponLevel;
  const transformName=transformLevel===1?'Super':transformLevel===2?'Iper':transformLevel===3?'Ghey':'Base';

  document.getElementById('w1').textContent='01 '+data[0];
  document.getElementById('w2').textContent='02 '+data[1];
  const w3=document.getElementById('w3');
  w3.style.display='block';
  w3.textContent='03 '+transformName;
  document.querySelectorAll('.weapon').forEach(el=>el.classList.remove('active'));
}
function updateActionHUD(){
  const btn=document.getElementById('mobileBomb'),label=document.getElementById('actionLabel'),timer=document.getElementById('bombTimer');if(!btn||!label||!timer)return;
  if(form==='kangaroo'){
    const now=performance.now();if(jumpRefreshAt&&now>=jumpRefreshAt){jumpCharges=JUMP_MAX;jumpRefreshAt=0;}
    if(label.textContent!=='SALTA')label.textContent='SALTA';
    const cooling=jumpRefreshAt>0,rem=Math.max(0,jumpRefreshAt-now),text=cooling?((rem/1000).toFixed(1)+'s'):jumpCharges+'/'+JUMP_MAX;
    if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',cooling);btn.classList.toggle('empty',!cooling&&jumpCharges<=0);
  }else if(form==='human'){
    if(label.textContent!=='BANDIERA')label.textContent='BANDIERA';
    const rem=Math.max(0,bombReadyAt-performance.now()),cooling=rem>0,text=cooling?(rem/1000).toFixed(1)+'s':'PRONTO';
    if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',cooling);btn.classList.remove('empty');
  }else if(form==='melzi'){
    if(label.textContent!=='CASSA')label.textContent='CASSA';
    const rem=Math.max(0,reversdBombReadyAt-performance.now()),cooling=rem>0,text=cooling?(rem/1000).toFixed(1)+'s':'PRONTO';
    if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',cooling);btn.classList.remove('empty');
  }else{
    if(label.textContent!=='BOMBA')label.textContent='BOMBA';
    const rem=Math.max(0,bombReadyAt-performance.now()),cooling=rem>0,text=cooling?(rem/1000).toFixed(1)+'s':'PRONTO';
    if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',cooling);btn.classList.remove('empty');
  }
}
function updateChangeHUD(){
  const btn=document.getElementById('mobileChange'),timer=document.getElementById('changeTimer');if(!btn||!timer)return;
  const rem=Math.max(0,changeReadyAt-performance.now()),cooling=rem>0,text=cooling?(rem/1000).toFixed(1)+'s':'PRONTO';
  if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',cooling);
}
function updateReversdModel(owner='p1'){
  const isP1=owner==='p1';
  const active=isP1?form==='melzi':player2Form==='melzi';
  const level=isP1?reversdLevelP1:reversdLevelP2;
  const model=isP1?melzi:avatar2.children[5];
  if(!model)return;
  if(model===melzi){
    melziRider.visible=active&&(level===0||level===1||level===2);
    melziBike.visible=active&&level===0;
    melziCar.visible=active&&level===1;
    melziTractor.visible=active&&level===2;
    melziUfo.visible=active&&level===3;
  }else{
    const bike=model.getObjectByName('reversd-bike'),car=model.getObjectByName('reversd-car'),tractor=model.getObjectByName('reversd-tractor'),ufo=model.getObjectByName('reversd-ufo'),rider=model.getObjectByName('reversd-rider');
    if(rider)rider.visible=active&&(level===0||level===1||level===2);if(bike)bike.visible=active&&level===0;if(car)car.visible=active&&level===1;if(tractor)tractor.visible=active&&level===2;if(ufo)ufo.visible=active&&level===3;
    model.traverse(o=>{if(o.isMesh){const vehicle=o.parent&&['reversd-bike','reversd-tractor','reversd-ufo','reversd-rider'].includes(o.parent.name);if(vehicle){if(!o.userData.p2Purple){o.material=o.material?.clone?.()||o.material;o.userData.p2Purple=true;}if(o.material?.color)o.material.color.setHex(0x7b35a8);}}});
  }
}
function changeForm(){
  if(!running)return;const now=performance.now();if(now<changeReadyAt)return;
  changeReadyAt=now+CHANGE_COOLDOWN;
  if(form==='vurro'||form==='melzi'){
    form=form==='vurro'?'melzi':'vurro';
  }else{
    return;
  }
  if(form==='melzi'&&vurroAura){scene.remove(vurroAura);vurroAura=null;vurroBoostActive=false;}
  jaguar.visible=false;kangaroo.visible=false;human.visible=false;lexus.visible=false;vurro.visible=form==='vurro';melzi.visible=form==='melzi';
  updateReversdModel('p1');
  jumpState.active=false;avatar.position.y=0;jumpRefreshAt=0;if(form==='kangaroo')jumpCharges=JUMP_MAX;
  updateActionHUD();updateChangeHUD();
}
function kangarooJump(){
  if(!running||form!=='kangaroo'||jumpState.active)return;
  const now=performance.now();if(jumpRefreshAt&&now>=jumpRefreshAt){jumpCharges=JUMP_MAX;jumpRefreshAt=0;}
  if(jumpCharges<=0||now<jumpRefreshAt)return;
  jumpCharges--;if(jumpCharges===0)jumpRefreshAt=now+JUMP_COOLDOWN;updateActionHUD();
  const fwd=new THREE.Vector3(-Math.sin(player.rotation.y),0,-Math.cos(player.rotation.y));
  const end=player.position.clone().addScaledVector(fwd,2.6);
  end.x=THREE.MathUtils.clamp(end.x,-11.55,11.55);end.y=0;end.z=THREE.MathUtils.clamp(end.z,-11.55,11.55);
  if(pointBlocked(end.x,end.z,.52)){
    end.copy(player.position);
  }
  jumpState={active:true,t:0,duration:.62,start:player.position.clone(),end};
}
const poopMat=new THREE.MeshStandardMaterial({color:0x7f4f27,roughness:.94,metalness:0}),
      poopStainMat=new THREE.MeshBasicMaterial({color:0x2c1b0d,transparent:true,opacity:.38,depthWrite:false}),
      poopRingMat=new THREE.MeshBasicMaterial({color:0xe0a950,transparent:true,opacity:.42,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}),
      poopBaseGeo=new THREE.SphereGeometry(.38,10,7),poopMidGeo=new THREE.SphereGeometry(.28,10,7),poopTopGeo=new THREE.SphereGeometry(.18,9,6),poopRingGeo=new THREE.RingGeometry(.82,1,32);
function dropPoop(cx,cz){
  if(!running)return;
  const group=new THREE.Group();group.position.set(cx,0,cz);
  const stain=addMesh(group,new THREE.CircleGeometry(.68,20),poopStainMat,0,.019,0,-Math.PI/2,0,0,false,false);stain.renderOrder=1;
  const base=addMesh(group,poopBaseGeo,poopMat,0,.12,0);base.scale.set(1.45,.55,1.45);
  const mid=addMesh(group,poopMidGeo,poopMat,.09,.34,.03);mid.scale.set(1.2,.62,1.2);
  const top=addMesh(group,poopTopGeo,poopMat,-.04,.52,-.03);top.scale.set(1.1,.72,1.1);
  const ring=new THREE.Mesh(poopRingGeo,poopRingMat);ring.rotation.x=-Math.PI/2;ring.position.y=.045;ring.scale.setScalar(POOP_RADIUS);group.add(ring);
  scene.add(group);poops.push({group,ring,x:cx,z:cz});
  if(poops.length>12){const old=poops.shift();scene.remove(old.group);}
}
function clearPoops(){for(const p of poops)scene.remove(p.group);poops=[];}
function triggerPoop(index){
  const p=poops[index];if(!p)return;scene.remove(p.group);poops.splice(index,1);
  const cx=p.x,cz=p.z;spawnExplosionVisual(cx,cz,POOP_BLAST_RADIUS,'poop');
  for(let i=enemies.length-1;i>=0;i--){const e=enemies[i],dx=e.position.x-cx,dz=e.position.z-cz;if(dx*dx+dz*dz<=POOP_BLAST_RADIUS*POOP_BLAST_RADIUS){if(hurtEnemy(e,POOP_DAMAGE)){scene.remove(e);enemies.splice(i,1);onEnemyKilled('p1');}}}
  updateHUD();
}
function detonateBomb(){
  if(!running)return;const now=performance.now();if(now<bombReadyAt)return;
  bombReadyAt=now+BOMB_COOLDOWN;updateActionHUD();
  const cx=player.position.x,cz=player.position.z;spawnExplosionVisual(cx,cz,BOMB_RADIUS,'bomb');
  const center=player.position.clone();
  for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.position.distanceTo(center)<=BOMB_RADIUS){if(hurtEnemy(e,BOMB_DAMAGE)){scene.remove(e);enemies.splice(i,1);onEnemyKilled('p1');}}}
  updateHUD();
}
function deployHumanFlag(){
  if(!running||form!=='human')return;
  const now=performance.now();if(now<bombReadyAt)return;bombReadyAt=now+HUMAN_ACTION_COOLDOWN;updateActionHUD();
  const base=player.position.clone();
  const flag=new THREE.Group();
  const poleMat=new THREE.MeshStandardMaterial({color:0xb6a889,roughness:.28,metalness:.72});
  addMesh(flag,new THREE.CylinderGeometry(.035,.045,2.15,12),poleMat,0,1.075,0,false,false,false,false);
  addMesh(flag,new THREE.SphereGeometry(.075,10,8),poleMat,0,2.17,0,false,false,false,false);
  addMesh(flag,new THREE.CylinderGeometry(.045,.045,.13,12),poleMat,-.02,2.18,0,Math.PI/2,0,0,false,false);
  const colors=[0xffd21f,0x193ed0,0xd71920];
  const clothParts=[];
  for(let row=0;row<3;row++){
    for(let col=0;col<8;col++){
      const mat=new THREE.MeshStandardMaterial({color:colors[row],roughness:.82,metalness:.02,side:THREE.DoubleSide});
      const cloth=new THREE.Mesh(new THREE.PlaneGeometry(.13,.31,1,1),mat);
      cloth.position.set(.085+col*.125,1.82-row*.31,0);
      cloth.rotation.y=Math.sin(col*.9)*.025;
      cloth.userData={col,row,baseX:cloth.position.x};clothParts.push(cloth);flag.add(cloth);
    }
  }
  const whiteMat=new THREE.MeshBasicMaterial({color:0xfff4d2,side:THREE.DoubleSide});
  const starShape=new THREE.Shape();
  for(let k=0;k<14;k++){
    const r=k%2?0.018:.045,a=k*Math.PI/7-Math.PI/2;
    const x=Math.cos(a)*r,y=Math.sin(a)*r;
    k===0?starShape.moveTo(x,y):starShape.lineTo(x,y);
  }
  starShape.closePath();
  for(let i=0;i<8;i++){
    const a=i*Math.PI/4,rr=.10;
    const star=new THREE.Mesh(new THREE.ShapeGeometry(starShape),whiteMat);
    star.position.set(.30+Math.cos(a)*rr,1.30+Math.sin(a)*rr*.55,.002);flag.add(star);
  }
  flag.position.copy(base);flag.position.y=.02;flag.rotation.y=player.rotation.y;scene.add(flag);
  flags.push({mesh:flag,expires:now+HUMAN_ALLY_DURATION,clothParts,deployAt:now});
  for(let i=0;i<2;i++){
    const ally=new THREE.Group();
    const bodyMat=new THREE.MeshStandardMaterial({color:i?0x6a4ab1:0x9f74ff,roughness:.48,metalness:.22});
    addMesh(ally,new THREE.CapsuleGeometry(.24,.65,5,8),bodyMat,0,.78,0,0,0,0,false,false);
    const head=addMesh(ally,new THREE.SphereGeometry(.20,12,8),bodyMat,0,1.34,0,false,false,false,false);
    const visor=addMesh(ally,new THREE.BoxGeometry(.29,.08,.09),new THREE.MeshStandardMaterial({color:0x17151c,roughness:.25,metalness:.5}),0,1.38,.18,false,false,false,false);
    const rifle=addMesh(ally,new THREE.CylinderGeometry(.025,.025,.72,8),armorDarkMat,.30,.82,.10,Math.PI/2,0,.18,false,false);
    addMesh(ally,new THREE.CapsuleGeometry(.065,.34,4,6),bodyMat,-.20,.72,.10,0,0,.65,false,false);
    const a=i===0?-.70:.70,finalX=base.x+Math.cos(a)*1.55,finalZ=base.z+Math.sin(a)*1.55;
    ally.position.set(base.x+(Math.cos(a)*.15),-0.25,base.z+(Math.sin(a)*.15));
    ally.userData={expires:now+HUMAN_ALLY_DURATION,hit:0,spawnAt:now,from:ally.position.clone(),to:new THREE.Vector3(finalX,0,finalZ),head,visor,rifle,owner:'p1'};
    scene.add(ally);allies.push(ally);
  }
}
function createLexusStereo(owner){
  const stereo=new THREE.Group();stereo.position.set(owner.position.x,.06,owner.position.z);stereo.rotation.y=owner.rotation.y;
  const cardboard=new THREE.MeshStandardMaterial({color:0xb98a52,roughness:.82,metalness:0});
  const tape=new THREE.MeshStandardMaterial({color:0xd8c39a,roughness:.7,metalness:0});
  addMesh(stereo,new THREE.BoxGeometry(1.20,.82,1.02),cardboard,0,.41,0,false,false,false,false);
  addMesh(stereo,new THREE.BoxGeometry(.18,.84,.06),tape,0,.42,.515,false,false,false,false);
  addMesh(stereo,new THREE.BoxGeometry(.18,.84,.06),tape,0,.42,-.515,false,false,false,false);
  addMesh(stereo,new THREE.BoxGeometry(.82,.10,.06),tape,0,.83,0,false,false,false,false);
  for(const x of [-.48,.48])addMesh(stereo,new THREE.BoxGeometry(.12,.18,.025),tape,x,.12,.515,false,false,false,false);
  const ring=new THREE.Mesh(new THREE.RingGeometry(LEXUS_CRATE_RADIUS-.12,LEXUS_CRATE_RADIUS,32),new THREE.MeshBasicMaterial({color:0xff9a32,transparent:true,opacity:.36,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));ring.rotation.x=-Math.PI/2;ring.position.y=.025;stereo.add(ring);
  return {stereo,ring};
}
let elevatorAudioContext=null,elevatorNodes=null,elevatorTimer=null,elevatorMusicIntense=false;
let musicVolume=100,soundVolume=100;
try{
  const savedVolume=localStorage.getItem('musicVolume');
  if(savedVolume!==null)musicVolume=Math.max(0,Math.min(100,Number(savedVolume)||0));
  else if(localStorage.getItem('musicEnabled')==='off')musicVolume=0;
  const savedSoundVolume=localStorage.getItem('soundVolume');
  if(savedSoundVolume!==null)soundVolume=Math.max(0,Math.min(100,Number(savedSoundVolume)||0));
}catch{}
function applyElevatorMusicSetting(){
  if(!elevatorNodes)return;
  const ctx=elevatorAudioContext,now=ctx.currentTime;
  elevatorNodes.master.gain.cancelScheduledValues(now);
  elevatorNodes.wet.gain.cancelScheduledValues(now);
  if(musicVolume===0){elevatorNodes.master.gain.setValueAtTime(0,now);elevatorNodes.wet.gain.setValueAtTime(0,now);return;}
  elevatorNodes.master.gain.setTargetAtTime((elevatorMusicIntense?.004:.075)*musicVolume/100,now,.05);
  elevatorNodes.wet.gain.setTargetAtTime(.17*musicVolume/100,now,.05);
}
function setElevatorMusicIntensity(intense){
  elevatorMusicIntense=intense;
  applyElevatorMusicSetting();
}
function startElevatorMusic(){
  try{
    elevatorAudioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    if(elevatorAudioContext.state==='suspended')elevatorAudioContext.resume();
    if(elevatorNodes)return;
    const ctx=elevatorAudioContext,master=ctx.createGain(),compressor=ctx.createDynamicsCompressor();
    const reverb=ctx.createConvolver(),wet=ctx.createGain();
    compressor.threshold.value=-18;compressor.knee.value=12;compressor.ratio.value=3.2;
    master.gain.value=musicVolume===0?0:.075*musicVolume/100;wet.gain.value=.17*musicVolume/100;
    const impulseLength=Math.floor(ctx.sampleRate*.55),impulse=ctx.createBuffer(2,impulseLength,ctx.sampleRate);
    for(let channel=0;channel<2;channel++){
      const data=impulse.getChannelData(channel);
      for(let i=0;i<impulseLength;i++)data[i]=(Math.random()*2-1)*Math.pow(1-i/impulseLength,3.2);
    }
    reverb.buffer=impulse;master.connect(compressor);master.connect(reverb);reverb.connect(wet);wet.connect(compressor);compressor.connect(ctx.destination);

    const pluck=(frequency,time,duration=.32,volume=.075,pan=0)=>{
      const voice=ctx.createGain(),filter=ctx.createBiquadFilter(),panner=ctx.createStereoPanner();
      const string=ctx.createOscillator(),harmonic=ctx.createOscillator();
      string.type='triangle';string.frequency.setValueAtTime(frequency,time);
      harmonic.type='sine';harmonic.frequency.setValueAtTime(frequency*2,time);
      filter.type='lowpass';filter.frequency.setValueAtTime(Math.min(4200,frequency*9),time);filter.Q.value=.55;
      panner.pan.value=pan;voice.gain.setValueAtTime(.0001,time);voice.gain.linearRampToValueAtTime(volume,time+.008);
      voice.gain.exponentialRampToValueAtTime(.0001,time+duration);
      string.connect(filter);harmonic.connect(filter);filter.connect(voice);voice.connect(panner);panner.connect(master);panner.connect(reverb);
      string.start(time);harmonic.start(time);string.stop(time+duration+.03);harmonic.stop(time+duration+.03);
    };
    const chord=(notes,time)=>notes.forEach((note,index)=>pluck(note,time+index*.024,.24,.048,index===0?-.22:index===2?.22:0));
    const kick=(time)=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sine';
      osc.frequency.setValueAtTime(125,time);osc.frequency.exponentialRampToValueAtTime(48,time+.13);
      gain.gain.setValueAtTime(.16,time);gain.gain.exponentialRampToValueAtTime(.0001,time+.19);
      osc.connect(gain);gain.connect(master);osc.start(time);osc.stop(time+.2);
    };
    const noiseBuffer=ctx.createBuffer(1,Math.floor(ctx.sampleRate*.10),ctx.sampleRate),noiseData=noiseBuffer.getChannelData(0);
    for(let i=0;i<noiseData.length;i++)noiseData[i]=(Math.random()*2-1)*(1-i/noiseData.length);
    const softSnare=(time)=>{
      const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();src.buffer=noiseBuffer;
      filter.type='bandpass';filter.frequency.value=1900;filter.Q.value=.7;
      gain.gain.setValueAtTime(.0001,time);gain.gain.linearRampToValueAtTime(.045,time+.004);gain.gain.exponentialRampToValueAtTime(.0001,time+.085);
      src.connect(filter);filter.connect(gain);gain.connect(master);src.start(time);src.stop(time+.09);
    };

    const progression=[
      {bass:98,fifth:146.83,chord:[196,246.94,293.66]},
      {bass:73.42,fifth:110,chord:[146.83,185,220]},
      {bass:82.41,fifth:123.47,chord:[164.81,196,246.94]},
      {bass:65.41,fifth:98,chord:[130.81,164.81,196]}
    ];
    const melody=[392,null,493.88,587.33,493.88,null,440,392,329.63,null,392,493.88,440,null,392,null,
      392,null,440,493.88,587.33,null,493.88,440,392,null,329.63,392,440,null,392,null];
    let step=0;
    elevatorNodes={master,compressor,reverb,wet};
    const playBeat=()=>{
      if(!elevatorNodes)return;
      const now=ctx.currentTime,position=step%8,bar=Math.floor(step/8)%progression.length,phrase=progression[bar];
      if(position===0||position===4)pluck(position===0?phrase.bass:phrase.fifth,now,.34,.105,-.12);
      if(position===2||position===6)chord(phrase.chord,now);
      const lead=melody[step%melody.length];
      if(lead)pluck(lead,now,.42,.072,position<4?.16:-.16);
      if(position===0)kick(now);
      if(position===2||position===6)softSnare(now);
      step++;
    };
    playBeat();elevatorTimer=setInterval(playBeat,273);
  }catch{}
}
let lexusAudioContext=null,explosionNoiseBuffer=null;
function playExplosionSound(){
  if(soundVolume<=0)return;
  try{
    lexusAudioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    const ctx=lexusAudioContext;if(ctx.state==='suspended')ctx.resume();
    const now=ctx.currentTime,volume=soundVolume/100,master=ctx.createGain(),low=ctx.createOscillator(),lowGain=ctx.createGain();
    master.gain.setValueAtTime(volume,now);master.connect(ctx.destination);
    low.type='sine';low.frequency.setValueAtTime(105,now);low.frequency.exponentialRampToValueAtTime(36,now+.28);
    lowGain.gain.setValueAtTime(.68,now);lowGain.gain.exponentialRampToValueAtTime(.0001,now+.32);low.connect(lowGain);lowGain.connect(master);low.start(now);low.stop(now+.34);
    if(!explosionNoiseBuffer){
      const length=Math.floor(ctx.sampleRate*.32);explosionNoiseBuffer=ctx.createBuffer(1,length,ctx.sampleRate);
      const data=explosionNoiseBuffer.getChannelData(0);for(let i=0;i<length;i++)data[i]=(Math.random()*2-1)*(1-i/length);
    }
    const noise=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),noiseGain=ctx.createGain();
    noise.buffer=explosionNoiseBuffer;filter.type='lowpass';filter.frequency.setValueAtTime(1250,now);filter.frequency.exponentialRampToValueAtTime(260,now+.3);
    noiseGain.gain.setValueAtTime(.52,now);noiseGain.gain.exponentialRampToValueAtTime(.0001,now+.3);
    noise.connect(filter);filter.connect(noiseGain);noiseGain.connect(master);noise.start(now);noise.stop(now+.32);
    setTimeout(()=>{try{master.disconnect();}catch{}},400);
  }catch{}
}
function startLexusStereoSound(){
  if(soundVolume<=0)return null;
  try{
    lexusAudioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    if(lexusAudioContext.state==='suspended')lexusAudioContext.resume();
    const ctx=lexusAudioContext,master=ctx.createGain(),compressor=ctx.createDynamicsCompressor(),bassFilter=ctx.createBiquadFilter();
    compressor.threshold.value=-18;compressor.knee.value=12;compressor.ratio.value=5;
    bassFilter.type='lowpass';bassFilter.frequency.value=2400;
    master.gain.setValueAtTime(.0001,ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(.20*soundVolume/100,ctx.currentTime+.10);
    master.gain.setValueAtTime(.20*soundVolume/100,ctx.currentTime+LEXUS_CRATE_DURATION/1000-.20);
    master.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+LEXUS_CRATE_DURATION/1000);
    bassFilter.connect(compressor);compressor.connect(master);master.connect(ctx.destination);

    const bass=[],leads=[],kick=[];
    const bassNotes=[55,55,65.41,55,73.42,55,82.41,65.41];
    for(let i=0;i<2;i++){const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type=i?'square':'sawtooth';osc.frequency.value=bassNotes[0];gain.gain.value=.0001;osc.connect(gain);gain.connect(bassFilter);osc.start();bass.push({osc,gain});}
    [220,261.63,329.63,392,440,523.25].forEach(frequency=>{const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type='sawtooth';osc.frequency.value=frequency;gain.gain.value=.0001;osc.connect(gain);gain.connect(bassFilter);osc.start();leads.push({osc,gain});});

    let step=0;
    const tick=()=>{if(!lexusAudioContext)return;const now=ctx.currentTime;
      bass.forEach((node,i)=>{const frequency=bassNotes[(step+i)%bassNotes.length];node.osc.frequency.setTargetAtTime(frequency*(i?1.5:1),now,.008);node.gain.gain.cancelScheduledValues(now);node.gain.gain.setValueAtTime(i?.13:.24,now);node.gain.gain.exponentialRampToValueAtTime(.0001,now+.095);});
      const lead=leads[(step*2+Math.floor(step/4))%leads.length];lead.gain.gain.cancelScheduledValues(now);lead.gain.gain.setValueAtTime(.13,now);lead.gain.gain.exponentialRampToValueAtTime(.0001,now+.065);
      const kickOsc=ctx.createOscillator(),kickGain=ctx.createGain();kickOsc.type='sine';kickOsc.frequency.setValueAtTime(150,now);kickOsc.frequency.exponentialRampToValueAtTime(48,now+.09);kickGain.gain.setValueAtTime(.32,now);kickGain.gain.exponentialRampToValueAtTime(.0001,now+.10);kickOsc.connect(kickGain);kickGain.connect(master);kickOsc.start(now);kickOsc.stop(now+.11);kick.push(kickOsc);
      step++;
    };
    tick();const timer=setInterval(tick,125);
    setElevatorMusicIntensity(true);
    return {master,compressor,bassFilter,bass,leads,kick,timer,ctx};
  }catch{return null;}
}
function stopLexusStereoSound(sound){
  if(!sound)return;clearInterval(sound.timer);
  for(const node of [...(sound.bass||[]),...(sound.leads||[])]){try{node.osc.stop();}catch{}}
  for(const osc of sound.kick||[])try{osc.stop();}catch{}
  try{sound.bassFilter.disconnect();sound.compressor.disconnect();sound.master.disconnect();}catch{}
  if(!lexusCrates.some(crate=>crate.sound && crate.sound!==sound)){setElevatorMusicIntensity(false);}
}
function playLexusShowSound(){
  if(soundVolume<=0)return;
  try{
    elevatorAudioContext ||= new (window.AudioContext||window.webkitAudioContext)();
    const ctx=elevatorAudioContext;if(ctx.state==='suspended')ctx.resume();
    const now=ctx.currentTime,master=ctx.createGain();
    master.gain.setValueAtTime(.0001,now);
    master.gain.exponentialRampToValueAtTime(.14*soundVolume/100,now+.035);
    master.gain.exponentialRampToValueAtTime(.0001,now+1.05);
    master.connect(ctx.destination);
    [523.25,659.25,783.99,1046.5].forEach((frequency,index)=>{
      const start=now+index*.105,osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type='sine';osc.frequency.setValueAtTime(frequency,start);
      gain.gain.setValueAtTime(.0001,start);gain.gain.exponentialRampToValueAtTime(index===3?.62:.42,start+.018);
      gain.gain.exponentialRampToValueAtTime(.0001,start+.42);
      osc.connect(gain);gain.connect(master);osc.start(start);osc.stop(start+.44);
    });
    const sparkle=ctx.createOscillator(),sparkleGain=ctx.createGain();
    sparkle.type='triangle';sparkle.frequency.setValueAtTime(1318.51,now+.34);
    sparkleGain.gain.setValueAtTime(.0001,now+.34);sparkleGain.gain.exponentialRampToValueAtTime(.24,now+.37);sparkleGain.gain.exponentialRampToValueAtTime(.0001,now+.82);
    sparkle.connect(sparkleGain);sparkleGain.connect(master);sparkle.start(now+.34);sparkle.stop(now+.84);
    setTimeout(()=>{try{master.disconnect();}catch{}},1200);
  }catch{}
}
function createLexusRabbit(position,owner='p1'){
  playLexusShowSound();
  const rabbit=new THREE.Group();rabbit.position.set(position.x,.12,position.z);
  const white=new THREE.MeshStandardMaterial({color:0xf1eee4,roughness:.82,metalness:0});
  const warmWhite=new THREE.MeshStandardMaterial({color:0xe6e1d5,roughness:.88,metalness:0});
  const pink=new THREE.MeshStandardMaterial({color:0xdf9fa7,roughness:.58,metalness:.02});
  const dark=new THREE.MeshBasicMaterial({color:0x101014});

  // Anatomia da coniglio: tronco allungato, petto stretto, muso pronunciato e arti differenziati.
  const body=addMesh(rabbit,new THREE.SphereGeometry(.38,18,12),warmWhite,0,.44,-.08,false,false,false,false);body.scale.set(.82,.68,1.18);body.rotation.x=-.08;
  const chest=addMesh(rabbit,new THREE.SphereGeometry(.27,14,10),white,0,.40,.26,false,false,false,false);chest.scale.set(.78,.82,.72);
  const rump=addMesh(rabbit,new THREE.SphereGeometry(.32,16,10),warmWhite,0,.43,-.35,false,false,false,false);rump.scale.set(.92,.82,1.05);

  const neck=addMesh(rabbit,new THREE.SphereGeometry(.18,14,8),white,0,.67,.20,false,false,false,false);neck.scale.set(.82,.92,.78);
  const head=addMesh(rabbit,new THREE.SphereGeometry(.23,16,10),white,0,.76,.38,false,false,false,false);head.scale.set(.94,.82,1.12);
  const muzzle=addMesh(rabbit,new THREE.SphereGeometry(.13,14,8),warmWhite,0,.70,.58,false,false,false,false);muzzle.scale.set(.92,.62,1.12);

  const nose=addMesh(rabbit,new THREE.SphereGeometry(.045,10,8),pink,0,.74,.70,false,false,false,false);nose.scale.set(1.05,.72,.75);
  for(const s of [-1,1]){
    const cheek=addMesh(rabbit,new THREE.SphereGeometry(.105,12,8),warmWhite,s*.12,.70,.58,false,false,false,false);cheek.scale.set(.72,.55,.72);
    addMesh(rabbit,new THREE.SphereGeometry(.062,10,8),dark,s*.205,.82,.48,false,false,false,false).scale.set(.72,1.05,.42);
    const ear=addMesh(rabbit,new THREE.CapsuleGeometry(.075,.42,5,10),warmWhite,s*.13,1.03,.25,-.10,0,s*.13,false,false,false,false);ear.scale.set(.82,.92,.58);
    addMesh(rabbit,new THREE.CapsuleGeometry(.028,.28,5,8),pink,s*.13,1.06,.26,-.10,0,s*.13,false,false,false,false);

    // Zampe anteriori corte e posteriori lunghe e robuste.
    addMesh(rabbit,new THREE.CapsuleGeometry(.055,.24,5,8),warmWhite,s*.23,.27,.22,.18,0,s*.12,false,false,false,false);
    addMesh(rabbit,new THREE.CapsuleGeometry(.085,.34,6,8),warmWhite,s*.26,.20,-.22,-.12,0,s*.20,false,false,false,false).scale.set(.95,1,.72);
    addMesh(rabbit,new THREE.SphereGeometry(.105,10,6),warmWhite,s*.31,.09,-.28,false,false,false,false).scale.set(.85,.28,1.45);
    addMesh(rabbit,new THREE.SphereGeometry(.055,8,6),warmWhite,s*.14,.08,.25,false,false,false,false).scale.set(.72,.25,1.18);

    const whiskerMat=new THREE.LineBasicMaterial({color:0xcac3b4,transparent:true,opacity:.55});
    for(let i=-1;i<=1;i++){
      const a=new THREE.Vector3(s*.13,.70+i*.035,.68),b=new THREE.Vector3(s*.34,.71+i*.045,.79);
      rabbit.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a,b]),whiskerMat));
    }
  }
  addMesh(rabbit,new THREE.SphereGeometry(.085,10,8),warmWhite,0,.43,-.66,false,false,false,false).scale.set(1.0,.78,1.0);
  scene.add(rabbit);
  lexusRabbits.push({mesh:rabbit,level:1,kills:0,damage:LEXUS_RABBIT_DAMAGE,speed:2.25,expires:0,nextHit:0,owner});
  return rabbit;
}

function deployLexusCrate(){
  if(!running||form!=='lexus')return;
  const now=performance.now();if(now<bombReadyAt)return;bombReadyAt=now+LEXUS_ACTION_COOLDOWN;updateActionHUD();
  const position=player.position.clone();
  createLexusRabbit(position);
}
function createVurroAura(owner){
  const aura=new THREE.Mesh(new THREE.SphereGeometry(.82,16,10),new THREE.MeshBasicMaterial({color:0x050505,transparent:true,opacity:.42,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));
  aura.position.set(owner.position.x,1.15,owner.position.z);scene.add(aura);return aura;
}
function activateVurroBoost(owner,ownerNumber){
  if(!running)return;const now=performance.now();
  if(ownerNumber==='p1'){
    if(now<vurroBoostReadyAt)return;
    vurroBoostActive=true;vurroBoostReadyAt=now+8000;
    if(vurroAura)scene.remove(vurroAura);vurroAura=createVurroAura(owner);
  }else{
    if(now<player2VurroBoostReadyAt)return;
    player2VurroBoostActive=true;player2VurroBoostReadyAt=now+8000;
    if(player2VurroAura)scene.remove(player2VurroAura);player2VurroAura=createVurroAura(owner);
  }
}
let player2VurroBoostReadyAt=0;
function useAction(){if(!running)return;if(form==='melzi'){deployReversdSubwoofer();return;}if(form==='kangaroo')kangarooJump();else if(form==='human')deployHumanFlag();else if(form==='lexus')deployLexusCrate();else if(form==='vurro')activateVurroBoost(player,'p1');else detonateBomb();}

function createReversdSubwoofer(position,owner='p1'){
  const group=new THREE.Group();group.position.set(position.x,.12,position.z);scene.add(group);
  const black=new THREE.MeshStandardMaterial({color:0x111116,roughness:.55,metalness:.18});
  const purple=new THREE.MeshStandardMaterial({color:0x8d35b8,emissive:0x42145c,emissiveIntensity:.65,roughness:.35,metalness:.22});
  const chrome=new THREE.MeshStandardMaterial({color:0x9f86b9,emissive:0x32213d,emissiveIntensity:.25,roughness:.28,metalness:.7});
  const box=new THREE.Mesh(new THREE.BoxGeometry(1.05,1.65,1.05),black);box.position.y=.82;box.castShadow=true;box.receiveShadow=true;group.add(box);
  for(const z of [-.535,.535]){
    const cone=new THREE.Mesh(new THREE.CylinderGeometry(.36,.36,.12,20),purple);cone.position.set(0,.88,z);cone.rotation.x=Math.PI/2;group.add(cone);
    const cap=new THREE.Mesh(new THREE.CylinderGeometry(.16,.16,.13,16),chrome);cap.position.set(0,.88,z);cap.rotation.x=Math.PI/2;group.add(cap);
  }
  const sub=new THREE.Mesh(new THREE.CylinderGeometry(.58,.58,.14,20),purple);sub.position.set(0,.18,.56);sub.rotation.x=Math.PI/2;group.add(sub);
  const pulse=new THREE.Mesh(new THREE.RingGeometry(.78,1.18,32),new THREE.MeshBasicMaterial({color:0xb46bd8,transparent:true,opacity:.55,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,depthWrite:false}));pulse.rotation.x=-Math.PI/2;pulse.position.y=.03;group.add(pulse);
  reversdSubwoofers.push({mesh:group,pulse,owner,expires:performance.now()+REVERSD_CRATE_DURATION,nextShot:performance.now()+400});
}
function deployReversdSubwoofer(){
  if(!running||form!=='melzi')return;
  const now=performance.now();if(now<reversdBombReadyAt)return;reversdBombReadyAt=now+REVERSD_ACTION_COOLDOWN;
  createReversdSubwoofer(player.position,'p1');updateActionHUD();
}
function updateReversdSubwoofers(nowMs,dt){
  for(let i=reversdSubwoofers.length-1;i>=0;i--){
    const crate=reversdSubwoofers[i];
    crate.mesh.rotation.y+=dt*.8;
    crate.pulse.scale.setScalar(1+Math.sin(nowMs*.006)*.12);
    crate.pulse.material.opacity=.42+Math.sin(nowMs*.008)*.16;
    if(nowMs>=crate.nextShot){spawnReversdNote(crate);crate.nextShot=nowMs+REVERSD_NOTE_INTERVAL*1000;}
    if(nowMs>=crate.expires){scene.remove(crate.mesh);reversdSubwoofers.splice(i,1);}
  }
  for(let i=reversdNotes.length-1;i>=0;i--){
    const note=reversdNotes[i];note.life-=dt;
    let nearest=null,nearestDistance=Infinity;
    for(const enemy of enemies){const d=enemy.position.distanceToSquared(note.mesh.position);if(d<nearestDistance){nearestDistance=d;nearest=enemy;}}
    if(nearest){const direction=nearest.position.clone();direction.y=1.05;direction.sub(note.mesh.position).normalize();note.mesh.position.addScaledVector(direction,note.speed*dt);note.mesh.lookAt(nearest.position);}
    else note.mesh.position.addScaledVector(note.dir,note.speed*dt);
    if(nearest&&note.mesh.position.distanceToSquared(new THREE.Vector3(nearest.position.x,1.05,nearest.position.z))<.34*.34){
      if(hurtEnemy(nearest,REVERSD_NOTE_DAMAGE)){scene.remove(nearest);enemies.splice(enemies.indexOf(nearest),1);onEnemyKilled(note.owner);}else scene.remove(note.mesh);
      scene.remove(note.mesh);reversdNotes.splice(i,1);continue;
    }
    if(note.life<=0){scene.remove(note.mesh);reversdNotes.splice(i,1);}
  }
}
function deployReversdSubwooferP2(){
  if(!running||player2Form!=='melzi')return;
  const now=performance.now();if(now<player2ReversdBombReadyAt)return;player2ReversdBombReadyAt=now+REVERSD_ACTION_COOLDOWN;
  createReversdSubwoofer(player2.position,'p2');updateP2ActionHUD();
}
function updateP2ActionHUD(){
  const btn=document.getElementById('mobileBomb2'),timer=document.getElementById('bombTimer2');if(!btn||!timer)return;
  const label=btn.querySelector('b')||null;const rem=Math.max(0,player2ReversdBombReadyAt-performance.now());
  if(player2Form==='melzi'&&label&&label.textContent!=='CASSA')label.textContent='CASSA';
  const text=rem>0?(rem/1000).toFixed(1)+'s':'PRONTO';if(timer.textContent!==text)timer.textContent=text;btn.classList.toggle('cooling',rem>0);btn.classList.remove('empty');
}
function spawnReversdNote(crate){
  let nearest=null,nearestDistance=Infinity;
  for(const enemy of enemies){const d=enemy.position.distanceToSquared(crate.mesh.position);if(d<nearestDistance){nearestDistance=d;nearest=enemy;}}
  if(!nearest)return;
  const start=crate.mesh.position.clone();start.y=1.35;
  const target=nearest.position.clone();target.y=1.05;
  const dir=target.sub(start).normalize();
  const noteShape=new THREE.Shape();
  const s=.23;noteShape.moveTo(0,0);noteShape.lineTo(s*.3,s*.12);noteShape.lineTo(s*.3,s*.85);noteShape.lineTo(s*.1,s*.72);noteShape.lineTo(s*.1,s*.25);noteShape.lineTo(0,.18);noteShape.closePath();
  const note=new THREE.Mesh(new THREE.ShapeGeometry(noteShape),new THREE.MeshBasicMaterial({color:0xe3a7ff,side:THREE.DoubleSide,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));
  note.position.copy(start);note.rotation.x=-Math.PI/2;scene.add(note);reversdNotes.push({mesh:note,dir,speed:9,life:3,owner:crate.owner,target});
}
function clearEffects(){
  for(const crate of lexusCrates)stopLexusStereoSound(crate.sound);
  for(const puddle of piscioPuddles){scene.remove(puddle.group);puddle.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}
  piscioPuddles.length=0;
  clearExplosions();clearPoops();
  for(const s of smokes){scene.remove(s.sprite);s.sprite.material.dispose();}smokes=[];
  for(const f of fires){scene.remove(f.sprite);f.sprite.material.dispose();}fires=[];
  for(const s of sparks)scene.remove(s.mesh);sparks=[];
  for(const c of casings)scene.remove(c.mesh);casings=[];
  for(const f of muzzleFlashes){scene.remove(f.sprite);f.sprite.material.dispose();}muzzleFlashes=[];
  for(const s of scorches)scene.remove(s);scorches=[];
  for(const scarf of vurroScarves){scene.remove(scarf.mesh);scarf.mesh.geometry.dispose();scarf.mesh.material.dispose();}vurroScarves=[];
  for(const b of bullets){
    const mesh=b?.mesh||b;
    if(mesh){scene.remove(mesh);mesh.geometry?.dispose?.();mesh.material?.dispose?.();}
  }
  bullets=[];
  fxLightTime=0;fxLight.intensity=0;shake=0;
}
function endGame(win){
  running=false;jumpState.active=false;avatar.position.y=0;document.exitPointerLock?.();
  const p=document.getElementById('panel');p.style.display='flex';
  p.querySelector('.eyebrow').textContent=win?'MISSIONE COMPIUTA':'UNITÀ PERDUTA';
  p.querySelector('h1').innerHTML=win?'SETTORE<br>SICURO':'MISSIONE<br>FALLITA';
  p.querySelector('p').textContent=win?'Tutti i nemici neutralizzati. Punteggio finale '+score+'.':'I nemici hanno conquistato il settore. Punteggio finale '+score+'.';
  document.getElementById('modeSelect').style.display='none';
  document.getElementById('avatarSelect').style.display='none';
  document.getElementById('charPreview').style.display='none';
  document.getElementById('controlsSelect').style.display='none';
  document.getElementById('controlsInfo').style.display='none';
  document.getElementById('optionsSelect').style.display='none';
  const card=p.querySelector('.card');
  card.querySelector('#panelPlayAgain')?.remove();
  card.querySelector('#panelStayArena')?.remove();
  card.querySelector('#panelExitMenu')?.remove();
  card.querySelector('.endGameActions')?.remove();

  const actions=document.createElement('div');
  actions.className='endGameActions';
  actions.style.display='flex';
  actions.style.justifyContent='center';
  actions.style.flexWrap='wrap';
  actions.style.gap='10px';

  if(win){
    const stay=document.createElement('button');
    stay.type='button';
    stay.id='panelStayArena';
    stay.textContent='RESTa Nell\'Arena'.replace('RESTa','RESTA');
    stay.addEventListener('click',()=>{
      const panel=document.getElementById('panel');
      panel.style.display='none';
      document.getElementById('exitMenu').style.display='block';
      running=true;
      freeArena=true;
      waveTransition=false;
      gameToken++;
      document.getElementById('waveText').textContent='ARENA LIBERA';
      setTimeout(()=>{if(running)document.getElementById('waveText').textContent='';},2200);
    });
    actions.appendChild(stay);
  }

  const action=document.createElement('button');
  action.type='button';
  action.id='panelPlayAgain';
  action.textContent='GIOCA ANCORA';
  action.addEventListener('click',()=>{
    if(selectedMode==='offline'){
      p1CharChosen=true;p2CharChosen=true;
    }
    startSelectedGame();
  });

  const exit=document.createElement('button');
  exit.type='button';
  exit.id='panelExitMenu';
  exit.textContent='ESCI';
  exit.addEventListener('click',returnToMenu);

  actions.appendChild(action);
  actions.appendChild(exit);
  card.appendChild(actions);

  document.getElementById('exitMenu').style.display='none';
}

function returnToMenu(){
  running=false;freeArena=false;gameToken++;waveTransition=false;jumpState.active=false;avatar.position.y=0;
  document.exitPointerLock?.();
  reloadToken++;reloading=false;player2Reloading=false;keys={};

  for(const en of enemies)scene.remove(en);enemies=[];
  for(const cup of glassProjectiles){scene.remove(cup.mesh);cup.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}glassProjectiles.length=0;
  for(const ball of lexusFireballs)scene.remove(ball.mesh);lexusFireballs.length=0;
  for(const crate of lexusCrates){stopLexusStereoSound(crate.sound);scene.remove(crate.mesh);crate.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}lexusCrates.length=0;
  for(const rabbit of lexusRabbits){scene.remove(rabbit.mesh);rabbit.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}lexusRabbits.length=0;
  for(const ally of allies)scene.remove(ally);allies.length=0;
  for(const flag of flags)scene.remove(flag.mesh);flags.length=0;
  clearEffects();

  const p=document.getElementById('panel');p.style.display='flex';
  p.querySelector('.eyebrow').textContent='MI COLO';
  p.querySelector('h1').innerHTML='il mio prod<br>è ghey';
  p.querySelector('p').textContent='scegli la modalità di gioco';
  document.getElementById('panelPlayAgain')?.remove();
  document.getElementById('panelStayArena')?.remove();
  document.getElementById('panelExitMenu')?.remove();
  p.querySelector('.endGameActions')?.remove();
  p.querySelectorAll('button').forEach(button=>{
    if(/^(AVVIA|START)$/i.test(button.textContent.trim()))button.remove();
  });
  document.getElementById('modeSelect').style.display='block';
  document.getElementById('avatarSelect').style.display='none';
  document.getElementById('charPreview').style.display='none';
  document.getElementById('controlsSelect').style.display='none';
  document.getElementById('controlsInfo').style.display='none';
  document.getElementById('optionsSelect').style.display='none';
  document.querySelectorAll('.modeChoice').forEach(btn=>btn.classList.toggle('active',btn.dataset.mode===selectedMode));
  document.getElementById('panelSubtitle').textContent='scegli la modalità di gioco';
  document.getElementById('exitMenu').style.display='none';
}

document.getElementById('exitMenu').addEventListener('click',returnToMenu);

// ---------- Input ----------
let mouse=new THREE.Vector2(),mouseScreen=new THREE.Vector2(),waveTransition=false,gameToken=0;
const raycaster=new THREE.Raycaster();
const rayPlane=new THREE.Plane(new THREE.Vector3(0,1,0),0);
function getMouseAimViewport(){
  if(selectedMode!=='offline'||isTouchLayout())return {left:0,top:0,width:innerWidth,height:innerHeight,camera};
  if(innerWidth>=innerHeight){
    if(mouseScreen.x>=innerWidth/2)return {left:innerWidth/2,top:0,width:innerWidth/2,height:innerHeight,camera:camera2};
    return {left:0,top:0,width:innerWidth/2,height:innerHeight,camera};
  }
  if(mouseScreen.y>=innerHeight/2)return {left:0,top:innerHeight/2,width:innerWidth,height:innerHeight/2,camera};
  return {left:0,top:0,width:innerWidth,height:innerHeight/2,camera:camera2};
}
window.addEventListener('mousemove',e=>{
  if(!running||isTouchLayout())return;
  const rect=renderer.domElement.getBoundingClientRect();
  mouseScreen.set(e.clientX,e.clientY);
  const viewport=getMouseAimViewport();
  mouse.x=((e.clientX-viewport.left)/viewport.width)*2-1;
  mouse.y=-((e.clientY-viewport.top)/viewport.height)*2+1;
});
renderer.domElement.addEventListener('contextmenu',e=>{if(running&&!isTouchLayout())e.preventDefault();});
renderer.domElement.addEventListener('mousedown',e=>{
  if(!running||isTouchLayout())return;
  if(e.button===0)shoot();
  else if(e.button===2)useAction();
});

const moveStick=document.getElementById('moveStick'),aimStick=document.getElementById('aimStick');
const moveState={x:0,y:0,id:null},aimState={x:0,y:0,id:null};
function resetStick(el,state){state.x=0;state.y=0;state.id=null;el.style.setProperty('--knob-x','0px');el.style.setProperty('--knob-y','0px');}
function touchStick(el,e,state){
  const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,dx=e.clientX-cx,dy=e.clientY-cy,maxRadius=r.width*.38,dist=Math.hypot(dx,dy)||1,scale=dist>maxRadius?maxRadius/dist:1;
  state.x=dx*scale/maxRadius;state.y=dy*scale/maxRadius;
  el.style.setProperty('--knob-x',(state.x*maxRadius*.72)+'px');el.style.setProperty('--knob-y',(state.y*maxRadius*.72)+'px');
}
function bindStick(el,state){
  el.addEventListener('pointerdown',e=>{e.preventDefault();state.id=e.pointerId;try{el.setPointerCapture(e.pointerId);}catch{}touchStick(el,e,state);});
  el.addEventListener('pointermove',e=>{if(e.pointerId===state.id)touchStick(el,e,state);});
  el.addEventListener('pointerup',e=>{if(e.pointerId===state.id)resetStick(el,state);});
  el.addEventListener('pointercancel',e=>{if(e.pointerId===state.id)resetStick(el,state);});
  el.addEventListener('lostpointercapture',()=>resetStick(el,state));
}
bindStick(moveStick,moveState);bindStick(aimStick,aimState);
const moveStick2=document.getElementById('moveStick2'),aimStick2=document.getElementById('aimStick2');
const moveState2={x:0,y:0,id:null},aimState2={x:0,y:0,id:null};
bindStick(moveStick2,moveState2);bindStick(aimStick2,aimState2);
document.getElementById('mobileReload').addEventListener('pointerdown',e=>{e.preventDefault();reload();});
document.getElementById('mobileBomb').addEventListener('pointerdown',e=>{e.preventDefault();useAction();});
document.getElementById('mobileChange').addEventListener('pointerdown',e=>{e.preventDefault();changeForm();});
document.getElementById('mobileReload2').addEventListener('pointerdown',e=>{e.preventDefault();player2Reload();});
document.getElementById('mobileBomb2').addEventListener('pointerdown',e=>{e.preventDefault();if(player2Form==='melzi'){deployReversdSubwooferP2();}else if(player2Form==='kangaroo'){dropPoop(player2.position.x,player2.position.z);}else if(player2Form==='human'){deployHumanFlagP2();}else if(player2Form==='lexus'){deployLexusCrateP2();}else detonateBombP2();});
document.getElementById('mobileChange2').addEventListener('pointerdown',e=>{e.preventDefault();changePlayer2Form();});

function dash(){
  if(!running)return;const now=performance.now();if(now<dashReadyAt)return;dashReadyAt=now+1200;
  const dir=new THREE.Vector3(-Math.sin(player.rotation.y),0,-Math.cos(player.rotation.y));
  player.position.addScaledVector(dir,3.4);
  player.position.x=THREE.MathUtils.clamp(player.position.x,-10.7,10.7);player.position.z=THREE.MathUtils.clamp(player.position.z,-10.7,10.7);
}
window.addEventListener('keydown',e=>{
  if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();
  keys[e.code]=true;
  if(!running)return;
  if(e.code==='KeyQ'&&!e.repeat)shoot();
  if(e.code==='KeyE'&&!e.repeat)useAction();
  if(e.code==='KeyR')reload();
  if(e.code==='KeyB')useAction();
  if(e.code==='KeyC')changeForm();
  if(e.code==='Space')dash();
  if(selectedMode==='offline'&&e.code==='KeyK')changePlayer2Form();
  if(selectedMode==='offline'&&e.code==='KeyN')shootPlayer2();
  if(selectedMode==='offline'&&e.code==='KeyM'){if(player2Form==='melzi')deployReversdSubwooferP2();else if(player2Form==='kangaroo')dropPoop(player2.position.x,player2.position.z);else if(player2Form==='human')deployHumanFlagP2();else if(player2Form==='lexus')deployLexusCrateP2();else detonateBombP2();}
  if(selectedMode==='offline'&&e.code==='KeyJ')player2Reload();
  if(e.code==='Digit1'||e.code==='Digit2'){
    if(e.code==='Digit3'&&weaponLevel>=1){weapon=2;updateHUD();}else if(e.code==='Digit1'||e.code==='Digit2'){weapon=e.code==='Digit1'?0:1;ammo=weapon?12:30;reserve=weapon?60:180;reloading=false;updateHUD();}
  }
});
window.addEventListener('keyup',e=>keys[e.code]=false);

function changePlayer2Form(){
  if(!running)return;
  if(!(player2Form==='vurro'||player2Form==='melzi'))return;
  player2Form=player2Form==='vurro'?'melzi':'vurro';
  if(player2Form==='melzi'&&player2VurroAura){scene.remove(player2VurroAura);player2VurroAura=null;player2VurroBoostActive=false;}
  const kids=[...avatar2.children];
  kids.forEach((g,i)=>g.visible=i===0?player2Form==='jaguar':i===1?player2Form==='kangaroo':i===2?player2Form==='human':i===3?player2Form==='lexus':i===4?player2Form==='vurro':i===5?player2Form==='melzi':false);
  updateReversdModel('p2');
  player2ChangeReadyAt=performance.now()+CHANGE_COOLDOWN;
}
function deployHumanFlagP2(){
  const now=performance.now();if(now<player2BombReadyAt)return;player2BombReadyAt=now+HUMAN_ACTION_COOLDOWN;
  const base=player2.position.clone();
  const flag=new THREE.Group();const pole=new THREE.MeshStandardMaterial({color:0xb6a889,roughness:.28,metalness:.72});
  addMesh(flag,new THREE.CylinderGeometry(.035,.045,2.15,12),pole,0,1.075,0,false,false,false,false);
  const colors=[0xffd21f,0x193ed0,0xd71920],clothParts=[];
  for(let row=0;row<3;row++)for(let col=0;col<8;col++){const mat=new THREE.MeshStandardMaterial({color:colors[row],roughness:.82,side:THREE.DoubleSide});const cloth=new THREE.Mesh(new THREE.PlaneGeometry(.13,.31),mat);cloth.position.set(.085+col*.125,1.82-row*.31,0);cloth.userData={col,row,baseX:cloth.position.x};clothParts.push(cloth);flag.add(cloth);} 
  flag.position.copy(base);flag.position.y=.02;scene.add(flag);flags.push({mesh:flag,expires:now+HUMAN_ALLY_DURATION,clothParts,deployAt:now});
  for(let i=0;i<2;i++){
    const ally=new THREE.Group();
    const bodyMat=new THREE.MeshStandardMaterial({color:i?0x6a4ab1:0x9f74ff,roughness:.48,metalness:.22});
    addMesh(ally,new THREE.CapsuleGeometry(.24,.65,5,8),bodyMat,0,.78,0,0,0,0,false,false);
    const head=addMesh(ally,new THREE.SphereGeometry(.20,12,8),bodyMat,0,1.34,0,false,false,false,false);
    const visor=addMesh(ally,new THREE.BoxGeometry(.29,.08,.09),new THREE.MeshStandardMaterial({color:0x17151c,roughness:.25,metalness:.5}),0,1.38,.18,false,false,false,false);
    const rifle=addMesh(ally,new THREE.CylinderGeometry(.025,.025,.72,8),armorDarkMat,.30,.82,.10,Math.PI/2,0,.18,false,false);
    addMesh(ally,new THREE.CapsuleGeometry(.065,.34,4,6),bodyMat,-.20,.72,.10,0,0,.65,false,false);
    const a=i===0?-.70:.70,finalX=base.x+Math.cos(a)*1.55,finalZ=base.z+Math.sin(a)*1.55;
    ally.position.set(base.x+(Math.cos(a)*.15),-0.25,base.z+(Math.sin(a)*.15));
    ally.userData={expires:now+HUMAN_ALLY_DURATION,hit:0,spawnAt:now,from:ally.position.clone(),to:new THREE.Vector3(finalX,0,finalZ),head,visor,rifle,owner:'p2'};
    scene.add(ally);allies.push(ally);
  }
}
function deployLexusCrateP2(){
  if(!running||player2Form!=='lexus')return;
  const now=performance.now();if(now<player2BombReadyAt)return;player2BombReadyAt=now+LEXUS_ACTION_COOLDOWN;
  createLexusRabbit(player2.position.clone(),'p2');
}
function detonateBombP2(){
  const now=performance.now();if(now<player2BombReadyAt)return;player2BombReadyAt=now+BOMB_COOLDOWN;
  spawnExplosionVisual(player2.position.x,player2.position.z,BOMB_RADIUS,'bomb');
  for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.position.distanceTo(player2.position)<=BOMB_RADIUS){if(hurtEnemy(e,BOMB_DAMAGE)){scene.remove(e);enemies.splice(i,1);onEnemyKilled('p2');}}}updateHUD();
}
function player2Reload(){
  if(!running||player2Reloading||player2Ammo>=30)return;
  player2Reloading=true;
  setTimeout(()=>{if(running){player2Ammo=30;player2Reloading=false;}},850);
}
function shootPlayer2(){
  if(!running)return;
  const now=performance.now();if(now-player2LastShot<(player2Form==='lexus'?140:175))return;
  const base=player2.rotation.y;
  const forward=new THREE.Vector3(-Math.sin(base),0,-Math.cos(base)).normalize();
  const start=player2.position.clone().add(new THREE.Vector3(.28,1.42,0)).addScaledVector(forward,1.35);
  if(player2Form==='vurro'){
    const cooldown=player2VurroBoostActive?110:220;if(now-player2LastShot<cooldown)return;player2LastShot=now;
    const start=player2.position.clone().add(new THREE.Vector3(0,1.35,0)).addScaledVector(forward,1.15);
    const scarf=new THREE.Mesh(new THREE.CapsuleGeometry(.055,.72,5,8),vurroScarfGold);
    scarf.rotation.z=Math.PI/2;scarf.position.copy(start);scene.add(scarf);
    vurroScarves.push({mesh:scarf,dir:forward.clone(),owner:'p2',ownerPos:player2,state:'out',life:3.2,speed:player2VurroBoostActive?20:13,damage:2,hit:false});
    return;
  }
  if(player2Form==='melzi'){
    if(reversdLevelP2!==3)return;
    player2LastShot=now;
    const laser=new THREE.Mesh(new THREE.SphereGeometry(.06,6,4),new THREE.MeshBasicMaterial({color:0xff174f,toneMapped:false}));
    laser.position.copy(start);laser.scale.set(.7,.7,2.4);laser.quaternion.setFromUnitVectors(UP,forward);scene.add(laser);
    bullets.push({mesh:laser,userData:{dir:forward.clone(),life:.9,damage:9999,owner:'p2',laser:true}});
    return;
  }
  if(player2Form==='lexus'){
    player2LastShot=now;
    const fireball=new THREE.Mesh(new THREE.SphereGeometry(.18,10,8),new THREE.MeshBasicMaterial({color:0xff5a16,toneMapped:false}));
    fireball.position.copy(start);scene.add(fireball);
    const fireballRadius=.22+weaponLevel*.10;
    fireball.scale.setScalar(1+weaponLevel*.32);
    lexusFireballs.push({mesh:fireball,dir:forward.clone(),life:2.1,speed:17,damage:3,nextTick:now,owner:'p2',radius:fireballRadius});
    return;
  }
  if(player2Form==='human'){
    player2LastShot=now;
    const cup=new THREE.Group();
    addMesh(cup,new THREE.CylinderGeometry(.12,.09,.28,10),glassPurpleMat,0,0,0,false,false,false,false);
    addMesh(cup,new THREE.CylinderGeometry(.09,.09,.16,10),liquidPurpleMat,0,-.02,0,false,false,false,false);
    cup.position.copy(start);scene.add(cup);glassProjectiles.push({mesh:cup,dir:forward.clone(),life:1.8,speed:11,damage:1,owner:'p2'});
    return;
  }
  if(player2Form==='kangaroo'&&weaponLevel>=3){
    if(now-player2LastShot<45)return;
    player2LastShot=now;
    const laser=new THREE.Mesh(new THREE.SphereGeometry(.06,6,4),new THREE.MeshBasicMaterial({color:0xff174f,toneMapped:false}));
    laser.position.copy(start);laser.scale.set(.7,.7,2.4);laser.quaternion.setFromUnitVectors(UP,forward);scene.add(laser);
    bullets.push({mesh:laser,userData:{dir:forward.clone(),life:.9,damage:4,owner:'p2',laser:true}});
    return;
  }
  if(player2Form==='jaguar'){
    if(now-player2LastShot<1000)return;
    player2LastShot=now;
    const shell=new THREE.Mesh(new THREE.SphereGeometry(.38,12,8),new THREE.MeshStandardMaterial({color:0xff3b18,emissive:0x771100,emissiveIntensity:1.4,roughness:.35}));
    shell.position.copy(start);scene.add(shell);
    const radius=3+weaponLevel*.35;
    bullets.push({mesh:shell,userData:{dir:forward,life:1.8,damage:6,owner:'p2',rocket:true,radius}});
    return;
  }
  if(player2Reloading)return;
  if(player2Ammo<=0){player2Reload();return;}
  player2LastShot=now;player2Ammo--;
  const offsets=player2Form==='kangaroo'&&weaponLevel===1?[-Math.PI/12,Math.PI/12]:player2Form==='kangaroo'&&weaponLevel>=2?[-Math.PI/12,-Math.PI/24,Math.PI/24,Math.PI/12]:[0];
  for(const offset of offsets){
    const a=base+offset,dir=new THREE.Vector3(-Math.sin(a),0,-Math.cos(a)).normalize();
    const bullet=new THREE.Mesh(bulletGeo,weaponLevel>=2?triadBulletMat:bulletMat);
    bullet.quaternion.setFromUnitVectors(UP,dir);bullet.position.copy(start).addScaledVector(dir,.62);
    bullet.userData={dir,life:1.15,damage:1,owner:'p2'};scene.add(bullet);bullets.push(bullet);
  }
}

const modeSelect=document.getElementById('modeSelect'),avatarSelect=document.getElementById('avatarSelect'),charPreview=document.getElementById('charPreview');
document.addEventListener('pointerdown',startElevatorMusic,{once:true});
document.addEventListener('keydown',startElevatorMusic,{once:true});
let characterCategory='unemployed';

const previewData={
  jaguar:['JAGUAR','Arma primaria: lanciarazzi. Colpisce a distanza con esplosioni ad area.\nMossa speciale: bomba che danneggia tutti i nemici nelle vicinanze.'],
  kangaroo:['CANGURO','Arma primaria: carabina a raffica, più precisa ai livelli superiori.\nMossa speciale: salto agile e pooo che esplode quando azionato.'],
  human:['REYES','Arma primaria: bicchieri di vetro lanciati, efficaci a breve distanza.\nMossa speciale: bandiera con alleati per 10 secondi, cooldown 8 secondi.'],
  lexus:['LEXUS','Arma primaria: palle di fuoco esplosive con area crescente.\nMossa speciale: scatola che fa uscire un coniglio aggressivo per 5 secondi; aumenta potenza e dimensione coi nemici uccisi, poi esplode.'],
  vurro:['VICKX','Arma primaria: sciarpa dorata estensibile e riutilizzabile dopo il ritorno.\nMossa speciale: boost permanente fino alla fine del round, con aura nera.'],
  melzi:['REVERSD','Mossa speciale: subwoofer temporaneo che spara note musicali al nemico più vicino, cooldown 10 secondi.\nBase 0: moto con pilota umano.\nSuper a 10 kill: automobile con pilota umano e danno da collisione.\nIper a 20 kill: mammut che spacca le scatole.\nGhey a 30 kill: UFO con laser letale a distanza.']
};

const previewScene=new THREE.Scene();
previewScene.background=new THREE.Color(0x171020);
const previewRenderer=createRenderer({antialias:true,alpha:false});
previewRenderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));
previewRenderer.outputColorSpace=THREE.SRGBColorSpace;
previewRenderer.toneMapping=THREE.ACESFilmicToneMapping;
previewRenderer.toneMappingExposure=1.08;
const previewCamera=new THREE.PerspectiveCamera(34,320/220,.1,100);
previewCamera.position.set(3.7,2.15,5.2);
previewCamera.lookAt(0,1.05,0);
previewScene.add(new THREE.HemisphereLight(0xe6d8ff,0x24182f,2.1));
const previewKey=new THREE.DirectionalLight(0xffe7bd,3.2);previewKey.position.set(-3,5,4);previewScene.add(previewKey);
const previewFill=new THREE.DirectionalLight(0xbba7ff,1.7);previewFill.position.set(4,2,-3);previewScene.add(previewFill);
const previewFloor=new THREE.Mesh(new THREE.CircleGeometry(1.55,32),new THREE.MeshStandardMaterial({color:0x2c2038,roughness:.78,metalness:.08}));
previewFloor.rotation.x=-Math.PI/2;previewFloor.position.y=.01;previewScene.add(previewFloor);
let previewAvatar=null;
let previewDrag=false;
let previewDragX=0;
let previewTargetRotation=-.18;

function renderAvatarPreview(){
  if(!previewAvatar)return;
  const mount=document.getElementById('previewAvatar');
  const rect=mount.getBoundingClientRect();
  const width=Math.max(1,rect.width||320),height=Math.max(1,rect.height||220);
  previewRenderer.setSize(width,height,false);
  previewCamera.aspect=width/height;previewCamera.updateProjectionMatrix();
  previewAvatar.rotation.y=previewTargetRotation;
  previewRenderer.render(previewScene,previewCamera);
}

function showAvatarPreview(char){
  const mount=document.getElementById('previewAvatar');
  if(!previewAvatar){mount.appendChild(previewRenderer.domElement);previewAvatar=new THREE.Group();previewScene.add(previewAvatar);}
  previewAvatar.clear();
  const source={jaguar,kangaroo,human,lexus,vurro,melzi}[char];
  if(!source)return;
  const model=source.clone(true);model.visible=true;
  model.position.set(0,0,0);model.rotation.set(0,0,0);model.scale.setScalar(char==='jaguar'||char==='kangaroo'?source.scale.x:1);
  previewAvatar.add(model);
  previewTargetRotation=char==='jaguar'||char==='kangaroo'?-.12:-.18;
  renderAvatarPreview();
}

const previewAvatarMount=document.getElementById('previewAvatar');
previewAvatarMount.addEventListener('pointerdown',event=>{
  previewDrag=true;
  previewDragX=event.clientX;
  previewAvatarMount.setPointerCapture?.(event.pointerId);
  previewAvatarMount.classList.add('dragging');
});
previewAvatarMount.addEventListener('pointermove',event=>{
  if(!previewDrag)return;
  const dx=event.clientX-previewDragX;
  previewDragX=event.clientX;
  previewTargetRotation+=dx*.012;
  renderAvatarPreview();
});
const stopAvatarPreviewDrag=event=>{
  previewDrag=false;
  previewAvatarMount.classList.remove('dragging');
  if(event?.pointerId!==undefined&&previewAvatarMount.hasPointerCapture?.(event.pointerId))previewAvatarMount.releasePointerCapture(event.pointerId);
};
previewAvatarMount.addEventListener('pointerup',stopAvatarPreviewDrag);
previewAvatarMount.addEventListener('pointercancel',stopAvatarPreviewDrag);
previewAvatarMount.addEventListener('lostpointercapture',()=>{previewDrag=false;previewAvatarMount.classList.remove('dragging');});
function renderCharacterResults(category=characterCategory){
  characterCategory=category;
  const characters=category==='unemployed'?['human','lexus']:category==='prod'?['vurro','melzi']:category==='animals'?['jaguar','kangaroo']:['jaguar','kangaroo'];
  const results=document.getElementById('characterResults');
  results.innerHTML=characters.map(char=>`<button type="button" class="charChoice" data-char="${char}">${previewData[char][0]}</button>`).join('');
  document.querySelectorAll('.characterCategory').forEach(btn=>btn.classList.toggle('active',btn.dataset.category===category));
  results.querySelectorAll('.charChoice').forEach(btn=>btn.addEventListener('click',()=>{
    selectedChar=btn.dataset.char;
    results.querySelectorAll('.charChoice').forEach(b=>b.classList.toggle('active',b===btn));
    const [name,text]=previewData[selectedChar];
    document.getElementById('previewName').textContent=name;
    document.getElementById('previewText').innerHTML=text.replace('\n','<br>');
    avatarSelect.style.display='none';charPreview.style.display='block';
    showAvatarPreview(selectedChar);
    document.getElementById('panelSubtitle').textContent='anteprima personaggio';
  }));
}
function showAvatarSelection(){modeSelect.style.display='none';avatarSelect.style.display='block';charPreview.style.display='none';document.getElementById('controlsSelect').style.display='none';document.getElementById('controlsInfo').style.display='none';document.getElementById('optionsSelect').style.display='none';document.getElementById('panelSubtitle').textContent='scegli il tuo personaggio';document.getElementById('playerChoiceLabel').textContent=selectedMode==='offline'?(p1CharChosen?'GIOCATORE 2 — SCEGLI':'GIOCATORE 1 — SCEGLI'):'';renderCharacterResults(characterCategory);}
document.querySelectorAll('.modeChoice').forEach(btn=>btn.addEventListener('click',()=>{selectedMode=btn.dataset.mode;p1CharChosen=false;p2CharChosen=false;selectedP1Char='jaguar';selectedP2Char='jaguar';showAvatarSelection();}));
document.getElementById('modeBack').addEventListener('click',()=>{avatarSelect.style.display='none';charPreview.style.display='none';modeSelect.style.display='block';p1CharChosen=false;p2CharChosen=false;document.getElementById('panelSubtitle').textContent='scegli la modalità di gioco';});
document.querySelectorAll('.characterCategory').forEach(btn=>btn.addEventListener('click',()=>renderCharacterResults(btn.dataset.category)));
document.getElementById('previewBack').addEventListener('click',()=>showAvatarSelection());
document.getElementById('confirmChar').addEventListener('click',()=>{if(selectedMode==='offline'&&!p1CharChosen){selectedP1Char=selectedChar;p1CharChosen=true;document.querySelectorAll('.charChoice').forEach(b=>b.classList.remove('active'));showAvatarSelection();return;}if(selectedMode==='offline'&&!p2CharChosen){selectedP2Char=selectedChar;p2CharChosen=true;charPreview.style.display='none';startSelectedGame();return;}startSelectedGame();});
document.getElementById('openControls').addEventListener('click',()=>{modeSelect.style.display='none';document.getElementById('controlsSelect').style.display='block';document.getElementById('panelSubtitle').textContent='comandi di gioco';});
document.getElementById('phoneControls').addEventListener('click',()=>{document.getElementById('controlsSelect').style.display='none';document.getElementById('controlsInfo').style.display='block';document.getElementById('controlsText').innerHTML='TELEFONO: joystick sinistro per muovere; joystick destro per mirare e sparare.<br>Pulsanti: RIC. ricarica, CAMBIA forma, AZIONE abilità speciale.';});
document.getElementById('pcControls').addEventListener('click',()=>{document.getElementById('controlsSelect').style.display='none';document.getElementById('controlsInfo').style.display='block';document.getElementById('controlsText').innerHTML='GIOCATORE 1: WASD muove; tasto sinistro del mouse attacco primario (in alternativa Q); tasto destro mossa speciale (in alternativa E); R ricarica, C cambia.<br>GIOCATORE 2: FRECCE muove, N attacco primario, M mossa speciale, B ricarica, J cambia.';});
document.getElementById('controlsBack').addEventListener('click',()=>{document.getElementById('controlsSelect').style.display='none';modeSelect.style.display='block';document.getElementById('panelSubtitle').textContent='scegli la modalità di gioco';});
document.getElementById('controlsInfoBack').addEventListener('click',()=>{document.getElementById('controlsInfo').style.display='none';document.getElementById('controlsSelect').style.display='block';});
const musicVolumeSlider=document.getElementById('musicVolume'),musicVolumeValue=document.getElementById('musicVolumeValue');
const soundVolumeSlider=document.getElementById('soundVolume'),soundVolumeValue=document.getElementById('soundVolumeValue');
function updateMusicVolumeControl(){musicVolumeSlider.value=String(musicVolume);musicVolumeValue.value=`${musicVolume}%`;musicVolumeValue.textContent=`${musicVolume}%`;}
function updateSoundVolumeControl(){soundVolumeSlider.value=String(soundVolume);soundVolumeValue.value=`${soundVolume}%`;soundVolumeValue.textContent=`${soundVolume}%`;}
updateMusicVolumeControl();updateSoundVolumeControl();
document.getElementById('openOptions').addEventListener('click',()=>{modeSelect.style.display='none';document.getElementById('optionsSelect').style.display='block';document.getElementById('panelSubtitle').textContent='opzioni';updateMusicVolumeControl();updateSoundVolumeControl();});
musicVolumeSlider.addEventListener('input',()=>{musicVolume=Math.max(0,Math.min(100,Number(musicVolumeSlider.value)));try{localStorage.setItem('musicVolume',String(musicVolume));}catch{}updateMusicVolumeControl();applyElevatorMusicSetting();if(musicVolume>0&&!elevatorNodes)startElevatorMusic();});
soundVolumeSlider.addEventListener('input',()=>{soundVolume=Math.max(0,Math.min(100,Number(soundVolumeSlider.value)));try{localStorage.setItem('soundVolume',String(soundVolume));}catch{}updateSoundVolumeControl();});
document.getElementById('optionsBack').addEventListener('click',()=>{document.getElementById('optionsSelect').style.display='none';modeSelect.style.display='block';document.getElementById('panelSubtitle').textContent='scegli la modalità di gioco';});

function startSelectedGame(){
  gameToken++;
  const p=document.getElementById('panel');p.style.display='none';
  document.getElementById('panelPlayAgain')?.remove();
  document.getElementById('exitMenu').style.display='block';
  running=true;freeArena=false;wave=1;score=0;hp=100;ammo=30;reserve=180;weapon=0;kills=0;weaponLevel=0;
  reversdKillsP1=0;reversdKillsP2=0;reversdLevelP1=0;reversdLevelP2=0;
  const p1Selected=selectedMode==='offline'?selectedP1Char:selectedChar;
  const p2Selected=selectedMode==='offline'?selectedP2Char:p1Selected;
  form=p1Selected==='human'?'human':p1Selected==='lexus'?'lexus':p1Selected==='kangaroo'?'kangaroo':p1Selected==='vurro'?'vurro':p1Selected==='melzi'?'melzi':'jaguar';
  jaguar.visible=form==='jaguar';kangaroo.visible=form==='kangaroo';human.visible=form==='human';lexus.visible=form==='lexus';vurro.visible=form==='vurro';melzi.visible=form==='melzi';
  jumpCharges=JUMP_MAX;jumpRefreshAt=0;jumpState.active=false;avatar.position.y=0;jaguarLegs.forEach(l=>l.rotation.x=0);rooLegs.forEach(l=>l.rotation.x=0);movingAmt=0;walkPhase=0;
  enemies.forEach(en=>scene.remove(en));enemies=[];
  for(const cup of glassProjectiles){scene.remove(cup.mesh);cup.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});}glassProjectiles.length=0;
  for(const ball of lexusFireballs)scene.remove(ball.mesh);lexusFireballs.length=0;
  for(const crate of lexusCrates){stopLexusStereoSound(crate.sound);scene.remove(crate.mesh);}lexusCrates.length=0;
  for(const ally of allies)scene.remove(ally);allies.length=0;
  for(const flag of flags)scene.remove(flag.mesh);flags.length=0;
  clearEffects();reloadToken++;reloading=false;bombReadyAt=0;reversdBombReadyAt=0;player2ReversdBombReadyAt=0;changeReadyAt=0;player2ChangeReadyAt=0;dashReadyAt=0;lastShot=0;player2LastShot=0;waveTransition=false;keys={};
  for(const crate of reversdSubwoofers)scene.remove(crate.mesh);reversdSubwoofers=[];
  for(const note of reversdNotes)scene.remove(note.mesh);reversdNotes=[];
  vurroBoostActive=false;player2VurroBoostActive=false;vurroBoostReadyAt=0;player2VurroBoostReadyAt=0;if(vurroAura){scene.remove(vurroAura);vurroAura=null;}if(player2VurroAura){scene.remove(player2VurroAura);player2VurroAura=null;}
  player.position.set(0,0,8);player.rotation.y=0;player.userData={};
  player2.position.set(2,0,8);player2.rotation.y=0;player2Form=p2Selected==='human'?'human':p2Selected==='lexus'?'lexus':p2Selected==='kangaroo'?'kangaroo':p2Selected==='vurro'?'vurro':p2Selected==='melzi'?'melzi':'jaguar';player2Ammo=30;player2Reloading=false;player2BombReadyAt=0;
  if(avatar2.children[0])avatar2.children[0].visible=player2Form==='jaguar';if(avatar2.children[1])avatar2.children[1].visible=player2Form==='kangaroo';if(avatar2.children[2])avatar2.children[2].visible=player2Form==='human';if(avatar2.children[3])avatar2.children[3].visible=player2Form==='lexus';if(avatar2.children[4])avatar2.children[4].visible=player2Form==='vurro';if(avatar2.children[5])avatar2.children[5].visible=player2Form==='melzi';
  camera.position.copy(player.position).add(cameraOffset());camera.lookAt(player.position.x,1,player.position.z);
  camera2.position.copy(player2.position).add(cameraOffset());camera2.lookAt(player2.position.x,1,player2.position.z);
  spawnWave();updateReversdModel('p1');updateReversdModel('p2');updateHUD();updateActionHUD();updateChangeHUD();
}

// ---------- Frame loop ----------
function updateDust(dt){
  for(let i=0;i<dustCount;i++){
    const k=i*3;
    dustPos[k]+=dustVel[k]*dt;dustPos[k+1]+=dustVel[k+1]*dt;dustPos[k+2]+=dustVel[k+2]*dt;
    if(dustPos[k]>18)dustPos[k]=-18;else if(dustPos[k]<-18)dustPos[k]=18;
    if(dustPos[k+2]>18)dustPos[k+2]=-18;else if(dustPos[k+2]<-18)dustPos[k+2]=18;
    if(dustPos[k+1]>.1&&dustPos[k+1]<6.4&&(dustPos[k+1]<.4||dustPos[k+1]>6.1))dustVel[k+1]*=-1;
    if(dustPos[k+1]<.05)dustPos[k+1]=6.4;else if(dustPos[k+1]>6.5)dustPos[k+1]=.2;
  }
  dustGeo.attributes.position.needsUpdate=true;
}
const mammothFalls=[];
function updateEffects(dt){
  const nowMs=performance.now();
  for(let i=mammothFalls.length-1;i>=0;i--){
    const fall=mammothFalls[i];
    fall.elapsed=Math.min(fall.duration,fall.elapsed+dt);
    const t=fall.elapsed/fall.duration;
    const eased=t*t*(3-2*t);
    const angle=fall.direction*eased*Math.PI*1.18;
    if(fall.axis==='z')fall.mesh.rotation.z=fall.startRotationZ+angle;
    else fall.mesh.rotation.x=fall.startRotationX+angle;
    fall.mesh.rotation.y+=dt*(fall.direction*1.35);
    fall.mesh.position.x=fall.startPositionX+(fall.axis==='z'?fall.direction*eased*.46:0);
    fall.mesh.position.z=fall.startPositionZ+(fall.axis==='x'?fall.direction*eased*.46:0);
    fall.mesh.position.y=Math.max(-.18,fall.startPositionY+eased*.36-Math.sin(Math.PI*t)*.18-eased*.78);
    if(fall.elapsed>=fall.duration){
      scene.remove(fall.mesh);
      mammothFalls.splice(i,1);
    }
  }

  for(let i=vurroScarves.length-1;i>=0;i--){
    const scarf=vurroScarves[i];
    if(scarf.state==='out'){
      scarf.mesh.position.addScaledVector(scarf.dir,scarf.speed*dt);
      if(scarf.mesh.position.distanceTo(scarf.ownerPos.position)>6.5)scarf.state='return';
    }else{
      const ownerPos=scarf.ownerPos.position.clone().add(new THREE.Vector3(0,1.35,0));
      const returnDir=ownerPos.sub(scarf.mesh.position);
      const distance=returnDir.length();
      if(distance<.45){
        scene.remove(scarf.mesh);scarf.mesh.geometry.dispose();scarf.mesh.material.dispose();vurroScarves.splice(i,1);continue;
      }
      scarf.mesh.position.addScaledVector(returnDir.normalize(),scarf.speed*1.15*dt);
    }
    scarf.life-=dt;
    for(let j=enemies.length-1;j>=0;j--){
      const enemy=enemies[j];
      if(scarf.mesh.position.distanceToSquared(enemy.position.clone().add(new THREE.Vector3(0,.8,0)))<=.72*.72){
        if(hurtEnemy(enemy,scarf.damage)){scene.remove(enemy);enemies.splice(j,1);onEnemyKilled(scarf.owner||'p1');}
        if(scarf.state==='out')scarf.state='return';
      }
    }
    if(scarf.life<=0){
      scene.remove(scarf.mesh);scarf.mesh.geometry.dispose();scarf.mesh.material.dispose();vurroScarves.splice(i,1);
    }
  }
  for(let i=explosions.length-1;i>=0;i--){
    const ex=explosions[i];ex.life-=dt;const t=Math.min(1,1-Math.max(0,ex.life/ex.maxLife)),e=t*t*(3-2*t);
    ex.blast.scale.setScalar(.25+e*ex.sphereScale);ex.blast.material.opacity=(1-e)*ex.maxBlast;
    ex.core.scale.setScalar(.12+e*ex.coreScale);ex.core.material.opacity=Math.max(0,1-t*1.12)*ex.maxCore;
    ex.ring.scale.setScalar(.4+e*(ex.radius-.4));ex.ring.material.opacity=(1-t)*ex.maxRing;
    if(ex.life<=0){
      scene.remove(ex.blast,ex.core,ex.ring);ex.blast.geometry.dispose();ex.blast.material.dispose();ex.core.geometry.dispose();ex.core.material.dispose();ex.ring.geometry.dispose();ex.ring.material.dispose();explosions.splice(i,1);
    }
  }
  if(fxLightTime>0){fxLightTime=Math.max(0,fxLightTime-dt);fxLight.intensity=Math.pow(fxLightTime/fxLightMax,2)*fxLightPeak;}
  for(let i=smokes.length-1;i>=0;i--){
    const s=smokes[i];s.life-=dt;
    if(s.life<=0){scene.remove(s.sprite);s.sprite.material.dispose();smokes.splice(i,1);continue;}
    const age=1-s.life/s.maxLife;s.sprite.position.addScaledVector(s.vel,dt);s.vel.multiplyScalar(1-dt*.45);
    s.sprite.scale.setScalar(s.startScale+age*s.grow);
    s.sprite.material.opacity=s.baseOpacity*Math.min(1,age*8)*Math.pow(s.life/s.maxLife,1.15);
  }
  for(let i=fires.length-1;i>=0;i--){
    const f=fires[i];f.life-=dt;
    if(f.life<=0){scene.remove(f.sprite);f.sprite.material.dispose();fires.splice(i,1);continue;}
    const age=1-f.life/f.maxLife;
    f.sprite.scale.setScalar(f.startScale+age*f.grow);
    f.sprite.material.opacity=f.baseOpacity*Math.min(1,age*14)*Math.pow(f.life/f.maxLife,1.3);
  }
  for(let i=sparks.length-1;i>=0;i--){
    const s=sparks[i];s.life-=dt;
    if(s.life<=0){scene.remove(s.mesh);sparks.splice(i,1);continue;}
    s.vel.y-=9.5*dt;s.mesh.position.addScaledVector(s.vel,dt);
    const k=Math.max(.15,s.life/s.maxLife);s.mesh.scale.setScalar(k*1.4);
  }
  for(let i=casings.length-1;i>=0;i--){
    const c=casings[i];c.life-=dt;
    if(c.life<=0){scene.remove(c.mesh);casings.splice(i,1);continue;}
    c.vel.y-=9.8*dt;c.mesh.position.addScaledVector(c.vel,dt);
    if(c.mesh.position.y<.025){c.mesh.position.y=.025;c.vel.y=Math.abs(c.vel.y)*.28;c.vel.x*=.55;c.vel.z*=.55;c.spin.multiplyScalar(.4);}
    c.mesh.rotation.x+=c.spin.x*dt;c.mesh.rotation.y+=c.spin.y*dt;c.mesh.rotation.z+=c.spin.z*dt;
  }
  for(let i=muzzleFlashes.length-1;i>=0;i--){
    const f=muzzleFlashes[i];f.life-=dt;
    if(f.life<=0){scene.remove(f.sprite);f.sprite.material.dispose();muzzleFlashes.splice(i,1);continue;}
    const k=f.life/f.maxLife;f.sprite.material.opacity=k;f.sprite.scale.setScalar(f.maxScale*(1+(1-k)*.35));
  }
  for(const lasers of [p1Lasers,player2Lasers]){
    for(let i=lasers.length-1;i>=0;i--){if(nowMs>=lasers[i].expires){scene.remove(lasers[i].line);lasers[i].line.geometry.dispose();lasers[i].line.material.dispose();lasers.splice(i,1);}}
  }
  if(poops.length){const pt=performance.now()*.004,ps=1+Math.sin(pt)*.06;poopRingMat.opacity=.4+Math.sin(pt)*.1;for(const p of poops)p.ring.scale.setScalar(POOP_RADIUS*ps);}

  for(let i=lexusFireballs.length-1;i>=0;i--){
    const b=lexusFireballs[i];b.life-=dt;b.mesh.position.addScaledVector(b.dir,b.speed*dt);
    let hit=false;
    for(let j=enemies.length-1;j>=0;j--){const e=enemies[j];const enemyPos=e.position.clone();enemyPos.y+=.9;const hitRadius=b.radius+.38;if(enemyPos.distanceToSquared(b.mesh.position)<hitRadius*hitRadius){if(hurtEnemy(e,b.damage)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(b.owner||'p1');}hit=true;break;}}
    if(hit||b.life<=0){scene.remove(b.mesh);b.mesh.geometry.dispose();b.mesh.material.dispose();lexusFireballs.splice(i,1);}
  }
  for(let i=piscioPuddles.length-1;i>=0;i--){
    const puddle=piscioPuddles[i];
    if(nowMs>=puddle.nextDamage){
      puddle.nextDamage=nowMs+650;
      for(let j=enemies.length-1;j>=0;j--){
        const e=enemies[j],dx=e.position.x-puddle.x,dz=e.position.z-puddle.z;
        if(dx*dx+dz*dz<=puddle.radius*puddle.radius){
          if(hurtEnemy(e,1)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(puddle.owner||'p1');}
        }
      }
    }
    const pulse=1+Math.sin(nowMs*.007)*.05;puddle.rim.scale.setScalar(pulse);puddle.stain.material.opacity=.58+Math.sin(nowMs*.006)*.14;
    if(nowMs>=puddle.expires){scene.remove(puddle.group);puddle.group.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});piscioPuddles.splice(i,1);}
  }
  for(let i=lexusRabbits.length-1;i>=0;i--){
    const rabbit=lexusRabbits[i];
    let nearest=null,nearestDist=Infinity;
    for(const e of enemies){const d=rabbit.mesh.position.distanceTo(e.position);if(d<nearestDist){nearest=e;nearestDist=d;}}
    if(nearest&&nearestDist>.72){const dir=nearest.position.clone().sub(rabbit.mesh.position).setY(0).normalize();rabbit.mesh.position.addScaledVector(dir,rabbit.speed*dt);rabbit.mesh.lookAt(nearest.position.x,rabbit.mesh.position.y,nearest.position.z);}
    if(nearest&&nearestDist<=1.05&&nowMs>=rabbit.nextHit){
      rabbit.nextHit=nowMs+520;
      if(hurtEnemy(nearest,rabbit.damage)){
        scene.remove(nearest);enemies.splice(enemies.indexOf(nearest),1);onEnemyKilled(rabbit.owner||'p1');rabbit.kills++;
        const oldLevel=rabbit.level;
        rabbit.level=Math.min(3,1+Math.floor(rabbit.kills/3));
        rabbit.damage=2+rabbit.level;
        const scale=1+(rabbit.kills===0?0:.18*Math.pow(rabbit.kills,1.55));rabbit.mesh.scale.setScalar(scale);
        if(rabbit.level>oldLevel&&rabbit.level===3){
          const cx=rabbit.mesh.position.x,cz=rabbit.mesh.position.z;
          spawnExplosionVisual(cx,cz,LEXUS_CRATE_RADIUS,'bomb');
          for(let j=enemies.length-1;j>=0;j--){
            const e=enemies[j],dx=e.position.x-cx,dz=e.position.z-cz;
            if(dx*dx+dz*dz<=LEXUS_CRATE_RADIUS*LEXUS_CRATE_RADIUS){
              if(hurtEnemy(e,6)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(rabbit.owner||'p1');}
            }
          }
          scene.remove(rabbit.mesh);rabbit.mesh.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});lexusRabbits.splice(i,1);
        }
        updateHUD();
      }
    }
    if(lexusRabbits[i]===rabbit)rabbit.mesh.position.y=.12+Math.sin(nowMs*.012)*.04;
  }
}

let lastTime=performance.now();
function animate(now=performance.now()){
  requestAnimationFrame(animate);
  const dt=Math.min(Math.max((now-lastTime)/1000,.001),.1);lastTime=now;
  const nowMs=performance.now();
  updateDust(dt);
  if(running){
    const touchMode=isTouchLayout();
    const move=new THREE.Vector3();
    if(keys.KeyW)move.z-=1;if(keys.KeyS)move.z+=1;if(keys.KeyA)move.x-=1;if(keys.KeyD)move.x+=1;
    if(touchMode){
      move.x+=moveState.x;move.z+=moveState.y;
      if(Math.abs(aimState.x)+Math.abs(aimState.y)>.15){player.rotation.y=Math.atan2(-aimState.x,-aimState.y);shoot();}
    }
    const moving=move.lengthSq()>.0001&&!jumpState.active;
    if(moving){
      let boost=form==='vurro'&&vurroBoostActive?1.55:1;
      if(form==='melzi')boost*=reversdLevelP1===1?1.25:reversdLevelP1===2?1.35:1.45;
      move.normalize().multiplyScalar(7*boost*dt);moveBlocked(player,move,.52);
    }
    movingAmt+=((moving?1:0)-movingAmt)*Math.min(1,dt*10);
    if(!touchMode){
      const viewport=getMouseAimViewport();
      if(viewport.camera===camera){
        mouse.x=((mouseScreen.x-viewport.left)/viewport.width)*2-1;
        mouse.y=-((mouseScreen.y-viewport.top)/viewport.height)*2+1;
        raycaster.setFromCamera(mouse,viewport.camera);
        const aim=new THREE.Vector3();
        if(raycaster.ray.intersectPlane(rayPlane,aim)){
          const dx=aim.x-player.position.x,dz=aim.z-player.position.z;
          if(Math.hypot(dx,dz)>1)player.rotation.y=Math.atan2(-dx,-dz);
        }
      }
    }
    if(jumpState.active){
      jumpState.t+=dt;const jp=Math.min(1,jumpState.t/jumpState.duration);
      player.position.lerpVectors(jumpState.start,jumpState.end,jp);avatar.position.y=Math.sin(Math.PI*jp)*2.35;
      if(jp>=1){jumpState.active=false;avatar.position.y=0;dropPoop(player.position.x,player.position.z);}
    }
    if(selectedMode==='offline'){
      const move2=new THREE.Vector3();
      if(keys.ArrowUp)move2.z-=1;if(keys.ArrowDown)move2.z+=1;if(keys.ArrowLeft)move2.x-=1;if(keys.ArrowRight)move2.x+=1;
      if(touchMode){move2.x+=moveState2.x;move2.z+=moveState2.y;if(Math.abs(aimState2.x)+Math.abs(aimState2.y)>.15){player2.rotation.y=Math.atan2(-aimState2.x,-aimState2.y);shootPlayer2();}}
      if(move2.lengthSq()>.0001){
        let boost=player2Form==='vurro'&&player2VurroBoostActive?1.55:1;
        if(player2Form==='melzi')boost*=reversdLevelP2===1?1.25:reversdLevelP2===2?1.35:1.45;
        move2.normalize().multiplyScalar(7*boost*dt);moveBlocked(player2,move2,.52);
      }
      if(!touchMode&&selectedMode==='offline'){
        const viewport=getMouseAimViewport();
        if(viewport.camera===camera2){
          mouse.x=((mouseScreen.x-viewport.left)/viewport.width)*2-1;
          mouse.y=-((mouseScreen.y-viewport.top)/viewport.height)*2+1;
          raycaster.setFromCamera(mouse,viewport.camera);
          const aim=new THREE.Vector3();
          if(raycaster.ray.intersectPlane(rayPlane,aim)){
            const dx=aim.x-player2.position.x,dz=aim.z-player2.position.z;
            if(Math.hypot(dx,dz)>1)player2.rotation.y=Math.atan2(-dx,-dz);
          }
        }
      }
      const targetCam2=player2.position.clone().add(cameraOffset());
      camera2.position.lerp(targetCam2,1-Math.pow(.0015,dt));camera2.lookAt(player2.position.x,1,player2.position.z);
    }
    walkPhase+=dt*(moving?10:2.5);
    if(form==='jaguar'){
      for(let i=0;i<jaguarLegs.length;i++){
        const target=jumpState.active?(i<2?-.5:.42):Math.sin(walkPhase+(i===0||i===3?0:Math.PI))*.32*movingAmt;
        jaguarLegs[i].rotation.x+=(target-jaguarLegs[i].rotation.x)*Math.min(1,dt*14);
      }
    }else{
      for(let i=0;i<rooLegs.length;i++){
        const target=jumpState.active?.42:Math.sin(walkPhase+(i?Math.PI:0))*.46*movingAmt;
        rooLegs[i].rotation.x+=(target-rooLegs[i].rotation.x)*Math.min(1,dt*14);
      }
    }
    const targetCam=player.position.clone().add(cameraOffset());
    camera.position.lerp(targetCam,1-Math.pow(.0015,dt));
    const look=new THREE.Vector3(player.position.x,1,player.position.z);
    if(shake>.001){camera.position.x+=(Math.random()-.5)*shake;camera.position.y+=(Math.random()-.5)*shake*.55;camera.position.z+=(Math.random()-.5)*shake;}
    camera.lookAt(look);
    if(shake>0)shake*=Math.exp(-dt*7.5);

    if(form==='melzi'&&nowMs>=reversdHitNextP1){
      const damage=reversdLevelP1===1?REVERSD_BIKE_DAMAGE:reversdLevelP1===2?REVERSD_TRACTOR_DAMAGE:REVERSD_UFO_DAMAGE;
      let hit=false;
      for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.position.distanceToSquared(player.position)<1.25*1.25){if(hurtEnemy(e,damage)){scene.remove(e);enemies.splice(i,1);onEnemyKilled('p1');}hit=true;break;}}
      if(hit){reversdHitNextP1=nowMs+REVERSD_COLLISION_COOLDOWN;shake=.12;}
    }
    if(selectedMode==='offline'&&player2Form==='melzi'&&nowMs>=reversdHitNextP2){
      const damage=reversdLevelP2===1?REVERSD_BIKE_DAMAGE:reversdLevelP2===2?REVERSD_TRACTOR_DAMAGE:REVERSD_UFO_DAMAGE;
      let hit=false;
      for(let i=enemies.length-1;i>=0;i--){const e=enemies[i];if(e.position.distanceToSquared(player2.position)<1.25*1.25){if(hurtEnemy(e,damage)){scene.remove(e);enemies.splice(i,1);onEnemyKilled('p2');}hit=true;break;}}
      if(hit){reversdHitNextP2=nowMs+REVERSD_COLLISION_COOLDOWN;shake=.12;}
    }

    if(form==='melzi'&&reversdLevelP1===2)destroyCratesWithMammoth(player);
    if(selectedMode==='offline'&&player2Form==='melzi'&&reversdLevelP2===2)destroyCratesWithMammoth(player2);

    updateReversdSubwoofers(nowMs,dt);

    // bullets may contain plain meshes (normal rounds) or wrapper objects
    // (rocket/laser). Cap the list as a hard guard against an update stall
    // caused by stale objects that were not removed.
    if(bullets.length>600)bullets.splice(0,bullets.length-600);
    for(let i=bullets.length-1;i>=0;i--){
      const b=bullets[i];
      if(!b){bullets.splice(i,1);continue;}
      if(b.userData?.rocket){
        b.userData.life-=dt;
        const oldPosition=b.mesh.position.clone();
        b.mesh.position.addScaledVector(b.userData.dir,15*dt);

        // Swept collision: il razzo può attraversare un nemico tra un frame e l'altro.
        // La hitbox considera anche il raggio del razzo e la posizione 3D del nemico.
        let impact=false;
        const segment=b.mesh.position.clone().sub(oldPosition);
        const segmentLengthSq=segment.lengthSq();
        for(const e of enemies){
          const enemyCenter=e.position.clone();enemyCenter.y+=1.05;
          const rocketRadius=.38;
          const enemyRadius=(e.userData?.radius||.55)+.25;
          const hitRadius=rocketRadius+enemyRadius;
          let hitDistance=.0;
          if(segmentLengthSq>.000001){
            const toEnemy=enemyCenter.clone().sub(oldPosition);
            hitDistance=THREE.MathUtils.clamp(toEnemy.dot(segment)/segmentLengthSq,0,1);
          }
          const closest=oldPosition.clone().addScaledVector(segment,hitDistance);
          if(closest.distanceTo(enemyCenter)<=hitRadius){impact=true;break;}
        }

        if(impact||b.userData.life<=0||Math.abs(b.mesh.position.x)>12||Math.abs(b.mesh.position.z)>12){
          const cx=b.mesh.position.x,cz=b.mesh.position.z,radius=b.userData.radius;
          spawnExplosionVisual(cx,cz,radius,'bomb');
          for(let j=enemies.length-1;j>=0;j--){
            const e=enemies[j],dx=e.position.x-cx,dz=e.position.z-cz;
            const vertical=e.position.y+1.05-b.mesh.position.y;
            if(dx*dx+dz*dz+vertical*vertical<=radius*radius){
              if(hurtEnemy(e,b.userData.damage)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(b.userData.owner||'p1');}
            }
          }
          scene.remove(b.mesh);bullets.splice(i,1);updateHUD();
        }
        continue;
      }
      b.userData.life-=dt;
      if(b.userData.life<=0){scene.remove(b.mesh);b.mesh.geometry?.dispose();b.mesh.material?.dispose();bullets.splice(i,1);continue;}
      if(b.userData.laser){
        const oldPosition=b.mesh.position.clone();
        b.mesh.position.addScaledVector(b.userData.dir,48*dt);
        let hit=false;
        const segment=b.mesh.position.clone().sub(oldPosition);const segmentLengthSq=segment.lengthSq();
        for(let j=enemies.length-1;j>=0;j--){
          const e=enemies[j],enemyCenter=e.position.clone();enemyCenter.y+=1.05;
          let hitDistance=.0;
          if(segmentLengthSq>.000001){const toEnemy=enemyCenter.clone().sub(oldPosition);hitDistance=THREE.MathUtils.clamp(toEnemy.dot(segment)/segmentLengthSq,0,1);}
          const closest=oldPosition.clone().addScaledVector(segment,hitDistance);
          if(closest.distanceTo(enemyCenter)<=.62){
            if(hurtEnemy(e,b.userData.damage)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(b.userData.owner||'p1');}
            hit=true;break;
          }
        }
        if(hit||Math.abs(b.mesh.position.x)>12||Math.abs(b.mesh.position.z)>12){scene.remove(b.mesh);b.mesh.geometry.dispose();b.mesh.material.dispose();bullets.splice(i,1);}
        continue;
      }
      let hit=false;
      const total=36*dt,steps=Math.max(1,Math.ceil(total/.6));
      for(let s=0;s<steps&&!hit;s++){
        b.position.addScaledVector(b.userData.dir,total/steps);
        for(let j=enemies.length-1;j>=0;j--){
          const e=enemies[j],dx=b.position.x-e.position.x,dy=b.position.y-1.05,dz=b.position.z-e.position.z;
          if(dx*dx+dy*dy+dz*dz<.82*.82){
            const hx=b.position.x,hy=1.02,hz=b.position.z;
            spawnSparks(new THREE.Vector3(hx,hy,hz),'yellow',3,2.4);
            if(hurtEnemy(e,b.userData.damage)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(b.userData.owner||'p1');}
            hit=true;break;
          }
        }
      }
      if(hit||b.userData.life<=0||Math.abs(b.position.x)>12||Math.abs(b.position.z)>12){
        scene.remove(b);
        b.geometry?.dispose?.();
        b.material?.dispose?.();
        bullets.splice(i,1);
      }
    }
    for(let i=glassProjectiles.length-1;i>=0;i--){
      const cup=glassProjectiles[i];cup.life-=dt;cup.mesh.position.addScaledVector(cup.dir,cup.speed*dt);cup.mesh.rotation.z+=dt*7;
      let hit=false;
      for(let j=enemies.length-1;j>=0;j--){
        const e=enemies[j],d=cup.mesh.position.distanceTo(e.position.clone().add(new THREE.Vector3(0,.9,0)));
        if(d<.7){if(hurtEnemy(e,cup.damage)){scene.remove(e);enemies.splice(j,1);onEnemyKilled(cup.owner||'p1');}hit=true;break;}
      }
      if(hit){createPiscioPuddle(cup.mesh.position.clone(),cup.owner||'p1');}
      if(hit||cup.life<=0||Math.abs(cup.mesh.position.x)>12||Math.abs(cup.mesh.position.z)>12){scene.remove(cup.mesh);glassProjectiles.splice(i,1);}
    }
    const nowExpire=nowMs;
    for(let i=allies.length-1;i>=0;i--){
      const ally=allies[i];
      if(nowExpire>=ally.userData.expires){scene.remove(ally);allies.splice(i,1);continue;}
      let nearest=null,nearestDist=Infinity;
      for(const e of enemies){const d=ally.position.distanceTo(e.position);if(d<nearestDist){nearest=e;nearestDist=d;}}
      if(nowExpire-ally.userData.spawnAt<850){
        const enter=Math.min(1,(nowExpire-ally.userData.spawnAt)/850),ease=1-Math.pow(1-enter,3);
        ally.position.lerpVectors(ally.userData.from,ally.userData.to,ease);
        ally.position.y=.15*Math.sin(enter*Math.PI);
        ally.scale.setScalar(.45+.55*ease);
      }else{
        if(nearest&&nearestDist>1.25){const dir=nearest.position.clone().sub(ally.position).setY(0).normalize();ally.position.addScaledVector(dir,2.1*dt);ally.lookAt(nearest.position.x,ally.position.y,nearest.position.z);}
        if(nearest&&nearestDist<2.2&&nowExpire-ally.userData.hit>500){ally.userData.hit=nowExpire;if(hurtEnemy(nearest,2)){scene.remove(nearest);enemies.splice(enemies.indexOf(nearest),1);onEnemyKilled(ally.userData.owner||'p1');}}
        ally.position.y=.05*Math.sin(nowExpire*.008+i);
      }
    }
    for(let i=flags.length-1;i>=0;i--){
      const f=flags[i];
      if(nowExpire>=f.expires){scene.remove(f.mesh);flags.splice(i,1);continue;}
      const age=(nowExpire-f.deployAt)/1000;
      for(const cloth of f.clothParts||[]){const c=cloth.userData;cloth.rotation.y=Math.sin(age*5-c.col*.45)*.018+(c.col-c.row)*.003;cloth.position.z=Math.sin(age*5-c.col*.45)*.014;}
      f.mesh.rotation.y+=dt*.08;
    }
    if(poops.length){
      for(let k=poops.length-1;k>=0;k--){
        const p=poops[k];
        for(const e of enemies){const dx=e.position.x-p.x,dz=e.position.z-p.z;if(dx*dx+dz*dz<=POOP_RADIUS*POOP_RADIUS){triggerPoop(k);break;}}
      }
    }
    if(!freeArena&&!waveTransition&&!enemies.length&&running){
      if(wave>=3){score+=1000;updateHUD();endGame(true);}
      else{
        waveTransition=true;wave++;reserve+=45;updateHUD();
        const token=gameToken;
        setTimeout(()=>{if(running&&token===gameToken){waveTransition=false;spawnWave();}},2200);
      }
    }
    for(let i=enemies.length-1;i>=0;i--){
      const e=enemies[i],ex=e.position.x,ez=e.position.z,outside=Math.abs(ex)>11.55||Math.abs(ez)>11.55,speedNow=e.userData.speed*(outside?1.85:1);
      let tx=player.position.x,tz=player.position.z;
      const bx=11.55,lane=e.userData.lane;
      if(outside){
        if(Math.abs(ex)>Math.abs(ez)){
          const s=Math.sign(ex);
          if(Math.abs(ez-lane)>.7){tx=s*14.2;tz=lane;}else{tx=s*10.6;tz=lane;}
        }else{
          const s=Math.sign(ez);
          if(Math.abs(ex-lane)>.7){tx=lane;tz=s*14.2;}else{tx=lane;tz=s*10.6;}
        }
      }
      const d=Math.hypot(player.position.x-ex,player.position.z-ez);
      const to=new THREE.Vector3(tx-ex,0,tz-ez),td=to.length();
      const chase=d>1.15;
      if(chase&&td>.02){
        to.multiplyScalar(1/td);
        const enemyMove=to.multiplyScalar(speedNow*dt);
        e.position.x=THREE.MathUtils.clamp(e.position.x+enemyMove.x,-11.55,11.55);
        e.position.z=THREE.MathUtils.clamp(e.position.z+enemyMove.z,-11.55,11.55);
        e.lookAt(tx,e.position.y,tz);
      }else if(!chase&&nowMs-e.userData.hit>900){
        e.userData.hit=nowMs;hp-=8+wave;
        const dmgEl=document.getElementById('damage');dmgEl.style.borderWidth='18px';setTimeout(()=>dmgEl.style.borderWidth='0',120);
        shake=Math.max(shake,.13);updateHUD();
        if(hp<=0){endGame(false);break;}
      }
      e.userData.walk+=((chase?1:0)-e.userData.walk)*Math.min(1,dt*8);
      const sw=Math.sin((e.userData.phase+=dt*speedNow*4.6))*e.userData.walk;
      if(e.userData.crocodile){
        e.userData.model.position.y=Math.abs(sw)*.045;
        e.userData.model.rotation.z=sw*.018;
      }else{
        const limbs=e.userData.limbs;limbs.legL.rotation.x=sw*.5;limbs.legR.rotation.x=-sw*.5;
        limbs.armL.rotation.x=-.55-sw*.25;limbs.armR.rotation.x=-.55+sw*.25;
      }
      if(e.userData.flashUntil){
        const rem=e.userData.flashUntil-nowMs;
        if(rem>0){const k=Math.min(1,rem/115);for(const m of e.userData.flashMats)m.emissiveIntensity=1.35*k;}
        else{e.userData.flashUntil=0;for(const m of e.userData.flashMats)m.emissiveIntensity=0;}
      }
    }
    updateActionHUD();updateChangeHUD();
  }
  updateEffects(dt);
  const p1Controls=document.getElementById('p1Controls'),p2Controls=document.getElementById('p2Controls');
  if(selectedMode==='offline'){
    p1Controls.style.display='block';p2Controls.style.display='block';
    if(innerWidth>=innerHeight){
      p1Controls.style.left='0';p1Controls.style.top='0';p1Controls.style.width=(innerWidth/2)+'px';p1Controls.style.height=innerHeight+'px';
      p2Controls.style.left=(innerWidth/2)+'px';p2Controls.style.top='0';p2Controls.style.width=(innerWidth/2)+'px';p2Controls.style.height=innerHeight+'px';
    }else{
      p1Controls.style.left='0';p1Controls.style.top='0';p1Controls.style.width=innerWidth+'px';p1Controls.style.height=(innerHeight/2)+'px';
      p2Controls.style.left='0';p2Controls.style.top=(innerHeight/2)+'px';p2Controls.style.width=innerWidth+'px';p2Controls.style.height=(innerHeight/2)+'px';
    }

    renderer.setScissorTest(true);
    if(innerWidth>=innerHeight){
      renderer.setViewport(0,0,innerWidth/2,innerHeight);renderer.setScissor(0,0,innerWidth/2,innerHeight);
      camera.aspect=(innerWidth/2)/innerHeight;camera.updateProjectionMatrix();renderer.render(scene,camera);
      renderer.setViewport(innerWidth/2,0,innerWidth/2,innerHeight);renderer.setScissor(innerWidth/2,0,innerWidth/2,innerHeight);
      camera2.aspect=(innerWidth/2)/innerHeight;camera2.updateProjectionMatrix();renderer.render(scene,camera2);
    }else{
      renderer.setViewport(0,innerHeight/2,innerWidth,innerHeight/2);renderer.setScissor(0,innerHeight/2,innerWidth,innerHeight/2);
      camera.aspect=innerWidth/(innerHeight/2);camera.updateProjectionMatrix();renderer.render(scene,camera);
      renderer.setViewport(0,0,innerWidth,innerHeight/2);renderer.setScissor(0,0,innerWidth,innerHeight/2);
      camera2.aspect=innerWidth/(innerHeight/2);camera2.updateProjectionMatrix();renderer.render(scene,camera2);
    }
    renderer.setScissorTest(false);
  }else{
    p1Controls.style.display='block';p2Controls.style.display='none';
    p1Controls.style.left='0';p1Controls.style.top='0';p1Controls.style.width=innerWidth+'px';p1Controls.style.height=innerHeight+'px';
    renderer.setViewport(0,0,innerWidth,innerHeight);renderer.setScissorTest(false);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.render(scene,camera);
  }
}
animate();
window.addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();camera2.aspect=innerWidth/innerHeight;camera2.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
