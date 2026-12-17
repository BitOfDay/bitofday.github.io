/* BitOfDay — pointer tilt for featured surfaces.
   Local only: no network, storage, or tracking.
   The 3D scene is CSS. This file only eases it toward the pointer,
   and only for a fine pointer when motion is allowed. */
(function () {
  "use strict";

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  var fine = window.matchMedia("(hover: hover) and (pointer: fine)");
  if (reduce.matches || !fine.matches) return;

  var groups = [
    { sel: "[data-depth='hero']", x: 6, y: 8 },
    { sel: ".app-card", x: 3.5, y: 5 },
    { sel: ".card", x: 3.2, y: 4.6 },
    { sel: ".sf-pair .sf-frame", x: 4, y: 6 },
    { sel: ".device", x: 4, y: 5 },
    { sel: ".contact-box", x: 2.2, y: 3.2 },
    { sel: ".sf-install", x: 2, y: 2.8 }
  ];

  var items = [];
  groups.forEach(function (group) {
    document.querySelectorAll(group.sel).forEach(function (el) {
      if (el.closest(".doc")) return;
      var host = el.closest("[data-depth]");
      if (host && host !== el) return;
      items.push({ el: el, x: group.x, y: group.y });
    });
  });
  if (!items.length) return;

  var active = null;
  var queued = null;
  var frame = 0;

  function rest(item) {
    item.el.classList.add("is-rest");
    item.el.style.setProperty("--rx", "0deg");
    item.el.style.setProperty("--ry", "0deg");
  }

  function apply(item, x, y) {
    var rect = item.el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    var px = (x - rect.left) / rect.width;
    var py = (y - rect.top) / rect.height;
    var rx = (0.5 - py) * 2 * item.x;
    var ry = (px - 0.5) * 2 * item.y;
    item.el.classList.remove("is-rest");
    item.el.classList.add("is-depth");
    item.el.style.setProperty("--rx", rx.toFixed(2) + "deg");
    item.el.style.setProperty("--ry", ry.toFixed(2) + "deg");
    item.el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
    item.el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
  }

  function hitTest(x, y) {
    var node = document.elementFromPoint(x, y);
    if (!node) return null;
    var matches = [];
    for (var i = 0; i < items.length; i++) {
      if (items[i].el.contains(node)) matches.push(items[i]);
    }
    var hit = null;
    for (var j = 0; j < matches.length; j++) {
      var inner = true;
      for (var k = 0; k < matches.length; k++) {
        if (j !== k && matches[j].el !== matches[k].el && matches[j].el.contains(matches[k].el)) inner = false;
      }
      if (inner) hit = matches[j];
    }
    return hit;
  }

  function flush() {
    frame = 0;
    var point = queued;
    queued = null;
    if (!point) return;
    var hit = hitTest(point.x, point.y);
    if (active && active !== hit) rest(active);
    active = hit;
    if (hit) apply(hit, point.x, point.y);
  }

  function onMove(event) {
    queued = { x: event.clientX, y: event.clientY };
    if (!frame) frame = window.requestAnimationFrame(flush);
  }

  function onLeave() {
    queued = null;
    if (active) {
      rest(active);
      active = null;
    }
  }

  document.addEventListener("pointermove", onMove, { passive: true });
  document.addEventListener("pointerleave", onLeave, { passive: true });
  window.addEventListener("blur", onLeave);

  reduce.addEventListener("change", function () {
    if (!reduce.matches) return;
    onLeave();
    document.removeEventListener("pointermove", onMove);
  });
})();
