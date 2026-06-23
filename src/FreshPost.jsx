import React, { useState, useEffect, useMemo } from "react";

// ============ 資料層 ============
// ============================================================
// 鮮果驛 FreshPost — 資料層 (原型用 mock data)
// 主識別色 #e96d00 / 輔助色 #4c4948
// ============================================================

// ---------- 多語系字典 ----------
const I18N = {
  "zh-Hant": {
    langName: "繁體中文",
    brand: "鮮果驛",
    brandSub: "FreshPost · 在地水果托運平台",
    nav_shop: "選購水果",
    nav_orders: "我的訂單",
    nav_vendor: "業者中心",
    nav_admin: "平台後台",
    hero_title: "把當季的甜，直送你家",
    hero_sub: "嚴選台灣各地小農鮮果，產地直送、產銷履歷透明、真實評價可查。",
    hero_cta: "開始智慧選果",
    filter_title: "需求選果",
    f_variety: "水果品種",
    f_sweet: "甜度偏好",
    f_sour: "酸度偏好",
    f_size: "尺寸",
    f_rating: "最低整體評價",
    f_any: "不限",
    f_low: "低",
    f_mid: "中",
    f_high: "高",
    f_small: "小",
    f_medium: "中",
    f_large: "大",
    ai_recommend: "AI 自動推薦",
    ai_hint: "依你的口味偏好，自動算出最速配的業者",
    match_result: "為你配對的業者",
    match_score: "速配度",
    no_match: "目前沒有完全符合的業者，試著放寬條件吧。",
    btn_order: "立即下單",
    btn_detail: "查看詳情",
    traceability: "產銷履歷",
    rating_overall: "綜合評價",
    reviews: "則評價",
    vendor_feature: "業者特色",
    sweetness: "甜度",
    sourness: "酸度",
    season: "產季",
    origin: "產地",
    per_box: "/ 箱",
    marquee_label: "最新快訊",
    ad_label: "業者推薦",
    ad_close: "關閉廣告",
    // 訂單頁
    orders_title: "我的訂單",
    order_no: "訂單編號",
    order_date: "下單日期",
    order_item: "品項",
    order_qty: "數量",
    order_vendor: "業者",
    order_status: "狀態",
    order_total: "金額",
    order_feedback: "我的回饋",
    feedback_none: "尚未填寫",
    write_feedback: "填寫回饋",
    st_pending: "備貨中",
    st_shipping: "運送中",
    st_done: "已完成",
    // 業者頁
    vendor_title: "業者中心",
    vendor_incoming: "收到的訂單",
    vendor_history: "銷售紀錄",
    vendor_reviews: "客戶評價",
    total_sales: "累計銷售額",
    total_orders: "累計訂單數",
    avg_rating: "平均評價",
    // 後台
    admin_title: "平台後台",
    rank_fruit: "熱銷水果排行",
    rank_vendor: "業者評價排行",
    rank_ship: "運送狀況總覽",
    units_sold: "銷售箱數",
    on_time: "準時率",
    qty_unit: "箱",
    confirm_order: "確認下單",
    order_placed: "下單成功！訂單已送出。",
    cancel: "取消",
    close: "關閉",
    qty_label: "選擇數量",
    filter_btn: "篩選條件",
    apply: "套用",
    reset: "清除",
    active_filters: "項條件",
  },
  "en": {
    langName: "English",
    brand: "FreshPost",
    brandSub: "FreshPost · Local Fruit Logistics",
    nav_shop: "Shop Fruit",
    nav_orders: "My Orders",
    nav_vendor: "Vendor Hub",
    nav_admin: "Admin Console",
    hero_title: "Seasonal sweetness, shipped to your door",
    hero_sub: "Hand-picked fruit from Taiwan's small farms. Direct from the orchard, transparent traceability, real reviews.",
    hero_cta: "Start smart picking",
    filter_title: "Find your fruit",
    f_variety: "Variety",
    f_sweet: "Sweetness",
    f_sour: "Sourness",
    f_size: "Size",
    f_rating: "Min. rating",
    f_any: "Any",
    f_low: "Low",
    f_mid: "Medium",
    f_high: "High",
    f_small: "Small",
    f_medium: "Medium",
    f_large: "Large",
    ai_recommend: "AI Recommend",
    ai_hint: "Auto-match the best vendor for your taste",
    match_result: "Matched vendors",
    match_score: "Match",
    no_match: "No perfect match yet — try loosening the filters.",
    btn_order: "Order now",
    btn_detail: "View details",
    traceability: "Traceability",
    rating_overall: "Overall rating",
    reviews: "reviews",
    vendor_feature: "Vendor highlights",
    sweetness: "Sweetness",
    sourness: "Sourness",
    season: "Season",
    origin: "Origin",
    per_box: "/ box",
    marquee_label: "Latest",
    ad_label: "Featured vendor",
    ad_close: "Close ad",
    orders_title: "My Orders",
    order_no: "Order No.",
    order_date: "Date",
    order_item: "Item",
    order_qty: "Qty",
    order_vendor: "Vendor",
    order_status: "Status",
    order_total: "Total",
    order_feedback: "My feedback",
    feedback_none: "Not yet",
    write_feedback: "Write feedback",
    st_pending: "Preparing",
    st_shipping: "Shipping",
    st_done: "Completed",
    vendor_title: "Vendor Hub",
    vendor_incoming: "Incoming orders",
    vendor_history: "Sales history",
    vendor_reviews: "Customer reviews",
    total_sales: "Total sales",
    total_orders: "Total orders",
    avg_rating: "Avg. rating",
    admin_title: "Admin Console",
    rank_fruit: "Top-selling fruit",
    rank_vendor: "Vendor rating rank",
    rank_ship: "Shipping overview",
    units_sold: "Boxes sold",
    on_time: "On-time rate",
    qty_unit: "boxes",
    confirm_order: "Confirm order",
    order_placed: "Order placed successfully!",
    cancel: "Cancel",
    close: "Close",
    qty_label: "Quantity",
    filter_btn: "Filters",
    apply: "Apply",
    reset: "Reset",
    active_filters: "active",
  },
  "vi": {
    langName: "Tiếng Việt",
    brand: "FreshPost",
    brandSub: "FreshPost · Vận chuyển trái cây địa phương",
    nav_shop: "Mua trái cây",
    nav_orders: "Đơn của tôi",
    nav_vendor: "Trung tâm NCC",
    nav_admin: "Quản trị",
    hero_title: "Vị ngọt theo mùa, giao tận nhà",
    hero_sub: "Trái cây tuyển chọn từ các nông trại nhỏ Đài Loan. Giao thẳng từ vườn, truy xuất minh bạch, đánh giá thật.",
    hero_cta: "Bắt đầu chọn thông minh",
    filter_title: "Tìm trái cây",
    f_variety: "Giống",
    f_sweet: "Độ ngọt",
    f_sour: "Độ chua",
    f_size: "Kích cỡ",
    f_rating: "Đánh giá tối thiểu",
    f_any: "Bất kỳ",
    f_low: "Thấp",
    f_mid: "Vừa",
    f_high: "Cao",
    f_small: "Nhỏ",
    f_medium: "Vừa",
    f_large: "Lớn",
    ai_recommend: "AI Gợi ý",
    ai_hint: "Tự động chọn nhà cung cấp hợp khẩu vị bạn nhất",
    match_result: "Nhà cung cấp phù hợp",
    match_score: "Độ hợp",
    no_match: "Chưa có kết quả khớp — hãy nới lỏng bộ lọc.",
    btn_order: "Đặt ngay",
    btn_detail: "Xem chi tiết",
    traceability: "Truy xuất nguồn gốc",
    rating_overall: "Đánh giá tổng",
    reviews: "đánh giá",
    vendor_feature: "Điểm nổi bật",
    sweetness: "Độ ngọt",
    sourness: "Độ chua",
    season: "Mùa vụ",
    origin: "Xuất xứ",
    per_box: "/ thùng",
    marquee_label: "Mới nhất",
    ad_label: "NCC đề xuất",
    ad_close: "Đóng",
    orders_title: "Đơn của tôi",
    order_no: "Mã đơn",
    order_date: "Ngày",
    order_item: "Mặt hàng",
    order_qty: "SL",
    order_vendor: "NCC",
    order_status: "Trạng thái",
    order_total: "Tổng",
    order_feedback: "Phản hồi",
    feedback_none: "Chưa có",
    write_feedback: "Viết phản hồi",
    st_pending: "Đang chuẩn bị",
    st_shipping: "Đang giao",
    st_done: "Hoàn thành",
    vendor_title: "Trung tâm NCC",
    vendor_incoming: "Đơn mới",
    vendor_history: "Lịch sử bán",
    vendor_reviews: "Đánh giá khách",
    total_sales: "Tổng doanh thu",
    total_orders: "Tổng đơn",
    avg_rating: "Đánh giá TB",
    admin_title: "Bảng quản trị",
    rank_fruit: "Trái cây bán chạy",
    rank_vendor: "Xếp hạng NCC",
    rank_ship: "Tổng quan vận chuyển",
    units_sold: "Thùng đã bán",
    on_time: "Tỷ lệ đúng hẹn",
    qty_unit: "thùng",
    confirm_order: "Xác nhận đặt",
    order_placed: "Đặt hàng thành công!",
    cancel: "Hủy",
    close: "Đóng",
    qty_label: "Số lượng",
    filter_btn: "Bộ lọc",
    apply: "Áp dụng",
    reset: "Xóa",
    active_filters: "điều kiện",
  },
};

// 水果品種名稱（多語）
const FRUIT_NAMES = {
  mango:     { "zh-Hant": "愛文芒果", en: "Irwin Mango",   vi: "Xoài Irwin" },
  lychee:    { "zh-Hant": "玉荷包荔枝", en: "Yuhebao Lychee", vi: "Vải Yuhebao" },
  pineapple: { "zh-Hant": "金鑽鳳梨", en: "Golden Pineapple", vi: "Dứa vàng" },
  waxapple:  { "zh-Hant": "黑珍珠蓮霧", en: "Black Pearl Wax Apple", vi: "Mận chuông đen" },
  guava:     { "zh-Hant": "珍珠芭樂", en: "Pearl Guava",   vi: "Ổi ngọc" },
  grape:     { "zh-Hant": "巨峰葡萄", en: "Kyoho Grape",   vi: "Nho Kyoho" },
  sugarapple:{ "zh-Hant": "大目釋迦", en: "Sugar Apple",   vi: "Mãng cầu" },
  pomelo:    { "zh-Hant": "麻豆文旦", en: "Madou Pomelo",  vi: "Bưởi Madou" },
};

// 水果基本屬性（甜度/酸度 1-5，產季，產地）
const FRUITS = {
  mango:      { key: "mango",      emoji: "🥭", sweet: 5, sour: 2, season: "5–7月", origin: "台南玉井", price: 980 },
  lychee:     { key: "lychee",     emoji: "🔴", sweet: 4, sour: 2, season: "6月",   origin: "屏東", price: 650 },
  pineapple:  { key: "pineapple",  emoji: "🍍", sweet: 4, sour: 3, season: "4–7月", origin: "台南關廟", price: 420 },
  waxapple:   { key: "waxapple",   emoji: "🍎", sweet: 4, sour: 1, season: "12–2月",origin: "屏東", price: 720 },
  guava:      { key: "guava",      emoji: "🟢", sweet: 3, sour: 1, season: "全年",  origin: "高雄燕巢", price: 360 },
  grape:      { key: "grape",      emoji: "🍇", sweet: 5, sour: 2, season: "6–8月", origin: "彰化", price: 880 },
  sugarapple: { key: "sugarapple", emoji: "🟩", sweet: 5, sour: 1, season: "7–12月",origin: "台東", price: 560 },
  pomelo:     { key: "pomelo",     emoji: "🟡", sweet: 3, sour: 2, season: "9月",   origin: "台南麻豆", price: 480 },
};

// 業者（每家有特色、評價、各水果的甜酸尺寸與履歷）
const VENDORS = [
  {
    id: "v1", name: "玉井日光果園", feature: "三代務農，愛文芒果樹齡逾20年，全程套袋日光自然熟成。",
    featureEn: "Three generations of farming; sun-ripened bagged mangoes from 20-year-old trees.",
    featureVi: "Ba đời làm vườn; xoài chín tự nhiên dưới nắng, cây trên 20 năm.",
    rating: 4.8, reviewCount: 312, onTime: 0.97, trace: "產銷履歷 TAP-2024-0871 · 無毒友善耕作",
    products: { mango: { sweet: 5, sour: 2, size: "L" }, sugarapple: { sweet: 5, sour: 1, size: "M" } },
  },
  {
    id: "v2", name: "屏東玉荷坊", feature: "玉荷包荔枝專業園，海風土壤造就皮薄肉厚、核小多汁。",
    featureEn: "Specialist Yuhebao lychee farm; thin skin, thick flesh, tiny seeds.",
    featureVi: "Trang trại vải Yuhebao; vỏ mỏng, thịt dày, hạt nhỏ.",
    rating: 4.6, reviewCount: 198, onTime: 0.93, trace: "產銷履歷 TAP-2024-1120 · 友善蜂授粉",
    products: { lychee: { sweet: 4, sour: 2, size: "L" }, waxapple: { sweet: 4, sour: 1, size: "M" } },
  },
  {
    id: "v3", name: "關廟旺萊號", feature: "金鑽鳳梨產銷班，低酸高甜、纖維細緻，可整顆連心吃。",
    featureEn: "Golden pineapple co-op; low acidity, high sweetness, edible core.",
    featureVi: "Hợp tác xã dứa vàng; ít chua, ngọt đậm, ăn được cả lõi.",
    rating: 4.5, reviewCount: 256, onTime: 0.9, trace: "產銷履歷 TAP-2024-0533 · 有機轉型期",
    products: { pineapple: { sweet: 4, sour: 3, size: "L" }, guava: { sweet: 3, sour: 1, size: "M" } },
  },
  {
    id: "v4", name: "彰園葡香莊", feature: "巨峰葡萄露天栽培，疏果控產，粒大皮Q、甜中帶香。",
    featureEn: "Open-field Kyoho grapes; thinned for size, sweet and fragrant.",
    featureVi: "Nho Kyoho trồng ngoài trời; tỉa quả, to ngọt thơm.",
    rating: 4.7, reviewCount: 174, onTime: 0.95, trace: "產銷履歷 TAP-2024-0902 · 草生栽培",
    products: { grape: { sweet: 5, sour: 2, size: "L" }, guava: { sweet: 3, sour: 1, size: "S" } },
  },
  {
    id: "v5", name: "台東釋香農場", feature: "大目釋迦友善耕作，綿密細甜、入口即化，附熟成建議。",
    featureEn: "Sustainable sugar apples; creamy, melt-in-mouth, with ripening tips.",
    featureVi: "Mãng cầu canh tác bền vững; mịn ngọt, tan trong miệng.",
    rating: 4.9, reviewCount: 401, onTime: 0.98, trace: "產銷履歷 TAP-2024-1331 · 有機驗證",
    products: { sugarapple: { sweet: 5, sour: 1, size: "L" }, pomelo: { sweet: 3, sour: 2, size: "M" } },
  },
  {
    id: "v6", name: "麻豆柚見好", feature: "老欉文旦，果肉Q彈、甜酸平衡，中秋限定預購。",
    featureEn: "Old-tree Madou pomelo; balanced sweet-sour, Mid-Autumn pre-order.",
    featureVi: "Bưởi Madou cây cổ; cân bằng chua ngọt, đặt trước Trung Thu.",
    rating: 4.4, reviewCount: 132, onTime: 0.88, trace: "產銷履歷 TAP-2024-0410 · 友善耕作",
    products: { pomelo: { sweet: 3, sour: 2, size: "L" }, waxapple: { sweet: 4, sour: 1, size: "S" } },
  },
];

// 消費者既有訂單
const SEED_ORDERS = [
  { id: "FP-250612-019", date: "2026-06-12", fruit: "mango", qty: 2, vendor: "v1", status: "done", total: 1960, feedback: "果肉香甜、包裝紮實，會回購！", rating: 5 },
  { id: "FP-250610-204", date: "2026-06-10", fruit: "lychee", qty: 3, vendor: "v2", status: "shipping", total: 1950, feedback: null, rating: null },
  { id: "FP-250605-077", date: "2026-06-05", fruit: "pineapple", qty: 1, vendor: "v3", status: "done", total: 420, feedback: "甜度夠，但有一顆偏小。", rating: 4 },
  { id: "FP-250528-188", date: "2026-05-28", fruit: "grape", qty: 2, vendor: "v4", status: "done", total: 1760, feedback: null, rating: null },
];

// 業者收到的訂單（業者中心用，預設看 v1）
const VENDOR_INCOMING = {
  v1: [
    { id: "FP-250620-301", date: "2026-06-20", fruit: "mango", qty: 4, buyer: "陳*妤", status: "pending", total: 3920 },
    { id: "FP-250619-288", date: "2026-06-19", fruit: "sugarapple", qty: 2, buyer: "Nguyễn V.", status: "shipping", total: 1120 },
    { id: "FP-250612-019", date: "2026-06-12", fruit: "mango", qty: 2, buyer: "王*明", status: "done", total: 1960 },
  ],
};

// 跑馬燈內容（多語）
const MARQUEE = {
  "zh-Hant": [
    "🍈 本週主打：台東鳳梨釋迦綿密上市，限量預購中",
    "🏅 玉井日光果園榮獲平台 6 月最佳業者評價 4.8★",
    "🎪 農業部「鮮享在地好滋味」活動 6/28 台南登場",
    "📦 端午連假物流正常配送，下單滿 1500 免運",
    "🌦 農業部提醒：夏至後留意颱風，產地調度即時更新",
  ],
  "en": [
    "🍈 This week: Taitung pineapple sugar-apple now in limited pre-order",
    "🏅 Yujing Sunlight Orchard — June top vendor, rated 4.8★",
    "🎪 MOA 'Taste of Local' event lands in Tainan on 6/28",
    "📦 Holiday logistics running normally — free shipping over NT$1500",
    "🌦 MOA notice: watch for typhoons after the solstice; supply updated live",
  ],
  "vi": [
    "🍈 Tuần này: Mãng cầu dứa Đài Đông, đặt trước số lượng có hạn",
    "🏅 Vườn Yujing Sunlight — NCC tốt nhất tháng 6, 4.8★",
    "🎪 Sự kiện 'Hương vị địa phương' của MOA tại Đài Nam ngày 28/6",
    "📦 Vận chuyển ngày lễ bình thường — miễn phí ship trên 1500 NT$",
    "🌦 MOA lưu ý: đề phòng bão sau hạ chí; nguồn cung cập nhật trực tiếp",
  ],
};

// ============ 樣式 / 共用元件 / Header / 廣告 ============

// ============================================================
// 設計 tokens
//   主色 #e96d00（暖橙）／輔色 #4c4948（深炭灰）
//   暖白底 #fbf7f1，卡片白，微圓角，橙色實心強調。
// ============================================================
const C = {
  brand: "#e96d00",
  brandDark: "#c85b00",
  ink: "#4c4948",
  inkSoft: "#7a7470",
  bg: "#fbf7f1",
  card: "#ffffff",
  line: "#ece4d8",
  gold: "#e9a900",
};

const FONT = `"Noto Sans TC","PingFang TC","Helvetica Neue",system-ui,sans-serif`;

// ---------- 小型共用元件 ----------
function Stars({ value, size = 14 }) {
  const full = Math.round(value);
  return (
    <span style={{ color: C.gold, fontSize: size, letterSpacing: 1 }} aria-label={`${value} / 5`}>
      {"★★★★★".slice(0, full)}
      <span style={{ color: "#e0d8cc" }}>{"★★★★★".slice(full)}</span>
    </span>
  );
}

function Bar({ value, max = 5, color = C.brand }) {
  return (
    <span style={{ display: "inline-flex", gap: 3, verticalAlign: "middle" }}>
      {Array.from({ length: max }).map((_, i) => (
        <span key={i} style={{
          width: 9, height: 9, borderRadius: 2,
          background: i < value ? color : "#e8e0d4",
        }} />
      ))}
    </span>
  );
}

function Pill({ children, tone = "soft" }) {
  const styles = {
    soft: { background: "#fbeede", color: C.brandDark, border: "none" },
    line: { background: "transparent", color: C.inkSoft, border: `1px solid ${C.line}` },
    ink:  { background: C.ink, color: "#fff", border: "none" },
  }[tone];
  return (
    <span style={{
      ...styles, fontSize: 12, fontWeight: 600, padding: "3px 9px",
      borderRadius: 999, whiteSpace: "nowrap",
    }}>{children}</span>
  );
}

// ============================================================
// 跑馬燈
// ============================================================
function Marquee({ lang, t }) {
  const items = MARQUEE[lang];
  const text = items.join("　•　");
  return (
    <div style={{
      background: C.ink, color: "#fff", overflow: "hidden",
      whiteSpace: "nowrap", fontSize: 13, position: "relative",
      borderBottom: `2px solid ${C.brand}`,
    }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <span style={{
          background: C.brand, color: "#fff", fontWeight: 700, padding: "7px 14px",
          flexShrink: 0, fontSize: 12, letterSpacing: 0.5, zIndex: 2,
        }}>{t.marquee_label}</span>
        <div className="fp-marquee-track" style={{ padding: "7px 0" }}>
          <span style={{ paddingRight: 60 }}>{text}</span>
          <span style={{ paddingRight: 60 }}>{text}</span>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// Header（語言選單 + 分頁導覽）
// ============================================================
function Header({ lang, setLang, t, page, setPage }) {
  const [langOpen, setLangOpen] = useState(false);
  const tabs = [
    ["shop", t.nav_shop], ["orders", t.nav_orders],
    ["vendor", t.nav_vendor], ["admin", t.nav_admin],
  ];
  return (
    <header style={{
      background: C.card, borderBottom: `1px solid ${C.line}`,
      position: "sticky", top: 0, zIndex: 40,
    }}>
      <div style={{
        maxWidth: 1180, margin: "0 auto", padding: "0 20px", height: 64,
        display: "flex", alignItems: "center", gap: 16,
      }}>
        {/* Logo */}
        <button onClick={() => setPage("shop")} style={{
          display: "flex", alignItems: "center", gap: 10, border: "none",
          background: "none", cursor: "pointer", padding: 0,
        }}>
          <span style={{
            width: 38, height: 38, borderRadius: 10, background: C.brand,
            display: "grid", placeItems: "center", fontSize: 20, flexShrink: 0,
          }}>🍊</span>
          <span style={{ textAlign: "left", lineHeight: 1.1 }}>
            <span style={{ display: "block", fontWeight: 800, fontSize: 19, color: C.ink }}>{t.brand}</span>
            <span style={{ display: "block", fontSize: 10.5, color: C.inkSoft }}>{t.brandSub}</span>
          </span>
        </button>

        {/* Tabs (desktop) */}
        <nav className="fp-tabs" style={{ display: "flex", gap: 4, marginLeft: 18, flex: 1 }}>
          {tabs.map(([key, label]) => (
            <button key={key} onClick={() => setPage(key)} style={{
              border: "none", cursor: "pointer", padding: "8px 14px", borderRadius: 8,
              fontSize: 14.5, fontWeight: 600, fontFamily: FONT,
              color: page === key ? "#fff" : C.ink,
              background: page === key ? C.brand : "transparent",
            }}>{label}</button>
          ))}
        </nav>

        {/* 語言選單 */}
        <div style={{ position: "relative", marginLeft: "auto" }}>
          <button onClick={() => setLangOpen(o => !o)} aria-label="Language" style={{
            display: "flex", alignItems: "center", gap: 6, cursor: "pointer",
            border: `1px solid ${C.line}`, background: C.card, borderRadius: 8,
            padding: "7px 11px", fontSize: 13.5, fontWeight: 600, color: C.ink, fontFamily: FONT,
          }}>
            <span aria-hidden style={{ fontSize: 15 }}>🌐</span>
            {I18N[lang].langName}
            <span aria-hidden style={{ fontSize: 10, color: C.inkSoft }}>▾</span>
          </button>
          {langOpen && (
            <ul style={{
              position: "absolute", right: 0, top: 44, listStyle: "none", margin: 0,
              padding: 6, background: C.card, border: `1px solid ${C.line}`,
              borderRadius: 10, boxShadow: "0 10px 30px rgba(76,73,72,.14)", minWidth: 150, zIndex: 50,
            }}>
              {Object.keys(I18N).map(code => (
                <li key={code}>
                  <button onClick={() => { setLang(code); setLangOpen(false); }} style={{
                    width: "100%", textAlign: "left", border: "none", cursor: "pointer",
                    padding: "9px 12px", borderRadius: 7, fontSize: 14, fontFamily: FONT,
                    fontWeight: lang === code ? 700 : 500,
                    color: lang === code ? C.brand : C.ink,
                    background: lang === code ? "#fbeede" : "transparent",
                  }}>{I18N[code].langName}</button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Tabs (mobile) */}
      <nav className="fp-tabs-mobile" style={{
        display: "none", borderTop: `1px solid ${C.line}`,
      }}>
        {tabs.map(([key, label]) => (
          <button key={key} onClick={() => setPage(key)} style={{
            flex: 1, border: "none", cursor: "pointer", padding: "10px 4px",
            fontSize: 12.5, fontWeight: 700, fontFamily: FONT,
            color: page === key ? C.brand : C.inkSoft,
            background: page === key ? "#fbeede" : C.card,
            borderTop: page === key ? `2px solid ${C.brand}` : "2px solid transparent",
          }}>{label}</button>
        ))}
      </nav>
    </header>
  );
}

// ============================================================
// 視窗型廣告（每 20 秒換一則，隨機業者＋水果）
// ============================================================
function AdPopup({ lang, t, onOrder }) {
  const [ad, setAd] = useState(null);

  const roll = () => {
    const v = VENDORS[Math.floor(Math.random() * VENDORS.length)];
    const keys = Object.keys(v.products);
    const fk = keys[Math.floor(Math.random() * keys.length)];
    setAd({ vendor: v, fruitKey: fk });
  };

  useEffect(() => {
    const first = setTimeout(roll, 4000);     // 進站 4 秒後第一則
    const iv = setInterval(roll, 20000);      // 之後每 20 秒
    return () => { clearTimeout(first); clearInterval(iv); };
  }, []);

  if (!ad) return null;
  const f = FRUITS[ad.fruitKey];
  const name = FRUIT_NAMES[ad.fruitKey][lang];

  return (
    <div style={{
      position: "fixed", right: 18, bottom: 18, width: 290, zIndex: 60,
      background: C.card, borderRadius: 16, overflow: "hidden",
      boxShadow: "0 16px 44px rgba(76,73,72,.26)", border: `1px solid ${C.line}`,
      animation: "fpSlideIn .4s ease",
    }}>
      <div style={{
        background: C.brand, color: "#fff", padding: "8px 14px",
        display: "flex", justifyContent: "space-between", alignItems: "center",
      }}>
        <span style={{ fontSize: 12, fontWeight: 700, letterSpacing: .5 }}>★ {t.ad_label}</span>
        <button onClick={() => setAd(null)} aria-label={t.ad_close} style={{
          border: "none", background: "rgba(255,255,255,.25)", color: "#fff",
          cursor: "pointer", borderRadius: 6, width: 22, height: 22, fontSize: 13, lineHeight: 1,
        }}>✕</button>
      </div>
      <div style={{ padding: 16 }}>
        <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <span style={{ fontSize: 44 }}>{f.emoji}</span>
          <div>
            <div style={{ fontWeight: 800, color: C.ink, fontSize: 16 }}>{name}</div>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{ad.vendor.name}</div>
            <div style={{ marginTop: 4 }}><Stars value={ad.vendor.rating} /></div>
          </div>
        </div>
        <p style={{ fontSize: 12.5, color: C.inkSoft, margin: "12px 0 14px", lineHeight: 1.6 }}>
          {lang === "en" ? ad.vendor.featureEn : lang === "vi" ? ad.vendor.featureVi : ad.vendor.feature}
        </p>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontWeight: 800, color: C.brand, fontSize: 18 }}>
            NT${f.price}<span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 500 }}> {t.per_box}</span>
          </span>
          <button onClick={() => { onOrder(ad.vendor, ad.fruitKey); setAd(null); }} style={{
            border: "none", background: C.brand, color: "#fff", cursor: "pointer",
            padding: "8px 16px", borderRadius: 9, fontWeight: 700, fontSize: 13.5, fontFamily: FONT,
          }}>{t.btn_order}</button>
        </div>
      </div>
    </div>
  );
}


// ============================================================
//  PART 2 — 頁面、AI 推薦、下單流程、根元件
// ============================================================

// 將 1-5 的偏好（low/mid/high）轉成目標分數
const PREF_MAP = { low: 1.5, mid: 3, high: 4.5 };
const SIZE_MAP = { S: "small", M: "medium", L: "large" };

// ---------- AI 推薦：規則式評分 ----------
// 對每個「業者 × 該水果」組合算速配度 0-100
function scoreVendors(filters) {
  const { variety, sweet, sour, size, minRating } = filters;
  const results = [];
  VENDORS.forEach(v => {
    Object.entries(v.products).forEach(([fk, p]) => {
      if (variety !== "any" && variety !== fk) return;
      if (v.rating < minRating) return;

      let score = 100;
      // 甜度匹配（差距越大扣越多）
      if (sweet !== "any") score -= Math.abs(p.sweet - PREF_MAP[sweet]) * 11;
      // 酸度匹配
      if (sour !== "any") score -= Math.abs(p.sour - PREF_MAP[sour]) * 11;
      // 尺寸匹配
      if (size !== "any" && SIZE_MAP[p.size] !== size) score -= 14;
      // 評價加權：越高分加越多（最多 +10）
      score += (v.rating - 4.0) * 12;
      // 準時率微調
      score += (v.onTime - 0.9) * 30;

      score = Math.max(0, Math.min(100, Math.round(score)));
      results.push({ vendor: v, fruitKey: fk, product: p, score });
    });
  });
  return results.sort((a, b) => b.score - a.score);
}

// 計算有多少項非預設條件
function countActive(filters) {
  let n = 0;
  if (filters.variety !== "any") n++;
  if (filters.sweet !== "any") n++;
  if (filters.sour !== "any") n++;
  if (filters.size !== "any") n++;
  if (filters.minRating !== 0) n++;
  return n;
}
const DEFAULT_FILTERS = { variety: "any", sweet: "any", sour: "any", size: "any", minRating: 0 };

// ---------- 篩選欄位（桌機側欄 / 手機抽屜共用）----------
function FilterFields({ t, lang, filters, setFilters }) {
  const set = (k, val) => setFilters(f => ({ ...f, [k]: val }));
  const Group = ({ label, k, opts }) => (
    <div style={{ marginBottom: 16 }}>
      <div style={{ fontSize: 12.5, fontWeight: 700, color: C.ink, marginBottom: 7 }}>{label}</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
        {opts.map(([val, txt]) => (
          <button key={val} onClick={() => set(k, val)} style={{
            border: filters[k] === val ? `1.5px solid ${C.brand}` : `1px solid ${C.line}`,
            background: filters[k] === val ? "#fbeede" : C.card,
            color: filters[k] === val ? C.brandDark : C.inkSoft,
            cursor: "pointer", padding: "6px 12px", borderRadius: 8,
            fontSize: 13, fontWeight: 600, fontFamily: FONT,
          }}>{txt}</button>
        ))}
      </div>
    </div>
  );
  const varietyOpts = [["any", t.f_any], ...Object.keys(FRUITS).map(k => [k, `${FRUITS[k].emoji} ${FRUIT_NAMES[k][lang]}`])];
  return (
    <>
      <Group label={t.f_variety} k="variety" opts={varietyOpts} />
      <Group label={t.f_sweet} k="sweet" opts={[["any", t.f_any], ["low", t.f_low], ["mid", t.f_mid], ["high", t.f_high]]} />
      <Group label={t.f_sour} k="sour" opts={[["any", t.f_any], ["low", t.f_low], ["mid", t.f_mid], ["high", t.f_high]]} />
      <Group label={t.f_size} k="size" opts={[["any", t.f_any], ["small", t.f_small], ["medium", t.f_medium], ["large", t.f_large]]} />
      <Group label={t.f_rating} k="minRating" opts={[[0, t.f_any], [4.5, "4.5★"], [4.7, "4.7★"]]} />
    </>
  );
}

// ---------- 桌機：左側 sticky 篩選欄 ----------
function FilterPanel({ t, lang, filters, setFilters, onAi }) {
  return (
    <aside className="fp-filter-desktop" style={{
      background: C.card, border: `1px solid ${C.line}`, borderRadius: 16,
      padding: 20, position: "sticky", top: 88, alignSelf: "start",
    }}>
      <h3 style={{ margin: "0 0 16px", fontSize: 16, color: C.ink, fontWeight: 800 }}>{t.filter_title}</h3>
      <FilterFields t={t} lang={lang} filters={filters} setFilters={setFilters} />
      <button onClick={onAi} style={{
        width: "100%", marginTop: 6, border: "none", cursor: "pointer",
        background: `linear-gradient(135deg, ${C.brand}, ${C.gold})`, color: "#fff",
        padding: "12px", borderRadius: 11, fontWeight: 800, fontSize: 15, fontFamily: FONT,
        boxShadow: "0 6px 18px rgba(233,109,0,.32)",
      }}>✨ {t.ai_recommend}</button>
      <p style={{ fontSize: 11.5, color: C.inkSoft, margin: "9px 2px 0", lineHeight: 1.5 }}>{t.ai_hint}</p>
    </aside>
  );
}

// ---------- 手機：工具列（觸發抽屜）----------
function FilterBar({ t, activeCount, onOpen, onAi }) {
  return (
    <div className="fp-filter-bar" style={{ display: "none", gap: 10, marginBottom: 16 }}>
      <button onClick={onOpen} style={{
        flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        border: `1px solid ${C.line}`, background: C.card, color: C.ink, cursor: "pointer",
        padding: "11px", borderRadius: 11, fontWeight: 700, fontSize: 14, fontFamily: FONT,
      }}>
        <span aria-hidden>⚙</span>{t.filter_btn}
        {activeCount > 0 && (
          <span style={{
            background: C.brand, color: "#fff", fontSize: 11, fontWeight: 800,
            borderRadius: 999, minWidth: 18, height: 18, display: "inline-grid", placeItems: "center", padding: "0 5px",
          }}>{activeCount}</span>
        )}
      </button>
      <button onClick={onAi} style={{
        flex: 1, border: "none", cursor: "pointer",
        background: `linear-gradient(135deg, ${C.brand}, ${C.gold})`, color: "#fff",
        padding: "11px", borderRadius: 11, fontWeight: 800, fontSize: 14, fontFamily: FONT,
        boxShadow: "0 6px 18px rgba(233,109,0,.32)",
      }}>✨ {t.ai_recommend}</button>
    </div>
  );
}

// ---------- 手機：底部抽屜 ----------
function FilterDrawer({ t, lang, filters, setFilters, onClose, onApply }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(76,73,72,.5)", zIndex: 75,
      display: "flex", alignItems: "flex-end", animation: "fpFade .2s ease",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.card, width: "100%", maxHeight: "82vh", overflowY: "auto",
        borderRadius: "20px 20px 0 0", padding: "10px 20px 20px",
        animation: "fpDrawerUp .28s ease", boxSizing: "border-box",
      }}>
        <div style={{ width: 40, height: 4, background: C.line, borderRadius: 999, margin: "0 auto 14px" }} />
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
          <h3 style={{ margin: 0, fontSize: 17, color: C.ink, fontWeight: 800 }}>{t.filter_title}</h3>
          <button onClick={() => setFilters(DEFAULT_FILTERS)} style={{
            border: "none", background: "none", color: C.brand, cursor: "pointer",
            fontSize: 13.5, fontWeight: 700, fontFamily: FONT,
          }}>{t.reset}</button>
        </div>
        <FilterFields t={t} lang={lang} filters={filters} setFilters={setFilters} />
        <button onClick={onApply} style={{
          width: "100%", marginTop: 6, border: "none", cursor: "pointer",
          background: C.brand, color: "#fff", padding: "13px", borderRadius: 11,
          fontWeight: 800, fontSize: 15.5, fontFamily: FONT,
        }}>{t.apply}</button>
      </div>
    </div>
  );
}

// ---------- 配對結果卡片 ----------
function MatchCard({ t, lang, m, onOrder, onDetail }) {
  const f = FRUITS[m.fruitKey];
  const name = FRUIT_NAMES[m.fruitKey][lang];
  const scoreColor = m.score >= 80 ? "#2e9b5b" : m.score >= 60 ? C.gold : C.inkSoft;
  return (
    <div style={{
      background: C.card, border: `1px solid ${C.line}`, borderRadius: 16,
      overflow: "hidden", display: "flex", flexDirection: "column",
    }}>
      <div style={{ position: "relative", background: "#fdf6ec", padding: "22px 0", textAlign: "center" }}>
        <span style={{ fontSize: 56 }}>{f.emoji}</span>
        <span style={{
          position: "absolute", top: 12, right: 12, background: scoreColor, color: "#fff",
          fontSize: 11.5, fontWeight: 800, padding: "4px 9px", borderRadius: 999,
        }}>{t.match_score} {m.score}</span>
      </div>
      <div style={{ padding: 16, flex: 1, display: "flex", flexDirection: "column" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 8 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 16.5, color: C.ink }}>{name}</div>
            <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>{m.vendor.name}</div>
          </div>
          <Pill>{SIZE_MAP[m.product.size] === "large" ? t.f_large : SIZE_MAP[m.product.size] === "small" ? t.f_small : t.f_medium}</Pill>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, margin: "10px 0 8px" }}>
          <Stars value={m.vendor.rating} />
          <span style={{ fontSize: 12, color: C.inkSoft }}>{m.vendor.rating} · {m.vendor.reviewCount} {t.reviews}</span>
        </div>
        <div style={{ fontSize: 12.5, color: C.ink, display: "grid", gap: 5, marginBottom: 12 }}>
          <span>{t.sweetness} <Bar value={m.product.sweet} /></span>
          <span>{t.sourness} <Bar value={m.product.sour} color={C.gold} /></span>
          <span style={{ color: C.inkSoft }}>{t.season}：{f.season}　{t.origin}：{f.origin}</span>
        </div>
        <div style={{ marginTop: "auto", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8 }}>
          <span style={{ fontWeight: 800, color: C.brand, fontSize: 18 }}>
            NT${f.price}<span style={{ fontSize: 11, color: C.inkSoft, fontWeight: 500 }}> {t.per_box}</span>
          </span>
          <div style={{ display: "flex", gap: 6 }}>
            <button onClick={() => onDetail(m)} style={btnGhost}>{t.btn_detail}</button>
            <button onClick={() => onOrder(m.vendor, m.fruitKey)} style={btnPrimary}>{t.btn_order}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

const btnPrimary = {
  border: "none", background: C.brand, color: "#fff", cursor: "pointer",
  padding: "8px 14px", borderRadius: 9, fontWeight: 700, fontSize: 13, fontFamily: FONT,
};
const btnGhost = {
  border: `1px solid ${C.line}`, background: C.card, color: C.ink, cursor: "pointer",
  padding: "8px 12px", borderRadius: 9, fontWeight: 600, fontSize: 13, fontFamily: FONT,
};

// ---------- 詳情彈窗（產銷履歷 / 特色 / 評價）----------
function DetailModal({ t, lang, m, onClose, onOrder }) {
  if (!m) return null;
  const f = FRUITS[m.fruitKey];
  const name = FRUIT_NAMES[m.fruitKey][lang];
  const feature = lang === "en" ? m.vendor.featureEn : lang === "vi" ? m.vendor.featureVi : m.vendor.feature;
  return (
    <Modal onClose={onClose}>
      <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 14 }}>
        <span style={{ fontSize: 56 }}>{f.emoji}</span>
        <div>
          <h3 style={{ margin: 0, fontSize: 21, color: C.ink, fontWeight: 800 }}>{name}</h3>
          <div style={{ color: C.inkSoft, fontSize: 13.5, marginTop: 3 }}>{m.vendor.name}</div>
          <div style={{ marginTop: 5, display: "flex", alignItems: "center", gap: 7 }}>
            <Stars value={m.vendor.rating} />
            <span style={{ fontSize: 12.5, color: C.inkSoft }}>{m.vendor.rating} · {m.vendor.reviewCount} {t.reviews}</span>
          </div>
        </div>
      </div>
      <Section title={t.vendor_feature}>{feature}</Section>
      <Section title={t.traceability}>
        <span style={{ color: "#2e9b5b", fontWeight: 600 }}>✔ </span>{m.vendor.trace}
      </Section>
      <div style={{ display: "flex", gap: 22, margin: "4px 0 16px", fontSize: 13.5, color: C.ink }}>
        <span>{t.sweetness} <Bar value={m.product.sweet} /></span>
        <span>{t.sourness} <Bar value={m.product.sour} color={C.gold} /></span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontWeight: 800, color: C.brand, fontSize: 22 }}>
          NT${f.price}<span style={{ fontSize: 12, color: C.inkSoft, fontWeight: 500 }}> {t.per_box}</span>
        </span>
        <button onClick={() => { onClose(); onOrder(m.vendor, m.fruitKey); }} style={{ ...btnPrimary, padding: "11px 22px", fontSize: 15 }}>
          {t.btn_order}
        </button>
      </div>
    </Modal>
  );
}

function Section({ title, children }) {
  return (
    <div style={{ marginBottom: 14 }}>
      <div style={{ fontSize: 12, fontWeight: 800, color: C.brand, letterSpacing: .5, marginBottom: 5 }}>{title}</div>
      <p style={{ margin: 0, fontSize: 13.5, color: C.ink, lineHeight: 1.65 }}>{children}</p>
    </div>
  );
}

function Modal({ children, onClose, wide }) {
  return (
    <div onClick={onClose} style={{
      position: "fixed", inset: 0, background: "rgba(76,73,72,.5)", zIndex: 70,
      display: "grid", placeItems: "center", padding: 16, animation: "fpFade .2s ease",
    }}>
      <div onClick={e => e.stopPropagation()} style={{
        background: C.card, borderRadius: 18, padding: 24, width: "100%",
        maxWidth: wide ? 560 : 460, maxHeight: "88vh", overflowY: "auto",
        boxShadow: "0 24px 60px rgba(76,73,72,.3)", animation: "fpPop .25s ease",
      }}>{children}</div>
    </div>
  );
}

// ---------- 下單彈窗 ----------
function OrderModal({ t, lang, ctx, onClose, onPlaced }) {
  const [qty, setQty] = useState(1);
  if (!ctx) return null;
  const f = FRUITS[ctx.fruitKey];
  const name = FRUIT_NAMES[ctx.fruitKey][lang];
  const total = f.price * qty;
  return (
    <Modal onClose={onClose}>
      <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 18 }}>
        <span style={{ fontSize: 46 }}>{f.emoji}</span>
        <div>
          <div style={{ fontWeight: 800, fontSize: 18, color: C.ink }}>{name}</div>
          <div style={{ fontSize: 13, color: C.inkSoft }}>{ctx.vendor.name}</div>
        </div>
      </div>
      <div style={{ fontSize: 13, fontWeight: 700, color: C.ink, marginBottom: 8 }}>{t.qty_label}</div>
      <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
        <button onClick={() => setQty(q => Math.max(1, q - 1))} style={stepBtn}>−</button>
        <span style={{ fontSize: 20, fontWeight: 800, color: C.ink, minWidth: 60, textAlign: "center" }}>{qty} <span style={{ fontSize: 13, color: C.inkSoft, fontWeight: 500 }}>{t.qty_unit}</span></span>
        <button onClick={() => setQty(q => q + 1)} style={stepBtn}>＋</button>
      </div>
      <div style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        borderTop: `1px dashed ${C.line}`, paddingTop: 16,
      }}>
        <span style={{ fontSize: 14, color: C.inkSoft }}>{t.order_total}</span>
        <span style={{ fontWeight: 800, color: C.brand, fontSize: 24 }}>NT${total.toLocaleString()}</span>
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
        <button onClick={onClose} style={{ ...btnGhost, flex: 1, padding: "12px" }}>{t.cancel}</button>
        <button onClick={() => onPlaced(ctx, qty, total)} style={{ ...btnPrimary, flex: 2, padding: "12px" }}>{t.confirm_order}</button>
      </div>
    </Modal>
  );
}
const stepBtn = {
  width: 40, height: 40, borderRadius: 10, border: `1px solid ${C.line}`,
  background: C.card, color: C.ink, fontSize: 20, cursor: "pointer", fontWeight: 700,
};

// ============================================================
// 頁面 1：消費者選購
// ============================================================
function ShopPage({ t, lang, onOrder }) {
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [aiOn, setAiOn] = useState(false);
  const [detail, setDetail] = useState(null);
  const [drawer, setDrawer] = useState(false);
  const matches = useMemo(() => scoreVendors(filters), [filters]);
  const shown = aiOn ? matches.slice(0, 6) : matches;
  const activeCount = countActive(filters);

  return (
    <div>
      {/* Hero */}
      <section style={{
        background: `linear-gradient(120deg, #fff3e3 0%, ${C.bg} 70%)`,
        borderBottom: `1px solid ${C.line}`,
      }}>
        <div style={{ maxWidth: 1180, margin: "0 auto", padding: "44px 20px 40px" }}>
          <Pill tone="soft">🌱 {t.brandSub}</Pill>
          <h1 style={{
            fontSize: "clamp(28px,4vw,42px)", color: C.ink, fontWeight: 800,
            margin: "14px 0 10px", lineHeight: 1.2, maxWidth: 620,
          }}>{t.hero_title}</h1>
          <p style={{ fontSize: 16, color: C.inkSoft, maxWidth: 560, lineHeight: 1.7, margin: 0 }}>{t.hero_sub}</p>
        </div>
      </section>

      <div style={{
        maxWidth: 1180, margin: "0 auto", padding: "28px 20px 60px",
        display: "grid", gridTemplateColumns: "260px 1fr", gap: 24,
      }} className="fp-shop-grid">
        <FilterPanel t={t} lang={lang} filters={filters} setFilters={setFilters} onAi={() => setAiOn(true)} />
        <main>
          <FilterBar t={t} activeCount={activeCount} onOpen={() => setDrawer(true)} onAi={() => setAiOn(true)} />
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
            <h2 style={{ margin: 0, fontSize: 18, color: C.ink, fontWeight: 800 }}>
              {aiOn ? `✨ ${t.match_result}` : t.nav_shop}
              <span style={{ fontSize: 13, fontWeight: 500, color: C.inkSoft }}> · {shown.length}</span>
            </h2>
          </div>
          {shown.length === 0 ? (
            <div style={{ padding: 48, textAlign: "center", color: C.inkSoft, background: C.card, borderRadius: 16, border: `1px solid ${C.line}` }}>{t.no_match}</div>
          ) : (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(232px,1fr))", gap: 18 }}>
              {shown.map((m, i) => (
                <MatchCard key={m.vendor.id + m.fruitKey + i} t={t} lang={lang} m={m} onOrder={onOrder} onDetail={setDetail} />
              ))}
            </div>
          )}
        </main>
      </div>
      <DetailModal t={t} lang={lang} m={detail} onClose={() => setDetail(null)} onOrder={onOrder} />
      {drawer && (
        <FilterDrawer t={t} lang={lang} filters={filters} setFilters={setFilters}
          onClose={() => setDrawer(false)} onApply={() => setDrawer(false)} />
      )}
    </div>
  );
}

// ============================================================
// 頁面 2：消費者訂單
// ============================================================
function OrdersPage({ t, lang, orders, onFeedback }) {
  const statusPill = (s) => {
    const map = { pending: ["soft", t.st_pending], shipping: ["line", t.st_shipping], done: ["ink", t.st_done] };
    const [tone, label] = map[s];
    return <Pill tone={tone}>{label}</Pill>;
  };
  return (
    <Page title={t.orders_title}>
      <div style={{ display: "grid", gap: 12 }}>
        {orders.map(o => {
          const f = FRUITS[o.fruit];
          const vendor = VENDORS.find(v => v.id === o.vendor);
          return (
            <div key={o.id} style={cardRow}>
              <span style={{ fontSize: 38 }}>{f.emoji}</span>
              <div style={{ flex: 1, minWidth: 180 }}>
                <div style={{ fontWeight: 800, color: C.ink, fontSize: 15 }}>{FRUIT_NAMES[o.fruit][lang]}</div>
                <div style={{ fontSize: 12.5, color: C.inkSoft, marginTop: 2 }}>
                  {vendor?.name} · {o.date} · {t.order_no} {o.id}
                </div>
                {o.feedback ? (
                  <div style={{ marginTop: 6, fontSize: 12.5, color: C.ink, background: "#fdf6ec", padding: "6px 10px", borderRadius: 8 }}>
                    <Stars value={o.rating} size={12} /> 「{o.feedback}」
                  </div>
                ) : null}
              </div>
              <div style={{ textAlign: "right", display: "grid", gap: 6, justifyItems: "end" }}>
                {statusPill(o.status)}
                <div style={{ fontSize: 13, color: C.inkSoft }}>{o.qty} {t.qty_unit}</div>
                <div style={{ fontWeight: 800, color: C.brand }}>NT${o.total.toLocaleString()}</div>
                {!o.feedback && o.status === "done" && (
                  <button onClick={() => onFeedback(o)} style={{ ...btnGhost, padding: "5px 11px", fontSize: 12 }}>{t.write_feedback}</button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Page>
  );
}

// ============================================================
// 頁面 3：業者中心
// ============================================================
function VendorPage({ t, lang }) {
  const v = VENDORS[0]; // 原型：固定顯示玉井日光果園
  const incoming = VENDOR_INCOMING.v1;
  const totalSales = incoming.reduce((s, o) => s + o.total, 0) + 120000;
  const kpis = [
    [t.total_sales, `NT$${totalSales.toLocaleString()}`],
    [t.total_orders, "1,284"],
    [t.avg_rating, `${v.rating}★`],
  ];
  const reviews = [
    { name: "陳*妤", rating: 5, text: "芒果香氣濃郁、熟度剛好，孩子超愛。" },
    { name: "Linh T.", rating: 5, text: "Đóng gói cẩn thận, xoài rất ngọt!" },
    { name: "王*明", rating: 4, text: "整體不錯，希望大顆一點。" },
  ];
  return (
    <Page title={`${t.vendor_title} · ${v.name}`}>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginBottom: 22 }} className="fp-kpi">
        {kpis.map(([label, val]) => (
          <div key={label} style={{ ...cardBox, padding: 18 }}>
            <div style={{ fontSize: 12.5, color: C.inkSoft }}>{label}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: C.brand, marginTop: 4 }}>{val}</div>
          </div>
        ))}
      </div>

      <h3 style={subHead}>{t.vendor_incoming}</h3>
      <div style={{ display: "grid", gap: 10, marginBottom: 24 }}>
        {incoming.map(o => {
          const f = FRUITS[o.fruit];
          const sp = { pending: ["soft", t.st_pending], shipping: ["line", t.st_shipping], done: ["ink", t.st_done] }[o.status];
          return (
            <div key={o.id} style={cardRow}>
              <span style={{ fontSize: 30 }}>{f.emoji}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 700, color: C.ink, fontSize: 14 }}>{FRUIT_NAMES[o.fruit][lang]} × {o.qty}</div>
                <div style={{ fontSize: 12, color: C.inkSoft }}>{o.buyer} · {o.date} · {o.id}</div>
              </div>
              <Pill tone={sp[0]}>{sp[1]}</Pill>
              <div style={{ fontWeight: 800, color: C.brand, minWidth: 84, textAlign: "right" }}>NT${o.total.toLocaleString()}</div>
            </div>
          );
        })}
      </div>

      <h3 style={subHead}>{t.vendor_reviews}</h3>
      <div style={{ display: "grid", gap: 10 }}>
        {reviews.map((r, i) => (
          <div key={i} style={{ ...cardBox, padding: 14 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
              <span style={{ fontWeight: 700, color: C.ink, fontSize: 13.5 }}>{r.name}</span>
              <Stars value={r.rating} size={12} />
            </div>
            <div style={{ fontSize: 13, color: C.inkSoft }}>{r.text}</div>
          </div>
        ))}
      </div>
    </Page>
  );
}

// ============================================================
// 頁面 4：平台後台（排行榜）
// ============================================================
function AdminPage({ t, lang }) {
  const fruitRank = [
    ["mango", 1820], ["sugarapple", 1410], ["grape", 1180], ["pineapple", 990], ["lychee", 870], ["waxapple", 640],
  ];
  const maxSold = fruitRank[0][1];
  const vendorRank = [...VENDORS].sort((a, b) => b.rating - a.rating);
  const shipRank = [...VENDORS].sort((a, b) => b.onTime - a.onTime);

  return (
    <Page title={t.admin_title}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="fp-admin-grid">
        {/* 熱銷水果 */}
        <div style={{ ...cardBox, padding: 20 }}>
          <h3 style={{ ...subHead, marginTop: 0 }}>🍊 {t.rank_fruit}</h3>
          <div style={{ display: "grid", gap: 12 }}>
            {fruitRank.map(([fk, sold], i) => (
              <div key={fk}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5, marginBottom: 4 }}>
                  <span style={{ color: C.ink, fontWeight: 600 }}>{i + 1}. {FRUITS[fk].emoji} {FRUIT_NAMES[fk][lang]}</span>
                  <span style={{ color: C.inkSoft }}>{sold.toLocaleString()} {t.qty_unit}</span>
                </div>
                <div style={{ height: 8, background: "#f0e8dc", borderRadius: 999 }}>
                  <div style={{ width: `${(sold / maxSold) * 100}%`, height: "100%", background: C.brand, borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 業者評價排行 */}
        <div style={{ ...cardBox, padding: 20 }}>
          <h3 style={{ ...subHead, marginTop: 0 }}>🏅 {t.rank_vendor}</h3>
          <div style={{ display: "grid", gap: 10 }}>
            {vendorRank.map((v, i) => (
              <div key={v.id} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "8px 10px", background: i < 3 ? "#fdf6ec" : "transparent", borderRadius: 9 }}>
                <span style={{ fontSize: 13.5, color: C.ink, fontWeight: 600 }}>
                  <span style={{ color: C.brand, fontWeight: 800 }}>{i + 1}.</span> {v.name}
                </span>
                <span style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <Stars value={v.rating} size={12} />
                  <span style={{ fontSize: 12.5, color: C.inkSoft }}>{v.rating}</span>
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* 運送狀況 */}
        <div style={{ ...cardBox, padding: 20, gridColumn: "1 / -1" }}>
          <h3 style={{ ...subHead, marginTop: 0 }}>🚚 {t.rank_ship}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 14 }}>
            {shipRank.map(v => (
              <div key={v.id} style={{ textAlign: "center", padding: 14, border: `1px solid ${C.line}`, borderRadius: 12 }}>
                <div style={{ fontSize: 13, color: C.ink, fontWeight: 600, marginBottom: 8, minHeight: 36 }}>{v.name}</div>
                <div style={{ position: "relative", width: 64, height: 64, margin: "0 auto" }}>
                  <svg viewBox="0 0 36 36" style={{ transform: "rotate(-90deg)" }}>
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke="#f0e8dc" strokeWidth="3.4" />
                    <circle cx="18" cy="18" r="15.9" fill="none" stroke={v.onTime >= 0.95 ? "#2e9b5b" : C.brand} strokeWidth="3.4"
                      strokeDasharray={`${v.onTime * 100} 100`} strokeLinecap="round" />
                  </svg>
                  <span style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", fontSize: 13.5, fontWeight: 800, color: C.ink }}>
                    {Math.round(v.onTime * 100)}%
                  </span>
                </div>
                <div style={{ fontSize: 11.5, color: C.inkSoft, marginTop: 6 }}>{t.on_time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  );
}

// ---------- 頁面外框與共用樣式 ----------
function Page({ title, children }) {
  return (
    <div style={{ maxWidth: 1180, margin: "0 auto", padding: "30px 20px 60px" }}>
      <h1 style={{ fontSize: 24, color: C.ink, fontWeight: 800, margin: "0 0 22px" }}>{title}</h1>
      {children}
    </div>
  );
}
const cardBox = { background: C.card, border: `1px solid ${C.line}`, borderRadius: 14 };
const cardRow = { ...cardBox, padding: 14, display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" };
const subHead = { fontSize: 15, color: C.ink, fontWeight: 800, margin: "0 0 12px" };

// ---------- 回饋彈窗 ----------
function FeedbackModal({ t, lang, order, onClose, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  if (!order) return null;
  return (
    <Modal onClose={onClose}>
      <h3 style={{ margin: "0 0 4px", fontSize: 18, color: C.ink, fontWeight: 800 }}>{t.write_feedback}</h3>
      <div style={{ fontSize: 13, color: C.inkSoft, marginBottom: 16 }}>{FRUIT_NAMES[order.fruit][lang]} · {order.id}</div>
      <div style={{ display: "flex", gap: 6, marginBottom: 14 }}>
        {[1, 2, 3, 4, 5].map(n => (
          <button key={n} onClick={() => setRating(n)} style={{ border: "none", background: "none", cursor: "pointer", fontSize: 28, color: n <= rating ? C.gold : "#e0d8cc", padding: 0 }}>★</button>
        ))}
      </div>
      <textarea value={text} onChange={e => setText(e.target.value)} rows={3}
        placeholder="..." style={{
          width: "100%", border: `1px solid ${C.line}`, borderRadius: 10, padding: 12,
          fontSize: 14, fontFamily: FONT, resize: "vertical", boxSizing: "border-box", color: C.ink,
        }} />
      <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
        <button onClick={onClose} style={{ ...btnGhost, flex: 1, padding: 11 }}>{t.cancel}</button>
        <button onClick={() => onSubmit(order, rating, text || "（無文字回饋）")} style={{ ...btnPrimary, flex: 2, padding: 11 }}>{t.confirm_order}</button>
      </div>
    </Modal>
  );
}

// ---------- Toast ----------
function Toast({ msg }) {
  if (!msg) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: C.ink, color: "#fff", padding: "13px 22px", borderRadius: 12,
      fontSize: 14.5, fontWeight: 600, zIndex: 90, boxShadow: "0 12px 30px rgba(0,0,0,.25)",
      animation: "fpPop .25s ease",
    }}>✓ {msg}</div>
  );
}

// ============================================================
// 根元件
// ============================================================
export default function App() {
  const [lang, setLang] = useState("zh-Hant");
  const [page, setPage] = useState("shop");
  const [orders, setOrders] = useState(SEED_ORDERS);
  const [orderCtx, setOrderCtx] = useState(null);
  const [fbOrder, setFbOrder] = useState(null);
  const [toast, setToast] = useState("");
  const t = I18N[lang];

  const showToast = (m) => { setToast(m); setTimeout(() => setToast(""), 2600); };

  const placeOrder = (ctx, qty, total) => {
    const id = "FP-" + new Date().toISOString().slice(2, 10).replace(/-/g, "") + "-" + Math.floor(Math.random() * 900 + 100);
    setOrders(o => [{ id, date: "2026-06-22", fruit: ctx.fruitKey, qty, vendor: ctx.vendor.id, status: "pending", total, feedback: null, rating: null }, ...o]);
    setOrderCtx(null);
    showToast(t.order_placed);
  };
  const submitFeedback = (order, rating, text) => {
    setOrders(os => os.map(o => o.id === order.id ? { ...o, feedback: text, rating } : o));
    setFbOrder(null);
    showToast(t.order_placed);
  };

  return (
    <div style={{ fontFamily: FONT, background: C.bg, minHeight: "100vh", color: C.ink }}>
      <GlobalStyle />
      <Marquee lang={lang} t={t} />
      <Header lang={lang} setLang={setLang} t={t} page={page} setPage={setPage} />

      {page === "shop" && <ShopPage t={t} lang={lang} onOrder={(v, fk) => setOrderCtx({ vendor: v, fruitKey: fk })} />}
      {page === "orders" && <OrdersPage t={t} lang={lang} orders={orders} onFeedback={setFbOrder} />}
      {page === "vendor" && <VendorPage t={t} lang={lang} />}
      {page === "admin" && <AdminPage t={t} lang={lang} />}

      <AdPopup lang={lang} t={t} onOrder={(v, fk) => setOrderCtx({ vendor: v, fruitKey: fk })} />
      <OrderModal t={t} lang={lang} ctx={orderCtx} onClose={() => setOrderCtx(null)} onPlaced={placeOrder} />
      <FeedbackModal t={t} lang={lang} order={fbOrder} onClose={() => setFbOrder(null)} onSubmit={submitFeedback} />
      <Toast msg={toast} />
    </div>
  );
}

function GlobalStyle() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      @keyframes fpMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
      .fp-marquee-track { display: inline-flex; white-space: nowrap; animation: fpMarquee 30s linear infinite; }
      .fp-marquee-track:hover { animation-play-state: paused; }
      @keyframes fpSlideIn { from { transform: translateY(24px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
      @keyframes fpFade { from { opacity: 0; } to { opacity: 1; } }
      @keyframes fpPop { from { transform: scale(.96); opacity: 0; } to { transform: scale(1); opacity: 1; } }
      @keyframes fpDrawerUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
      button:focus-visible { outline: 2px solid ${C.brand}; outline-offset: 2px; }
      @media (max-width: 860px) {
        .fp-tabs { display: none !important; }
        .fp-tabs-mobile { display: flex !important; }
        .fp-shop-grid { grid-template-columns: 1fr !important; }
        .fp-admin-grid { grid-template-columns: 1fr !important; }
        .fp-filter-desktop { display: none !important; }
        .fp-filter-bar { display: flex !important; }
      }
      @media (max-width: 520px) {
        .fp-kpi { grid-template-columns: 1fr !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        .fp-marquee-track { animation: none; }
        * { animation: none !important; }
      }
    `}</style>
  );
}
