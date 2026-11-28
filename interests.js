/* 관심사: 더보기 펼치기(click) + 더블클릭으로 모두 펼치기(dblclick) */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".interest").forEach((card) => {
    const btn = card.querySelector(".toggle");
    btn.addEventListener("click", () => {
      card.classList.toggle("open");
      btn.textContent = card.classList.contains("open") ? "접기 ▲" : "더 보기 ▼";
    });
  });
  document.querySelector(".interest-list").addEventListener("dblclick", () => {
    document.querySelectorAll(".interest").forEach((c) => {
      c.classList.add("open");
      c.querySelector(".toggle").textContent = "접기 ▲";
    });
    showToast("모든 관심사를 펼쳤습니다.");
  });
});
