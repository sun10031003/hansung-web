/* =========================================================
   회원가입 폼
   사용 이벤트: focus, blur, input, change, submit, reset, click
   (실제 서버로 전송하지 않고 화면에서만 확인합니다)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#join-form");
  const $ = (s) => form.querySelector(s);
  const setMsg = (input, ok, text) => {
    const f = input.closest(".field");
    f.classList.toggle("error", !ok);
    f.classList.toggle("ok", ok);
    f.querySelector(".msg").textContent = text;
    return ok;
  };

  const rules = {
    uname: (v) => (v.trim().length >= 2 ? [true, "확인되었습니다."] : [false, "이름을 2자 이상 입력하세요."]),
    uid: (v) => (/^[a-z0-9_]{4,12}$/.test(v) ? [true, "사용 가능한 아이디 형식입니다."] : [false, "영문 소문자·숫자·_ 4~12자로 입력하세요."]),
    pw: (v) => (v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? [true, "안전한 비밀번호입니다."] : [false, "영문과 숫자를 포함해 8자 이상 입력하세요."]),
    pw2: (v) => (v && v === $("#pw").value ? [true, "비밀번호가 일치합니다."] : [false, "비밀번호가 일치하지 않습니다."]),
    email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? [true, "확인되었습니다."] : [false, "올바른 이메일 형식이 아닙니다."]),
    phone: (v) => (/^01[0-9]-\d{3,4}-\d{4}$/.test(v) ? [true, "확인되었습니다."] : [false, "010-0000-0000 형식으로 입력하세요."]),
  };
  const check = (input) => {
    const r = rules[input.id];
    if (!r) return true;
    const [ok, text] = r(input.value);
    return setMsg(input, ok, text);
  };

  /* focus / blur — 입력칸 강조와 검사 */
  form.querySelectorAll("input, select, textarea").forEach((el) => {
    el.addEventListener("focus", () => el.closest(".field")?.classList.add("focused"));
    el.addEventListener("blur", () => {
      el.closest(".field")?.classList.remove("focused");
      if (el.value) check(el);
      updateProgress();
    });
  });

  /* input — 전화번호 자동 하이픈, 비밀번호 강도, 글자 수, 미리보기 */
  $("#phone").addEventListener("input", (e) => {
    const d = e.target.value.replace(/\D/g, "").slice(0, 11);
    e.target.value = d.length < 4 ? d : d.length < 8 ? `${d.slice(0, 3)}-${d.slice(3)}` : `${d.slice(0, 3)}-${d.slice(3, 7)}-${d.slice(7)}`;
  });
  $("#pw").addEventListener("input", (e) => {
    const v = e.target.value;
    let s = 0;
    if (v.length >= 8) s++;
    if (/[A-Z]/.test(v) && /[a-z]/.test(v)) s++;
    if (/\d/.test(v)) s++;
    if (/[^A-Za-z0-9]/.test(v)) s++;
    const bar = $(".strength div");
    bar.style.width = s * 25 + "%";
    bar.style.background = ["#c0563b", "#c0563b", "#d49a3a", "#7aa35a", "#2f7d4f"][s];
    if ($("#pw2").value) check($("#pw2"));
  });
  $("#intro").addEventListener("input", (e) => {
    $("#intro-count").textContent = `${e.target.value.length} / 300자`;
  });
  ["uname", "uid", "email"].forEach((id) =>
    $("#" + id).addEventListener("input", (e) => {
      document.querySelector(`#pv-${id}`).textContent = e.target.value || "-";
      if (id === "uname") document.querySelector(".preview-avatar span") && (document.querySelector(".preview-avatar span").textContent = e.target.value.trim().charAt(0) || "?");
    })
  );
  $("#level").addEventListener("input", (e) => {
    $("#level-out").textContent = ["입문", "기초", "중급", "숙련", "전문가"][e.target.value - 1];
  });

  /* change — 라디오/체크박스/셀렉트/파일/색상 */
  form.querySelectorAll("input[name=role]").forEach((r) =>
    r.addEventListener("change", () => (document.querySelector("#pv-role").textContent = r.value))
  );
  form.querySelectorAll("input[name=interest]").forEach((c) =>
    c.addEventListener("change", () => {
      const list = [...form.querySelectorAll("input[name=interest]:checked")].map((x) => x.value);
      document.querySelector("#pv-interest").textContent = list.length ? list.join(", ") : "-";
      setMsg(c, list.length > 0, list.length ? `${list.length}개 선택` : "1개 이상 선택하세요.");
    })
  );
  $("#dept").addEventListener("change", (e) => (document.querySelector("#pv-dept").textContent = e.target.value || "-"));
  $("#photo").addEventListener("change", (e) => {
    const f = e.target.files[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    document.querySelector(".preview-avatar").innerHTML = `<img src="${url}" alt="미리보기">`;
  });
  $("#color").addEventListener("change", (e) => {
    document.querySelector(".preview-avatar").style.borderColor = e.target.value;
  });
  form.addEventListener("change", updateProgress);

  function updateProgress() {
    const req = ["uname", "uid", "pw", "pw2", "email", "phone", "birth", "dept"];
    let done = req.filter((id) => $("#" + id).value && (!rules[id] || rules[id]($("#" + id).value)[0])).length;
    if (form.querySelector("input[name=role]:checked")) done++;
    if (form.querySelector("input[name=interest]:checked")) done++;
    if ($("#agree").checked) done++;
    const pct = Math.round((done / 11) * 100);
    document.querySelector(".meter .bar div").style.width = pct + "%";
    document.querySelector("#meter-pct").textContent = pct + "%";
  }

  /* submit — 전체 검사 후 완료 창 */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let ok = true;
    Object.keys(rules).forEach((id) => (ok = check($("#" + id)) && ok));
    const birth = $("#birth");
    ok = setMsg(birth, !!birth.value, birth.value ? "확인되었습니다." : "생년월일을 선택하세요.") && ok;
    const dept = $("#dept");
    ok = setMsg(dept, !!dept.value, dept.value ? "확인되었습니다." : "학과를 선택하세요.") && ok;
    const role = form.querySelector("input[name=role]");
    ok = setMsg(role, !!form.querySelector("input[name=role]:checked"), form.querySelector("input[name=role]:checked") ? "확인되었습니다." : "회원 구분을 선택하세요.") && ok;
    const it = form.querySelector("input[name=interest]");
    const n = form.querySelectorAll("input[name=interest]:checked").length;
    ok = setMsg(it, n > 0, n ? `${n}개 선택` : "1개 이상 선택하세요.") && ok;
    if (!$("#agree").checked) { showToast("개인정보 수집·이용에 동의해 주세요."); ok = false; }
    if (!ok) {
      form.querySelector(".field.error")?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    document.querySelector("#done-name").textContent = $("#uname").value;
    document.querySelector(".modal").classList.add("open");
  });

  /* reset — 미리보기 초기화 */
  form.addEventListener("reset", () => {
    setTimeout(() => {
      form.querySelectorAll(".field").forEach((f) => { f.classList.remove("error", "ok"); const m = f.querySelector(".msg"); if (m) m.textContent = ""; });
      document.querySelectorAll(".preview dd").forEach((d) => (d.textContent = "-"));
      document.querySelector(".preview-avatar").innerHTML = "<span>?</span>";
      document.querySelector(".preview-avatar").style.borderColor = "";
      $(".strength div").style.width = 0;
      $("#intro-count").textContent = "0 / 300자";
      $("#level-out").textContent = "중급";
      updateProgress();
      showToast("입력 내용을 모두 지웠습니다.");
    });
  });

  /* click — 완료 창 닫기 */
  document.querySelector(".modal .btn").addEventListener("click", () => {
    document.querySelector(".modal").classList.remove("open");
    form.reset();
  });
});
