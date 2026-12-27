const privacyCover = document.createElement("div");
privacyCover.textContent = "This page is hidden while you’re away.";
privacyCover.setAttribute("role", "status");
privacyCover.style.cssText = [
  "position:fixed",
  "inset:0",
  "z-index:2147483647",
  "display:grid",
  "place-items:center",
  "padding:24px",
  "box-sizing:border-box",
  "background:#050505",
  "color:#fff",
  "font:700 1.1rem Arial,sans-serif",
  "text-align:center"
].join(";");
privacyCover.hidden = true;
document.body.appendChild(privacyCover);

function setPrivacyCoverHidden(hidden) {
  privacyCover.hidden = hidden;
  privacyCover.style.display = hidden ? "none" : "grid";
}

function updatePrivacyCover() {
  setPrivacyCoverHidden(!document.hidden && document.hasFocus());
}

window.addEventListener("blur", () => {
  setPrivacyCoverHidden(false);
});
window.addEventListener("focus", () => {
  if (!document.hidden) setPrivacyCoverHidden(true);
});
document.addEventListener("visibilitychange", updatePrivacyCover);
updatePrivacyCover();
