/* 사진: 분류 필터(click) + 라이트박스(click, keydown) */
document.addEventListener("DOMContentLoaded", () => {
  const items = [...document.querySelectorAll(".g-item")];
  const buttons = document.querySelectorAll(".filter-bar button");

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      buttons.forEach((x) => x.classList.remove("on"));
      b.classList.add("on");
      const f = b.dataset.filter;
      items.forEach((it) => it.classList.toggle("hide", f !== "all" && it.dataset.cat !== f));
    })
  );

  const lb = document.querySelector(".lightbox");
  const lbImg = lb.querySelector(".lb-img");
  const lbTitle = lb.querySelector("h3");
  const lbDesc = lb.querySelector("p");
  let idx = 0;

  const open = (i) => {
    const visible = items.filter((x) => !x.classList.contains("hide"));
    idx = (i + visible.length) % visible.length;
    const it = visible[idx];
    const img = it.querySelector("img");
    lbImg.innerHTML = img ? `<img src="${img.src}" alt="">` : it.querySelector(".g-thumb").innerHTML.replace(/<div class="overlay">.*?<\/div>/, "");
    lbTitle.textContent = it.dataset.title;
    lbDesc.textContent = it.dataset.desc;
    lb.classList.add("open");
  };
  const close = () => lb.classList.remove("open");
  const visibleIndex = (el) => items.filter((x) => !x.classList.contains("hide")).indexOf(el);

  items.forEach((it) => it.addEventListener("click", () => open(visibleIndex(it))));
  lb.querySelector(".prev").addEventListener("click", (e) => { e.stopPropagation(); open(idx - 1); });
  lb.querySelector(".next").addEventListener("click", (e) => { e.stopPropagation(); open(idx + 1); });
  lb.querySelector(".lb-close").addEventListener("click", close);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });

  document.addEventListener("keydown", (e) => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowRight") open(idx + 1);
    if (e.key === "ArrowLeft") open(idx - 1);
  });
});
