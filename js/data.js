/* =========================================================
   단미 DANMI — 매장 설정 & 메뉴 데이터
   이 파일만 수정하면 홈페이지와 주문 페이지에 모두 반영됩니다.
   ========================================================= */

const SHOP = {
  name: "단미 DANMI",
  // 카카오톡 채널 채팅 주소 (카카오톡 채널 관리자센터 > 채널 URL 뒤에 /chat)
  // 예: "https://pf.kakao.com/_abcdE/chat"
  kakaoChatUrl: "https://pf.kakao.com/_XXXXXX/chat",
  kakaoId: "@단미케이크",          // 화면에 표시할 카카오톡 채널 이름
  phone: "000-000-0000",
  address: "매장 주소를 입력하세요",
  hours: "화–일 11:00 – 19:00 (월요일 휴무)",
  instagram: "",                   // 예: "https://instagram.com/danmi_cake"
  minLeadDays: 2,                  // 최소 며칠 전에 주문해야 하는지
};

// 사이즈별 추가 금액 (원)
const SIZES = [
  { id: "mini", label: "미니 (4인치)", extra: 0 },
  { id: "1ho", label: "1호 (6인치)", extra: 12000 },
  { id: "2ho", label: "2호 (8인치)", extra: 24000 },
];

// 케이크 메뉴 — 이름/설명/가격은 자유롭게 바꾸세요
const CAKES = [
  {
    id: "tiramisu",
    name: "티라미수",
    en: "Tiramisu",
    desc: "에스프레소를 머금은 시트와 마스카포네 크림을 겹겹이 쌓고 코코아 파우더로 마무리했어요.",
    price: 32000,
    img: "images/tiramisu.webp",
    tag: "BEST",
  },
  {
    id: "pistachio-strawberry",
    name: "피스타치오 딸기",
    en: "Pistachio Strawberry",
    desc: "고소한 피스타치오 크림에 생딸기를 올린, 단미의 시그니처 케이크.",
    price: 38000,
    img: "images/pistachio-strawberry.webp",
    tag: "SIGNATURE",
  },
  {
    id: "strawberry-cream",
    name: "딸기 생크림",
    en: "Strawberry Cream",
    desc: "부드러운 생크림과 새콤달콤한 딸기, 그리고 라즈베리 마카롱 한 조각.",
    price: 34000,
    img: "images/strawberry-cream.jpg",
    tag: "",
  },
  {
    id: "earlgrey",
    name: "얼그레이",
    en: "Earl Grey",
    desc: "은은한 홍차 향이 가득한 얼그레이 크림과 크럼블 토핑.",
    price: 33000,
    img: "images/earlgrey.webp",
    tag: "",
  },
  {
    id: "berry-vanilla",
    name: "베리 바닐라",
    en: "Berry Vanilla",
    desc: "바닐라빈 크림 위에 베리 무스를 얹고 수레국화 꽃잎으로 장식했어요.",
    price: 35000,
    img: "images/berry-vanilla.webp",
    tag: "NEW",
  },
  {
    id: "chocolate",
    name: "초콜릿 가나슈",
    en: "Chocolate Ganache",
    desc: "진한 다크 초콜릿 가나슈를 두르고 금박 한 점으로 포인트를 줬어요.",
    price: 36000,
    img: "images/chocolate.webp",
    tag: "",
  },
];

function formatWon(n) {
  return n.toLocaleString("ko-KR") + "원";
}
