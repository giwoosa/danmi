// 공통: 모바일 메뉴 토글, 매장 정보 채우기
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => nav.classList.toggle("open"));
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
  }

  document.querySelectorAll("[data-shop]").forEach(el => {
    const key = el.dataset.shop;
    if (SHOP[key]) el.textContent = SHOP[key];
  });
  document.querySelectorAll("[data-kakao-link]").forEach(a => {
    a.href = SHOP.kakaoChatUrl;
    a.target = "_blank";
    a.rel = "noopener";
  });
  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
});

const KAKAO_SVG = '<svg class="kakao-icon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 3C6.48 3 2 6.54 2 10.9c0 2.82 1.87 5.3 4.69 6.7-.2.74-.74 2.7-.85 3.12-.13.52.19.51.4.37.17-.11 2.67-1.81 3.75-2.55.66.1 1.33.15 2.01.15 5.52 0 10-3.54 10-7.9S17.52 3 12 3z"/></svg>';
