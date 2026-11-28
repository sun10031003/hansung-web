/* 홈: 타이핑 효과(setInterval) + 숫자 카운트업(scroll) */
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector(".typing");
  if (el) {
    const words = ["Business", "Administration", "Social Contribution", "AI Software"];
    let w = 0, i = 0, del = false;
    setInterval(() => {
      const word = words[w];
      el.textContent = word.slice(0, i);
      if (!del && i++ === word.length + 6) del = true;
      else if (del && i-- === 0) { del = false; w = (w + 1) % words.length; }
    }, 110);
  }

  const nums = document.querySelectorAll("[data-count]");
  const run = () => {
    nums.forEach((n) => {
      if (n.dataset.done || n.getBoundingClientRect().top > window.innerHeight) return;
      n.dataset.done = 1;
      const end = +n.dataset.count, start = end > 100 ? end - 40 : 0;
      let cur = start;
      const t = setInterval(() => {
        cur++; n.textContent = cur;
        if (cur >= end) clearInterval(t);
      }, end > 100 ? 25 : 200);
    });
  };
  window.addEventListener("scroll", run);
  run();
});
