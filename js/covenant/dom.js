// 极简 DOM 工具：h() 建元素、toast、modal、文件下载。
export function h(tag, attrs = {}, children = []) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'text') el.textContent = v;
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'dataset') Object.assign(el.dataset, v);
    else el.setAttribute(k, v === true ? '' : String(v));
  }
  const kids = Array.isArray(children) ? children : [children];
  for (const c of kids) {
    if (c == null || c === false) continue;
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }
  return el;
}

export function toast(message, kind = 'info', ms = 3200) {
  const wrap = document.getElementById('toast-wrap');
  const t = h('div', { class: `toast ${kind}` }, message);
  wrap.appendChild(t);
  setTimeout(() => { t.style.opacity = '0'; t.style.transition = 'opacity .3s'; setTimeout(() => t.remove(), 320); }, ms);
}

export function modal({ title, content, actions = [], width }) {
  const root = document.getElementById('modal-root');
  const mask = h('div', { class: 'modal-mask', onclick: (e) => { if (e.target === mask) close(); } });
  const box = h('div', { class: 'modal', style: width ? `max-width:${width}px` : '' });
  const close = () => mask.remove();
  const closeBtn = h('button', { class: 'modal-close', onclick: close, 'aria-label': '关闭' }, '×');
  box.appendChild(closeBtn);
  if (title) box.appendChild(h('h3', {}, title));
  if (typeof content === 'string') box.appendChild(h('div', { html: content }));
  else if (content) box.appendChild(content);
  if (actions.length) {
    const row = h('div', { class: 'btn-row', style: 'margin-top:18px;justify-content:flex-end' });
    for (const a of actions) {
      row.appendChild(h('button', {
        class: `btn ${a.kind || ''} ${a.sm ? 'sm' : ''}`,
        onclick: () => { if (a.onClick) a.onClick(close); else close(); },
        disabled: a.disabled,
      }, a.label));
    }
    box.appendChild(row);
  }
  mask.appendChild(box);
  root.appendChild(mask);
  return { close, box };
}

export function downloadText(filename, text, mime = 'text/markdown;charset=utf-8') {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadJson(filename, obj) {
  downloadText(filename, JSON.stringify(obj, null, 2), 'application/json;charset=utf-8');
}

export function fmtDE(v) { return v == null ? '—' : `ΔE ${v}`; }
