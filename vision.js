/* 미래비전: 로드맵 단계 클릭 시 진행률 막대 변경(click) */
document.addEventListener("DOMContentLoaded", () => {
  const phases = document.querySelectorAll(".phase");
  const bar = document.querySelector(".progress div");
  const label = document.querySelector("#phase-label");
  phases.forEach((p, i) =>
    p.addEventListener("click", () => {
      phases.forEach((x) => x.classList.remove("on"));
      p.classList.add("on");
      bar.style.width = ((i + 1) / phases.length) * 100 + "%";
      label.textContent = `PHASE 0${i + 1} · ${p.querySelector("h3").textContent}`;
    })
  );
});
