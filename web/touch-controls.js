/* Max Payne 2 touch controls. Loaded by <script src="touch-controls.js"></script> before </body>. */
(function () {
  "use strict";

  // This port's actual game canvas is #screen. Input is sent through web/input.js's
  // native shared-memory DirectInput bridge (window.__mpInput), not Pointer Lock.
  var CFG = { canvas: "#screen", sensitivity: 1.2, pointerEvents: false };
  var host = document.createElement("div");
  host.id = "mp2-touch-controls-host";
  host.style.cssText = "position:fixed;inset:0;z-index:2147483647;pointer-events:none";
  (document.getElementById("game-container") || document.body).appendChild(host);
  var root = host.attachShadow({ mode: "open" });

  root.innerHTML = '<style>' +
    '#pad{--u:clamp(3px,1vmin,6px);--sr:env(safe-area-inset-right,0px);--sb:env(safe-area-inset-bottom,0px);--sl:env(safe-area-inset-left,0px);--st:env(safe-area-inset-top,0px);position:fixed;inset:0;width:100%;height:100%;touch-action:none;font-family:Arial,sans-serif}' +
    'button{border:2px solid rgba(255,255,255,.55);background:rgba(12,14,18,.6);color:#fff;font:bold calc(var(--u)*2.3) Arial,sans-serif;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +
    'button.on{background:#c4121a;border-color:#ff8a8f;filter:brightness(1.3)}button[hidden]{display:none!important}' +
    'svg{width:52%;height:52%;fill:#fff;pointer-events:none}.l{fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}span{pointer-events:none}' +
    '.b{position:absolute;border-radius:50%;width:calc(var(--u)*var(--s));height:calc(var(--u)*var(--s));right:calc(var(--u)*var(--r) + var(--sr));bottom:calc(var(--u)*var(--b) + var(--sb))}' +
    '[data-a=fire]{background:rgba(196,18,26,.75);border:3px solid #ff6b70}' +
    '[data-a=pause]{position:absolute;left:calc(12px + var(--sl));top:calc(12px + var(--st));width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%}' +
    '#heal{position:absolute;left:50%;bottom:calc(8px + var(--sb));transform:translateX(-50%);width:calc(var(--u)*16);height:calc(var(--u)*16);border-radius:16px;border-color:#6fdc8c}' +
    '#stick{position:absolute;left:calc(var(--u)*27 + var(--sl));top:calc(100% - var(--u)*28 - var(--sb));width:calc(var(--u)*34);height:calc(var(--u)*34);transform:translate(-50%,-50%);border-radius:50%;background:rgba(12,14,18,.4);border:2px solid rgba(255,255,255,.55);pointer-events:none}' +
    '#knob{position:absolute;left:50%;top:50%;width:44%;height:44%;transform:translate(-50%,-50%);border-radius:50%;background:rgba(255,255,255,.75)}' +
    '@media(orientation:portrait){#pad{--u:.85vmin}#stick{left:calc(var(--u)*21)}#heal{bottom:calc(var(--u)*72 + var(--sb))}}' +
    '#switch{position:absolute;right:calc(var(--u)*3 + var(--sr));top:calc(var(--u)*3 + var(--st));width:calc(var(--u)*36);height:calc(var(--u)*16);border-radius:14px;font-size:calc(var(--u)*6);letter-spacing:.08em}' +
    '#heal svg{fill:#6fdc8c;width:66%;height:66%}:host{all:initial}' +
    '*{margin:0;padding:0;box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}' +
    '#pad{pointer-events:auto;display:none}#toggle{pointer-events:auto;position:absolute;top:calc(8px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);flex-direction:row;padding:6px 14px;border-radius:6px;font-size:13px;z-index:2;white-space:nowrap;min-width:104px}' +
    '</style>' +
    '<button id="toggle" type="button" aria-pressed="false">TOUCH: OFF</button>' +
    '<div id="pad" aria-label="Mobile game controls">' +
    '<div id="stick"><div id="knob"></div></div>' +
    '<button data-a="pause" type="button" aria-label="Pause">II</button>' +
    '<button id="switch" data-a="next" type="button">SWITCH</button>' +
    '<button id="heal" data-a="heal" type="button" aria-label="Painkillers"><svg viewBox="0 0 24 24"><path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/></svg></button>' +
    '<button class="b" data-a="fire" type="button" aria-label="Fire" style="--s:23;--r:8;--b:19"><svg viewBox="0 0 24 24"><path d="M9 9q0-5 3-7 3 2 3 7v9H9z M9 20h6v2H9z"/></svg></button>' +
    '<button class="b" data-a="scope" type="button" aria-label="Scope (hold)" hidden style="--s:14;--r:27;--b:51"><svg viewBox="0 0 24 24"><path class="l" d="M12 2v6M12 16v6M2 12h6M16 12h6M12 4a8 8 0 1 0 .1 0"/></svg><span>SCOPE</span></button>' +
    '<button class="b" data-a="reload" type="button" aria-label="Reload" style="--s:13;--r:9;--b:47"><svg viewBox="0 0 24 24"><path class="l" d="M20 12a8 8 0 1 1-3-6M18 2v5h-5"/></svg><span>LOAD</span></button>' +
    '<button class="b" data-a="slow" type="button" aria-label="Bullet Time" style="--s:15;--r:35;--b:33"><svg viewBox="0 0 24 24"><path class="l" d="M6 3h12M6 21h12M7 3c0 6 10 12 10 18M17 3c0 6-10 12-10 18"/></svg><span>SLOW</span></button>' +
    '<button class="b" data-a="dodge" type="button" aria-label="Shootdodge (hold)" style="--s:15;--r:35;--b:13"><svg viewBox="0 0 24 24"><path class="l" d="M3 17q7-14 17-6M20 5v6h-6M4 21h16"/></svg><span>DODGE</span></button>' +
    '<button class="b" data-a="jump" type="button" aria-label="Jump" style="--s:14;--r:13;--b:2"><svg viewBox="0 0 24 24"><path class="l" d="M5 12l7-7 7 7M5 19l7-7 7 7"/></svg><span>JUMP</span></button>' +
    '<button class="b" data-a="duck" type="button" aria-label="Duck" style="--s:13;--r:31;--b:0"><svg viewBox="0 0 24 24"><path class="l" d="M5 5l7 7 7-7M5 12l7 7 7-7"/></svg><span>DUCK</span></button>' +
    '<button class="b" data-a="use" type="button" aria-label="Use" hidden style="--s:13;--r:53;--b:22"><svg viewBox="0 0 24 24"><path class="l" d="M8 13V5a2 2 0 0 1 4 0v6-2a2 2 0 0 1 4 0v2a2 2 0 0 1 4 0v4c0 4-3 7-7 7s-5-2-9-9q2-2 4 1"/></svg><span>USE</span></button>' +
    '<button class="b" data-a="nade" type="button" aria-label="Secondary attack" style="--s:13;--r:53;--b:4"><svg viewBox="0 0 24 24"><circle cx="11" cy="14" r="7"/><path class="l" d="M9 7V4h5l4 4"/></svg><span>NADE</span></button>' +
    '</div>';

  var $ = function (id) { return root.getElementById(id); };
  var pad = $("pad"), stick = $("stick"), knob = $("knob"), toggle = $("toggle");
  var canvas = document.querySelector(CFG.canvas) || document.querySelector("canvas");
  var move = null, cam = null, mode = "menu";
  var activeButtonPointers = new Map();
  var keyOwners = new Map(), mouseOwners = new Map();
  var heldStick = { w:false, a:false, s:false, d:false };
  var coarse = matchMedia("(pointer:coarse)");

  // DirectInput scan codes from web/input.js. The bridge writes to the exact shared
  // ring consumed by the original game thread, avoiding synthetic DOM event quirks.
  var KEYS = {
    jump:0x39, duck:0x2e, dodge:0x2a, reload:0x13,
    use:0x12, scope:0x12, nade:0x21, heal:0x0f, pause:0x01,
    w:0x11, a:0x1e, s:0x1f, d:0x20
  };
  var MOUSE = { fire:0, slow:1 };
  var api = null;
  var mx = innerWidth / 2, my = innerHeight / 2;

  function inputApi() {
    if (window.__mpInput) api = window.__mpInput;
    return api;
  }
  function target() {
    return document.querySelector(CFG.canvas) || document.querySelector("canvas") || document;
  }
  function key(name, down, owner) {
    var code = KEYS[name];
    if (code == null) return;
    owner = owner || ("key:" + name);
    var owners = keyOwners.get(code);
    if (!owners) { owners = new Set(); keyOwners.set(code, owners); }
    var wasDown = owners.size > 0;
    if (down) owners.add(owner); else owners.delete(owner);
    var isDown = owners.size > 0;
    if (wasDown === isDown) return;
    if (inputApi() && typeof api.key === "function") {
      api.key(code, isDown);
      return;
    }
    var names = {
      jump:["Space"," ",32],duck:["KeyC","c",67],dodge:["ShiftLeft","Shift",16],
      reload:["KeyR","r",82],use:["KeyE","e",69],scope:["KeyE","e",69],
      nade:["KeyF","f",70],heal:["Tab","Tab",9],pause:["Escape","Escape",27],
      w:["KeyW","w",87],a:["KeyA","a",65],s:["KeyS","s",83],d:["KeyD","d",68]
    };
    var info = names[name] || ["","",0];
    var event = new KeyboardEvent(isDown ? "keydown" : "keyup", {
      code:info[0],key:info[1],keyCode:info[2],which:info[2],
      bubbles:true,cancelable:true
    });
    Object.defineProperty(event,"keyCode",{get:function(){return info[2];}});
    Object.defineProperty(event,"which",{get:function(){return info[2];}});
    target().dispatchEvent(event);
  }
  function mouse(type, button, dx, dy, owner) {
    if (type === "mousemove") {
      dx = (dx || 0) * CFG.sensitivity;
      dy = (dy || 0) * CFG.sensitivity;
      if (inputApi() && typeof api.move === "function") {
        api.move(dx,dy);
      } else {
        mx = Math.max(0,Math.min(innerWidth,mx+dx));
        my = Math.max(0,Math.min(innerHeight,my+dy));
        target().dispatchEvent(new MouseEvent("mousemove",{
          button:0,buttons:0,movementX:dx,movementY:dy,
          clientX:mx,clientY:my,bubbles:true,cancelable:true
        }));
      }
      return;
    }
    var owners = mouseOwners.get(button);
    if (!owners) { owners = new Set(); mouseOwners.set(button,owners); }
    owner = owner || ("mouse:" + button);
    var wasDown = owners.size > 0;
    if (type === "mousedown") owners.add(owner); else owners.delete(owner);
    var isDown = owners.size > 0;
    if (wasDown === isDown) return;
    if (inputApi() && typeof api.button === "function") {
      api.button(button,isDown);
    } else {
      var ev = new MouseEvent(isDown ? "mousedown" : "mouseup",{
        button:button === 1 ? 2 : button,buttons:isDown ? (button===0?1:2) : 0,
        clientX:mx,clientY:my,bubbles:true,cancelable:true
      });
      target().dispatchEvent(ev);
    }
  }
  function wheelDown() {
    if (inputApi() && typeof api.wheel === "function") api.wheel(-120);
    else target().dispatchEvent(new WheelEvent("wheel",{deltaY:100,clientX:mx,clientY:my,bubbles:true,cancelable:true}));
  }
  function press(action, down, owner) {
    if (action in MOUSE) {
      mouse(down ? "mousedown" : "mouseup",MOUSE[action],0,0,owner);
    } else if (action in KEYS) {
      key(action,down,owner);
    } else if (down && action === "next") {
      wheelDown();
    }
  }
  function look(dx,dy) { mouse("mousemove",0,dx,dy); }

  var ends = [];
  [].forEach.call(pad.querySelectorAll("button"),function(button){
    var id = null, x = 0, y = 0, action = button.getAttribute("data-a");
    function end(e) {
      if (id === null || (e && e.pointerId !== id)) return;
      var token = "button:" + id;
      press(action,false,token);
      activeButtonPointers.delete(id);
      id = null;
      button.classList.remove("on");
    }
    ends.push(function(){ if(id !== null) end({pointerId:id}); });
    button.addEventListener("pointerdown",function(e){
      e.preventDefault();e.stopPropagation();
      if(id !== null || button.hidden) return;
      try { button.setPointerCapture(e.pointerId); } catch {}
      id=e.pointerId;x=e.clientX;y=e.clientY;
      activeButtonPointers.set(id,{action:action,button:button});
      button.classList.add("on");
      press(action,true,"button:"+id);
      if(action==="next") end({pointerId:id});
    });
    button.addEventListener("pointermove",function(e){
      if(action==="fire" && e.pointerId===id) {
        look(e.clientX-x,e.clientY-y);x=e.clientX;y=e.clientY;
      }
    });
    button.addEventListener("pointerup",end);
    button.addEventListener("pointercancel",end);
    button.addEventListener("lostpointercapture",end);
  });

  function steer(x,y) {
    var want={w:y<-.35,s:y>.35,a:x<-.35,d:x>.35};
    Object.keys(want).forEach(function(k){
      if(want[k]!==heldStick[k]){
        heldStick[k]=want[k];
        key(k,want[k],"stick:"+k);
      }
    });
  }
  function onPadDown(e) {
    if(e.target!==pad || mode!=="game") return;
    e.preventDefault();
    try { pad.setPointerCapture(e.pointerId); } catch {}
    var p={id:e.pointerId,x:e.clientX,y:e.clientY};
    if(p.x<innerWidth/2 && p.y>innerHeight*.35) {
      if(!move) {move=p;stick.style.left=p.x+"px";stick.style.top=p.y+"px";}
    } else if(!cam) cam=p;
  }
  function onPadMove(e) {
    if(move && e.pointerId===move.id) {
      var R=stick.offsetWidth/2,dx=e.clientX-move.x,dy=e.clientY-move.y,d=Math.hypot(dx,dy);
      if(d>R){dx*=R/d;dy*=R/d;}
      knob.style.left=(50+dx/R*50)+"%";
      knob.style.top=(50+dy/R*50)+"%";
      steer(dx/R,dy/R);
    } else if(cam && e.pointerId===cam.id) {
      look(e.clientX-cam.x,e.clientY-cam.y);
      cam.x=e.clientX;cam.y=e.clientY;
    }
  }
  function onPadUp(e) {
    if(move && e.pointerId===move.id) {
      move=null;stick.style.left=stick.style.top=knob.style.left=knob.style.top="";
      steer(0,0);
    }
    if(cam && e.pointerId===cam.id) cam=null;
  }
  pad.addEventListener("pointerdown",onPadDown);
  pad.addEventListener("pointermove",onPadMove,{passive:false});
  pad.addEventListener("pointerup",onPadUp);
  pad.addEventListener("pointercancel",onPadUp);
  pad.addEventListener("lostpointercapture",onPadUp);
  pad.addEventListener("contextmenu",function(e){e.preventDefault();});

  function releaseAll() {
    ends.forEach(function(fn){fn();});
    steer(0,0);
    move=cam=null;
    stick.style.left=stick.style.top=knob.style.left=knob.style.top="";
    keyOwners.forEach(function(owners,code){
      if(owners.size) {
        var current=inputApi();
        if(current && current.key) current.key(code,false);
      }
    });
    keyOwners.clear();
    mouseOwners.forEach(function(owners,button){
      if(owners.size) {
        var current=inputApi();
        if(current && current.button) current.button(button,false);
      }
    });
    mouseOwners.clear();
  }

  // Phones/tablets start ON, desktop starts OFF. The choice is kept per browser.
  var defaultOn = coarse.matches || window.MP_DEVICE==="phone" || window.MP_DEVICE==="tablet";
  var on = defaultOn;
  try {
    var saved = localStorage.getItem("mp2-touch-controls-enabled");
    if(saved==="on") on=true;
    else if(saved==="off") on=false;
  } catch {}
  function render() {
    releaseAll();
    pad.style.display = on && mode==="game" ? "block" : "none";
    toggle.textContent = "TOUCH: " + (on ? "ON" : "OFF");
    toggle.setAttribute("aria-pressed",String(on));
    toggle.dataset.on=String(on);
  }
  toggle.addEventListener("click",function(){
    on=!on;
    try { localStorage.setItem("mp2-touch-controls-enabled",on?"on":"off"); } catch {}
    render();
  });

  // The actual input ring reports: 1 = menu, 2 = graphic novel/cutscene, 3 = gameplay, 7 = other.
  // Only the playable game mode receives the HUD; all menus/cutscenes are left to the existing menu controls.
  function syncGameMode() {
    var current=inputApi();
    if(!current || typeof current.mode!=="function") return;
    var next=current.mode()===3 ? "game" : "menu";
    if(next!==mode) {
      mode=next;
      if(mode!=="game") {
        showControl("use",false);
        showControl("scope",false);
      } else {
        showControl("use",true);
        // Scope is contextual: show it only when the game/UI integration requests it.
      }
      render();
    }
  }
  function showControl(action,visible) {
    var el=pad.querySelector('[data-a="'+action+'"]');
    if(el) el.hidden=!visible;
  }

  window.touchUI = {
    show:function(action,visible){showControl(action,!!visible);},
    setMode:function(next){mode=next==="game"?"game":"menu";if(mode!=="game"){showControl("use",false);showControl("scope",false);}else showControl("use",true);render();},
    isEnabled:function(){return on;},
    getMode:function(){return mode;}
  };

  var modeTimer=setInterval(syncGameMode,200);
  syncGameMode();
  render();

  window.addEventListener("blur",releaseAll);
  document.addEventListener("visibilitychange",function(){
    if(document.visibilityState!=="visible") releaseAll();
  });

  // Prevent context menus, selection, drag ghosts, Safari pinch gestures, and browser zoom.
  ["contextmenu","selectstart","dragstart"].forEach(function(type){
    window.addEventListener(type,function(e){e.preventDefault();},true);
  });
  ["gesturestart","gesturechange","gestureend"].forEach(function(type){
    document.addEventListener(type,function(e){e.preventDefault();},{passive:false});
  });
  host.addEventListener("touchstart",function(e){
    if(e.composedPath()[0]!==toggle)e.preventDefault();
  },{passive:false});
  host.addEventListener("touchmove",function(e){e.preventDefault();},{passive:false});
  var style=document.createElement("style");
  style.textContent="html,body,canvas,button,img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;overscroll-behavior:none}canvas{touch-action:none}body{overscroll-behavior:none}";
  document.head.appendChild(style);

  // Used by fullscreen and future engine calls. No game or rendering code is modified.
  window.touchUIInput = {
    key:key, mouse:mouse, wheelDown:wheelDown,
    canvas:canvas, config:CFG,
    destroy:function(){clearInterval(modeTimer);releaseAll();host.remove();}
  };
})();