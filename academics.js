/* 학과소개: 벤다이어그램 원에 마우스를 올리면 해당 전공 강조(mouseover / mouseout) */
document.addEventListener("DOMContentLoaded", () => {
  const info = document.querySelector("#venn-info");
  const text = {
    ai: "AI소프트웨어학과 — 인공지능 · 프로그래밍 · 데이터 활용으로 문제를 해결하는 기술 역량",
    pa: "융합행정학과 — 행정 · 공공정책 · 복지로 사회문제를 분석하고 공공의 가치를 실현하는 역량",
  };
  const base = info.textContent;
  document.querySelectorAll(".venn-wrap [data-major]").forEach((c) => {
    c.addEventListener("mouseover", () => {
      document.querySelectorAll(".venn-wrap [data-major]").forEach((o) => (o.style.opacity = o === c ? 1 : 0.35));
      info.textContent = text[c.dataset.major];
    });
    c.addEventListener("mouseout", () => {
      document.querySelectorAll(".venn-wrap [data-major]").forEach((o) => (o.style.opacity = 1));
      info.textContent = base;
    });
  });
});
