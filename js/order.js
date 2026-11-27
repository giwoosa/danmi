// 주문 페이지 로직 — 결제 없이 카카오톡 채널로 주문 내용을 보냅니다.
(() => {
  const cart = {}; // id -> { qty, size }
  CAKES.forEach(c => (cart[c.id] = { qty: 0, size: SIZES[0].id }));

  // URL ?cake=id 로 들어오면 해당 케이크 1개 선택
  const pre = new URLSearchParams(location.search).get("cake");
  if (pre && cart[pre]) cart[pre].qty = 1;

  const $ = id => document.getElementById(id);
  const sizeOf = id => SIZES.find(s => s.id === id);
  const unitPrice = c => c.price + sizeOf(cart[c.id].size).extra;

  // ---------- 케이크 목록 ----------
  const pickList = $("pickList");
  pickList.innerHTML = CAKES.map(c => `
    <div class="pick" data-id="${c.id}">
      <img src="${c.img}" alt="${c.name}">
      <div>
        <h3>${c.name}</h3>
        <div class="sub">${formatWon(c.price)}부터</div>
        <select aria-label="${c.name} 사이즈">
          ${SIZES.map(s => `<option value="${s.id}">${s.label}${s.extra ? ` +${formatWon(s.extra)}` : ""}</option>`).join("")}
        </select>
      </div>
      <div class="qty">
        <button type="button" data-d="-1" aria-label="빼기">−</button>
        <span>0</span>
        <button type="button" data-d="1" aria-label="더하기">+</button>
      </div>
    </div>`).join("");

  pickList.addEventListener("click", e => {
    const btn = e.target.closest("button[data-d]");
    if (!btn) return;
    const id = btn.closest(".pick").dataset.id;
    cart[id].qty = Math.max(0, Math.min(20, cart[id].qty + Number(btn.dataset.d)));
    render();
  });
  pickList.addEventListener("change", e => {
    if (e.target.tagName !== "SELECT") return;
    cart[e.target.closest(".pick").dataset.id].size = e.target.value;
    render();
  });

  function selected() {
    return CAKES.filter(c => cart[c.id].qty > 0);
  }

  function render() {
    pickList.querySelectorAll(".pick").forEach(el => {
      const item = cart[el.dataset.id];
      el.classList.toggle("active", item.qty > 0);
      el.querySelector(".qty span").textContent = item.qty;
      el.querySelector("select").value = item.size;
    });
    const items = selected();
    $("summaryItems").innerHTML = items.length
      ? items.map(c => `<li><span>${c.name} · ${sizeOf(cart[c.id].size).label} × ${cart[c.id].qty}</span><span>${formatWon(unitPrice(c) * cart[c.id].qty)}</span></li>`).join("")
      : `<li class="empty">케이크를 선택해 주세요</li>`;
    $("total").textContent = formatWon(items.reduce((s, c) => s + unitPrice(c) * cart[c.id].qty, 0));
  }

  // ---------- 날짜 / 시간 ----------
  const dateInput = $("date");
  const min = new Date();
  min.setDate(min.getDate() + SHOP.minLeadDays);
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  dateInput.min = iso(min);
  $("dateHint").textContent = `${SHOP.minLeadDays}일 후부터 선택 가능해요`;

  const times = [];
  for (let h = 11; h <= 18; h++) for (const m of ["00", "30"]) times.push(`${h}:${m}`);
  $("time").innerHTML = `<option value="">시간 선택</option>` + times.map(t => `<option>${t}</option>`).join("");

  // 배달 선택 시 주소 입력칸 표시
  document.querySelectorAll('input[name="method"]').forEach(r =>
    r.addEventListener("change", () => {
      $("addressField").hidden = !r.value.startsWith("배달") || !r.checked;
    })
  );

  // ---------- 주문 메시지 ----------
  function buildMessage(f) {
    const items = selected();
    const total = items.reduce((s, c) => s + unitPrice(c) * cart[c.id].qty, 0);
    const day = new Date(f.date + "T00:00").toLocaleDateString("ko-KR", { month: "long", day: "numeric", weekday: "short" });
    const lines = [
      "🎂 [단미 DANMI 케이크 주문]",
      "",
      "■ 주문 케이크",
      ...items.map(c => `- ${c.name} / ${sizeOf(cart[c.id].size).label} / ${cart[c.id].qty}개 (${formatWon(unitPrice(c) * cart[c.id].qty)})`),
      `→ 예상 금액: ${formatWon(total)}`,
      "",
      `■ 수령: ${f.method}`,
      `■ 일시: ${day} ${f.time}`,
    ];
    if (f.method.startsWith("배달")) lines.push(`■ 배달 주소: ${f.address}`);
    lines.push(
      `■ 레터링: ${f.lettering || "없음"}`,
      `■ 초: ${f.candle}${f.candleNote ? ` (${f.candleNote})` : ""}`,
      `■ 요청사항: ${f.memo || "없음"}`,
      "",
      `■ 주문자: ${f.name}`,
      `■ 연락처: ${f.phone}`
    );
    return lines.join("\n");
  }

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      return ok;
    }
  }

  // ---------- 제출 ----------
  const form = $("orderForm");
  const error = $("error");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(form));
    let msg = "";
    if (!selected().length) msg = "케이크를 1개 이상 선택해 주세요.";
    else if (!f.date) msg = "수령 날짜를 선택해 주세요.";
    else if (f.date < dateInput.min) msg = `수령 날짜는 ${dateInput.min} 이후로 선택해 주세요.`;
    else if (!f.time) msg = "수령 시간을 선택해 주세요.";
    else if (f.method.startsWith("배달") && !f.address?.trim()) msg = "배달 주소를 입력해 주세요.";
    else if (!f.name?.trim()) msg = "이름을 입력해 주세요.";
    else if (!/^[0-9\-+\s]{9,}$/.test(f.phone || "")) msg = "연락처를 정확히 입력해 주세요.";
    error.textContent = msg;
    error.classList.toggle("show", !!msg);
    if (msg) return;

    const text = buildMessage(f);
    $("orderText").textContent = text;
    const ok = await copy(text);
    $("copied").textContent = ok ? "✓ 주문 내용이 복사되었어요" : "복사가 안 되면 위 내용을 길게 눌러 복사해 주세요";
    $("modal").classList.add("open");
  });

  $("copyAgain").addEventListener("click", async () => {
    const ok = await copy($("orderText").textContent);
    $("copied").textContent = ok ? "✓ 다시 복사했어요" : "복사에 실패했어요. 직접 선택해 복사해 주세요";
  });
  $("closeModal").addEventListener("click", () => $("modal").classList.remove("open"));
  $("modal").addEventListener("click", e => { if (e.target.id === "modal") $("modal").classList.remove("open"); });

  $("submitBtn").insertAdjacentHTML("afterbegin", KAKAO_SVG);
  $("openKakao").insertAdjacentHTML("afterbegin", KAKAO_SVG);
  render();
})();
