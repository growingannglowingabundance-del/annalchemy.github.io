/* SELF-LOYALTY LAB · FOUNDING COHORT
   ------------------------------------------------------------------
   THE ONLY PART YOU EDIT. It controls the cohort page, the homepage
   bar and pop-up, and the note under the System price, all at once.

   open:   false = nothing shows and nobody can join.  true = live.
   card:   your Payhip cohort link, between the quotes.
   gcash:  your Tally form link, between the quotes.
   closes: enrollment shuts by itself at this Manila time.
   ------------------------------------------------------------------ */
var SLL_COHORT = {
  open: true,
  card: "https://payhip.com/b/Z0uaC",
  gcash: "https://tally.so/r/jexDo6",
  closes: "2027-01-02T23:59:59+08:00"
};
/* ------------------- nothing to edit below here ------------------- */
(function () {
  var c = SLL_COHORT, q = "";
  try { q = new URLSearchParams(location.search).get("preview") || ""; } catch (e) {}
  var ended = Date.now() > Date.parse(c.closes);
  var state = ended ? "closed" : (c.open && (c.card || c.gcash) ? "open" : "soon");
  if (q === "open" || q === "closed" || q === "soon") state = q;
  document.documentElement.setAttribute("data-cohort", state);

  var PAGE = "/self-loyalty-lab/cohort/" + (q ? "?preview=" + encodeURIComponent(q) : "");
  var me = document.currentScript, where = me ? me.getAttribute("data-show") : "";

  function ready(f) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", f); else f();
  }

  /* The real time left until enrollment closes. The same for everyone, and it never restarts. */
  function countdown() {
    if (state !== "open") return;
    var s = Math.max(0, Math.ceil((Date.parse(c.closes) - Date.now()) / 1000));
    if (!s) { if (!q) location.reload(); return; }
    var d = Math.floor(s / 86400), h = Math.floor(s % 86400 / 3600), m = Math.floor(s % 3600 / 60);
    function two(n) { return (n < 10 ? "0" : "") + n; }
    var t = "Closes in " + (d ? d + "d " : "") + (d || h ? h + "h " : "") + two(m) + "m " + two(s % 60) + "s";
    document.querySelectorAll("[data-countdown]").forEach(function (e) { e.style.fontVariantNumeric = "tabular-nums"; e.textContent = t; });
  }

  /* Cohort page: put the right links on the buttons. */
  if (where === "page") ready(function () {
    countdown(); setInterval(countdown, 1000);
    ["card", "gcash"].forEach(function (k) {
      document.querySelectorAll("[data-join=" + k + "]").forEach(function (a) {
        if (c[k]) a.href = c[k];
        else if (q === "open") a.addEventListener("click", function (e) { e.preventDefault(); });
        else a.style.display = "none";
      });
    });
  });

  if (state !== "open") return;

  /* System page: a quiet note under the price, so she sees the full offer first. */
  if (where === "system") ready(function () {
    var n = document.querySelector("[data-cohort-note]");
    if (!n) return;
    n.setAttribute("style", "border-top:1px solid #3B303A;padding-top:20px;font-size:17px;line-height:1.6;color:#DCCBD7");
    n.innerHTML = '<strong style="font-weight:500;color:#FBF7F0">Not ready for \u20B16,099?</strong> The Self-Loyalty Lab System\u2122 Founding Cohort is \u20B1999. It is view-only, lasts 10 weeks and has strict rules. Enrollment closes January 2, 11:59 PM Manila time. <a href="' + PAGE + '" style="color:#E3C4DC">Read the rules</a>';
  });

  /* Homepage: one slim bar at the top, plus one pop-up later on. */
  if (where === "home") ready(function () {
    var b = document.createElement("div");
    b.setAttribute("data-rv-skip", "");
    b.setAttribute("style", "background:#E3C4DC;color:#2E1A2A;font:500 15px/1.5 Archivo,sans-serif;text-align:center;padding:11px 20px");
    b.innerHTML = 'The Self-Loyalty Lab System\u2122 Founding Cohort: 10 strict weeks, view-only, \u20B1999. Closes January 2. <a href="' + PAGE + '" style="color:#5E2A53;font-weight:700;white-space:nowrap">Read the rules</a>';
    document.body.insertBefore(b, document.body.firstChild);
    popup();
  });

  /* The pop-up waits until she has read the first part of the page, has been here
     20 seconds, and has stopped scrolling. It never opens over a pay button,
     and never after she taps a pay button, the free assessment or the 2AM Card.
     Once she closes it, it stays away for 3 days. */
  function popup() {
    var KEY = "sll_cohort_seen", mark = document.querySelector("[data-cohort-trigger]");
    var began = Date.now(), wait = q ? 0 : 20000, done = false, t;
    if (!mark) return;
    try { if (!q && Date.now() - Number(localStorage.getItem(KEY) || 0) < 2592e5) return; } catch (e) {}
    function stop() { done = true; clearTimeout(t); removeEventListener("scroll", later); }
    function later() { clearTimeout(t); t = setTimeout(check, 900); }
    function check() {
      if (done || mark.getBoundingClientRect().top > 0) return;
      var left = wait - (Date.now() - began);
      if (left > 0) { t = setTimeout(check, left); return; }
      var busy = [].some.call(document.querySelectorAll("[data-pay]"), function (p) {
        var r = p.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight;
      });
      if (busy || document.hidden) return;
      stop(); show();
    }
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("a");
      if (a && (a.closest("[data-pay]") || /self-loyalty-lab\/start|lab\/2am|\/cohort\//.test(a.href))) stop();
    });
    addEventListener("scroll", later, { passive: true });
  }

  function show() {
    var KEY = "sll_cohort_seen";
    var last = document.activeElement, d = document.createElement("div");
    d.id = "sllc";
    d.innerHTML =
      '<style>#sllc{position:fixed;inset:0;z-index:90;background:rgba(23,20,23,.62);display:flex;align-items:center;justify-content:center;padding:18px;overflow:auto}' +
      '#sllc .b{position:relative;background:#FBF7F0;color:#2E1A2A;max-width:500px;width:100%;box-sizing:border-box;border-top:5px solid #5E2A53;max-height:calc(100vh - 36px);max-height:calc(100dvh - 36px);display:flex;flex-direction:column}#sllc .in{overflow:auto;padding:30px 32px 6px}#sllc .end{padding:14px 32px 8px;border-top:1px solid #E2D6DF}@media(max-width:560px){#sllc .in{padding:24px 20px 4px}#sllc .end{padding:12px 20px 4px}#sllc .t{font-size:25px!important}#sllc p,#sllc ul{font-size:16.5px!important}#sllc .f{font-size:15px!important}#sllc .pr b{font-size:40px!important}}' +
      '#sllc .k{font:700 12px/1.4 Archivo,sans-serif;color:#5E2A53;padding-right:34px}' +
      '#sllc .t{font:600 29px/1.16 "Playfair Display",Georgia,serif;margin:12px 0 14px;color:#171417}' +
      '#sllc p{font:400 18px/1.55 Newsreader,Georgia,serif;margin:0 0 14px;color:#3A2A36}' +
      '#sllc .pr{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 14px;margin:0 0 14px;font-family:"Playfair Display",Georgia,serif}#sllc .pr em{font-style:normal;font-size:20px;color:#6E5C68}#sllc .pr b{font-size:46px;line-height:1;font-weight:600;color:#5E2A53}#sllc .pr span{font:700 15px/1.3 Archivo,sans-serif;color:#171417}' +
      '#sllc .h{font-weight:600;margin-bottom:6px}#sllc ul{margin:0 0 14px;padding-left:20px;font:400 17px/1.45 Newsreader,Georgia,serif;color:#3A2A36}#sllc li{margin-bottom:4px}#sllc .f{font-size:16px;color:#6E5C68}#sllc .st{border-left:3px solid #5E2A53;padding-left:14px}' +
      '#sllc .go{display:block;text-align:center;background:#5E2A53;color:#FBF7F0;font:600 15px/1.3 Archivo,sans-serif;text-decoration:none;padding:17px 20px}' +
      '#sllc .go:hover{background:#171417;color:#FBF7F0}' +
      '#sllc button{background:none;border:0;cursor:pointer;color:#6E5C68;font:500 14px/1 Archivo,sans-serif;min-height:44px}' +
      '#sllc .n{display:block;width:100%;margin-top:2px}#sllc .x{position:absolute;top:4px;right:4px;width:44px;font-size:24px;background:#FBF7F0;z-index:1}' +
      '#sllc a:focus-visible,#sllc button:focus-visible{outline:2px solid #5E2A53;outline-offset:2px}</style>' +
      '<div class="b" role="dialog" aria-modal="true" aria-labelledby="sllct">' +
      '<button class="x" type="button" aria-label="Close">\u00D7</button>' +
      '<div class="in"><div class="k">The Self-Loyalty Lab System\u2122 Founding Cohort</div>' +
      '<div class="t" id="sllct">Ten weeks of practice inside the System</div>' +
      '<div class="pr"><b>\u20B1999</b><span data-countdown>Closes January 2</span><em>After January 2, the full System is \u20B16,099</em></div>' +
      '<p>The price is low because you practice, follow strict rules, and tell me honestly how it went.</p>' +
      '<p class="h">Already inside:</p><ul>' +
      '<li>The Boyfriend Boundary Guide\u2122 and The Self-Return Guide\u2122</li>' +
      '<li>The Self-Return Workbook\u2122 and 10 weeks of the Assistant</li>' +
      '<li><strong>Bonuses:</strong> The Self-Loyalty Method\u2122 with 8 tools to strengthen your Self-Loyal Pause\u2122, a worked Ledger, your Start Here map and 2AM plan</li></ul>' +
      '<p class="f">English only, read on the site. The full System adds downloads, Taglish editions and 6 months of the Assistant.</p>' +
      '<p class="st"><strong>It is strict.</strong> Fewer than 5 check-ins in any week from Week 1 to Week 8 and your access ends, with no refund.</p></div><div class="end">' +
      '<a class="go" href="' + PAGE + '">See how it works</a>' +
      '<button class="n" type="button">No thanks</button></div></div>';
    document.body.appendChild(d);
    countdown();
    var tick = setInterval(countdown, 1000);
    var x = d.querySelector(".x"), f = d.querySelectorAll("a,button");
    function seen() { try { if (!q) localStorage.setItem(KEY, String(Date.now())); } catch (e) {} }
    function close() { seen(); clearInterval(tick); d.remove(); document.removeEventListener("keydown", key); if (last && last.focus) last.focus(); }
    function key(e) {
      if (e.key === "Escape") close();
      if (e.key !== "Tab") return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    }
    x.onclick = close; d.querySelector(".n").onclick = close; d.querySelector(".go").addEventListener("click", seen);
    d.addEventListener("click", function (e) { if (e.target === d) close(); });
    document.addEventListener("keydown", key);
    x.focus();
  }
})();
