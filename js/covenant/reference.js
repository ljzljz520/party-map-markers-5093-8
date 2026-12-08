// 未参与选定的参照《残壁旧缝》—— 唯一真源。
// 构建脚本把 REFERENCE_SVG 原样写出为 对照件/未参与选定的参照-残壁旧缝.svg；
// 应用揭晓屏与对照件库内联同一份标记。它不在 data.js 的任何可选项中。

export const REFERENCE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 320" width="480" height="320" role="img" aria-label="未参与选定的参照：残壁旧缝">
  <defs>
    <linearGradient id="wallL" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#C9B48C"/>
      <stop offset="1" stop-color="#A98F66"/>
    </linearGradient>
    <linearGradient id="wallR" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#B7A98C"/>
      <stop offset="1" stop-color="#97876A"/>
    </linearGradient>
    <filter id="grain" x="0" y="0" width="100%" height="100%">
      <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="11" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0.23  0 0 0 0 0.20  0 0 0 0 0.15  0 0 0 0.16 0"/>
      <feComposite in2="SourceGraphic" operator="in"/>
    </filter>
    <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="1.1"/>
    </filter>
  </defs>

  <!-- 残壁两瓣 -->
  <path d="M14 18 L238 14 L240 306 L18 302 Z" fill="url(#wallL)"/>
  <path d="M242 16 L466 20 L462 304 L240 306 Z" fill="url(#wallR)"/>

  <!-- 左瓣旧画：远山与岸 -->
  <path d="M20 150 C70 96 110 120 150 92 C185 68 215 96 238 84 L238 190 L20 190 Z" fill="#46607A" opacity="0.55" filter="url(#soft)"/>
  <path d="M20 196 C80 176 140 200 238 182 L238 236 L20 236 Z" fill="#9A6B45" opacity="0.6" filter="url(#soft)"/>
  <path d="M20 240 L238 232 L238 302 L18 302 Z" fill="#D9CFB8" opacity="0.5"/>

  <!-- 右瓣旧画：岭与川 -->
  <path d="M242 96 C286 70 320 104 360 80 C400 58 438 92 462 86 L462 190 L242 190 Z" fill="#3E5A72" opacity="0.5" filter="url(#soft)"/>
  <path d="M242 188 C300 204 360 176 462 196 L462 240 L242 236 Z" fill="#8F6240" opacity="0.55" filter="url(#soft)"/>
  <path d="M242 240 L462 244 L462 304 L240 306 Z" fill="#D2C8B0" opacity="0.45"/>

  <!-- 百年仍相连的接色带（罐色旧样） -->
  <path d="M226 14 C232 70 224 120 232 170 C240 220 230 260 238 306 L250 306 C244 258 252 218 246 168 C240 118 248 70 242 14 Z"
        fill="#8A5A38" opacity="0.72"/>
  <path d="M231 14 C236 70 230 120 237 170 C243 218 235 262 241 306" fill="none" stroke="#6E462B" stroke-width="2.4" opacity="0.6"/>

  <!-- 裂缝（中缝本体与分叉） -->
  <path d="M240 12 L238 48 L244 78 L237 112 L243 146 L239 182 L245 214 L238 250 L242 282 L240 308"
        fill="none" stroke="#3A352C" stroke-width="2.2" opacity="0.78" stroke-linecap="round"/>
  <path d="M240 112 L214 128 L196 126 M243 146 L268 160 L286 158 M238 250 L212 268 L198 266 M242 282 L268 292"
        fill="none" stroke="#3A352C" stroke-width="1.3" opacity="0.6" stroke-linecap="round"/>

  <!-- 剥落与颗粒 -->
  <g fill="#E7DDC4" opacity="0.5">
    <circle cx="60" cy="60" r="7"/><circle cx="120" cy="40" r="4"/><circle cx="330" cy="52" r="6"/>
    <circle cx="410" cy="120" r="5"/><circle cx="90" cy="280" r="6"/><circle cx="380" cy="280" r="8"/>
    <circle cx="170" cy="150" r="3"/><circle cx="300" cy="230" r="4"/>
  </g>
  <rect x="14" y="18" width="452" height="288" filter="url(#grain)" opacity="0.5"/>

  <!-- 参照标签 -->
  <g font-family="serif" fill="#3A352C">
    <rect x="16" y="286" width="214" height="26" rx="4" fill="#F2EAD6" opacity="0.88"/>
    <text x="26" y="304" font-size="15" letter-spacing="2">未参与选定 ·《残壁旧缝》</text>
  </g>
</svg>`;

export const REFERENCE_META = {
  id: 'ref-old-seam',
  name: '未选参照 ·《残壁旧缝》',
  fileName: '未参与选定的参照-残壁旧缝.svg',
  revealedAt: 'settlement',
  rule: '不进入选料、试印与配方；揭晓后并看；复演时仍为参照，不可被选作材料。',
};
