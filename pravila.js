(() => {
  const root = document.getElementById("pravila-doc");
  const status = document.getElementById("pravila-status");
  if (!root) return;

  const DOC_ID = "1ubaGZdPkVz9zSuMgEl8TK8vH9ftt85Zz4pnVa-Faj0c";

  // Если есть сервер — используем его (кэш, без iframe)
  if (location.protocol !== "file:" && location.hostname !== "github.io" &&
      !location.hostname.endsWith(".github.io")) {
    root.innerHTML = "<p class=\"rules-loading\">Загрузка текста из документа…</p>";
    fetch("/api/pravila-content")
      .then((r) => r.json().then((j) => ({ ok: r.ok, j })))
      .then(({ ok, j }) => {
        if (!ok || !j.html) { showIframe(); return; }
        const doc = new DOMParser().parseFromString(j.html, "text/html");
        const div = document.createElement("div");
        div.className = "pravila-doc";
        div.innerHTML = doc.body ? doc.body.innerHTML : j.html;
        root.innerHTML = "";
        root.appendChild(div);
        if (status) {
          const t = j.updatedAt ? new Date(j.updatedAt).toLocaleString("ru-RU") : "";
          status.textContent = t ? "Синхронизировано: " + t + (j.cached ? " (кэш)" : "") : "";
        }
      })
      .catch(showIframe);
  } else {
    showIframe();
  }

  function showIframe() {
    root.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = "https://docs.google.com/document/d/" + DOC_ID + "/preview";
    iframe.style.cssText = "width:100%;height:min(75vh,900px);min-height:480px;border:none;border-radius:10px;background:#0a0b0c";
    iframe.setAttribute("loading", "lazy");
    root.appendChild(iframe);
    if (status) status.textContent = "Документ загружается из Google Docs";
  }
})();
