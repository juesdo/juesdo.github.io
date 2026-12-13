(function () {
  'use strict';

  if (window.__codeUxBound) return;
  window.__codeUxBound = true;

  // 收起超长代码块时补偿滚动位置，避免折叠后视口掉到文章下方
  document.addEventListener(
    'click',
    function (e) {
      if (!(e.target instanceof Element)) return;
      const btn = e.target.closest('.code-expand-btn');
      if (!btn || !btn.classList.contains('expand-done')) return;

      const fig = btn.closest('figure.highlight');
      if (!fig) return;

      requestAnimationFrame(function () {
        if (btn.classList.contains('expand-done')) return;
        const rect = fig.getBoundingClientRect();
        if (rect.top < 76) {
          const targetTop = Math.max(0, window.scrollY + rect.top - 80);
          window.scrollTo({ top: targetTop, behavior: 'auto' });
        }
      });
    },
    true
  );

  // 顶部栏折叠后，点击整条标题栏任意位置即可展开（不局限于右侧小箭头）
  document.addEventListener('click', function (e) {
    if (!(e.target instanceof Element)) return;
    const closedTools = e.target.closest('.highlight-tools.closed');
    if (!closedTools) return;
    if (e.target.closest('.expand, .copy-button, .fullpage-button')) return;
    closedTools.classList.remove('closed');
  });
})();
