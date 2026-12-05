(function () {
  "use strict";
  /* ============ إعدادات عامة ============ */
  var KEY = "aw_prefs_v1";
  var DEF = { lang: "ar", steer: "auto", sens: 1, invert: false };
  var pf = (function () { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { return Object.assign({}, DEF); } })();
  function savePf() { try { localStorage.setItem(KEY, JSON.stringify(pf)); } catch (e) {} }
  function L(ar, en) { return pf.lang === "en" ? en : ar; }
  var touchDevice = false;
  try { touchDevice = window.matchMedia("(pointer: coarse)").matches; } catch (e) {}
  if (pf.steer === "auto") pf.steer = touchDevice ? "tilt" : "buttons";

  /* ============ الترجمة ============ */
  var EXTRA = {
    "⚙️ إعدادات السيارة": "⚙️ Car settings", "لون الجنوط": "Rim color", "شكل الجنط": "Rim style", "٥ أذرع": "5 spokes", "١٠ أذرع": "10 spokes",
    "قرص مصمت": "Solid disc", "لامع": "Glossy", "مطفي": "Matte", "الكفرات": "Tires", "عرض الكفر": "Tire width",
    "الكتابة على السيارة (على الجانبين)": "Text on the car (both sides)", "تم ✔": "Done ✔", "🏁 ابدأ القيادة": "🏁 Start driving"
  };
  var busy = false, observer = null;
  function trText(str) { var o = EXTRA[str.trim()]; return o ? str.replace(str.trim(), o) : window.__tr(str); }
  function procNode(n) {
    if (n.nodeType !== 3) return;
    if (n.parentElement && n.parentElement.id === 'aw-start') return;
    var v = n.nodeValue;
    if (pf.lang === "en") {
      if (n.__tr !== undefined && v === n.__tr) return; // نصنا نحن
      if (!/[\u0600-\u06FF]/.test(v)) return;
      var t = trText(v);
      n.__ar = v; n.__tr = t;
      if (t !== v) { busy = true; n.nodeValue = t; busy = false; }
    } else if (n.__ar !== undefined && n.__tr !== undefined && v === n.__tr) {
      busy = true; n.nodeValue = n.__ar; busy = false; n.__ar = undefined; n.__tr = undefined;
    }
  }
  function walk(root) {
    var w = document.createTreeWalker(root || document.body, NodeFilter.SHOW_TEXT, null), nodes = [], n;
    while ((n = w.nextNode())) nodes.push(n);
    nodes.forEach(procNode);
  }
  function attrs(root) {
    (root || document.body).querySelectorAll("[aria-label],[title],[placeholder]").forEach(function (e) {
      ["aria-label", "title", "placeholder"].forEach(function (a) {
        var v = e.getAttribute(a); if (!v) return;
        var key = "data-ar-" + a, orig = e.getAttribute(key);
        if (pf.lang === "en") {
          if (orig === null) { if (!/[\u0600-\u06FF]/.test(v)) return; orig = v; e.setAttribute(key, v); }
          var t = trText(orig); if (t !== v) e.setAttribute(a, t);
        } else if (orig !== null) { e.setAttribute(a, orig); e.removeAttribute(key); }
      });
    });
  }
  function startObserver() {
    observer = new MutationObserver(function (recs) {
      if (busy) return;
      recs.forEach(function (r) {
        if (r.type === "characterData") procNode(r.target);
        else r.addedNodes.forEach(function (a) { if (a.nodeType === 3) procNode(a); else if (a.nodeType === 1) { walk(a); attrs(a); } });
      });
    });
    observer.observe(document.body, { subtree: true, childList: true, characterData: true });
  }
  function applyLang() {
    document.documentElement.lang = pf.lang;
    walk(); attrs();
    var tx = document.getElementById("aw-txt"); if (tx) tx.placeholder = L("اكتب اسمك أو أي عبارة…", "Type your name or any text…");
    buildExtraSections();
  }

  /* ============ أقسام إضافية في الإعدادات ============ */
  function el(h) { var t = document.createElement("div"); t.innerHTML = h.trim(); return t.firstChild; }
  function gameBtn(ar) {
    var all = document.querySelectorAll("button");
    for (var i = 0; i < all.length; i++) {
      var t = all[i].querySelector("*") ? all[i].textContent : all[i].firstChild;
      var txt = (all[i].textContent || "").trim();
      var f = all[i].firstChild; if (f && f.__ar) txt = f.__ar.trim();
      if (txt === ar) return all[i];
    }
    return null;
  }
  function gfxState() {
    var m = [["سريعة", "low"], ["متوازنة", "medium"], ["عالية", "high"]], cur = null;
    m.forEach(function (x) { var b = gameBtn(x[0]); if (b && /border-amber-400\/80/.test(b.className)) cur = x[1]; });
    return cur;
  }
  var liveAngle = 0;
  function buildExtraSections() {
    var box = document.querySelector("#aw-set .box"); if (!box) return;
    var old = box.querySelector("#aw-extra"); if (old) old.remove();
    var done = box.querySelector(".done");
    var wrap = el('<div id="aw-extra"></div>');
    function sec(title) { var s = el('<div class="sec" style="margin-top:10px"><h3></h3><div class="row"></div></div>'); s.querySelector("h3").textContent = title; wrap.appendChild(s); return s.querySelector(".row"); }
    function chip(row, text, on, fn) { var c = el('<div class="chip' + (on ? " on" : "") + '"></div>'); c.textContent = text; c.onclick = fn; row.appendChild(c); return c; }
    // اللغة
    var r1 = sec(L("اللغة", "Language"));
    chip(r1, "العربية", pf.lang === "ar", function () { pf.lang = "ar"; savePf(); applyLang(); });
    chip(r1, "English", pf.lang === "en", function () { pf.lang = "en"; savePf(); applyLang(); });
    // الرسوميات
    var r2 = sec(L("الرسوميات", "Graphics")), g = gfxState();
    [["low", "سريعة", "Fast"], ["medium", "متوازنة", "Balanced"], ["high", "عالية", "High"]].forEach(function (q) {
      chip(r2, L(q[1], q[2]), g === q[0], function () { var b = gameBtn(q[1]); if (b) b.click(); setTimeout(buildExtraSections, 80); });
    });
    // التوجيه
    var r3 = sec(L("التوجيه", "Steering"));
    chip(r3, L("أزرار الأسهم", "Arrow buttons"), pf.steer === "buttons", function () { pf.steer = "buttons"; savePf(); buildExtraSections(); });
    chip(r3, L("إمالة الهاتف 📱", "Tilt phone 📱"), pf.steer === "tilt", function () { pf.steer = "tilt"; savePf(); calibrate(); buildExtraSections(); });
    var r4 = el('<div class="row"><span style="font-size:13px"></span><input type="range" id="aw-sens" min="0.5" max="1.8" step="0.1" style="flex:1;min-width:120px"></div>');
    r4.querySelector("span").textContent = L("الحساسية", "Sensitivity");
    var sl = r4.querySelector("input"); sl.value = pf.sens; sl.oninput = function () { pf.sens = parseFloat(sl.value); savePf(); };
    wrap.lastChild.appendChild(r4);
    var r5 = el('<div class="row"></div>');
    var ic = chip(r5, L("عكس الاتجاه", "Invert"), pf.invert, function () { pf.invert = !pf.invert; savePf(); ic.classList.toggle("on", pf.invert); });
    chip(r5, L("معايرة الآن", "Calibrate now"), false, function () { calibrate(); });
    wrap.lastChild.appendChild(r5);
    box.insertBefore(wrap, done);
  }

  /* ============ التوجيه بإمالة الهاتف ============ */
  var haveMotion = false, base = 0, filt = 0, tilting = false;
  function screenAngle() {
    var a = (screen.orientation && typeof screen.orientation.angle === "number") ? screen.orientation.angle : (typeof window.orientation === "number" ? window.orientation : 0);
    if (a === 0 && window.innerWidth > window.innerHeight) a = 90;
    return a;
  }
  function rollDeg(ax, ay) {
    var a = screenAngle();
    if (a === 90) return Math.atan2(ay, ax) * 180 / Math.PI;
    if (a === 270 || a === -90) return Math.atan2(-ay, -ax) * 180 / Math.PI;
    return Math.atan2(-ax, ay) * 180 / Math.PI; // عمودي
  }
  function wrap180(x) { while (x > 180) x -= 360; while (x < -180) x += 360; return x; }
  var rawRoll = 0;
  window.addEventListener("devicemotion", function (e) {
    var g = e.accelerationIncludingGravity; if (!g || g.x == null) return;
    haveMotion = true; rawRoll = rollDeg(g.x, g.y);
    liveAngle = wrap180(rawRoll - base);
  });
  function calibrate() { base = rawRoll; filt = 0; }
  var calibrated = false;
  function tick() {
    requestAnimationFrame(tick);
    var G = window.__game;
    var playing = !!document.querySelector("canvas:not(#aw-prev)");
    if (playing && G && !calibrated && haveMotion) { calibrate(); calibrated = true; }
    if (!playing) calibrated = false;
    if (G && playing && pf.steer === "tilt" && haveMotion && G.touchInput) {
      var a = liveAngle, dead = 3, full = 32 / pf.sens, v = 0;
      if (Math.abs(a) > dead) v = Math.max(-1, Math.min(1, (a - Math.sign(a) * dead) / (full - dead)));
      v = -v; // الإشارة الموجبة في اللعبة = يسار، والإمالة مع عقارب الساعة = يمين
      if (pf.invert) v = -v;
      filt += (v - filt) * 0.35;
      if (Math.abs(filt) > 0.02) { G.touchInput.steer = filt; tilting = true; }
      else if (tilting) { G.touchInput.steer = 0; tilting = false; }
    }
    cockpit(G, playing);
  }

  /* ============ المنظور الداخلي (قمرة القيادة) ============ */
  var cp, wheel, wAng = 0;
  function buildCockpit() {
    cp = el('<div id="aw-cp"><div class="roof"></div><div class="pl"></div><div class="pr"></div><div class="mir"><div></div></div><div class="dash"></div>' +
      '<svg class="wh" viewBox="0 0 200 200"><defs><radialGradient id="awg" cx="50%" cy="40%" r="60%"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#101216"/></radialGradient></defs>' +
      '<g id="aw-wh"><circle cx="100" cy="100" r="86" fill="none" stroke="#14161b" stroke-width="17"/><circle cx="100" cy="100" r="86" fill="none" stroke="url(#awg)" stroke-width="13"/>' +
      '<circle cx="100" cy="100" r="92" fill="none" stroke="rgba(255,255,255,.07)" stroke-width="1.5"/>' +
      '<path d="M16 108 Q58 96 86 106 L86 120 Q56 112 18 124Z" fill="#1b1e25"/><path d="M184 108 Q142 96 114 106 L114 120 Q144 112 182 124Z" fill="#1b1e25"/><path d="M92 120 L108 120 L112 188 L88 188Z" fill="#1b1e25"/>' +
      '<circle cx="100" cy="106" r="24" fill="#191c22" stroke="#2c313b" stroke-width="3"/><circle cx="100" cy="106" r="10" fill="#c9a24a"/><rect x="96" y="2" width="8" height="14" rx="3" fill="#e7a82a"/></g></svg></div>');
    document.body.appendChild(cp); wheel = cp.querySelector("#aw-wh");
  }
  function cockpit(G, playing) {
    if (!cp) return;
    var on = playing && window.__camMode === 3;
    cp.style.display = on ? "block" : "none";
    if (!on) return;
    var left = G && G.country && G.country.drive === "left";
    cp.classList.toggle("rhd", !!left);
    var s = G && G.input ? G.input.steer : 0;
    wAng += (s * 140 - wAng) * 0.25;
    wheel.setAttribute("transform", "rotate(" + wAng.toFixed(1) + " 100 100)");
  }

  /* ============ تشغيل ============ */
  function init() {
    buildCockpit(); startObserver(); applyLang(); tick();
    // تحديث قسم الإعدادات عند فتحه (لتعكس حالة الرسوميات)
    var panel = document.getElementById("aw-set");
    if (panel) new MutationObserver(function () { if (panel.classList.contains("open")) buildExtraSections(); }).observe(panel, { attributes: true, attributeFilter: ["class"] });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(init, 30); }); else setTimeout(init, 30);
  window.__awPrefs = pf;
})();
