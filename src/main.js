import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { RGBELoader } from 'three/examples/jsm/loaders/RGBELoader.js';

// =========================================================================
// 0. PORTFOLIO WEB APPS DATA (100% preserved from portfolio.html)
// =========================================================================
const PROJECTS = [
  {
    id: 'health-hub',
    kicker: 'WEB APP 01 · SMART EHS PLATFORM',
    status: 'Live Service',
    themeClass: 'theme-hub',
    brand: 'HEALTH-HUB',
    domain: 'health-hub-workspace.vercel.app',
    url: 'https://health-hub-workspace.vercel.app',
    title: 'HEALTH-HUB 스마트 보건관리 통합 플랫폼',
    subtitle: '아날로그 보건관리 업무를 페이퍼리스로 전환한 통합 디지털 워크스페이스',
    summary: 'MSDS 법적 규제대상 자동 분류와 기상청 API 연동 온열질환 실시간 모니터링을 하나의 플랫폼에 통합해 행정 오류와 검토 시간을 대폭 줄였습니다.',
    problem: '제조업 위탁 사업장 보건관리 현장에서 방대한 MSDS 문서를 수작업으로 대조해 법적 규제 대상을 분류하고, 하절기 체감온도를 매번 개별 확인하는 과정에 많은 시간과 인적 오류 위험이 발생했습니다.',
    solution: 'AI 코딩 협업과 React·Next.js 기반 웹앱 아키텍처를 결합해 MSDS 첨부 시 내부 알고리즘과 AI 분석으로 산안법·화관법 규제 물질을 자동 추출하도록 구현하고, 기상청 API를 연동해 현장별 온열질환 리스크를 실시간 수치화했습니다.',
    features: [
      'MSDS 문서 첨부 시 산안법·화관법 규제대상 물질 자동 분류',
      '기상청 API 연동 현장별 실시간 체감온도 및 온열질환 모니터링',
      '최신 산업안전보건법 및 KOSHA Guide 기반 컴플라이언스 검토 지원',
      '아날로그 서류 중심 보건관리 업무의 페이퍼리스(Paperless) 통합 관리'
    ],
    stack: ['React', 'Next.js', 'TypeScript', 'AI Analysis', '기상청 API', 'Vercel'],
    iconSvg: '<path d="M12 2L3 7v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-9-5z"/><path d="M9 12l2 2 4-4"/>'
  },
  {
    id: 'local-ventilation',
    kicker: 'WEB APP 02 · ENGINEERING CALCULATOR',
    status: 'Field Verified',
    themeClass: 'theme-vent',
    brand: 'Local Ventilation',
    domain: 'localventilation.netlify.app',
    url: 'https://localventilation.netlify.app/',
    title: '산업환기 기술계산 웹앱',
    subtitle: '현장에서 스마트폰으로 즉시 환기량과 산출 근거를 검증하는 공학 계산 도구',
    summary: '복잡한 후드 유형별 환기량 수식을 엑셀 대신 모바일·PC 웹앱으로 옮겨, 출장 현장에서도 계산 결과와 산출 과정을 즉시 확인할 수 있게 구현했습니다.',
    problem: '산업환기 기술지도 시 후드 유형별 제어풍속·필요환기량 계산식을 매번 엑셀에서 찾아 입력해야 했고, 출장 현장에서 즉각 결과를 확인하고 사업장 담당자에게 근거를 설명하기 어려웠습니다.',
    solution: '코딩 경험 없이 생성형 AI와 협업해 시작한 첫 현장 혁신 프로젝트로, 후드 유형별 계산식·단위·표기 방식을 산업환기 원리와 직접 교차 검증하며 오류를 잡았고 결과값과 산출 과정을 함께 보여주도록 설계했습니다.',
    features: [
      '후드 유형별 필요환기량 및 제어풍속 정밀 기술계산 엔진',
      '단순 결과값뿐 아니라 단계별 산출 공식과 계산 근거 투명 표시',
      '출장 현장 모바일 환경과 사무실 PC 모두에 최적화된 반응형 UI',
      '국소배기장치 성능 검증 및 공학적 개선안 제안 속도 획기적 단축'
    ],
    stack: ['JavaScript', 'Industrial Ventilation', 'Generative AI', 'Responsive UI', 'Netlify'],
    iconSvg: '<path d="M9.59 4.59A2 2 0 1 1 11 8H2m10.59 11.41A2 2 0 1 0 14 16H2m15.73-8.27A2.5 2.5 0 1 1 19.5 12H2"/>'
  },
  {
    id: 'kiha-safety',
    kicker: 'WEB APP 03 · CONFINED SPACE SAFETY',
    status: 'Live Service',
    themeClass: 'theme-kiha',
    brand: 'KIHA Safety Web',
    domain: 'kiha-safety-web.vercel.app',
    url: 'https://kiha-safety-web.vercel.app/',
    title: '밀폐공간 위험성평가 & 안전조치 웹앱',
    subtitle: '맨홀 등 고위험 밀폐공간 질식재해를 사전 통제하는 현장 점검 솔루션',
    summary: '산소·유해가스 농도 측정, 환기팬 가동, 공기호흡기 비치, 감시인 배치 등 필수 안전작업허가(PTW) 요건을 현장에서 직관적으로 검증합니다.',
    problem: '하절기 맨홀 등 밀폐공간 작업은 단 한 번의 절차 누락이 치명적인 질식사고로 이어지지만, 기존 서류 위주의 점검표는 현장에서 실시간 위험성평가와 필수 안전조치 확인에 한계가 있었습니다.',
    solution: '고용노동부·안전보건공단 연계 밀폐공간 질식재해 예방 전문가로 현장을 점검하며 쌓은 실무 노하우를 AI 웹 개발로 시스템화해, 작업 전 적정공기 확인부터 안전작업허가 검증까지 체계적으로 수행할 수 있게 구현했습니다.',
    features: [
      '밀폐공간 작업 전 산소·유해가스 농도(적정공기) 기준 체크 및 평가',
      '환기팬 가동·공기호흡기 비치·감시인 배치 등 필수 안전조치 검증',
      '서류 점검을 대체하는 현장 밀착형 안전작업허가(PTW) 프로세스 지원',
      '사고 후 대응이 아닌 작업 전 위험요인 선제 통제 중심의 UX 설계'
    ],
    stack: ['React', 'TypeScript', 'PTW Checklist', 'AI Workflow', 'Vercel'],
    iconSvg: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>'
  },
  {
    id: 'sif-master',
    kicker: 'WEB APP 04 · RISK ASSESSMENT PWA',
    status: '부서 실무 도입',
    themeClass: 'theme-sif',
    brand: 'SIF Master 위험성평가',
    domain: 'sif-master-pwa.vercel.app',
    url: 'https://sif-master-pwa.vercel.app/',
    title: 'SIF Master 위험성평가',
    subtitle: '소속 부서 실제 업무에 도입되어 활용 중인 현장 중심 위험성평가 앱',
    summary: '실무자가 실제 현장에서 업무를 수행하는 순서 그대로 화면을 설계해, 위험요인 발굴부터 개선대책 수립까지 매끄럽게 이어지는 PWA 웹앱입니다.',
    problem: '기존 위험성평가 도구는 현장 동선과 동떨어진 복잡한 양식 중심이어서 실무자들이 현장에서 즉시 기록하고 개선조치로 연결하는 데 부담이 컸습니다.',
    solution: '앞선 환기·밀폐공간 웹앱 개발 경험을 발전시켜 현장 실무자의 실제 작업 순서를 반영한 PWA(Progressive Web App)로 직접 기획·개발했고, 개인 학습을 넘어 소속 부서의 실제 업무 도구로 채택되었습니다.',
    features: [
      '현장 실무자 업무 흐름에 맞춘 단계별 위험성평가 입력 및 평가 인터페이스',
      '중대재해 고위험요인(SIF) 중심의 체계적 위험도 판정 및 개선대책 관리',
      '모바일 홈 화면 설치 및 현장 접근성을 높인 PWA 구조 적용',
      '개인 프로젝트를 넘어 조직 내부 실제 업무 프로세스에 정식 적용'
    ],
    stack: ['React', 'Next.js', 'PWA', 'Supabase / Firebase', 'Vercel'],
    iconSvg: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 12l2 2 4-4"/><path d="M7 8h10"/>'
  }
];

// Removed legacy 2x2 #projectsGrid renderer — upgraded to Apple Highlights 3D iPhone Showcase below.

// Project Detail Modal
const projectModal = document.getElementById('projectModal');
const modalBanner = document.getElementById('modalBanner');
const modalKicker = document.getElementById('modalKicker');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const modalProblem = document.getElementById('modalProblem');
const modalSolution = document.getElementById('modalSolution');
const modalFeatures = document.getElementById('modalFeatures');
const modalStack = document.getElementById('modalStack');
const modalUrlText = document.getElementById('modalUrlText');
const modalLiveLink = document.getElementById('modalLiveLink');
const modalCloseBtn = document.getElementById('modalCloseBtn');

function openProjectModal(proj) {
  modalBanner.className = 'modal-banner ' + proj.themeClass;
  modalKicker.textContent = proj.kicker + ' · ' + proj.status;
  modalTitle.textContent = proj.title;
  modalSubtitle.textContent = proj.subtitle;
  modalProblem.textContent = proj.problem;
  modalSolution.textContent = proj.solution;
  modalFeatures.innerHTML = proj.features.map((f) => `<li>${f}</li>`).join('');
  modalStack.innerHTML = proj.stack.map((s) => `<span class="skill-pill">${s}</span>`).join('');
  modalUrlText.textContent = proj.url;
  modalLiveLink.href = proj.url;

  projectModal.classList.add('is-open');
  document.body.classList.add('modal-open');
}

function closeProjectModal() {
  projectModal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
}

modalCloseBtn.addEventListener('click', closeProjectModal);
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) closeProjectModal();
});

// Toast & Copy Email
const toastEl = document.getElementById('toast');
let toastTimer = null;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('is-visible');
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('is-visible');
  }, 2200);
}

const copyEmailBtn = document.getElementById('copyEmailBtn');
copyEmailBtn.addEventListener('click', () => {
  const email = 'yusuk1548@gmail.com';
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(email)
      .then(() => showToast('이메일 주소(yusuk1548@gmail.com)가 복사되었습니다.'))
      .catch(() => fallbackCopy(email));
  } else {
    fallbackCopy(email);
  }
});

function fallbackCopy(text) {
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand('copy');
    showToast(`이메일 주소(${text})가 복사되었습니다.`);
  } catch {
    showToast(`이메일: ${text}`);
  }
  document.body.removeChild(ta);
}

// =========================================================================
// 1. THEME STATE (Light / Dark mode + shortcut 'D' + OS sync)
// =========================================================================
const rootEl = document.documentElement;
const themeToggleBtn = document.getElementById('themeToggleBtn');
const themeIconSun = document.getElementById('themeIconSun');
const themeIconMoon = document.getElementById('themeIconMoon');
const themeLabel = document.getElementById('themeLabel');

let isDark = false;
try {
  const savedTheme = localStorage.getItem('portfolio_theme');
  if (savedTheme === 'dark') isDark = true;
} catch {}

function applyTheme(dark) {
  isDark = dark;
  if (dark) {
    rootEl.setAttribute('data-theme', 'dark');
    themeIconSun.style.display = 'block';
    themeIconMoon.style.display = 'none';
    themeLabel.textContent = 'Light';
  } else {
    rootEl.removeAttribute('data-theme');
    themeIconSun.style.display = 'none';
    themeIconMoon.style.display = 'block';
    themeLabel.textContent = 'Dark';
  }
  try {
    localStorage.setItem('portfolio_theme', dark ? 'dark' : 'light');
  } catch {}
}

applyTheme(isDark);

themeToggleBtn.addEventListener('click', () => applyTheme(!isDark));

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && projectModal.classList.contains('is-open')) {
    closeProjectModal();
    return;
  }
  if (e.key === 'd' || e.key === 'D') {
    if (document.activeElement && ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName)) return;
    applyTheme(!isDark);
  }
});

if (window.matchMedia) {
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', (e) => applyTheme(e.matches));
  }
}

// =========================================================================
// 2. APPLE-STYLE 2K (2048x1280) TITANIUM & SAPPHIRE GLASS "AI × EHS" PORTAL
//    - Continuous createConicGradient sweep (0% dotted artifacts!)
//    - Multi-layer recessed 3D depth + layered mouse/touch parallax
//    - Matches var(--bg) (#f6f6f2 / #151517) 1:1 for seamless vector handoff
// =========================================================================
const portalCanvas = document.createElement('canvas');
const portalWidth = 2048;
const portalHeight = 1280;
const portalScale = 0.5;
portalCanvas.width = portalWidth * portalScale;
portalCanvas.height = portalHeight * portalScale;
const pCtx = portalCanvas.getContext('2d');

// Physical laptop.glb (Modern Slim Laptop) display aspect ratio is 0.31451 / 0.20903 = 1.50465,
// while canvas is 2048 / 1280 = 1.60 -> subtle X scale keeps the ring a 100% true circle in 3D
const LAPTOP_SCREEN_LOCAL_W = 0.31451;
const LAPTOP_SCREEN_LOCAL_H = 0.20903;
const SCREEN_ASPECT_COMP = (2048 / 1280) / (LAPTOP_SCREEN_LOCAL_W / LAPTOP_SCREEN_LOCAL_H);
const CANVAS_RING_RADIUS = 350; // 350 / 1280 = 0.2734375 of display height

// 4K Vector Baton-Pass Overlay DOM refs
const portalVectorOverlay = document.getElementById('portal-vector-overlay');
const portalVectorStage = document.getElementById('portalVectorStage');
const portalVectorLabel = document.getElementById('portalVectorLabel');
const pvLayerOuter = document.getElementById('pvLayerOuter');
const pvLayerMain = document.getElementById('pvLayerMain');
const pvLayerInner = document.getElementById('pvLayerInner');
const pvSweepGroup = document.getElementById('pvSweepGroup');

let themeBlend = isDark ? 1 : 0;

function mixChan(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function mixRgb(c1, c2, t) {
  return `rgb(${mixChan(c1[0], c2[0], t)}, ${mixChan(c1[1], c2[1], t)}, ${mixChan(c1[2], c2[2], t)})`;
}

function mixRgba(c1, c2, t, a1, a2) {
  const a = a1 + (a2 - a1) * t;
  return `rgba(${mixChan(c1[0], c2[0], t)}, ${mixChan(c1[1], c2[1], t)}, ${mixChan(c1[2], c2[2], t)}, ${a.toFixed(4)})`;
}

const LIGHT_BG = [246, 246, 242];    // #f6f6f2 (:root --bg)
const DARK_BG = [21, 21, 23];        // #151517 ([data-theme="dark"] --bg)
const LIGHT_RING_HI = [37, 69, 117]; // #254575 brushed titanium highlight
const DARK_RING_HI = [255, 255, 255];
const LIGHT_RING = [15, 31, 56];     // #0f1f38 deep Apple navy-titanium
const DARK_RING = [220, 229, 244];   // #dce5f4 silver-titanium
const LIGHT_RING_LO = [6, 16, 32];   // #061020 deep chamfer shadow
const DARK_RING_LO = [150, 173, 201];
const LIGHT_ACCENT = [54, 96, 152];  // #366098
const DARK_ACCENT = [140, 180, 232]; // #8cb4e8

function drawPortalScreen(t, mx = 0, my = 0, contentAlpha = 1, parallaxDamp = 1) {
  const w = portalWidth;
  const h = portalHeight;
  pCtx.setTransform(portalScale, 0, 0, portalScale, 0, 0);
  const tb = themeBlend;

  // 1) Pure theme-matched background (1:1 identical to var(--bg))
  pCtx.globalCompositeOperation = 'source-over';
  pCtx.globalAlpha = 1;
  pCtx.fillStyle = mixRgb(LIGHT_BG, DARK_BG, tb);
  pCtx.fillRect(0, 0, w, h);

  if (contentAlpha <= 0.002) return;

  const R = CANVAS_RING_RADIUS;
  const ringW = R * 0.0955; // ~33.4px (exact match to SVG 21/220)
  const pScale = parallaxDamp; // unified parallax damping matched with 4K vector overlay

  // Multi-layer depth parallax offsets (outer 0.55x, main 1.0x, inner 1.18x, text 1.55x)
  const outX = mx * 15 * pScale;
  const outY = my * 10 * pScale;
  const mainX = mx * 26 * pScale;
  const mainY = my * 18 * pScale;
  const inX = mx * 31 * pScale;
  const inY = my * 21 * pScale;
  const txtX = mx * 41 * pScale;
  const txtY = my * 28 * pScale;

  const sweepAngle = t * 0.52 - Math.PI * 0.35;

  pCtx.save();
  pCtx.globalAlpha = contentAlpha;

  // --- LAYER A: Outer studio aura + frosted glass bezel + hairline guide ---
  pCtx.save();
  pCtx.translate(w * 0.5 + outX, h * 0.5 + outY);
  pCtx.scale(SCREEN_ASPECT_COMP, 1);

  const auraR = R * 1.545;
  const auraGrad = pCtx.createRadialGradient(0, 0, R * 0.80, 0, 0, auraR);
  auraGrad.addColorStop(0, mixRgba(LIGHT_ACCENT, DARK_ACCENT, tb, 0, 0));
  auraGrad.addColorStop(0.38, mixRgba(LIGHT_ACCENT, DARK_ACCENT, tb, 0.10, 0.14));
  auraGrad.addColorStop(0.72, mixRgba(LIGHT_ACCENT, DARK_ACCENT, tb, 0.03, 0.05));
  auraGrad.addColorStop(1, mixRgba(LIGHT_ACCENT, DARK_ACCENT, tb, 0, 0));
  pCtx.fillStyle = auraGrad;
  pCtx.beginPath();
  pCtx.arc(0, 0, auraR, 0, Math.PI * 2);
  pCtx.fill();

  // Outer fine orbital guide
  pCtx.lineWidth = 2.0;
  pCtx.strokeStyle = mixRgba(LIGHT_RING, DARK_RING, tb, 0.11, 0.13);
  pCtx.beginPath();
  pCtx.arc(0, 0, R * 1.22, 0, Math.PI * 2);
  pCtx.stroke();

  // Frosted-glass outer rim ring
  const glassGrad = pCtx.createLinearGradient(-R * 1.15, -R * 1.15, R * 1.15, R * 1.15);
  glassGrad.addColorStop(0, mixRgba([255, 255, 255], [255, 255, 255], tb, 0.55, 0.34));
  glassGrad.addColorStop(0.5, mixRgba(LIGHT_RING, DARK_RING, tb, 0.15, 0.18));
  glassGrad.addColorStop(1, mixRgba(LIGHT_RING_LO, DARK_RING_LO, tb, 0.22, 0.12));
  pCtx.lineWidth = 7.6;
  pCtx.strokeStyle = glassGrad;
  pCtx.beginPath();
  pCtx.arc(0, 0, R * 1.155, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.restore();

  // --- LAYER B: Sculpted Titanium Main Ring + Continuous Conic Studio Specular ---
  pCtx.save();
  pCtx.translate(w * 0.5 + mainX, h * 0.5 + mainY);
  pCtx.scale(SCREEN_ASPECT_COMP, 1);

  // Soft studio drop shadow underneath ring
  pCtx.save();
  pCtx.shadowColor = mixRgba([10, 22, 42], [0, 0, 0], tb, 0.24, 0.58);
  pCtx.shadowBlur = 42 * portalScale;
  pCtx.shadowOffsetX = -mx * 8 * pScale * portalScale;
  pCtx.shadowOffsetY = (16 - my * 6 * pScale) * portalScale;

  const metalGrad = pCtx.createLinearGradient(-R * 0.78, -R * 0.80, R * 0.78, R * 0.80);
  metalGrad.addColorStop(0, mixRgb(LIGHT_RING_HI, DARK_RING_HI, tb));
  metalGrad.addColorStop(0.46, mixRgb(LIGHT_RING, DARK_RING, tb));
  metalGrad.addColorStop(1, mixRgb(LIGHT_RING_LO, DARK_RING_LO, tb));

  pCtx.strokeStyle = metalGrad;
  pCtx.lineWidth = ringW;
  pCtx.beginPath();
  pCtx.arc(0, 0, R, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.restore();

  // Precision outer & inner metallic chamfer highlights
  pCtx.lineWidth = 3.3;
  pCtx.strokeStyle = mixRgba([255, 255, 255], [255, 255, 255], tb, 0.58, 0.82);
  pCtx.beginPath();
  pCtx.arc(0, 0, R * 1.045, 0, Math.PI * 2);
  pCtx.stroke();

  pCtx.lineWidth = 3.0;
  pCtx.strokeStyle = mixRgba([186, 212, 248], [255, 255, 255], tb, 0.42, 0.50);
  pCtx.beginPath();
  pCtx.arc(0, 0, R * 0.955, 0, Math.PI * 2);
  pCtx.stroke();

  // 100% Continuous Conic Gradient Specular Sweep (ZERO dots, ZERO stepping!)
  pCtx.save();
  let sweepStyle;
  if (typeof pCtx.createConicGradient === 'function') {
    const cg = pCtx.createConicGradient(sweepAngle, 0, 0);
    cg.addColorStop(0.00, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.0, 0.0));
    cg.addColorStop(0.08, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.32, 0.42));
    cg.addColorStop(0.15, mixRgba([225, 240, 255], [255, 255, 255], tb, 0.86, 0.95));
    cg.addColorStop(0.22, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.28, 0.36));
    cg.addColorStop(0.32, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.0, 0.0));
    cg.addColorStop(0.58, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.0, 0.0));
    cg.addColorStop(0.65, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.30, 0.38));
    cg.addColorStop(0.73, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.0, 0.0));
    cg.addColorStop(1.00, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.0, 0.0));
    sweepStyle = cg;
  } else {
    const lg = pCtx.createLinearGradient(
      Math.cos(sweepAngle) * R, Math.sin(sweepAngle) * R,
      -Math.cos(sweepAngle) * R, -Math.sin(sweepAngle) * R
    );
    lg.addColorStop(0, mixRgba([225, 240, 255], [255, 255, 255], tb, 0.85, 0.95));
    lg.addColorStop(0.4, mixRgba([200, 224, 255], [255, 255, 255], tb, 0, 0));
    lg.addColorStop(1, mixRgba([200, 224, 255], [255, 255, 255], tb, 0.28, 0.36));
    sweepStyle = lg;
  }
  pCtx.strokeStyle = sweepStyle;
  pCtx.lineWidth = ringW * 0.78;
  pCtx.beginPath();
  pCtx.arc(0, 0, R, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.restore();
  pCtx.restore();

  // --- LAYER C: Concave Recessed Sapphire Bowl Inner Shadow + Silver Hairline ---
  pCtx.save();
  pCtx.translate(w * 0.5 + inX, h * 0.5 + inY);
  pCtx.scale(SCREEN_ASPECT_COMP, 1);

  const bowlR = R * 0.952;
  const bowlGrad = pCtx.createRadialGradient(0, 0, bowlR * 0.68, 0, 0, bowlR);
  bowlGrad.addColorStop(0, mixRgba([10, 22, 42], [0, 0, 0], tb, 0.0, 0.0));
  bowlGrad.addColorStop(0.68, mixRgba([10, 22, 42], [0, 0, 0], tb, 0.07, 0.18));
  bowlGrad.addColorStop(1, mixRgba([10, 22, 42], [0, 0, 0], tb, 0.18, 0.44));
  pCtx.fillStyle = bowlGrad;
  pCtx.beginPath();
  pCtx.arc(0, 0, bowlR, 0, Math.PI * 2);
  pCtx.fill();

  // Recessed silver hairline ring
  pCtx.lineWidth = 2.5;
  pCtx.strokeStyle = mixRgba(LIGHT_RING, DARK_RING, tb, 0.24, 0.34);
  pCtx.beginPath();
  pCtx.arc(0, 0, R * 0.865, 0, Math.PI * 2);
  pCtx.stroke();
  pCtx.restore();

  // --- LAYER D: Bold Crisp "AI × EHS" Typography (foreground depth parallax) ---
  pCtx.save();
  pCtx.translate(w * 0.5 + txtX, h * 0.5 + txtY);
  pCtx.scale(SCREEN_ASPECT_COMP, 1);
  pCtx.textAlign = 'center';
  pCtx.textBaseline = 'middle';

  const fontStack = "'Pretendard', -apple-system, BlinkMacSystemFont, 'SF Pro Display', 'Segoe UI', sans-serif";
  const fontMain = `700 106px ${fontStack}`;
  const fontCross = `500 94px ${fontStack}`;

  pCtx.font = fontMain;
  const aiW = pCtx.measureText('AI').width;
  const ehsW = pCtx.measureText('EHS').width;
  pCtx.font = fontCross;
  const crossW = pCtx.measureText('×').width;
  const gap = 21;
  const totalW = aiW + gap + crossW + gap + ehsW;
  let cursorX = -totalW * 0.5;

  pCtx.shadowColor = mixRgba([15, 31, 56], [0, 0, 0], tb, 0.11, 0.44);
  pCtx.shadowBlur = 18 * portalScale;
  pCtx.shadowOffsetY = 5;

  pCtx.font = fontMain;
  pCtx.fillStyle = mixRgb(LIGHT_RING, DARK_RING, tb);
  pCtx.fillText('AI', cursorX + aiW * 0.5, 3);
  cursorX += aiW + gap;

  pCtx.font = fontCross;
  pCtx.fillStyle = mixRgb(LIGHT_ACCENT, DARK_ACCENT, tb);
  pCtx.fillText('×', cursorX + crossW * 0.5, -1);
  cursorX += crossW + gap;

  pCtx.font = fontMain;
  pCtx.fillStyle = mixRgb(LIGHT_RING, DARK_RING, tb);
  pCtx.fillText('EHS', cursorX + ehsW * 0.5, 3);

  pCtx.restore();
  pCtx.restore();
}

drawPortalScreen(0, 0, 0, 1);

// =========================================================================
// 3. THREE.JS SCENE: HIGH-DETAIL MACBOOK PRO 14" + 1K STUDIO HDRI + WAVE
// =========================================================================
const webglCanvas = document.getElementById('webgl-canvas');
const renderer = new THREE.WebGLRenderer({
  canvas: webglCanvas,
  antialias: true,
  alpha: true,
  powerPreference: 'high-performance'
});
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 0.94;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(28, window.innerWidth / window.innerHeight, 0.05, 100);
camera.position.set(0, 0.44, 9.4);

// 3A. Fast 1K Studio HDRI Environment via RGBELoader + PMREMGenerator
let hdriReady = false;
let modelReady = false;

const pmremGenerator = new THREE.PMREMGenerator(renderer);
pmremGenerator.compileEquirectangularShader();

const rgbeLoader = new RGBELoader();
rgbeLoader.load(
  '/studio.hdr',
  (hdrTexture) => {
    hdrTexture.mapping = THREE.EquirectangularReflectionMapping;
    const envRT = pmremGenerator.fromEquirectangular(hdrTexture);
    scene.environment = envRT.texture;
    scene.environmentIntensity = 0.96;
    hdrTexture.dispose();
    pmremGenerator.dispose();
    hdriReady = true;
  },
  undefined,
  (err) => {
    console.warn('HDRI load failed, falling back to studio lights:', err);
    hdriReady = true;
  }
);

// Precision Apple Commercial Studio Lighting (crisp silver aluminum + legible 3D keyboard)
const hemiLight = new THREE.HemisphereLight(0xf6f8fc, 0x454b56, 0.55);
scene.add(hemiLight);

const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
keyLight.position.set(-3.4, 8.2, 5.2);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(1024, 1024);
keyLight.shadow.camera.near = 1;
keyLight.shadow.camera.far = 20;
keyLight.shadow.camera.left = -3.4;
keyLight.shadow.camera.right = 3.4;
keyLight.shadow.camera.top = 3.4;
keyLight.shadow.camera.bottom = -3.4;
keyLight.shadow.bias = -0.0004;
keyLight.shadow.radius = 4.5;
scene.add(keyLight);

// Soft overhead-front fill to catch sculpted keycaps & aluminum chamfers
const frontFill = new THREE.DirectionalLight(0xf2f6ff, 0.62);
frontFill.position.set(1.8, 4.0, 6.2);
scene.add(frontFill);

// Crisp cool rear rim light for CNC lid edge separation
const rimLight = new THREE.DirectionalLight(0xdce8ff, 0.85);
rimLight.position.set(5.2, 4.5, -5.0);
scene.add(rimLight);

// 3B. Bold Diagonal 3D Particle Silk-Wave Ribbon (100% preserved)
const cols = 240;
const rows = 92;
const totalPts = cols * rows;
const wavePositions = new Float32Array(totalPts * 3);
const waveUVs = new Float32Array(totalPts * 2);

let idx = 0;
let uvIdx = 0;
for (let i = 0; i < cols; i++) {
  const u = i / (cols - 1);
  for (let j = 0; j < rows; j++) {
    const v = j / (rows - 1);
    wavePositions[idx++] = (u - 0.5) * 23.0;
    wavePositions[idx++] = (v - 0.5) * 5.8;
    wavePositions[idx++] = 0;
    waveUVs[uvIdx++] = u;
    waveUVs[uvIdx++] = v;
  }
}

const waveGeo = new THREE.BufferGeometry();
waveGeo.setAttribute('position', new THREE.BufferAttribute(wavePositions, 3));
waveGeo.setAttribute('aUv', new THREE.BufferAttribute(waveUVs, 2));

const waveUniforms = {
  uTime: { value: 0 },
  uColor: { value: new THREE.Color(isDark ? 0xebebf2 : 0x26262a) },
  uOpacity: { value: isDark ? 0.85 : 0.72 },
  uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 1.5) },
  uMouse: { value: new THREE.Vector2(99.0, 99.0) },
  uMouseEnergy: { value: 0.0 }
};

const waveMat = new THREE.ShaderMaterial({
  uniforms: waveUniforms,
  transparent: true,
  depthWrite: false,
  vertexShader: `
    attribute vec2 aUv;
    uniform float uTime;
    uniform float uPixelRatio;
    uniform vec2 uMouse;
    uniform float uMouseEnergy;
    varying float vAlpha;
    varying float vShade;

    void main() {
      float u = aUv.x;
      float v = aUv.y;
      float vc = v - 0.5;
      vec3 pos = position;

      float flow = u * 6.8 - uTime * 0.65;
      float flow2 = u * 3.6 - uTime * 0.38;
      float spineY = sin(flow2) * 0.95 + cos(u * 2.4 + uTime * 0.25) * 0.45;

      float twistAngle = sin(flow * 0.55) * 1.15 + cos(u * 4.2 - uTime * 0.42) * 0.55;
      float localY = vc * 5.4;
      float localZ = sin(flow + vc * 5.2) * 0.92 + cos(u * 9.0 - uTime * 0.75 - vc * 3.8) * 0.42;

      float ct = cos(twistAngle);
      float st = sin(twistAngle);
      float foldedY = localY * ct - localZ * st;
      float foldedZ = localY * st + localZ * ct;

      pos.y = spineY + foldedY * 0.78;
      pos.z = foldedZ * 0.95;

      // Real-time mouse cursor 3D silk ripple & gentle magnetic swell
      vec2 toMouse = pos.xy - uMouse;
      float dist = length(toMouse);
      float influence = exp(-dist * dist * 0.16);
      float ripple = sin(dist * 2.8 - uTime * 5.2) * exp(-dist * 0.38);
      vec2 pushDir = dist > 0.001 ? normalize(toMouse) : vec2(0.0);

      float activeStrength = 0.55 + uMouseEnergy * 0.95;
      pos.xy += pushDir * influence * 0.42 * activeStrength;
      pos.z += (influence * 1.15 + ripple * 0.55) * activeStrength;

      float vEdge = smoothstep(0.0, 0.14, v) * smoothstep(1.0, 0.86, v);
      float uEdge = smoothstep(0.0, 0.06, u) * smoothstep(1.0, 0.94, u);
      float crest = 0.55 + 0.45 * abs(sin(v * 3.14159265 * 2.0 + flow * 0.4));
      float depthGlow = smoothstep(-2.4, 2.2, pos.z);
      vShade = clamp(mix(0.42, 1.0, depthGlow) + influence * 0.35 * activeStrength, 0.0, 1.25);
      vAlpha = vEdge * uEdge * crest;

      vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
      float sizeBase = mix(17.5, 29.0, depthGlow) + influence * 9.5 * activeStrength;
      gl_PointSize = clamp((sizeBase * uPixelRatio) / -mvPosition.z, 1.7, 5.4);
      gl_Position = projectionMatrix * mvPosition;
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    uniform float uOpacity;
    varying float vAlpha;
    varying float vShade;

    void main() {
      float d = length(gl_PointCoord - vec2(0.5));
      if (d > 0.5) discard;
      float disc = smoothstep(0.5, 0.18, d);
      gl_FragColor = vec4(uColor, clamp(disc * vAlpha * vShade * uOpacity, 0.0, 0.96));
    }
  `
});

const particleWave = new THREE.Points(waveGeo, waveMat);
// Push wave cleanly behind the open MacBook screen so wave crests NEVER poke through the display
particleWave.position.set(0.0, 0.12, -3.8);
particleWave.rotation.set(0.14, 0.04, -0.46);
scene.add(particleWave);

// 3C. Modern Slim Aluminum Laptop (public/laptop.glb)
const screenTexture = new THREE.CanvasTexture(portalCanvas);
screenTexture.colorSpace = THREE.SRGBColorSpace;
screenTexture.minFilter = THREE.LinearFilter;
screenTexture.magFilter = THREE.LinearFilter;
screenTexture.generateMipmaps = false;
screenTexture.anisotropy = renderer.capabilities.getMaxAnisotropy();
// Recomputed planar UVs on Screen_Screen_0 use standard convention (v=1 top, v=0 bottom),
// so flipY = true renders the 2K portal ring canvas upright and un-mirrored 1:1.
screenTexture.flipY = true;

function createContactShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  const g1 = ctx.createRadialGradient(256, 256, 58, 256, 256, 246);
  g1.addColorStop(0, 'rgba(0, 0, 0, 0.34)');
  g1.addColorStop(0.56, 'rgba(0, 0, 0, 0.12)');
  g1.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = g1;
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = 'rgba(0, 0, 0, 0.44)';
  ctx.filter = 'blur(16px)';
  ctx.beginPath();
  ctx.roundRect(96, 130, 320, 252, 28);
  ctx.fill();

  return new THREE.CanvasTexture(c);
}

const macbookGroup = new THREE.Group();
scene.add(macbookGroup);

// Reduced ~20% vs previous 3.64 so open MacBook sits cleanly beneath hero headline with generous gap
const TARGET_WIDTH = 2.90;
const TARGET_DEPTH = 2.05;

// Soft studio contact shadow beneath rubber feet
const contactShadowMat = new THREE.MeshBasicMaterial({
  map: createContactShadowTexture(),
  transparent: true,
  depthWrite: false,
  opacity: isDark ? 0.38 : 0.76
});
const contactShadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(TARGET_WIDTH * 1.46, TARGET_DEPTH * 1.48),
  contactShadowMat
);
contactShadowPlane.rotation.x = -Math.PI / 2;
contactShadowPlane.position.set(0, -0.006, 0.02);
macbookGroup.add(contactShadowPlane);

// Real directional PCF soft shadow catcher on studio floor
const floorShadowMat = new THREE.ShadowMaterial({
  opacity: isDark ? 0.12 : 0.24
});
const floorShadowPlane = new THREE.Mesh(
  new THREE.PlaneGeometry(10, 10),
  floorShadowMat
);
floorShadowPlane.rotation.x = -Math.PI / 2;
floorShadowPlane.position.set(0, -0.010, 0);
floorShadowPlane.receiveShadow = true;
macbookGroup.add(floorShadowPlane);

// References discovered & bound dynamically from laptop.glb (Modern Slim Laptop)
let lidPivot = null;
let screenMesh = null;
const screenLocalCenter = new THREE.Vector3();
const screenWorldCenter = new THREE.Vector3();

// Exact physical scaled screen dimensions (updated dynamically once laptop.glb loads)
let scaledScreenBaseW = 2.687;
let scaledScreenBaseH = 1.786;

// Mechanical hinge rotation angles for 'Screen Frame' (child of 'Modern Slim Laptop' which is -90 deg X):
// Closed:  +178.8 deg (+3.1206 rad) -> world +88.8 deg X (folded flat flush over keyboard deck)
// Open:    +77.83 deg (+1.3584 rad) -> world -12.17 deg X (~102.2 deg natural open laptop angle)
// Zoom:    +90.00 deg (+1.5708 rad) -> world   0.00 deg X (exact 90 deg vertical, screen normal = [0, 0, +1])
let LID_CLOSED_X = THREE.MathUtils.degToRad(178.8);
let LID_OPEN_X = THREE.MathUtils.degToRad(77.83);
const LID_ZOOM_VERTICAL_X = Math.PI * 0.5;

const dracoLoader = new DRACOLoader();
dracoLoader.setDecoderPath('/draco/');

const gltfLoader = new GLTFLoader();
gltfLoader.setDRACOLoader(dracoLoader);

// High-res (1024x256) transparent metallic SAMSUNG engraving CanvasTexture for outer closed lid
function createSamsungLidLogoTexture(maxAniso) {
  const c = document.createElement('canvas');
  c.width = 1024;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, c.width, c.height);

  const text = 'SAMSUNG';
  const fontStack = "'Pretendard', 'Montserrat', 'Helvetica Neue', 'Arial Black', sans-serif";
  ctx.font = `800 116px ${fontStack}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  // Precision wide-tracked geometric uppercase lettering (Samsung Galaxy Book wordmark proportion)
  const tracking = 28;
  const chars = Array.from(text);
  const widths = chars.map((ch) => ctx.measureText(ch).width);
  const totalW = widths.reduce((sum, w) => sum + w, 0) + tracking * (chars.length - 1);
  const startX = (c.width - totalW) * 0.5;
  const centerY = c.height * 0.52;

  const drawTracked = (offsetX, offsetY, fillStyle) => {
    ctx.fillStyle = fillStyle;
    let x = startX + offsetX;
    for (let i = 0; i < chars.length; i++) {
      ctx.fillText(chars[i], x + widths[i] * 0.5, centerY + offsetY);
      x += widths[i] + tracking;
    }
  };

  // Subtle laser-etched micro recess shadow (top-left) & specular chamfer highlight (bottom-right)
  drawTracked(-1.5, -1.8, 'rgba(18, 24, 34, 0.52)');
  drawTracked(1.5, 1.8, 'rgba(255, 255, 255, 0.58)');

  // Brushed smoked-silver chrome fill for crisp studio contrast on anodized silver aluminum lid
  const chromeGrad = ctx.createLinearGradient(0, centerY - 60, 0, centerY + 60);
  chromeGrad.addColorStop(0.00, '#8d97a8');
  chromeGrad.addColorStop(0.35, '#5a6372');
  chromeGrad.addColorStop(0.55, '#4c5564');
  chromeGrad.addColorStop(0.85, '#7c8697');
  chromeGrad.addColorStop(1.00, '#a8b3c4');
  drawTracked(0, 0, chromeGrad);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = maxAniso;
  return tex;
}

gltfLoader.load(
  '/laptop.glb',
  (gltf) => {
    const model = gltf.scene;
    model.updateMatrixWorld(true);

    // 1) Traverse Modern Slim Laptop hierarchy: bind display screen UV/texture & tune studio PBR materials
    model.traverse((obj) => {
      if (!obj.isMesh) return;

      const mat = obj.material;
      const matName = mat && mat.name ? mat.name : '';

      // Identify dedicated display screen quad ('Screen_Screen_0' / material 'Screen')
      if (obj.name === 'Screen_Screen_0' || matName === 'Screen') {
        screenMesh = obj;
        obj.castShadow = false;
        obj.receiveShadow = false;

        // Recompute exact planar normalized UVs (0..1, 0..1) from local (X, Y) bounds
        // (Original glTF UVs were cropped to u=[0.097..0.761], which would distort the portal ring)
        obj.geometry.computeBoundingBox();
        const bb = obj.geometry.boundingBox;
        if (bb) {
          const pos = obj.geometry.attributes.position;
          const uvs = new Float32Array(pos.count * 2);
          const spanX = Math.max(1e-6, bb.max.x - bb.min.x);
          const spanY = Math.max(1e-6, bb.max.y - bb.min.y);
          for (let i = 0; i < pos.count; i++) {
            uvs[i * 2] = (pos.getX(i) - bb.min.x) / spanX;
            uvs[i * 2 + 1] = (pos.getY(i) - bb.min.y) / spanY;
          }
          obj.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
          obj.geometry.attributes.uv.needsUpdate = true;
          bb.getCenter(screenLocalCenter);
        }

        // Nudge slightly forward along local +Z (still recessed inside 0.0000 bezel lip) to prevent z-fighting
        obj.position.z += 0.00025;
        obj.material = new THREE.MeshBasicMaterial({
          map: screenTexture,
          color: 0x242428,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        });
        return;
      }

      obj.castShadow = true;
      obj.receiveShadow = true;

      if (!mat) return;

      if (matName === 'Base') {
        // Sleek brushed metallic silver aluminum unibody (Galaxy Book Pro studio finish)
        mat.color.setHex(0xcfd5df);
        mat.metalness = 0.84;
        mat.roughness = 0.24;
        mat.envMapIntensity = 1.15;
        mat.needsUpdate = true;
      } else if (matName === 'Screen_Shiny_Border') {
        // Diamond-cut CNC metallic chamfer around lid perimeter
        mat.color.setHex(0xe2e7ef);
        mat.metalness = 0.90;
        mat.roughness = 0.20;
        mat.envMapIntensity = 1.25;
        mat.needsUpdate = true;
      } else if (matName === 'Touchpad') {
        // Subtle satin glass touchpad with clean contrast against aluminum palmrest
        mat.color.setHex(0x3a404a);
        mat.metalness = 0.24;
        mat.roughness = 0.26;
        mat.envMapIntensity = 0.90;
        mat.needsUpdate = true;
      } else if (matName === 'Screen_Frame') {
        // Glossy deep obsidian display bezel
        mat.color.setHex(0x0c0e13);
        mat.metalness = 0.14;
        mat.roughness = 0.12;
        mat.envMapIntensity = 0.95;
        mat.needsUpdate = true;
      } else if (matName === 'Keyboard') {
        // Matte sculpted 3D keycaps preserving original legend alpha texture
        mat.metalness = 0.12;
        mat.roughness = 0.48;
        mat.envMapIntensity = 0.65;
        mat.needsUpdate = true;
      } else if (matName === 'Lights') {
        // Subtle cool-white studio backlit keyboard underglow
        if (mat.emissive) {
          mat.emissive.setHex(0xdce8ff);
          mat.emissiveIntensity = 0.55;
        }
        mat.needsUpdate = true;
      } else if (mat.envMapIntensity !== undefined) {
        mat.envMapIntensity = 0.88;
      }
    });

    // 2) Bind native mechanical hinge node ('Screen Frame' pivot sits at exact hinge line)
    //    and attach precision metallic 'SAMSUNG' engraving flush on the outer closed lid center
    const screenFrameNode = model.getObjectByName('Screen Frame');
    if (screenFrameNode) {
      const lidLogoGeo = new THREE.PlaneGeometry(0.128, 0.032);
      const lidLogoMat = new THREE.MeshStandardMaterial({
        map: createSamsungLidLogoTexture(renderer.capabilities.getMaxAnisotropy()),
        color: 0xdbe3f0,
        metalness: 0.92,
        roughness: 0.18,
        envMapIntensity: 1.55,
        transparent: true,
        alphaTest: 0.02,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2
      });
      const lidLogoMesh = new THREE.Mesh(lidLogoGeo, lidLogoMat);
      lidLogoMesh.name = 'SamsungLidEngraving';
      // Outer aluminum lid surface sits at Z = -0.0043, X in [-0.1677..0.1677], Y in [0.0021..0.2420]
      lidLogoMesh.position.set(0, 0.1220, -0.00455);
      // Rotate 180 deg around X so normal points outward (-Z -> World +Y when closed)
      // and 'SAMSUNG' reads upright left-to-right from the front during the closed 360° spin
      lidLogoMesh.rotation.set(Math.PI, 0, 0);
      lidLogoMesh.castShadow = false;
      lidLogoMesh.receiveShadow = false;
      screenFrameNode.add(lidLogoMesh);

      lidPivot = screenFrameNode;
      // Preserve authored open angle (~77.83 deg local -> ~102.2 deg open) and start flat closed
      if (Number.isFinite(lidPivot.rotation.x) && lidPivot.rotation.x > 0.5 && lidPivot.rotation.x < 1.55) {
        LID_OPEN_X = lidPivot.rotation.x;
      }
      lidPivot.rotation.x = LID_CLOSED_X;
    }

    // 3) Measure base chassis ('Modern Slim Laptop_Base_0') to normalize scale & center cleanly on y=0
    // Note: Modern Slim Laptop already faces +Z toward camera (hinge at -Z, touchpad at +Z)
    const baseNode = model.getObjectByName('Modern Slim Laptop_Base_0') || model;
    model.updateMatrixWorld(true);
    const baseBox = new THREE.Box3().setFromObject(baseNode);
    const baseSize = new THREE.Vector3();
    const baseCenter = new THREE.Vector3();
    baseBox.getSize(baseSize);
    baseBox.getCenter(baseCenter);

    const modelScale = TARGET_WIDTH / Math.max(0.001, baseSize.x);
    model.scale.setScalar(modelScale);
    model.position.set(
      -baseCenter.x * modelScale,
      -baseBox.min.y * modelScale,
      -baseCenter.z * modelScale
    );

    scaledScreenBaseW = LAPTOP_SCREEN_LOCAL_W * modelScale;
    scaledScreenBaseH = LAPTOP_SCREEN_LOCAL_H * modelScale;

    macbookGroup.add(model);
    macbookGroup.updateMatrixWorld(true);
    modelReady = true;

    console.info('[Laptop GLB Loaded]', {
      lidPivot: lidPivot ? lidPivot.name : null,
      screenMesh: screenMesh ? screenMesh.name : null,
      lidClosedDeg: Number(THREE.MathUtils.radToDeg(LID_CLOSED_X).toFixed(1)),
      lidOpenDeg: Number(THREE.MathUtils.radToDeg(LID_OPEN_X).toFixed(1)),
      scale: Number(modelScale.toFixed(4))
    });
  },
  undefined,
  (err) => {
    console.error('Failed to load /laptop.glb:', err);
    modelReady = true;
  }
);

// =========================================================================
// 4. FAST PRELOADER + INTRO + SCROLL CHOREOGRAPHY + ACCURATE VIEWPORT NAV SYNC
// =========================================================================
const preloader = document.getElementById('preloader');
const hexProgress = document.getElementById('hexProgress');
const topControls = document.getElementById('topControls');
const floatingNav = document.getElementById('floatingNav');
const navLinks = Array.from(floatingNav.querySelectorAll('a'));
const heroCopy = document.getElementById('heroCopy');
const heroBottomBar = document.getElementById('heroBottomBar');
const scrollIndicator = document.getElementById('scrollIndicator');
const scrollIndicatorFill = document.getElementById('scrollIndicatorFill');
const scrollTrack = document.getElementById('scrollTrack');
const replayBtn = document.getElementById('replayBtn');
const backToTopBtn = document.getElementById('backToTopBtn');

const HEX_LEN = 168;
const PRELOADER_MIN_SEC = 0.88; // Crisp 0.8–1.0s minimum splash
let introState = 'preloader';
let introStartTime = 0;
let preloaderStartTime = performance.now();

let targetHeroP = 0;
let currentHeroP = 0;
let isHeroInView = true;

let mouseX = 0;
let mouseY = 0;
let smoothMouseX = 0;
let smoothMouseY = 0;
let mouseActive = false;
let targetMouseEnergy = 0;
let smoothMouseEnergy = 0;
let prevClientX = 0;
let prevClientY = 0;

function updatePointerInput(clientX, clientY, energyScale = 1.0, rangeScale = 1.0) {
  const dx = clientX - prevClientX;
  const dy = clientY - prevClientY;
  prevClientX = clientX;
  prevClientY = clientY;
  const speed = Math.min(1.0, Math.hypot(dx, dy) / 38);
  targetMouseEnergy = Math.max(targetMouseEnergy, (0.35 + speed * 0.85) * energyScale);
  mouseActive = true;
  mouseX = ((clientX / Math.max(1, window.innerWidth)) - 0.5) * 2 * rangeScale;
  mouseY = ((clientY / Math.max(1, window.innerHeight)) - 0.5) * 2 * rangeScale;
}

window.addEventListener('mousemove', (e) => {
  updatePointerInput(e.clientX, e.clientY, 1.0, 1.0);
});

// Passive touch listeners: gentle 3D wave & MacBook feedback without ever blocking vertical scroll
window.addEventListener('touchstart', (e) => {
  if (!e.touches || !e.touches.length) return;
  const t = e.touches[0];
  prevClientX = t.clientX;
  prevClientY = t.clientY;
  updatePointerInput(t.clientX, t.clientY, 0.55, 0.65);
}, { passive: true });

window.addEventListener('touchmove', (e) => {
  if (!e.touches || !e.touches.length) return;
  const t = e.touches[0];
  updatePointerInput(t.clientX, t.clientY, 0.6, 0.65);
}, { passive: true });

window.addEventListener('touchend', () => {
  // Smoothly return MacBook to center once finger lifts
  mouseX = 0;
  mouseY = 0;
}, { passive: true });

const sectionIds = ['about', 'career', 'projects', 'capabilities', 'contact'];
const sectionEls = sectionIds.map((id) => document.getElementById(id));
const aboutEl = document.getElementById('about');

// =========================================================================
// 4A. APPLE-STYLE SCROLL REVEAL (IntersectionObserver + Instant Nav Jump)
// =========================================================================
const revealEls = Array.from(document.querySelectorAll('.reveal'));
// Preserve authored stagger delays so Replay can cleanly re-arm animations
revealEls.forEach((el) => {
  const inlineDelay = el.style.getPropertyValue('--reveal-delay') || '0ms';
  el.dataset.origDelay = inlineDelay.trim();
});

let revealObserver = null;

function markRevealed(el, instant = false) {
  if (!el || el.classList.contains('is-visible')) return;
  if (instant) {
    el.style.setProperty('--reveal-delay', '0ms');
  }
  el.classList.add('is-visible');
  if (revealObserver) revealObserver.unobserve(el);

  const delayVal = instant ? 0 : (parseFloat(el.style.getPropertyValue('--reveal-delay')) || 0);
  setTimeout(() => {
    if (el.classList.contains('is-visible')) {
      el.classList.add('is-settled');
    }
  }, delayVal + 900);
}

function revealSectionImmediately(sectionId) {
  const target = document.getElementById(sectionId);
  if (!target) return;
  const targets = target.querySelectorAll('.reveal');
  targets.forEach((el, i) => {
    el.style.setProperty('--reveal-delay', `${Math.min(i * 65, 320)}ms`);
    markRevealed(el, false);
  });
}

function revealVisibleInViewport(forceInView = false) {
  const vh = window.innerHeight;
  const cutoff = forceInView ? vh * 0.96 : vh * 0.58;
  revealEls.forEach((el) => {
    if (el.classList.contains('is-visible')) return;
    const rect = el.getBoundingClientRect();
    // Safety net for fast scroll jumps, tall elements, or already-passed sections
    if (rect.top <= cutoff) {
      markRevealed(el, rect.bottom < 0);
    }
  });
}

function armRevealObserver() {
  if (!('IntersectionObserver' in window)) {
    revealEls.forEach((el) => markRevealed(el, true));
    return;
  }
  if (revealObserver) revealObserver.disconnect();
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          markRevealed(entry.target, false);
        }
      });
    },
    {
      root: null,
      threshold: 0.12,
      rootMargin: '0px 0px -60px 0px'
    }
  );

  revealEls.forEach((el) => {
    if (!el.classList.contains('is-visible')) {
      revealObserver.observe(el);
    }
  });
}

function resetRevealsForReplay() {
  revealEls.forEach((el) => {
    el.classList.remove('is-visible', 'is-settled');
    el.style.setProperty('--reveal-delay', el.dataset.origDelay || '0ms');
  });
  armRevealObserver();
}

// Wait one frame so initial opacity:0 / translateY(42px) paints cleanly before observing
// NEVER pre-attach .is-visible on initial load; only IntersectionObserver (or nav tab click) reveals!
requestAnimationFrame(() => {
  armRevealObserver();
  if (window.location.hash) {
    revealSectionImmediately(window.location.hash.replace(/^#/, ''));
  }
});

// Exception: clicking floating nav tabs immediately reveals the target section so it never stalls blank
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    const href = link.getAttribute('href') || '';
    if (href.startsWith('#')) {
      const targetId = href.slice(1);
      revealSectionImmediately(targetId);
    }
  });
});

window.addEventListener('hashchange', () => {
  const id = window.location.hash.replace(/^#/, '');
  if (id) revealSectionImmediately(id);
});

function updateScrollState() {
  const heroMax = Math.max(1, scrollTrack.offsetHeight - window.innerHeight);
  targetHeroP = Math.max(0, Math.min(1, window.scrollY / heroMax));

  const aboutRect = aboutEl.getBoundingClientRect();
  // Completely pause MacBook WebGL & portal redraw once #about reaches the viewport
  isHeroInView = aboutRect.top > 16;

  // Viewport-relative active tab calculation
  const triggerLine = window.innerHeight * 0.38;
  let activeId = sectionIds[0];

  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 24) {
    activeId = sectionIds[sectionIds.length - 1];
  } else {
    for (let i = 0; i < sectionEls.length; i++) {
      const el = sectionEls[i];
      if (el && el.getBoundingClientRect().top <= triggerLine) {
        activeId = sectionIds[i];
      }
    }
  }

  // Global scroll progress bar
  const docMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const docP = Math.max(0, Math.min(1, window.scrollY / docMax));
  scrollIndicatorFill.style.height = (docP * 100).toFixed(1) + '%';

  // Show floating nav ONLY once About section enters the upper viewport
  if (aboutRect.top <= window.innerHeight * 0.55 && introState !== 'preloader') {
    floatingNav.classList.add('is-visible');
  } else {
    floatingNav.classList.remove('is-visible');
  }

  navLinks.forEach((link) => {
    if (link.getAttribute('href') === '#' + activeId) {
      link.classList.add('is-active');
    } else {
      link.classList.remove('is-active');
    }
  });
}

let scrollFramePending = false;
window.addEventListener('scroll', () => {
  if (scrollFramePending) return;
  scrollFramePending = true;
  requestAnimationFrame(() => {
    scrollFramePending = false;
    updateScrollState();
  });
}, { passive: true });
updateScrollState();

backToTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

function startSequence() {
  window.scrollTo({ top: 0, behavior: 'auto' });
  targetHeroP = 0;
  currentHeroP = 0;
  introState = 'preloader';
  preloaderStartTime = performance.now();
  preloader.classList.remove('is-hidden');
  topControls.classList.remove('is-visible');
  floatingNav.classList.remove('is-visible');
  scrollIndicator.classList.remove('is-visible');
  heroCopy.style.opacity = '0';
  heroBottomBar.style.opacity = '0';
  webglCanvas.style.opacity = '1';
  if (portalVectorOverlay) {
    portalVectorOverlay.style.opacity = '0';
    portalVectorOverlay.style.visibility = 'hidden';
  }
  particleWave.visible = true;
  hexProgress.style.strokeDashoffset = String(HEX_LEN);
  if (lidPivot) {
    lidPivot.rotation.x = LID_CLOSED_X;
  }
  if (screenMesh && screenMesh.material && screenMesh.material.color) {
    screenMesh.material.color.setScalar(0.14);
  }
  lastPortalAlpha = -1;
  lastShadowPose = null;
  resetRevealsForReplay();
}

replayBtn.addEventListener('click', startSequence);

function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }
function easeOutQuart(x) { return 1 - Math.pow(1 - x, 4); }
function easeOutQuint(x) { return 1 - Math.pow(1 - x, 5); }
function easeInOutCubic(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
function clamp01(x) { return Math.max(0, Math.min(1, x)); }
function lerp(a, b, t) { return a + (b - a) * t; }

const stickyStage = document.querySelector('.sticky-stage');

function getViewportSize() {
  const vw = Math.max(1, (stickyStage && stickyStage.clientWidth) || window.innerWidth);
  const vh = Math.max(1, (stickyStage && stickyStage.clientHeight) || window.innerHeight);
  return { vw, vh };
}

// Responsive framing: guarantees zero horizontal clip on 375px~430px portrait mobile
// AND >= 50-70px breathing room between .hero-copy bottom and open MacBook lid top
function computeResponsiveFraming() {
  const { vw, vh } = getViewportSize();
  const aspect = vw / vh;
  const isPortraitMobile = aspect < 0.85;

  let macScale = 1.0;
  let baseZ = 9.4;

  if (isPortraitMobile) {
    // Dedicated portrait mobile scale & camera distance so MacBook fits cleanly with side margins
    macScale = lerp(0.84, 0.94, clamp01((aspect - 0.42) / 0.43));
    const desiredScreenWidthFill = 0.82; // Leaves ~9% clean margin on left & right even during 3/4 intro
    const requiredFullW = (TARGET_WIDTH * macScale) / desiredScreenWidthFill;
    const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
    baseZ = Math.max(11.4, Math.min(15.6, requiredFullW / (2 * tanHalfFov * aspect)));
  } else if (aspect < 1.05) {
    macScale = 0.96;
    baseZ = 11.4;
  } else if (aspect < 1.32) {
    baseZ = 10.3;
  }

  // Measure actual rendered hero headline bottom to prevent overlap at any viewport height
  const copyRect = heroCopy.getBoundingClientRect();
  const copyBottomRatio = copyRect.height > 0 ? (copyRect.bottom / vh) : 0.22;
  const desiredGapPx = isPortraitMobile
    ? Math.max(48, Math.min(72, vh * 0.075))
    : Math.max(52, Math.min(72, vh * 0.068));
  const minLidTopRatio = copyBottomRatio + desiredGapPx / vh;

  const openCamY = isPortraitMobile ? 0.42 : 0.44;
  const openLookY = isPortraitMobile ? -0.16 : -0.20;
  const approxLidZ = -1.26 * macScale;
  const distToLid = baseZ - approxLidZ;
  const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * distToLid;
  const viewCenterYAtLid = lerp(openCamY, openLookY, distToLid / (baseZ + 0.5));

  // Target NDC Y for the top bezel (top of viewport = +1, bottom = -1)
  const targetTopNDC = Math.min(isPortraitMobile ? 0.24 : 0.32, 1 - 2 * minLidTopRatio);
  const maxLidTopWorldY = viewCenterYAtLid + targetTopNDC * halfH;
  const openLidHeight = 2.12 * macScale;
  const macOpenY = isPortraitMobile
    ? Math.min(-1.26, Math.max(-1.84, maxLidTopWorldY - openLidHeight))
    : Math.min(-1.54, Math.max(-2.00, maxLidTopWorldY - openLidHeight));

  return { baseZ, macOpenY, macScale, openCamY, openLookY };
}

let framing = computeResponsiveFraming();

function handleViewportResize() {
  const { vw, vh } = getViewportSize();
  camera.aspect = vw / vh;
  camera.updateProjectionMatrix();
  renderer.setSize(vw, vh);
  waveUniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 1.5);
  framing = computeResponsiveFraming();
  updateScrollState();
}

window.addEventListener('resize', handleViewportResize);
if (window.visualViewport) {
  window.visualViewport.addEventListener('resize', handleViewportResize);
}

const lightWaveColor = new THREE.Color(0x26262a);
const darkWaveColor = new THREE.Color(0xebebf2);
const projectedCenter = new THREE.Vector3();

// =========================================================================
// 5. MAIN ANIMATION LOOP (60fps)
//    - Snappy 0.88s preloader synced with GLB + 1K HDRI ready state
//    - Automatic MacBook sweep-in & lid opening independent of scroll
//    - 2048x1280 titanium/sapphire portal -> 4K SVG+HTML vector baton-pass
//    - Rapid particle wave fade-out & visible=false for 0% screen bleed-through
// =========================================================================
let lastPortalUpdate = -Infinity;
let lastPortalAlpha = 1;
let lastShadowPose = null;
renderer.shadowMap.autoUpdate = false;
let lastTime = performance.now();
let elapsed = 0;

function animate(now) {
  requestAnimationFrame(animate);
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  elapsed += dt;

  if (introState === 'preloader') {
    const pElapsed = (now - preloaderStartTime) / 1000;
    const assetsDone = (modelReady && hdriReady) || pElapsed >= 6.0;
    const rawProg = clamp01(pElapsed / (PRELOADER_MIN_SEC * 0.92));
    const loadProg = assetsDone ? rawProg : Math.min(0.90, rawProg);
    hexProgress.style.strokeDashoffset = String(HEX_LEN * (1 - easeInOutCubic(loadProg)));

    if (pElapsed >= PRELOADER_MIN_SEC && assetsDone) {
      preloader.classList.add('is-hidden');
      introState = 'entering';
      introStartTime = now;
      framing = computeResponsiveFraming();
      topControls.classList.add('is-visible');
      scrollIndicator.classList.add('is-visible');
      updateScrollState();
    }
  }

  if (!isHeroInView && introState === 'ready') return;

  // Smooth theme blend so MacBook screen background transitions seamlessly with CSS var(--bg)
  themeBlend = lerp(themeBlend, isDark ? 1 : 0, 0.10);

  // Theme-synced wave, shadows & subtle exposure adaptation
  const targetWaveCol = isDark ? darkWaveColor : lightWaveColor;
  waveUniforms.uColor.value.lerp(targetWaveCol, 0.08);
  const targetWaveOpacity = isDark ? 0.86 : 0.72;
  contactShadowMat.opacity = lerp(contactShadowMat.opacity, isDark ? 0.34 : 0.76, 0.08);
  floorShadowMat.opacity = lerp(floorShadowMat.opacity, isDark ? 0.12 : 0.24, 0.08);
  renderer.toneMappingExposure = lerp(renderer.toneMappingExposure, isDark ? 0.88 : 0.95, 0.06);
  waveUniforms.uTime.value = elapsed;

  smoothMouseX = lerp(smoothMouseX, mouseX, 0.075);
  smoothMouseY = lerp(smoothMouseY, mouseY, 0.075);
  targetMouseEnergy = Math.max(0.0, targetMouseEnergy - dt * 1.4);
  smoothMouseEnergy = lerp(smoothMouseEnergy, targetMouseEnergy, 0.10);
  currentHeroP = lerp(currentHeroP, targetHeroP, 0.12);

  // Samsung Unpacked–style 360° cinematic spin + lid unfold intro (~2.25s, independent of scroll):
  // 0.00s -> 1.35s: Closed laptop rises (scale 0.82 -> 1.0) & executes sleek 360° Y-axis spin
  //                 with dynamic X/Z tilt showcasing the gleaming SAMSUNG metallic lid engraving
  // 0.85s -> 2.15s: Spin glides into front center while lid unfolds smoothly to full open,
  //                 AI × EHS portal screen powers on (0 -> 1), and hero headline fades in
  const INTRO_TOTAL_SEC = 2.25;
  let introElapsed = 0;
  if (introState === 'entering') {
    introElapsed = (now - introStartTime) / 1000;
    if (introElapsed >= INTRO_TOTAL_SEC) introState = 'ready';
  } else if (introState === 'ready') {
    introElapsed = INTRO_TOTAL_SEC;
  }

  const spinP = clamp01(introElapsed / 1.35);
  const spinEase = easeOutQuint(spinP);
  const scaleEase = easeOutQuart(spinP);
  const lidShowcaseHold = 1 - easeOutQuart(clamp01((introElapsed - 0.55) / 1.05));
  const autoOpenP = easeInOutCubic(clamp01((introElapsed - 0.85) / 1.30));
  const screenPowerP = easeOutCubic(clamp01((introElapsed - 0.90) / 0.80));
  const screenPortalFadeP = easeOutCubic(clamp01((introElapsed - 0.95) / 1.05));
  const parallaxReadyT = easeOutCubic(clamp01((introElapsed - 1.35) / 0.80));

  // Scroll choreography:
  // 0.04 -> 0.22: Particle wave rapidly fades to 0 & visible=false (zero dots bleed onto screen!)
  // 0.06 -> 0.68: Camera zooms cleanly into laptop display until all 4 bezels leave viewport
  // 0.44 -> 0.56: Pixel-matched baton-pass from 2K Canvas -> 4K Vector SVG + HTML overlay
  // 0.62 -> 0.74: WebGL canvas dissolves seamlessly into pure var(--bg)
  // 0.54 -> 0.92: 4K Vector ring & HTML "AI × EHS" expand smoothly & fade to 0 -> #about
  const zoomP = easeInOutCubic(clamp01((currentHeroP - 0.06) / 0.62));
  const handoffP = easeInOutCubic(clamp01((currentHeroP - 0.44) / 0.12));
  const stageFadeOutP = easeInOutCubic(clamp01((currentHeroP - 0.62) / 0.12));
  const vectorFlyP = easeInOutCubic(clamp01((currentHeroP - 0.54) / 0.38));
  const vectorFadeOutP = easeInOutCubic(clamp01((currentHeroP - 0.72) / 0.20));

  // Screen powers on softly as the lid unfolds, then hands off cleanly to 4K vector during scroll zoom
  if (screenMesh && screenMesh.material && screenMesh.material.color) {
    const screenLum = lerp(0.14, 1.0, screenPowerP);
    screenMesh.material.color.setScalar(screenLum);
  }
  const canvasPortalAlpha = screenPortalFadeP * (1 - handoffP);
  const portalParallaxDamp = 1 - zoomP;
  const portalVisible = canvasPortalAlpha > 0.002;
  const needPortalRedraw = (portalVisible && now - lastPortalUpdate >= 1000 / 20)
    || Math.abs(canvasPortalAlpha - lastPortalAlpha) > 0.04
    || (!portalVisible && lastPortalAlpha > 0.002);
  if (needPortalRedraw && stageFadeOutP < 0.995) {
    lastPortalUpdate = now;
    lastPortalAlpha = canvasPortalAlpha;
    drawPortalScreen(elapsed, smoothMouseX, smoothMouseY, canvasPortalAlpha, portalParallaxDamp);
    screenTexture.needsUpdate = true;
  }

  // Lid stays closed during the 360° spin, unfolds smoothly (0.85s -> 2.15s), and levels to 90° on zoom-in
  if (lidPivot) {
    const targetOpenX = lerp(LID_OPEN_X, LID_ZOOM_VERTICAL_X, zoomP);
    lidPivot.rotation.x = lerp(LID_CLOSED_X, targetOpenX, autoOpenP);
  }

  const parallaxWeight = (1 - zoomP) * parallaxReadyT;
  const spinArcLift = Math.sin(spinP * Math.PI);
  const introScaleMult = lerp(0.82, 1.0, scaleEase);
  const macY = framing.macOpenY + lerp(-0.28, 0, scaleEase) + spinArcLift * 0.16;
  macbookGroup.scale.setScalar(framing.macScale * introScaleMult);
  macbookGroup.position.set(
    smoothMouseX * 0.10 * parallaxWeight,
    macY + smoothMouseY * -0.035 * parallaxWeight,
    0
  );

  // Dynamic Unpacked tilt: tilts forward (~31°) during closed 360° spin so SAMSUNG lid gleams under studio light,
  // banks subtly along Z mid-spin, settles into crisp product angle (0.14 rad), and levels to 0° during zoom-in
  const introTiltX = lerp(0.14, 0.54, lidShowcaseHold);
  const baseTiltX = lerp(introTiltX, 0.0, zoomP);
  const introSpinY = lerp(-Math.PI * 2, 0, spinEase);
  const introRollZ = spinArcLift * -0.14;
  macbookGroup.rotation.set(
    baseTiltX + smoothMouseY * 0.05 * parallaxWeight,
    introSpinY + smoothMouseX * 0.11 * parallaxWeight,
    introRollZ - smoothMouseX * 0.018 * parallaxWeight
  );

  // Rapid early fade-out & complete hide of diagonal particle wave so 0 dots bleed during zoom
  const waveZoomFade = 1 - easeOutCubic(clamp01((currentHeroP - 0.04) / 0.18));
  const desiredWaveOp = targetWaveOpacity * waveZoomFade;
  waveUniforms.uOpacity.value = lerp(waveUniforms.uOpacity.value, desiredWaveOp, 0.28);
  if (desiredWaveOp <= 0.002 && waveUniforms.uOpacity.value <= 0.008) {
    waveUniforms.uOpacity.value = 0;
    particleWave.visible = false;
  } else {
    particleWave.visible = true;
  }

  const baseZ = framing.baseZ;
  if (mouseActive && particleWave.visible) {
    const waveDist = baseZ - particleWave.position.z;
    const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * waveDist;
    const halfW = halfH * camera.aspect;
    const worldMX = smoothMouseX * halfW - particleWave.position.x;
    const worldMY = -smoothMouseY * halfH - particleWave.position.y;
    const invAngle = -particleWave.rotation.z;
    const cA = Math.cos(invAngle);
    const sA = Math.sin(invAngle);
    waveUniforms.uMouse.value.set(
      worldMX * cA - worldMY * sA,
      worldMX * sA + worldMY * cA
    );
    waveUniforms.uMouseEnergy.value = smoothMouseEnergy * waveZoomFade;
  }

  if (particleWave.visible) {
    particleWave.position.x = -smoothMouseX * 0.34 * parallaxWeight;
    particleWave.position.y = 0.12 + smoothMouseY * 0.22 * parallaxWeight;
    particleWave.rotation.x = 0.14 + smoothMouseY * 0.08 * parallaxWeight;
    particleWave.rotation.y = 0.04 + smoothMouseX * 0.09 * parallaxWeight;
  }

  // Compute exact world-space center of the real GLB screen mesh for dead-center portal zoom-in
  macbookGroup.updateMatrixWorld(true);
  if (screenMesh) {
    screenWorldCenter.copy(screenLocalCenter).applyMatrix4(screenMesh.matrixWorld);
  } else {
    screenWorldCenter.set(0, macY + 1.0, -1.0);
  }

  // Camera framing: clean eye-level Apple product perspective, then zooms cleanly past all 4 bezels
  const openCamY = lerp(framing.openCamY + 0.12, framing.openCamY, autoOpenP);
  const openLookY = lerp(framing.openLookY - 0.06, framing.openLookY, autoOpenP);
  const openLookZ = -0.5;

  const tanHalfFov = Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
  const scaledScreenW = scaledScreenBaseW * framing.macScale;
  const scaledScreenH = scaledScreenBaseH * framing.macScale;
  const dVertFill = scaledScreenH / (2 * tanHalfFov);
  const dHorizFill = scaledScreenW / (2 * tanHalfFov * Math.max(0.35, camera.aspect));
  const dBezelCleared = Math.min(dVertFill, dHorizFill);
  const zoomTargetZ = screenWorldCenter.z + dBezelCleared * 0.80;

  const camX = lerp(0, screenWorldCenter.x, zoomP);
  const camY = lerp(openCamY, screenWorldCenter.y, zoomP);
  const camZ = lerp(baseZ, zoomTargetZ, zoomP);

  const lookX = lerp(0, screenWorldCenter.x, zoomP);
  const lookY = lerp(openLookY, screenWorldCenter.y, zoomP);
  const lookZ = lerp(openLookZ, screenWorldCenter.z, zoomP);

  camera.position.set(camX, camY, camZ);
  camera.lookAt(lookX, lookY, lookZ);
  camera.updateMatrixWorld(true);

  // --- 4K VECTOR BATON-PASS OVERLAY (sub-pixel matched to 3D MacBook ring!) ---
  const vectorOpacity = handoffP * (1 - vectorFadeOutP);
  if (portalVectorOverlay && portalVectorStage) {
    if (vectorOpacity > 0.002) {
      const { vw, vh } = getViewportSize();

      // Exact 3D->2D projection of screenWorldCenter + exact pixel radius of the 3D ring
      projectedCenter.copy(screenWorldCenter).project(camera);
      const centerXpx = (projectedCenter.x * 0.5 + 0.5) * vw;
      const centerYpx = (-projectedCenter.y * 0.5 + 0.5) * vh;

      const camDist = Math.max(0.15, camera.position.z - screenWorldCenter.z);
      const visibleH = 2 * camDist * tanHalfFov;
      const ringWorldRadius = scaledScreenH * (CANVAS_RING_RADIUS / portalHeight);
      const projectedRingRadiusPx = (ringWorldRadius / visibleH) * vh;

      // Vector stage base ring radius = 220px -> exact 1:1 handoff scale, then smooth 4K portal expansion
      const matchScale = projectedRingRadiusPx / 220;
      const flyThroughMult = 1 + vectorFlyP * 2.65;
      const finalScale = matchScale * flyThroughMult;

      portalVectorOverlay.style.visibility = 'visible';
      portalVectorOverlay.style.opacity = vectorOpacity.toFixed(4);
      portalVectorStage.style.left = `${centerXpx.toFixed(2)}px`;
      portalVectorStage.style.top = `${centerYpx.toFixed(2)}px`;
      portalVectorStage.style.transform = `translate(-50%, -50%) scale(${finalScale.toFixed(4)})`;

      // Sync continuous rotating metallic highlight clock angle with 2K canvas createConicGradient
      const sweepDeg = ((elapsed * 0.52 - Math.PI * 0.35) * 180) / Math.PI + 189;
      if (pvSweepGroup) {
        pvSweepGroup.setAttribute('transform', `rotate(${sweepDeg.toFixed(2)} 400 400)`);
      }

      // Unified layered parallax inside vector overlay (exact match to canvas, relaxes to 0 on zoom)
      const vpWeight = portalParallaxDamp;
      if (pvLayerOuter) {
        pvLayerOuter.setAttribute('transform', `translate(${(smoothMouseX * 9.4 * vpWeight).toFixed(2)} ${(smoothMouseY * 6.3 * vpWeight).toFixed(2)})`);
      }
      if (pvLayerMain) {
        pvLayerMain.setAttribute('transform', `translate(${(smoothMouseX * 16.3 * vpWeight).toFixed(2)} ${(smoothMouseY * 11.3 * vpWeight).toFixed(2)})`);
      }
      if (pvLayerInner) {
        pvLayerInner.setAttribute('transform', `translate(${(smoothMouseX * 19.5 * vpWeight).toFixed(2)} ${(smoothMouseY * 13.2 * vpWeight).toFixed(2)})`);
      }
      if (portalVectorLabel) {
        portalVectorLabel.style.transform = `translate(calc(-50% + ${(smoothMouseX * 25.8 * vpWeight).toFixed(2)}px), calc(-50% + ${(smoothMouseY * 17.6 * vpWeight).toFixed(2)}px))`;
      }
    } else {
      portalVectorOverlay.style.opacity = '0';
      portalVectorOverlay.style.visibility = 'hidden';
    }
  }

  // Hero headline fades in smoothly as the lid unfolds and AI × EHS portal powers on
  const introCopyFade = easeOutCubic(clamp01((introElapsed - 1.10) / 0.85));
  const zoomCopyFade = 1 - clamp01((currentHeroP - 0.08) / 0.26);
  const copyOpacity = introCopyFade * zoomCopyFade;

  heroCopy.style.opacity = copyOpacity.toFixed(3);
  heroCopy.style.transform = `translate(-50%, ${lerp(16, 0, introCopyFade) - zoomP * 32}px)`;
  heroBottomBar.style.opacity = (introCopyFade * (1 - clamp01((currentHeroP - 0.06) / 0.20))).toFixed(3);

  // Seamless dissolve of 3D WebGL canvas into pure var(--bg) once bezels have cleared
  webglCanvas.style.opacity = (1 - stageFadeOutP).toFixed(3);

  // Skip WebGL render completely once fully dissolved (0% GPU cost while transitioning to #about)
  if (stageFadeOutP < 0.995) {
    // Camera motion and the animated display do not move the shadow casters.
    const lid = lidPivot?.rotation.x ?? 0;
    const rot = macbookGroup.rotation;
    if (modelReady && (!lastShadowPose || Math.abs(lid - lastShadowPose.lid) > 0.02
        || Math.abs(rot.x - lastShadowPose.x) > 0.02 || Math.abs(rot.y - lastShadowPose.y) > 0.02
        || Math.abs(macbookGroup.position.y - lastShadowPose.yPos) > 0.025
        || macbookGroup.scale.x !== lastShadowPose.scale)) {
      renderer.shadowMap.needsUpdate = true;
      lastShadowPose = { lid, x: rot.x, y: rot.y, yPos: macbookGroup.position.y, scale: macbookGroup.scale.x };
    }
    renderer.render(scene, camera);
  }
}

requestAnimationFrame(animate);

// =========================================================================
// 6. DESKTOP-ONLY 3D GLASS/METAL SPHERE CURSOR + 3D CLICK BURST PHYSICS
//    Active strictly on (hover: hover) and (pointer: fine) — touch untouched
// =========================================================================
(function init3DSphereCursor() {
  const desktopQuery = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)');
  const cursorCanvas = document.getElementById('cursor-canvas');
  if (!desktopQuery || !desktopQuery.matches || !cursorCanvas) return;

  const ctx = cursorCanvas.getContext('2d');
  if (!ctx) return;

  document.documentElement.classList.add('has-custom-cursor');

  let cW = window.innerWidth;
  let cH = window.innerHeight;
  let cDpr = Math.min(window.devicePixelRatio || 1, 1.5);
  let cursorDirty = true;

  function resizeCursorCanvas() {
    cW = window.innerWidth;
    cH = window.innerHeight;
    cDpr = Math.min(window.devicePixelRatio || 1, 1.5);
    cursorCanvas.width = Math.floor(cW * cDpr);
    cursorCanvas.height = Math.floor(cH * cDpr);
    cursorDirty = true;
  }
  resizeCursorCanvas();
  window.addEventListener('resize', resizeCursorCanvas);

  // Cursor kinematics & tactile spring state
  let targetX = cW * 0.5;
  let targetY = cH * 0.5;
  let curX = targetX;
  let curY = targetY;
  let visible = false;
  let cursorAlpha = 0;

  let isHovering = false;
  let hoverT = 0;

  let clickScale = 1.0;
  let clickVel = 0.0;
  let isPressed = false;

  let smoothStretch = 0;
  let moveAngle = 0;
  let darkBlend = isDark ? 1 : 0;

  const burstParticles = [];
  const shockwaves = [];

  const INTERACTIVE_SELECTOR = 'a, button, .project-card, .hl-peek-card, .hl-btn-primary, .hl-btn-secondary, .hl-dot-btn, .hl-play-btn, #iphone-webgl-canvas.is-phone-hit, .icon-btn, .modal-close, .btn-primary, .btn-secondary, [role="button"], input, textarea, select, label';

  function checkHoverTarget(el) {
    return Boolean(el && el.closest && el.closest(INTERACTIVE_SELECTOR));
  }

  window.addEventListener('mousemove', (e) => {
    if (!visible) {
      curX = e.clientX;
      curY = e.clientY;
      visible = true;
    }
    targetX = e.clientX;
    targetY = e.clientY;
    isHovering = checkHoverTarget(e.target);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    visible = false;
    isHovering = false;
    isPressed = false;
  });

  document.addEventListener('mouseenter', (e) => {
    curX = e.clientX;
    curY = e.clientY;
    targetX = e.clientX;
    targetY = e.clientY;
    visible = true;
  });

  window.addEventListener('mousedown', (e) => {
    if (e.button !== 0) return;
    isPressed = true;
    // Compress sphere immediately, then let damped spring bounce it back
    clickScale = 0.72;
    clickVel = 0.06;

    const bx = e.clientX;
    const by = e.clientY;

    // 1) Spawn 10-14 mini 3D metallic/glass spheres radiating 360° with Z-axis perspective
    const count = 11 + Math.floor(Math.random() * 4); // 11..14
    for (let i = 0; i < count; i++) {
      const baseAngle = (Math.PI * 2 * i) / count;
      const angle = baseAngle + (Math.random() - 0.5) * 0.42;
      const speed = 2.6 + Math.random() * 4.8;
      // Positive vz flies toward viewer (grows), negative vz recedes (shrinks)
      const vz = (Math.random() - 0.42) * 5.6;
      burstParticles.push({
        x: bx,
        y: by,
        z: 0,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (0.4 + Math.random() * 0.9),
        vz,
        baseR: 2.5 + Math.random() * 4.1,
        age: 0,
        maxAge: 0.50 + Math.random() * 0.28,
        tintShift: Math.random() // subtle hue/brightness variation per bead
      });
    }
    if (burstParticles.length > 64) {
      burstParticles.splice(0, burstParticles.length - 64);
    }

    // 2) Spawn expanding 3D specular shockwave ring at click point
    shockwaves.push({
      x: bx,
      y: by,
      age: 0,
      maxAge: 0.46,
      startR: isHovering ? 18 : 11,
      endR: isHovering ? 74 : 58
    });
  }, { passive: true });

  window.addEventListener('mouseup', () => {
    if (!isPressed) return;
    isPressed = false;
    // Add lively upward spring kick on release
    clickVel += 0.14;
  }, { passive: true });

  // Reusable high-craft 3D glass/metallic sphere renderer
  function draw3DSphere(x, y, radius, alpha, db, stretch = 0, angle = 0, tintShift = 0.5) {
    if (radius <= 0.35 || alpha <= 0.005) return;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);

    // 1) Floating soft drop shadow beneath sphere (unaligned with stretch for natural floor shadow)
    const shOffX = radius * 0.24;
    const shOffY = radius * 0.44;
    const shR = radius * 1.16;
    const shGrad = ctx.createRadialGradient(shOffX, shOffY, radius * 0.1, shOffX, shOffY, shR);
    shGrad.addColorStop(0, mixRgba([10, 22, 42], [0, 0, 0], db, 0.28, 0.56));
    shGrad.addColorStop(0.55, mixRgba([10, 22, 42], [0, 0, 0], db, 0.10, 0.22));
    shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.arc(shOffX, shOffY, shR, 0, Math.PI * 2);
    ctx.fill();

    // Apply subtle velocity-aligned elastic squash & stretch
    if (stretch > 0.002) {
      ctx.rotate(angle);
      ctx.scale(1 + stretch, 1 / (1 + stretch * 0.85));
      ctx.rotate(-angle);
    }

    // 2) Spherical 3D metallic/glass body shading (off-center studio key light top-left)
    const lx = -radius * 0.34;
    const ly = -radius * 0.36;
    const bodyGrad = ctx.createRadialGradient(lx, ly, radius * 0.06, 0, 0, radius);

    // Subtle per-bead variation so burst spheres sparkle like mixed navy/silver marbles
    const lightMid = tintShift > 0.68 ? [118, 152, 198] : [54, 92, 146];
    const lightCore = tintShift > 0.68 ? [34, 58, 96] : [15, 31, 56];
    const lightDeep = [6, 15, 30];

    const darkMid = tintShift > 0.68 ? [240, 246, 255] : [188, 214, 246];
    const darkCore = tintShift > 0.68 ? [168, 200, 238] : [114, 156, 212];
    const darkDeep = [42, 64, 98];

    bodyGrad.addColorStop(0.00, mixRgb([238, 245, 255], [255, 255, 255], db));
    bodyGrad.addColorStop(0.24, mixRgb(lightMid, darkMid, db));
    bodyGrad.addColorStop(0.62, mixRgb(lightCore, darkCore, db));
    bodyGrad.addColorStop(0.88, mixRgb(lightDeep, darkDeep, db));
    // Bottom-right bounced studio rim light
    bodyGrad.addColorStop(1.00, mixRgb([68, 108, 162], [198, 222, 252], db));

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();

    // 3) Crisp bottom-right rim reflection arc inside sphere
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.94, 0, Math.PI * 2);
    ctx.clip();
    const rimGrad = ctx.createRadialGradient(
      radius * 0.45, radius * 0.48, radius * 0.05,
      radius * 0.45, radius * 0.48, radius * 0.72
    );
    rimGrad.addColorStop(0, mixRgba([164, 204, 252], [255, 255, 255], db, 0.42, 0.55));
    rimGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = rimGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 4) Glossy studio softbox specular highlight at top-left
    ctx.save();
    ctx.translate(-radius * 0.34, -radius * 0.36);
    ctx.rotate(-Math.PI * 0.24);
    const specGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.36);
    specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    specGrad.addColorStop(0.55, 'rgba(255, 255, 255, 0.42)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.scale(1.18, 0.72);
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5) Micro glass edge stroke for crisp separation on any light/dark card
    ctx.strokeStyle = mixRgba([255, 255, 255], [255, 255, 255], db, 0.28, 0.44);
    ctx.lineWidth = Math.max(0.7, radius * 0.07);
    ctx.beginPath();
    ctx.arc(0, 0, radius - ctx.lineWidth * 0.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  let prevCursorTime = performance.now();

  function renderCursorFrame(now) {
    requestAnimationFrame(renderCursorFrame);
    const dt = Math.min(0.05, (now - prevCursorTime) / 1000);
    prevCursorTime = now;
    const dtScale = dt * 60;

    // Smooth theme sync (Light <-> Dark)
    darkBlend = lerp(darkBlend, isDark ? 1 : 0, Math.min(1, 0.12 * dtScale));
    cursorAlpha = lerp(cursorAlpha, visible ? 1 : 0, Math.min(1, 0.18 * dtScale));
    hoverT = lerp(hoverT, isHovering ? 1 : 0, Math.min(1, 0.18 * dtScale));

    // Inertial tracking (lerp) + velocity elastic deformation
    const followLerp = Math.min(1, 0.24 * dtScale);
    const dx = targetX - curX;
    const dy = targetY - curY;
    const speed = Math.hypot(dx, dy);
    const targetDark = isDark ? 1 : 0;
    const targetAlpha = visible ? 1 : 0;
    const targetHover = isHovering ? 1 : 0;
    const restScale = isPressed ? 0.76 : 1.0;

    // Idle sleep: skip full-screen canvas clear/redraw when mouse & animations are completely at rest!
    const isIdle =
      !cursorDirty &&
      speed < 0.08 &&
      smoothStretch < 0.002 &&
      Math.abs(clickScale - restScale) < 0.002 &&
      Math.abs(clickVel) < 0.002 &&
      Math.abs(hoverT - targetHover) < 0.004 &&
      Math.abs(cursorAlpha - targetAlpha) < 0.004 &&
      Math.abs(darkBlend - targetDark) < 0.004 &&
      burstParticles.length === 0 &&
      shockwaves.length === 0;

    if (isIdle) return;
    cursorDirty = false;

    curX += dx * followLerp;
    curY += dy * followLerp;

    if (speed > 0.35) {
      moveAngle = Math.atan2(dy, dx);
    }
    const targetStretch = Math.min(0.22, speed * 0.0044);
    smoothStretch = lerp(smoothStretch, targetStretch, Math.min(1, 0.26 * dtScale));

    // Damped spring physics for juicy click squash-and-bounce
    const springK = 0.28;
    const damping = 0.72;
    clickVel += (restScale - clickScale) * springK * dtScale;
    clickVel *= Math.pow(damping, dtScale);
    clickScale += clickVel * dtScale;
    clickScale = Math.max(0.55, Math.min(1.38, clickScale));

    ctx.setTransform(cDpr, 0, 0, cDpr, 0, 0);
    ctx.clearRect(0, 0, cW, cH);

    // 1) Draw & update shockwave light rings
    for (let i = shockwaves.length - 1; i >= 0; i--) {
      const sw = shockwaves[i];
      sw.age += dt;
      const p = sw.age / sw.maxAge;
      if (p >= 1) {
        shockwaves.splice(i, 1);
        continue;
      }
      const ease = 1 - Math.pow(1 - p, 3);
      const r = lerp(sw.startR, sw.endR, ease);
      const alpha = (1 - p) * (1 - p) * 0.85;

      ctx.save();
      ctx.globalAlpha = alpha;
      const ringGrad = ctx.createLinearGradient(sw.x - r, sw.y - r, sw.x + r, sw.y + r);
      ringGrad.addColorStop(0, mixRgba([255, 255, 255], [255, 255, 255], darkBlend, 0.95, 1.0));
      ringGrad.addColorStop(0.5, mixRgba([45, 84, 142], [140, 180, 232], darkBlend, 0.78, 0.90));
      ringGrad.addColorStop(1, mixRgba([15, 31, 56], [232, 238, 248], darkBlend, 0.55, 0.72));

      ctx.strokeStyle = ringGrad;
      ctx.lineWidth = lerp(2.6, 0.6, ease);
      ctx.shadowColor = mixRgba([54, 96, 152], [140, 180, 232], darkBlend, 0.35, 0.65);
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(sw.x, sw.y, r, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // 2) Update & depth-sort 3D burst mini-spheres (Z-perspective + subtle gravity)
    const focal = 190;
    for (let i = burstParticles.length - 1; i >= 0; i--) {
      const p = burstParticles[i];
      p.age += dt;
      if (p.age >= p.maxAge) {
        burstParticles.splice(i, 1);
        continue;
      }
      const drag = Math.pow(0.945, dtScale);
      p.vx *= drag;
      p.vy = p.vy * drag + 0.13 * dtScale; // subtle gravity
      p.vz *= Math.pow(0.95, dtScale);

      p.x += p.vx * dtScale;
      p.y += p.vy * dtScale;
      p.z += p.vz * dtScale;
    }

    if (burstParticles.length > 0) {
      burstParticles.sort((a, b) => a.z - b.z);
      for (let i = 0; i < burstParticles.length; i++) {
        const p = burstParticles[i];
        const lifeP = p.age / p.maxAge;
        const persp = clamp01((focal / Math.max(55, focal - p.z)) / 2.2) * 2.2;
        const r = Math.max(0.8, p.baseR * persp * (1 - lifeP * 0.45));
        const alpha = Math.pow(1 - lifeP, 1.45);
        draw3DSphere(p.x, p.y, r, alpha, darkBlend, 0, 0, p.tintShift);
      }
    }

    // 3) Draw main 3D cursor sphere + interactive hover frosted-glass halo ring
    if (cursorAlpha > 0.005) {
      const baseR = lerp(10.0, 14.5, hoverT) * clickScale;

      // Translucent glass halo ring smoothly wrapping sphere on hover
      if (hoverT > 0.01) {
        const haloR = lerp(baseR + 3, 25.5 * clickScale, hoverT);
        ctx.save();
        ctx.globalAlpha = cursorAlpha * hoverT * 0.92;

        // Soft ambient glass fill
        const fillGrad = ctx.createRadialGradient(curX, curY, baseR * 0.9, curX, curY, haloR);
        fillGrad.addColorStop(0, mixRgba([54, 96, 152], [140, 180, 232], darkBlend, 0.04, 0.08));
        fillGrad.addColorStop(1, mixRgba([54, 96, 152], [140, 180, 232], darkBlend, 0.14, 0.22));
        ctx.fillStyle = fillGrad;
        ctx.beginPath();
        ctx.arc(curX, curY, haloR, 0, Math.PI * 2);
        ctx.fill();

        // Crisp translucent glass rim
        const rimG = ctx.createLinearGradient(curX - haloR, curY - haloR, curX + haloR, curY + haloR);
        rimG.addColorStop(0, mixRgba([255, 255, 255], [255, 255, 255], darkBlend, 0.85, 0.92));
        rimG.addColorStop(0.45, mixRgba([29, 53, 87], [140, 180, 232], darkBlend, 0.42, 0.65));
        rimG.addColorStop(1, mixRgba([15, 31, 56], [232, 238, 248], darkBlend, 0.28, 0.45));
        ctx.strokeStyle = rimG;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.arc(curX, curY, haloR, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      draw3DSphere(curX, curY, baseR, cursorAlpha, darkBlend, smoothStretch, moveAngle, 0.25);
    }
  }

  requestAnimationFrame(renderCursorFrame);
})();

// =========================================================================
// 7. SECTION 03: APPLE HIGHLIGHTS CAROUSEL + 3D IPHONE (iphone17.glb) STAGE
//    - Auto-loads /screens/<id>.jpg with crisp bespoke 19.5:9 UI fallback
//    - Planar UV normalization & DoubleSide fix for iphone17.glb Display mesh
//    - 360° showcase flourish spin on slide change + mouse 3D tilt + raycast click
//    - Frosted-glass progress pill, Play/Pause, peeking side cards & mobile swipe
// =========================================================================
function initAppleHighlightsShowcase() {
  const projectsSection = document.getElementById('projects');
  const phoneCanvas = document.getElementById('iphone-webgl-canvas');
  const phoneStage = document.getElementById('hlPhoneStage');
  const mainCard = document.getElementById('hlMainCard');
  const ambientGlow = document.getElementById('hlAmbientGlow');
  const copyBlock = document.getElementById('hlCopyBlock');
  const hlKicker = document.getElementById('hlKicker');
  const hlStatus = document.getElementById('hlStatus');
  const hlTitle = document.getElementById('hlTitle');
  const hlSummary = document.getElementById('hlSummary');
  const hlLiveDemoBtn = document.getElementById('hlLiveDemoBtn');
  const hlDetailBtn = document.getElementById('hlDetailBtn');
  const prevPeekBtn = document.getElementById('hlPrevPeek');
  const nextPeekBtn = document.getElementById('hlNextPeek');
  const prevGlow = document.getElementById('hlPrevGlow');
  const nextGlow = document.getElementById('hlNextGlow');
  const prevLabel = document.getElementById('hlPrevLabel');
  const nextLabel = document.getElementById('hlNextLabel');
  const dotsPill = document.getElementById('hlDotsPill');
  const playPauseBtn = document.getElementById('hlPlayPauseBtn');
  const iconPause = document.getElementById('hlIconPause');
  const iconPlay = document.getElementById('hlIconPlay');

  if (!projectsSection || !phoneCanvas || !mainCard) return;

  // Per-app visual themes & bespoke mobile dashboard KPI cards for fallback screen UI
  const APP_VISUALS = {
    'health-hub': {
      glowA: 'rgba(34, 96, 196, 0.48)',
      glowB: 'rgba(15, 34, 68, 0.22)',
      peekBg: 'radial-gradient(circle at 50% 50%, rgba(38, 102, 206, 0.55), transparent 72%)',
      gradTop: '#0d1e38',
      gradMid: '#183760',
      gradBot: '#09111e',
      accent: '#60a5fa',
      badge: 'SMART EHS PLATFORM',
      metrics: [
        { label: 'MSDS 규제 자동분류', value: '산안법·화관법 AI', pct: 0.94 },
        { label: '기상청 온열질환 API', value: '실시간 체감온도', pct: 0.86 },
        { label: '페이퍼리스 전환율', value: '100% 디지털화', pct: 1.0 }
      ]
    },
    'local-ventilation': {
      glowA: 'rgba(26, 146, 162, 0.44)',
      glowB: 'rgba(14, 48, 56, 0.22)',
      peekBg: 'radial-gradient(circle at 50% 50%, rgba(34, 160, 176, 0.52), transparent 72%)',
      gradTop: '#0e2329',
      gradMid: '#1a424d',
      gradBot: '#081317',
      accent: '#2dd4bf',
      badge: 'VENTILATION ENGINE',
      metrics: [
        { label: '후드 유형별 환기량', value: '제어풍속 자동산출', pct: 0.92 },
        { label: '계산 근거 투명성', value: '단계별 공식 표시', pct: 0.96 },
        { label: '현장 모바일 최적화', value: '즉시 성능 검증', pct: 0.90 }
      ]
    },
    'kiha-safety': {
      glowA: 'rgba(72, 108, 178, 0.44)',
      glowB: 'rgba(24, 30, 50, 0.24)',
      peekBg: 'radial-gradient(circle at 50% 50%, rgba(84, 120, 192, 0.52), transparent 72%)',
      gradTop: '#161b2c',
      gradMid: '#283354',
      gradBot: '#0c0f19',
      accent: '#93c5fd',
      badge: 'CONFINED SPACE PTW',
      metrics: [
        { label: '산소·유해가스 농도', value: '적정공기 기준 체크', pct: 0.98 },
        { label: '필수 안전조치 검증', value: '환기팬·호흡기·감시인', pct: 0.95 },
        { label: '질식재해 선제 통제', value: '현장 PTW 디지털화', pct: 0.91 }
      ]
    },
    'sif-master': {
      glowA: 'rgba(110, 74, 196, 0.46)',
      glowB: 'rgba(32, 22, 58, 0.24)',
      peekBg: 'radial-gradient(circle at 50% 50%, rgba(126, 88, 214, 0.54), transparent 72%)',
      gradTop: '#19142b',
      gradMid: '#312554',
      gradBot: '#0d0a17',
      accent: '#c4b5fd',
      badge: 'RISK ASSESSMENT PWA',
      metrics: [
        { label: '고위험요인(SIF) 평가', value: '현장 동선 기반 UI', pct: 0.93 },
        { label: '부서 실제 실무 도입', value: '정식 업무 도구 채택', pct: 1.0 },
        { label: '모바일 홈 설치', value: '오프라인 친화 PWA', pct: 0.89 }
      ]
    }
  };

  // --- 1) High-Res 19.5:9 Mobile Screen Texture Factory (Screenshot + Fallback) ---
  function createFallbackAppTexture(proj) {
    const c = document.createElement('canvas');
    c.width = 780;
    c.height = 1688;
    const ctx = c.getContext('2d');
    const vis = APP_VISUALS[proj.id] || APP_VISUALS['health-hub'];

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 0, c.height);
    bg.addColorStop(0, vis.gradTop);
    bg.addColorStop(0.45, vis.gradMid);
    bg.addColorStop(1, vis.gradBot);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);

    // Subtle top ambient light orb
    const orb = ctx.createRadialGradient(c.width * 0.5, 310, 20, c.width * 0.5, 310, 440);
    orb.addColorStop(0, vis.glowA);
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.fillRect(0, 0, c.width, 820);

    const fontStack = "'Pretendard', -apple-system, BlinkMacSystemFont, 'SF Pro Display', sans-serif";

    // Galaxy S25 Ultra status bar + sleek center punch-hole camera
    ctx.fillStyle = '#040507';
    ctx.beginPath();
    ctx.arc(c.width / 2, 58, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.14)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    ctx.font = `600 28px ${fontStack}`;
    ctx.textAlign = 'left';
    ctx.fillText('9:41', 64, 72);

    ctx.textAlign = 'right';
    ctx.fillStyle = 'rgba(255,255,255,0.82)';
    ctx.font = `600 24px ${fontStack}`;
    ctx.fillText('5G  100%', c.width - 58, 71);

    // Category pill
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath();
    ctx.roundRect(54, 160, 320, 48, 24);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.20)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = vis.accent;
    ctx.beginPath();
    ctx.arc(82, 184, 7, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#f4f8ff';
    ctx.font = `600 20px ${fontStack}`;
    ctx.fillText(vis.badge, 102, 191);

    // Brand Title
    ctx.fillStyle = '#ffffff';
    ctx.font = `700 66px ${fontStack}`;
    ctx.fillText(proj.brand, 54, 294);

    // Domain line
    ctx.fillStyle = 'rgba(226, 236, 252, 0.68)';
    ctx.font = `500 24px ui-monospace, SFMono-Regular, Menlo, monospace`;
    ctx.fillText(proj.domain, 56, 344);

    // Subtitle card
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.beginPath();
    ctx.roundRect(54, 396, c.width - 108, 178, 30);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = vis.accent;
    ctx.font = `600 22px ${fontStack}`;
    ctx.fillText(proj.status.toUpperCase(), 86, 444);

    // Wrap Korean title cleanly inside card
    ctx.fillStyle = '#f5f8ff';
    ctx.font = `600 32px ${fontStack}`;
    const words = proj.title.split(' ');
    let line = '';
    let ly = 496;
    for (let i = 0; i < words.length; i++) {
      const test = line ? `${line} ${words[i]}` : words[i];
      if (ctx.measureText(test).width > c.width - 172 && line) {
        ctx.fillText(line, 86, ly);
        line = words[i];
        ly += 44;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, 86, ly);

    // 3 Glass Dashboard Metric Cards
    let cardY = 618;
    vis.metrics.forEach((m) => {
      ctx.fillStyle = 'rgba(10, 14, 24, 0.48)';
      ctx.beginPath();
      ctx.roundRect(54, cardY, c.width - 108, 214, 30);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.12)';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      ctx.fillStyle = 'rgba(220, 232, 248, 0.70)';
      ctx.font = `500 25px ${fontStack}`;
      ctx.fillText(m.label, 88, cardY + 58);

      ctx.fillStyle = '#ffffff';
      ctx.font = `700 40px ${fontStack}`;
      ctx.fillText(m.value, 88, cardY + 118);

      // Progress track
      const barX = 88;
      const barW = c.width - 176;
      const barY = cardY + 156;
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW, 14, 7);
      ctx.fill();

      const barG = ctx.createLinearGradient(barX, 0, barX + barW * m.pct, 0);
      barG.addColorStop(0, vis.accent);
      barG.addColorStop(1, '#ffffff');
      ctx.fillStyle = barG;
      ctx.beginPath();
      ctx.roundRect(barX, barY, barW * m.pct, 14, 7);
      ctx.fill();

      cardY += 242;
    });

    // Stack pills strip
    let px = 54;
    const py = 1368;
    ctx.font = `600 22px ${fontStack}`;
    proj.stack.slice(0, 3).forEach((tag) => {
      const tw = ctx.measureText(tag).width + 44;
      if (px + tw > c.width - 54) return;
      ctx.fillStyle = 'rgba(255,255,255,0.10)';
      ctx.beginPath();
      ctx.roundRect(px, py, tw, 52, 26);
      ctx.fill();
      ctx.fillStyle = 'rgba(244,248,255,0.88)';
      ctx.fillText(tag, px + 22, py + 34);
      px += tw + 14;
    });

    // Bottom Live Demo button cue inside screen
    ctx.fillStyle = '#f6f8fc';
    ctx.beginPath();
    ctx.roundRect(54, 1474, c.width - 108, 102, 51);
    ctx.fill();

    ctx.fillStyle = '#0d1118';
    ctx.font = `700 32px ${fontStack}`;
    ctx.textAlign = 'center';
    ctx.fillText('Live Demo 실행하기 ↗', c.width / 2, 1536);

    // Home indicator bar
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.beginPath();
    ctx.roundRect(c.width / 2 - 125, c.height - 34, 250, 10, 5);
    ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    return tex;
  }

  // Wrap any real screenshot (/screens/<id>.jpg) with top-aligned aspect-preserving cover crop
  function createCoveredScreenshotTexture(img, maxAniso) {
    const targetW = 1024;
    const targetH = 2216; // exact 19.5:9 iPhone 17 Pro display ratio
    const c = document.createElement('canvas');
    c.width = targetW;
    c.height = targetH;
    const ctx = c.getContext('2d');

    const imgRatio = img.naturalWidth / Math.max(1, img.naturalHeight);
    const targetRatio = targetW / targetH;
    let sx = 0, sy = 0, sw = img.naturalWidth, sh = img.naturalHeight;

    if (imgRatio > targetRatio) {
      sw = img.naturalHeight * targetRatio;
      sx = (img.naturalWidth - sw) * 0.5;
    } else {
      sh = img.naturalWidth / targetRatio;
      sy = 0; // top-aligned so app header stays visible
    }

    ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);

    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = true;
    tex.minFilter = THREE.LinearMipmapLinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = true;
    tex.anisotropy = maxAniso;
    return tex;
  }

  // --- 2) Dedicated Three.js 3D iPhone Stage ---
  const phoneRenderer = new THREE.WebGLRenderer({
    canvas: phoneCanvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance'
  });
  phoneRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  phoneRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  phoneRenderer.toneMappingExposure = 1.02;
  phoneRenderer.outputColorSpace = THREE.SRGBColorSpace;
  phoneRenderer.shadowMap.enabled = true;
  phoneRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const maxPhoneAniso = phoneRenderer.capabilities.getMaxAnisotropy();
  const phoneScene = new THREE.Scene();

  const phoneCamera = new THREE.PerspectiveCamera(30, 1, 0.1, 40);
  phoneCamera.position.set(0, 0.04, 7.2);

  function resizePhoneRenderer() {
    const w = Math.max(1, phoneStage.clientWidth);
    const h = Math.max(1, phoneStage.clientHeight);
    phoneCamera.aspect = w / h;
    phoneCamera.updateProjectionMatrix();
    phoneRenderer.setSize(w, h, false);
    // Keep iPhone generously framed on both desktop and 375px mobile
    phoneCamera.position.z = w < 440 ? 7.6 : 7.0;
  }
  resizePhoneRenderer();
  window.addEventListener('resize', resizePhoneRenderer);

  // Studio HDRI reflections for Desert Titanium frame & cover glass
  const phonePmrem = new THREE.PMREMGenerator(phoneRenderer);
  phonePmrem.compileEquirectangularShader();
  new RGBELoader().load(
    '/studio.hdr',
    (hdrTex) => {
      hdrTex.mapping = THREE.EquirectangularReflectionMapping;
      const envRT = phonePmrem.fromEquirectangular(hdrTex);
      phoneScene.environment = envRT.texture;
      phoneScene.environmentIntensity = 1.05;
      hdrTex.dispose();
      phonePmrem.dispose();
    },
    undefined,
    () => phonePmrem.dispose()
  );

  // Studio lighting tailored for dark Apple showcase backdrop
  const pHemi = new THREE.HemisphereLight(0xf6f9ff, 0x242a36, 0.72);
  phoneScene.add(pHemi);

  const pKey = new THREE.DirectionalLight(0xffffff, 1.85);
  pKey.position.set(-3.2, 5.2, 5.8);
  phoneScene.add(pKey);

  const pRimLeft = new THREE.DirectionalLight(0xa8ccff, 1.15);
  pRimLeft.position.set(-5.2, 2.0, -3.5);
  phoneScene.add(pRimLeft);

  const pRimRight = new THREE.DirectionalLight(0xffdfc2, 0.95);
  pRimRight.position.set(5.4, 2.4, -2.8);
  phoneScene.add(pRimRight);

  // Build fallback textures immediately + probe /screens/<id>.jpg (with .png fallback) for automatic drop-in
  const screenTextures = {};
  PROJECTS.forEach((proj) => {
    const fallbackTex = createFallbackAppTexture(proj);
    fallbackTex.anisotropy = maxPhoneAniso;
    screenTextures[proj.id] = fallbackTex;

    const loadScreenImage = (ext, fallbackExt) => {
      const probe = new Image();
      probe.crossOrigin = 'anonymous';
      probe.onload = () => {
        if (probe.naturalWidth > 0 && probe.naturalHeight > 0) {
          const realTex = createCoveredScreenshotTexture(probe, maxPhoneAniso);
          screenTextures[proj.id] = realTex;
          if (phoneScreenMesh && PROJECTS[activeIndex].id === proj.id) {
            phoneScreenMesh.material.map = realTex;
            phoneScreenMesh.material.needsUpdate = true;
          }
        }
      };
      probe.onerror = () => {
        if (fallbackExt) loadScreenImage(fallbackExt, null);
      };
      probe.src = `/screens/${proj.id}.${ext}`;
    };
    loadScreenImage('jpg', 'png');
  });

  const phoneRoot = new THREE.Group();
  phoneScene.add(phoneRoot);

  // Subtle floating radial shadow under the 3D iPhone
  const phoneShadowCanvas = document.createElement('canvas');
  phoneShadowCanvas.width = 256;
  phoneShadowCanvas.height = 256;
  const psCtx = phoneShadowCanvas.getContext('2d');
  const psGrad = psCtx.createRadialGradient(128, 128, 12, 128, 128, 122);
  psGrad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  psGrad.addColorStop(0.55, 'rgba(0, 0, 0, 0.22)');
  psGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  psCtx.fillStyle = psGrad;
  psCtx.fillRect(0, 0, 256, 256);

  const phoneShadowPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(2.5, 1.3),
    new THREE.MeshBasicMaterial({
      map: new THREE.CanvasTexture(phoneShadowCanvas),
      transparent: true,
      depthWrite: false,
      opacity: 0.72
    })
  );
  phoneShadowPlane.rotation.x = -Math.PI / 2;
  phoneShadowPlane.position.set(0, -1.86, 0);
  phoneScene.add(phoneShadowPlane);

  let phoneScreenMesh = null;
  let phoneLoaded = false;

  const phoneLoader = new GLTFLoader();
  phoneLoader.setDRACOLoader(dracoLoader);

  function mountGalaxyModel(gltf) {
    const model = gltf.scene;
    model.updateMatrixWorld(true);

    // 1) Identify Galaxy S25 Ultra display screen ('Object_19' / mat 'display') & polish Titanium PBR
    model.traverse((obj) => {
      if (!obj.isMesh || !obj.material) return;
      const mat = obj.material;
      const matName = (mat.name || '').toLowerCase();
      const parentName = obj.parent && obj.parent.name ? obj.parent.name.toLowerCase() : '';

      obj.geometry.computeBoundingBox();
      const bb = obj.geometry.boundingBox;

      if (matName === 'display') {
        phoneScreenMesh = obj;

        // Recompute exact planar normalized UVs (0..1, 0..1) in local (Z, Y) plane:
        // In galaxy.glb local space, +Z maps to world -X (Left), -Z maps to world +X (Right), +Y maps to world +Y (Top)
        if (bb) {
          const pos = obj.geometry.attributes.position;
          const uvs = new Float32Array(pos.count * 2);
          const spanZ = Math.max(1e-6, bb.max.z - bb.min.z);
          const spanY = Math.max(1e-6, bb.max.y - bb.min.y);
          for (let i = 0; i < pos.count; i++) {
            uvs[i * 2] = (bb.max.z - pos.getZ(i)) / spanZ;
            uvs[i * 2 + 1] = (pos.getY(i) - bb.min.y) / spanY;
          }
          obj.geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
          obj.geometry.attributes.uv.needsUpdate = true;
        }

        // Nudge outward along local +X (world +Z) + polygonOffset to eliminate z-fighting against black bezel
        obj.position.x += 0.0010;
        obj.material = new THREE.MeshBasicMaterial({
          map: screenTextures[PROJECTS[activeIndex].id],
          side: THREE.DoubleSide,
          toneMapped: false,
          polygonOffset: true,
          polygonOffsetFactor: -1,
          polygonOffsetUnits: -1
        });
      } else if (matName === 'camera_matt_inside' && parentName.includes('front glass')) {
        // Keep iconic Galaxy S25 Ultra center punch-hole selfie camera crisp in front of display
        obj.position.x += 0.0016;
      } else if (matName === 'frame') {
        // Brushed Titanium frame catching studio HDRI highlights
        mat.metalness = 0.88;
        mat.roughness = 0.28;
        mat.envMapIntensity = 1.32;
        mat.needsUpdate = true;
      } else if (matName === 'back_glass') {
        // Matte satin Corning Gorilla Armor back glass
        mat.metalness = 0.10;
        mat.roughness = 0.26;
        mat.envMapIntensity = 1.12;
        mat.needsUpdate = true;
      } else if (matName === 'samsung_logo') {
        mat.metalness = 0.72;
        mat.roughness = 0.18;
        mat.envMapIntensity = 1.25;
        mat.needsUpdate = true;
      } else if (matName.includes('camera_ring') || matName === 'camera_base') {
        // Iconic ridged S25 Ultra metallic camera rings
        mat.metalness = 0.88;
        mat.roughness = 0.20;
        mat.envMapIntensity = 1.38;
        mat.needsUpdate = true;
      } else if (matName === 'screen') {
        // Glossy ultra-slim obsidian bezel
        mat.metalness = 0.10;
        mat.roughness = 0.08;
        mat.envMapIntensity = 0.95;
        mat.needsUpdate = true;
      } else if (mat.envMapIntensity !== undefined) {
        mat.envMapIntensity = 1.15;
        mat.needsUpdate = true;
      }
    });

    // 2) Counter-rotate baked ~15.3° backward Sketchfab tilt so Galaxy S25 Ultra stands dead-upright facing +Z
    const phoneAlign = new THREE.Group();
    phoneAlign.add(model);
    model.updateMatrixWorld(true);

    const worldDispNormal = new THREE.Vector3(1, 0, 0);
    if (phoneScreenMesh) {
      const normalMat = new THREE.Matrix3().getNormalMatrix(phoneScreenMesh.matrixWorld);
      worldDispNormal.applyMatrix3(normalMat).normalize();
    } else {
      worldDispNormal.set(-0.00088, 0.26398, 0.96453).normalize();
    }
    phoneAlign.rotation.x = Math.atan2(worldDispNormal.y, worldDispNormal.z);
    phoneAlign.rotation.y = -Math.atan2(worldDispNormal.x, Math.hypot(worldDispNormal.y, worldDispNormal.z));
    phoneAlign.updateMatrixWorld(true);

    // 3) Normalize scale & center cleanly inside phoneRoot
    const box = new THREE.Box3().setFromObject(phoneAlign);
    const size = new THREE.Vector3();
    const center = new THREE.Vector3();
    box.getSize(size);
    box.getCenter(center);

    const targetHeight = 3.22;
    const scale = targetHeight / Math.max(0.001, size.y);
    phoneAlign.scale.setScalar(scale);
    phoneAlign.position.set(
      -center.x * scale,
      -center.y * scale,
      -center.z * scale
    );

    phoneRoot.add(phoneAlign);
    phoneLoaded = true;

    console.info('[Galaxy S25 Ultra GLB Loaded]', {
      screenMesh: phoneScreenMesh ? phoneScreenMesh.name : null,
      unTiltDeg: Number(THREE.MathUtils.radToDeg(phoneAlign.rotation.x).toFixed(2)),
      scale: Number(scale.toFixed(4))
    });
  }

  phoneLoader.load(
    '/galaxy.glb',
    mountGalaxyModel,
    undefined,
    (err) => {
      console.error('Failed to load /galaxy.glb:', err);
    }
  );

  // --- 3) Apple Highlights Carousel State, Autoplay Progress Pill & Swipe ---
  const AUTOPLAY_DURATION = 5.5; // seconds per slide
  let activeIndex = 0;
  let isAutoPlaying = true;
  let slideProgress = 0; // 0..1
  let isSectionVisible = false;

  // 3D iPhone rotation & spin transition state
  let spinStartRotY = 0;
  let spinTargetRotY = 0;
  let spinAnimT = 1; // 1 = idle
  let pendingScreenId = null;
  let screenSwappedInSpin = true;

  let phoneTiltTargetX = 0;
  let phoneTiltTargetY = 0;
  let phoneTiltX = 0;
  let phoneTiltY = 0;

  // Build 4 interactive dot/progress-bar buttons inside frosted-glass pill
  const dotButtons = [];
  const dotFills = [];
  PROJECTS.forEach((proj, i) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hl-dot-btn' + (i === 0 ? ' is-active' : '');
    btn.setAttribute('role', 'tab');
    btn.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    btn.setAttribute('aria-label', `${proj.brand} 보기`);

    const fill = document.createElement('span');
    fill.className = 'hl-dot-fill';
    btn.appendChild(fill);

    btn.addEventListener('click', () => {
      pauseForSelection();
      if (i === activeIndex) {
        slideProgress = 0;
        return;
      }
      const dir = i > activeIndex ? 1 : -1;
      goToSlide(i, dir);
    });

    dotsPill.appendChild(btn);
    dotButtons.push(btn);
    dotFills.push(fill);
  });

  function updatePeeksAndGlow(idx) {
    const n = PROJECTS.length;
    const prevIdx = (idx - 1 + n) % n;
    const nextIdx = (idx + 1) % n;
    const cur = PROJECTS[idx];
    const prev = PROJECTS[prevIdx];
    const next = PROJECTS[nextIdx];

    const curVis = APP_VISUALS[cur.id] || APP_VISUALS['health-hub'];
    const prevVis = APP_VISUALS[prev.id] || APP_VISUALS['health-hub'];
    const nextVis = APP_VISUALS[next.id] || APP_VISUALS['health-hub'];

    ambientGlow.style.setProperty('--hl-glow-a', curVis.glowA);
    ambientGlow.style.setProperty('--hl-glow-b', curVis.glowB);
    prevGlow.style.background = prevVis.peekBg;
    nextGlow.style.background = nextVis.peekBg;
    prevLabel.textContent = prev.brand;
    nextLabel.textContent = next.brand;
  }

  function applySlideCopy(idx) {
    const proj = PROJECTS[idx];
    hlKicker.textContent = proj.kicker;
    hlStatus.textContent = proj.status;
    hlTitle.textContent = proj.title;
    hlSummary.textContent = proj.summary;
    hlLiveDemoBtn.href = proj.url;
  }

  function updateDotsUI(idx) {
    dotButtons.forEach((btn, i) => {
      const active = i === idx;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
      if (!active) {
        dotFills[i].style.transform = 'scaleX(0)';
      }
    });
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let cardMotion;
  let copySwapTimer = null;

  function pauseForSelection() {
    isAutoPlaying = false;
    syncPlayPauseUI();
  }

  function goToSlide(nextIdx, dir = 1, animateSpin = true) {
    const n = PROJECTS.length;
    const targetIdx = ((nextIdx % n) + n) % n;
    activeIndex = targetIdx;
    slideProgress = 0;

    updateDotsUI(targetIdx);
    updatePeeksAndGlow(targetIdx);

    // Smooth fade-up copy transition
    if (copySwapTimer) clearTimeout(copySwapTimer);
    cardMotion?.cancel();
    if (!reduceMotion.matches) {
      cardMotion = mainCard.animate([
        { transform: 'translateX(0)', opacity: 1 },
        { transform: 'translateX(' + (-dir * 30) + 'px)', opacity: 0.35, offset: 0.35 },
        { transform: 'translateX(' + (dir * 44) + 'px)', opacity: 0.35, offset: 0.36 },
        { transform: 'translateX(0)', opacity: 1 }
      ], { duration: 470, easing: 'ease-in-out' });
      copyBlock.classList.add('is-fading');
    }
    copySwapTimer = setTimeout(() => {
      applySlideCopy(targetIdx);
      copyBlock.classList.remove('is-fading');
    }, reduceMotion.matches ? 0 : 170);

    const nextId = PROJECTS[targetIdx].id;
    if (animateSpin && phoneLoaded && !reduceMotion.matches) {
      // Trigger graceful 360° Apple showcase flourish spin and swap screen cleanly at mid-turn
      spinStartRotY = phoneRoot.rotation.y;
      spinTargetRotY = Math.round(spinStartRotY / (Math.PI * 2)) * Math.PI * 2 + dir * Math.PI * 2;
      spinAnimT = 0;
      pendingScreenId = nextId;
      screenSwappedInSpin = false;
    } else if (phoneScreenMesh) {
      phoneScreenMesh.material.map = screenTextures[nextId];
      phoneScreenMesh.material.needsUpdate = true;
    }
  }

  // Initialize first slide immediately
  applySlideCopy(0);
  updatePeeksAndGlow(0);
  updateDotsUI(0);

  // Peeking cards & detail modal actions
  function selectNeighbor(dir) {
    pauseForSelection();
    goToSlide(activeIndex + dir, dir);
  }
  prevPeekBtn.addEventListener('click', () => selectNeighbor(-1));
  nextPeekBtn.addEventListener('click', () => selectNeighbor(1));
  hlDetailBtn.addEventListener('click', () => openProjectModal(PROJECTS[activeIndex]));

  // Play / Pause toggle button
  function syncPlayPauseUI() {
    if (isAutoPlaying) {
      iconPause.style.display = 'block';
      iconPlay.style.display = 'none';
      playPauseBtn.setAttribute('aria-label', '자동 재생 일시정지');
    } else {
      iconPause.style.display = 'none';
      iconPlay.style.display = 'block';
      playPauseBtn.setAttribute('aria-label', '자동 재생 시작');
    }
  }
  syncPlayPauseUI();

  playPauseBtn.addEventListener('click', () => {
    isAutoPlaying = !isAutoPlaying;
    syncPlayPauseUI();
  });

  // Mobile & trackpad horizontal swipe on main showcase card (never blocks vertical scroll)
  let swipeStartX = 0;
  let swipeStartY = 0;
  let swipeMoved = false;

  mainCard.addEventListener('touchstart', (e) => {
    if (!e.touches || !e.touches.length) return;
    swipeStartX = e.touches[0].clientX;
    swipeStartY = e.touches[0].clientY;
    swipeMoved = false;
  }, { passive: true });

  mainCard.addEventListener('touchmove', (e) => {
    if (!e.touches || !e.touches.length) return;
    const dx = e.touches[0].clientX - swipeStartX;
    const dy = e.touches[0].clientY - swipeStartY;
    if (Math.abs(dx) > 12) swipeMoved = true;
    // Gentle 3D tilt feedback while swiping horizontally
    if (Math.abs(dx) > Math.abs(dy)) {
      phoneTiltTargetY = Math.max(-0.32, Math.min(0.32, dx * 0.0028));
    }
  }, { passive: true });

  mainCard.addEventListener('touchend', (e) => {
    phoneTiltTargetY = 0;
    if (!e.changedTouches || !e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - swipeStartX;
    const dy = e.changedTouches[0].clientY - swipeStartY;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      selectNeighbor(dx < 0 ? 1 : -1);
    }
  }, { passive: true });

  // Mouse 3D tilt + Raycaster hover & click on 3D iPhone -> open Live Demo in new tab
  const raycaster = new THREE.Raycaster();
  const pointerNDC = new THREE.Vector2();
  let isPhoneHovered = false;
  let downX = 0;
  let downY = 0;

  function testPhoneHit(clientX, clientY) {
    if (!phoneLoaded) return false;
    const rect = phoneCanvas.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointerNDC, phoneCamera);
    const hits = raycaster.intersectObject(phoneRoot, true);
    return hits.length > 0;
  }

  mainCard.addEventListener('mousemove', (e) => {
    const rect = mainCard.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2;
    phoneTiltTargetY = nx * 0.24;
    phoneTiltTargetX = ny * 0.11;

    const hit = testPhoneHit(e.clientX, e.clientY);
    isPhoneHovered = hit;
    phoneStage.classList.toggle('is-phone-hover', hit);
    phoneCanvas.classList.toggle('is-phone-hit', hit);
  }, { passive: true });

  mainCard.addEventListener('mouseleave', () => {
    phoneTiltTargetX = 0;
    phoneTiltTargetY = 0;
    isPhoneHovered = false;
    phoneStage.classList.remove('is-phone-hover');
    phoneCanvas.classList.remove('is-phone-hit');
  });

  phoneCanvas.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
  }, { passive: true });

  phoneCanvas.addEventListener('click', (e) => {
    if (swipeMoved) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) > 10) return;
    if (testPhoneHit(e.clientX, e.clientY)) {
      const proj = PROJECTS[activeIndex];
      window.open(proj.url, '_blank', 'noopener,noreferrer');
    }
  });

  // Render ONLY while #projects is near/in viewport (zero off-screen GPU waste!)
  if ('IntersectionObserver' in window) {
    const phoneVisObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isSectionVisible = entry.isIntersecting;
          if (isSectionVisible) {
            resizePhoneRenderer();
          }
        });
      },
      { rootMargin: '60px 0px' }
    );
    phoneVisObserver.observe(projectsSection);
  } else {
    isSectionVisible = true;
  }

  // Dedicated 60fps animation loop for 3D iPhone + Apple autoplay progress bar
  let prevPhoneTime = performance.now();
  let phoneElapsed = 0;

  function renderPhoneLoop(now) {
    requestAnimationFrame(renderPhoneLoop);
    const dt = Math.min(0.05, (now - prevPhoneTime) / 1000);
    prevPhoneTime = now;

    if (!isSectionVisible) return;
    phoneElapsed += dt;

    // 1) Update autoplay progress bar smoothly
    if (isAutoPlaying && !projectModal.classList.contains('is-open') && !isPhoneHovered) {
      slideProgress += dt / AUTOPLAY_DURATION;
      if (slideProgress >= 1) {
        goToSlide(activeIndex + 1, 1, true);
      }
    }
    if (dotFills[activeIndex]) {
      dotFills[activeIndex].style.transform = `scaleX(${clamp01(slideProgress).toFixed(4)})`;
    }

    // 2) Smooth 3D iPhone float, mouse tilt, and 360° slide flourish spin
    phoneTiltX = lerp(phoneTiltX, phoneTiltTargetX, 0.09);
    phoneTiltY = lerp(phoneTiltY, phoneTiltTargetY, 0.09);

    let spinRotY = 0;
    let spinLiftY = 0;
    if (spinAnimT < 1) {
      spinAnimT = Math.min(1, spinAnimT + dt / 0.88);
      const eased = easeInOutCubic(spinAnimT);
      spinRotY = lerp(spinStartRotY, spinTargetRotY, eased);
      spinLiftY = Math.sin(eased * Math.PI) * 0.10;

      // Swap front display texture cleanly right when the phone turns edge-on / rear-facing
      if (!screenSwappedInSpin && spinAnimT >= 0.44 && phoneScreenMesh && pendingScreenId) {
        phoneScreenMesh.material.map = screenTextures[pendingScreenId];
        phoneScreenMesh.material.needsUpdate = true;
        screenSwappedInSpin = true;
      }

      if (spinAnimT >= 1) {
        // Normalize rotation cleanly back to 0 so subsequent tilts remain centered
        phoneRoot.rotation.y = 0;
        spinStartRotY = 0;
        spinTargetRotY = 0;
      }
    }

    const floatY = Math.sin(phoneElapsed * 1.65) * 0.055;
    phoneRoot.position.y = floatY + spinLiftY;
    phoneRoot.rotation.x = 0.04 + phoneTiltX;
    phoneRoot.rotation.y = (spinAnimT < 1 ? spinRotY : 0) + phoneTiltY + Math.sin(phoneElapsed * 0.75) * 0.045;
    phoneRoot.rotation.z = -phoneTiltY * 0.08;

    // Gentle shadow breathing synced with floating height
    const shadowScale = 1 - floatY * 0.45;
    phoneShadowPlane.scale.set(shadowScale, shadowScale, 1);

    phoneRenderer.render(phoneScene, phoneCamera);
  }

  requestAnimationFrame(renderPhoneLoop);
}

const projectsPreview = document.getElementById('projects');
if (projectsPreview && 'IntersectionObserver' in window) {
  const preloadPhone = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    preloadPhone.disconnect();
    initAppleHighlightsShowcase();
  }, { rootMargin: '500px 0px' });
  preloadPhone.observe(projectsPreview);
} else {
  initAppleHighlightsShowcase();
}
