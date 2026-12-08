// "Copy address" on the free-trial panel (every page).
(function () {
  var button = document.getElementById("copy-address");
  var addr = document.getElementById("addr");
  var msg = document.getElementById("copy-msg");
  if (!button || !addr || !msg) return;
  function selectAddress() {
    var range = document.createRange();
    range.selectNodeContents(addr);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }
  button.addEventListener("click", function () {
    var text = addr.textContent.trim();
    function copied() { msg.textContent = "Copied " + text; }
    function fallback() { selectAddress(); msg.textContent = "Address selected. Press Ctrl+C (or Cmd+C) to copy it."; }
    try {
      navigator.clipboard.writeText(text).then(copied, fallback);
    } catch (e) {
      fallback();
    }
  });
})();
