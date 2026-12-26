// 全站共用的 TeX 命令。单篇文章可在 front matter 用 mathjax: true / false 覆盖自动检测。
(() => {
  const root = new URL('../lib/mathjax/', document.currentScript.src).href;
  window.MathJax = {
    loader: { paths: { mathjax: root.slice(0, -1), 'mathjax-newcm': root + 'newcm' } },
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      macros: {
        slashed: ['{\\not\\!#1}', 1],
        unit: '\\mathbb{I}'
      }
    },
    output: {
      font: 'mathjax-newcm',
      fontPath: root + 'newcm',
      displayOverflow: 'scroll'
    },
    options: {
      worker: { path: root + 'sre', maps: root + 'sre/mathmaps' }
    }
  };
})();
