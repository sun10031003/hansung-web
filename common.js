/* =========================================================
   공통 스크립트 (모든 페이지)
   사용 이벤트: DOMContentLoaded, scroll, click, keydown,
               mouseenter / mouseleave, error(이미지 로드 실패)
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* 1) 모바일 메뉴 열기/닫기 — click */
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open"));
    });
  }

  /* 2) 스크롤 시 헤더 그림자 + 맨 위로 버튼 + 스크롤 등장 효과 — scroll */
  const header = document.querySelector(".site-header");
  const toTop = document.querySelector(".to-top");
  const reveals = document.querySelectorAll(".reveal");

  const onScroll = () => {
    const y = window.scrollY;
    header && header.classList.toggle("scrolled", y > 20);
    toTop && toTop.classList.toggle("show", y > 400);
    reveals.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight - 60) el.classList.add("show");
    });
  };
  window.addEventListener("scroll", onScroll);
  onScroll();

  /* 3) 맨 위로 이동 — click */
  toTop && toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  /* 4) ESC 키로 모바일 메뉴 닫기 — keydown */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav) nav.classList.remove("open");
  });

  /* 5) 카드에 마우스를 올리면 아이콘 색 변경 — mouseenter / mouseleave */
  document.querySelectorAll(".card.hoverable .icon").forEach((ic) => {
    const card = ic.closest(".card");
    card.addEventListener("mouseenter", () => (ic.style.stroke = "#16243a"));
    card.addEventListener("mouseleave", () => (ic.style.stroke = ""));
  });

  /* 6) 사진 파일이 없으면 자리표시(placeholder)를 그대로 보여주기 — error */
  document.querySelectorAll("img[data-optional]").forEach((img) => {
    const hide = () => img.remove();
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });

  /* 7) 외부 링크(학교 홈페이지) 클릭 시 안내 토스트 — click */
  document.querySelectorAll("a.ext").forEach((a) =>
    a.addEventListener("click", () => showToast("한성대학교 홈페이지를 새 창으로 엽니다."))
  );
});

/* 화면 하단 알림 */
function showToast(text) {
  let t = document.querySelector(".toast");
  if (!t) {
    t = document.createElement("div");
    t.className = "toast";
    document.body.appendChild(t);
  }
  t.textContent = text;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 2200);
}
