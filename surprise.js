/* Charlie's surprise phone: revealed only after a mistake-free round.
   Called from each subject's end screen with (mistakes, total).
   A minimum round length stops a 1-word retry from unlocking it. */
(function () {
  var MIN_TOTAL = 5;
  var shown = false;

  function maybeReveal(mistakes, total) {
    if (shown) return false;
    if (mistakes !== 0 || !total || total < MIN_TOTAL) return false;
    shown = true;
    try { localStorage.setItem("charlie-phone-unlocked", "1"); } catch (e) {}
    setTimeout(show, 1100);
    return true;
  }

  function show() {
    if (document.getElementById("surpriseOverlay")) return;
    var style = document.createElement("style");
    style.textContent =
      "#surpriseOverlay{position:fixed;inset:0;z-index:9999;display:flex;align-items:center;justify-content:center;" +
      "background:rgba(23,32,74,.55);padding:20px;font-family:ui-rounded,system-ui,-apple-system,sans-serif}" +
      "#surpriseCard{background:#fff;border-radius:28px;padding:28px 24px;max-width:360px;width:100%;text-align:center;" +
      "box-shadow:0 18px 50px rgba(0,0,0,.35);animation:surprisePop .45s cubic-bezier(.2,1.6,.4,1)}" +
      "@keyframes surprisePop{from{transform:scale(.6) rotate(-4deg);opacity:0}to{transform:scale(1) rotate(0);opacity:1}}" +
      "#surpriseCard .gift{font-size:4rem;line-height:1}" +
      "#surpriseCard h2{margin:10px 0 6px;font-size:1.7rem;color:#173a8a}" +
      "#surpriseCard p{margin:0 0 18px;font-size:1.05rem;color:#445;font-weight:650}" +
      "#surpriseOpen{display:block;width:100%;border:0;border-radius:999px;padding:15px;font-size:1.15rem;font-weight:900;" +
      "background:linear-gradient(90deg,#ff8a4c,#ff5d8f);color:#fff;cursor:pointer}" +
      "#surpriseLater{display:block;width:100%;margin-top:10px;border:0;background:none;padding:8px;" +
      "font-size:1rem;font-weight:750;color:#778;cursor:pointer}";
    document.head.appendChild(style);

    var overlay = document.createElement("div");
    overlay.id = "surpriseOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-label", "Surprise");
    overlay.innerHTML =
      '<div id="surpriseCard">' +
      '<div class="gift">🎁</div>' +
      "<h2>Surprise !</h2>" +
      "<p>Sans faute, bravo Charlie !<br>Tu as gagné ton téléphone…</p>" +
      '<button type="button" id="surpriseOpen">📱 Ouvrir mon téléphone</button>' +
      '<button type="button" id="surpriseLater">Plus tard</button>' +
      "</div>";
    document.body.appendChild(overlay);

    document.getElementById("surpriseOpen").addEventListener("click", function () {
      window.location.href = "telephone.html";
    });
    document.getElementById("surpriseLater").addEventListener("click", function () {
      overlay.remove();
      shown = false;
    });
  }

  window.CharlieSurprise = { maybeReveal: maybeReveal };
})();
