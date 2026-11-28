/* 사회공헌: 활동 수치 카운트업(scroll) */
document.addEventListener("DOMContentLoaded", () => {
  const nums = document.querySelectorAll("[data-count]");
  const run = () =>
    nums.forEach((n) => {
      if (n.dataset.done || n.getBoundingClientRect().top > window.innerHeight) return;
      n.dataset.done = 1;
      const end = +n.dataset.count;
      let cur = 0;
      const step = Math.max(1, Math.ceil(end / 40));
      const t = setInterval(() => {
        cur = Math.min(end, cur + step);
        n.textContent = cur;
        if (cur >= end) clearInterval(t);
      }, 30);
    });
  window.addEventListener("scroll", run);
  run();
});
