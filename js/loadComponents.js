document.addEventListener("DOMContentLoaded", () => {
  const headerEl = document.getElementById("header");
  const footerEl = document.getElementById("footer");

  const loadHeader = fetch("components/header.html")
    .then(res => {
      if (!res.ok) throw new Error("Error al cargar components/header.html");
      return res.text();
    })
    .then(data => {
      if (headerEl) headerEl.innerHTML = data;
    })
    .catch(err => console.error(err));

  const loadFooter = fetch("components/footer.html")
    .then(res => {
      if (!res.ok) throw new Error("Error al cargar components/footer.html");
      return res.text();
    })
    .then(data => {
      if (footerEl) footerEl.innerHTML = data;
    })
    .catch(err => console.error(err));

  Promise.all([loadHeader, loadFooter]).then(() => {
    document.dispatchEvent(new CustomEvent("components-loaded"));
  });
});