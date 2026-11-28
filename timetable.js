/* =========================================================
   시간표 — 2026학년도 2학기 (미래인재학부) 김영서 2406002
   type: "ai"(주전공 AI소프트웨어) / "pa"(복수전공 융합행정) / "ge"(교양·K-MOOC)
   day : 0=월 … 5=토,  slots: [요일, 시작 시각(24시간)] — 비어 있으면 온라인/시간 미지정 과목
   사용 이벤트: mouseover / mouseout(같은 과목 강조), click(상세 정보)
   ========================================================= */
const courses = [
  { code: "W080015", name: "C프로그래밍", type: "ai", kind: "AI 전공필수", prof: "윤성림", room: "미래관 B111", credit: 3, time: "토 11:00–11:50 (대면) + 온라인 2시간", slots: [[5, 11]] },
  { code: "W080012", name: "웹프로그래밍", type: "ai", kind: "AI 전공선택", prof: "장현주", room: "온라인", credit: 3, time: "온라인 3시간", slots: [] },
  { code: "W060039", name: "사회보장법실무", type: "pa", kind: "융합행정 전공선택", prof: "이경은", room: "상상관 606", credit: 3, time: "상반기 토 13:00–15:00 + 온라인", slots: [[5, 13], [5, 14]] },
  { code: "W060005", name: "법과사회", type: "pa", kind: "융합행정 전공기초", prof: "안소영", room: "상상관 607", credit: 3, time: "상반기 토 15:00–17:00 + 온라인", slots: [[5, 15], [5, 16]] },
  { code: "GEN0973", name: "미래사회와 진로설계", type: "ge", kind: "교양", prof: "-", room: "-", credit: 3, time: "시간표 외 운영", slots: [] },
  { code: "K-MOOC", name: "K-MOOC", type: "ge", kind: "K-MOOC", prof: "-", room: "온라인", credit: 3, time: "온라인", slots: [] },
];

const DAYS = ["월", "화", "수", "목", "금", "토"];
const HOURS = [9, 10, 11, 12, 13, 14, 15, 16, 17];
const TYPE_NAME = { ai: "주전공 · AI소프트웨어학과", pa: "복수전공 · 융합행정학과", ge: "교양 · K-MOOC" };

document.addEventListener("DOMContentLoaded", () => {
  const body = document.querySelector("#tt-body");
  HOURS.forEach((h) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `<td class="time">${h}:00<small>${h}:00–${h}:50</small></td>` + DAYS.map((_, d) => `<td data-d="${d}" data-h="${h}"></td>`).join("");
    body.appendChild(tr);
  });

  const online = document.querySelector("#tt-online");
  courses.forEach((c, i) => {
    c.slots.forEach(([d, h]) => {
      const cell = body.querySelector(`td[data-d="${d}"][data-h="${h}"]`);
      if (cell) cell.innerHTML = `<div class="course ${c.type}" data-i="${i}"><b>${c.name}</b><small>${c.room}</small></div>`;
    });
    if (!c.slots.length || c.time.includes("온라인")) {
      online.insertAdjacentHTML("beforeend",
        `<div class="course ${c.type}" data-i="${i}" style="height:auto;padding:14px 16px"><b>${c.name}</b><small>${c.kind} · ${c.credit}학점 · ${c.time}</small></div>`);
    }
  });

  const detail = document.querySelector(".tt-detail");
  document.querySelectorAll(".course").forEach((b) => {
    const same = () => document.querySelectorAll(`.course[data-i="${b.dataset.i}"]`);
    b.addEventListener("mouseover", () => same().forEach((x) => x.classList.add("hl")));
    b.addEventListener("mouseout", () => same().forEach((x) => x.classList.remove("hl")));
    b.addEventListener("click", () => {
      const c = courses[b.dataset.i];
      detail.querySelector("dl").innerHTML = `
        <dt>과목 코드</dt><dd>${c.code}</dd>
        <dt>과목명</dt><dd>${c.name}</dd>
        <dt>이수구분</dt><dd>${c.kind} (${TYPE_NAME[c.type]})</dd>
        <dt>담당 교수</dt><dd>${c.prof}</dd>
        <dt>강의실</dt><dd>${c.room}</dd>
        <dt>수업 시간</dt><dd>${c.time}</dd>
        <dt>학점</dt><dd>${c.credit}학점</dd>`;
      detail.classList.add("show");
      detail.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  });

  const sum = (t) => courses.filter((c) => !t || c.type === t).reduce((a, c) => a + c.credit, 0);
  document.querySelector("#sum-all").textContent = sum() + "학점";
  document.querySelector("#sum-ai").textContent = sum("ai") + "학점";
  document.querySelector("#sum-pa").textContent = sum("pa") + "학점";
  document.querySelector("#sum-ge").textContent = sum("ge") + "학점";
  document.querySelector("#sum-cnt").textContent = courses.length + "과목";
});
