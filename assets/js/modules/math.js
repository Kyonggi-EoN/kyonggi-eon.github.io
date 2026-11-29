// 글 본문(.prose)에 수식이 있을 때만 KaTeX를 불러와 렌더링합니다.
// kramdown의 <script type="math/tex"> 출력과 일반 $...$ / $$...$$ 구문을 모두 지원합니다.

const KATEX_VERSION = "0.19.1";
const KATEX_BASE = `https://cdn.jsdelivr.net/npm/katex@${KATEX_VERSION}/dist`;
const KATEX_SRI = {
  css: "sha384-WwGtaC6ywCHxA5cstpj/3+xIZvTez8dq2IcBQaXRkenHZ7FVVq1ZROtURwfbtTlG",
  js: "sha384-a1WQdjRj162i159OYq041X6I4K8NenkrI09LlPmiHg0YOb7CR+wJOraXwK9abpnE",
  autoRender: "sha384-bjyGPfbij8/NDKJhSGZNP/khQVgtHUE5exjm4Ydllo42FwIgYsdLO2lXGmRBf5Mz",
};

function hasMathContent(root) {
  if (root.querySelector('script[type^="math/tex"]')) return true;
  const text = root.textContent || "";
  return /(\$\$[\s\S]+?\$\$|\$[^\s$][^$\n]*?\$|\\\([\s\S]+?\\\)|\\\[[\s\S]+?\\\])/.test(text);
}

function loadStylesheet(href, integrity) {
  if (document.querySelector(`link[href="${href}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    if (integrity) link.integrity = integrity;
    link.crossOrigin = "anonymous";
    link.onload = resolve;
    link.onerror = reject;
    document.head.appendChild(link);
  });
}

function loadScript(src, integrity) {
  if (document.querySelector(`script[src="${src}"]`)) return Promise.resolve();
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.defer = true;
    if (integrity) script.integrity = integrity;
    script.crossOrigin = "anonymous";
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

export async function initMath() {
  const roots = Array.from(document.querySelectorAll(".prose"));
  if (roots.length === 0) return;

  const mathRoots = roots.filter(hasMathContent);
  if (mathRoots.length === 0) return;

  await loadStylesheet(`${KATEX_BASE}/katex.min.css`, KATEX_SRI.css);
  await loadScript(`${KATEX_BASE}/katex.min.js`, KATEX_SRI.js);
  await loadScript(`${KATEX_BASE}/contrib/auto-render.min.js`, KATEX_SRI.autoRender);

  if (!window.katex) return;

  for (const root of mathRoots) {
    // 1. kramdown 기본 출력(<script type="math/tex">) 렌더링
    const scripts = root.querySelectorAll('script[type^="math/tex"]');
    for (const script of scripts) {
      const displayMode = script.type.includes("mode=display");
      const container = document.createElement(displayMode ? "div" : "span");
      container.className = displayMode ? "eon-math-block" : "eon-math-inline";
      try {
        window.katex.render(script.textContent || "", container, {
          displayMode,
          throwOnError: false,
        });
      } catch {
        container.textContent = script.textContent || "";
      }
      script.replaceWith(container);
    }

    // 2. 인라인 $...$, 블록 $$...$$, \(...\), \[...\] 자동 렌더링
    if (typeof window.renderMathInElement === "function") {
      window.renderMathInElement(root, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        ignoredTags: ["script", "noscript", "style", "textarea", "pre", "code"],
        throwOnError: false,
      });
    }
  }
}
