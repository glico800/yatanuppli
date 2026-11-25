(() => {
  const apps = window.APPS || [];
  const list = document.getElementById("app-list");
  const input = document.getElementById("search");
  const count = document.getElementById("count");
  const empty = document.getElementById("empty");

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const link = (href, className) => {
    const a = el("a", className);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    return a;
  };

  const cards = apps.map((app) => {
    const li = el("li", "card");

    const thumb = link(app.url, "card-thumb");
    thumb.tabIndex = -1; // アプリ名リンクと重複するのでフォーカス対象外
    thumb.setAttribute("aria-hidden", "true");
    if (app.image) {
      const img = el("img");
      img.src = app.image;
      img.alt = "";
      img.loading = "lazy";
      img.width = 1200;
      img.height = 630;
      img.addEventListener("error", () => img.remove());
      thumb.appendChild(img);
    }
    li.appendChild(thumb);

    const body = el("div", "card-body");
    const title = el("h2", "card-title");
    const titleLink = link(app.url, "card-title-link");
    titleLink.textContent = app.name;
    title.appendChild(titleLink);
    body.appendChild(title);
    if (app.description) body.appendChild(el("p", "card-desc", app.description));
    li.appendChild(body);

    list.appendChild(li);
    return { li, key: app.name.toLowerCase() };
  });

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    let shown = 0;
    cards.forEach(({ li, key }) => {
      const hit = !q || key.includes(q);
      li.hidden = !hit;
      if (hit) shown++;
    });
    count.textContent = q ? `${shown} / ${cards.length} 件` : `${cards.length} 件`;
    empty.hidden = shown !== 0;
  };

  input.addEventListener("input", filter);
  filter();
})();
