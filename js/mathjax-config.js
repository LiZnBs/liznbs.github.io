// 全站共用的 TeX 命令。单篇文章可在 front matter 用 mathjax: true / false 覆盖自动检测。
(() => {
  const root = new URL('../lib/mathjax/', document.currentScript.src).href;

  const versions = {"a11y/assistive-mml.js":"7b7b43797e05","a11y/complexity.js":"d3c56f42e54a","a11y/explorer.js":"7e8a286bbc11","a11y/semantic-enrich.js":"03bd8bf19279","a11y/speech.js":"85e267e7b5b3","a11y/sre.js":"0fda04dd4b33","input/asciimath.js":"c702562b90a8","input/mml.js":"a15b07029daa","input/mml/entities.js":"46feaf38ce99","input/mml/extensions/mml3.js":"5a3bd31b46ff","input/tex-base.js":"a41345d71ddc","input/tex.js":"d25a2066c2bb","input/tex/extensions/action.js":"824dde1c1036","input/tex/extensions/ams.js":"d60a0d28f45d","input/tex/extensions/amscd.js":"f2b7c00d9b29","input/tex/extensions/autoload.js":"b75fe1858e69","input/tex/extensions/bbm.js":"a69e105f1314","input/tex/extensions/bboldx.js":"61e4cb4242f6","input/tex/extensions/bbox.js":"8379c5f44de9","input/tex/extensions/begingroup.js":"7f0d08af7bf3","input/tex/extensions/boldsymbol.js":"d40e4431054e","input/tex/extensions/braket.js":"07eedcb6d3bb","input/tex/extensions/bussproofs.js":"d31822e7580e","input/tex/extensions/cancel.js":"673b10388679","input/tex/extensions/cases.js":"97ac513e9297","input/tex/extensions/centernot.js":"a8ce4ae54e72","input/tex/extensions/color.js":"ddd424ad7f02","input/tex/extensions/colortbl.js":"cfe028c05b3a","input/tex/extensions/colorv2.js":"eea36c1043a4","input/tex/extensions/configmacros.js":"d4c18b37ad41","input/tex/extensions/dsfont.js":"142972789c0d","input/tex/extensions/empheq.js":"6b710faac6ff","input/tex/extensions/enclose.js":"1c3d46c0aa7a","input/tex/extensions/extpfeil.js":"41f561e5cd8c","input/tex/extensions/gensymb.js":"4fc86bb5a4ee","input/tex/extensions/html.js":"b64d420107ba","input/tex/extensions/mathtools.js":"c0c4f9d82ee0","input/tex/extensions/mhchem.js":"d1647f647857","input/tex/extensions/newcommand.js":"499d08dfca51","input/tex/extensions/noerrors.js":"a2d20ea18d3e","input/tex/extensions/noundefined.js":"8f0825d8813b","input/tex/extensions/physics.js":"4ec23b4282e5","input/tex/extensions/require.js":"13f552fe0749","input/tex/extensions/setoptions.js":"bac3fadfa630","input/tex/extensions/tagformat.js":"356c346723a4","input/tex/extensions/texhtml.js":"d5ac360b438a","input/tex/extensions/textcomp.js":"24d4fb8a09bc","input/tex/extensions/textmacros.js":"8b240c7cc26a","input/tex/extensions/unicode.js":"841b767eaea9","input/tex/extensions/units.js":"031ed2e564b3","input/tex/extensions/upgreek.js":"be979404adf0","input/tex/extensions/verb.js":"fd61b896d867","newcm/chtml.js":"9f26ff75d746","newcm/chtml/dynamic/PUA.js":"8a8affa6776c","newcm/chtml/dynamic/accents-b-i.js":"4bb8787b7b43","newcm/chtml/dynamic/accents.js":"c1718b147ed5","newcm/chtml/dynamic/arabic.js":"802078d148f0","newcm/chtml/dynamic/arrows.js":"55266385b2a6","newcm/chtml/dynamic/braille-d.js":"4023ab9cd8bb","newcm/chtml/dynamic/braille.js":"b922a9ad27ff","newcm/chtml/dynamic/calligraphic.js":"413523a611ed","newcm/chtml/dynamic/cherokee.js":"d158f9249efc","newcm/chtml/dynamic/cyrillic-ss.js":"b4f429bd3f25","newcm/chtml/dynamic/cyrillic.js":"9d2c60ad02db","newcm/chtml/dynamic/devanagari.js":"102719607a0a","newcm/chtml/dynamic/double-struck.js":"a899c566295f","newcm/chtml/dynamic/fraktur.js":"e5479c5709a0","newcm/chtml/dynamic/greek-ss.js":"2db5772d777a","newcm/chtml/dynamic/greek.js":"3380cc4f22ae","newcm/chtml/dynamic/hebrew.js":"c71ee2019ebb","newcm/chtml/dynamic/latin-b.js":"61b4622074ab","newcm/chtml/dynamic/latin-bi.js":"0212938a447e","newcm/chtml/dynamic/latin-i.js":"c9d65fc38ae3","newcm/chtml/dynamic/latin.js":"fbe40251def4","newcm/chtml/dynamic/marrows.js":"5af329f503f8","newcm/chtml/dynamic/math.js":"1b3ee2c3347b","newcm/chtml/dynamic/monospace-ex.js":"6755d4e63bcd","newcm/chtml/dynamic/monospace-l.js":"74a04c30c1d5","newcm/chtml/dynamic/monospace.js":"c0af4aa4b758","newcm/chtml/dynamic/mshapes.js":"0298909638f0","newcm/chtml/dynamic/phonetics-ss.js":"27707c44aa67","newcm/chtml/dynamic/phonetics.js":"0258b3d55660","newcm/chtml/dynamic/sans-serif-b.js":"c914890a69cc","newcm/chtml/dynamic/sans-serif-bi.js":"b75a9d35bbb6","newcm/chtml/dynamic/sans-serif-ex.js":"02d2adc3a23c","newcm/chtml/dynamic/sans-serif-i.js":"a892d371c66b","newcm/chtml/dynamic/sans-serif-r.js":"913328858e71","newcm/chtml/dynamic/sans-serif.js":"d4d0dc3e28ef","newcm/chtml/dynamic/script.js":"293a4f73962c","newcm/chtml/dynamic/shapes.js":"dfe4d9f008ee","newcm/chtml/dynamic/symbols-b-i.js":"773a0717e8e1","newcm/chtml/dynamic/symbols.js":"21b6cd4253b7","newcm/chtml/dynamic/variants.js":"eeb947b5d0c2","newcm/svg.js":"5b36cb2f5a02","newcm/svg/dynamic/PUA.js":"358ba76cdb43","newcm/svg/dynamic/accents-b-i.js":"e67ffd6ec121","newcm/svg/dynamic/accents.js":"f8d406e95f92","newcm/svg/dynamic/arabic.js":"ce3baf0268ca","newcm/svg/dynamic/arrows.js":"e5ddb7273ad2","newcm/svg/dynamic/braille-d.js":"be4942d5596f","newcm/svg/dynamic/braille.js":"f180598b62d5","newcm/svg/dynamic/calligraphic.js":"311ad1681596","newcm/svg/dynamic/cherokee.js":"d28ba564a1fa","newcm/svg/dynamic/cyrillic-ss.js":"7e549d2cdf3f","newcm/svg/dynamic/cyrillic.js":"1ac23c0f5547","newcm/svg/dynamic/devanagari.js":"a92ebc478e98","newcm/svg/dynamic/double-struck.js":"2946e386a205","newcm/svg/dynamic/fraktur.js":"b088e6193315","newcm/svg/dynamic/greek-ss.js":"7e72b5d288b9","newcm/svg/dynamic/greek.js":"607b66f500fa","newcm/svg/dynamic/hebrew.js":"fbcb8995a92f","newcm/svg/dynamic/latin-b.js":"ffb57ef9bada","newcm/svg/dynamic/latin-bi.js":"96aa24e7cfbb","newcm/svg/dynamic/latin-i.js":"b8e3f2423286","newcm/svg/dynamic/latin.js":"261cb7265902","newcm/svg/dynamic/marrows.js":"d376b12b2559","newcm/svg/dynamic/math.js":"b7175cc98247","newcm/svg/dynamic/monospace-ex.js":"08e9e307b50b","newcm/svg/dynamic/monospace-l.js":"e752b8ff6c26","newcm/svg/dynamic/monospace.js":"80ae4b8457eb","newcm/svg/dynamic/mshapes.js":"f64a3795ce3f","newcm/svg/dynamic/phonetics-ss.js":"21cdcabe1e66","newcm/svg/dynamic/phonetics.js":"cd1b70b39290","newcm/svg/dynamic/sans-serif-b.js":"70e5c027eae1","newcm/svg/dynamic/sans-serif-bi.js":"722ef562b724","newcm/svg/dynamic/sans-serif-ex.js":"fbfa4a3d253b","newcm/svg/dynamic/sans-serif-i.js":"f2bd5d12a27c","newcm/svg/dynamic/sans-serif-r.js":"692d0324d16c","newcm/svg/dynamic/sans-serif.js":"cb3cd484eccc","newcm/svg/dynamic/script.js":"7bcfdaa53c33","newcm/svg/dynamic/shapes.js":"33908d297d0a","newcm/svg/dynamic/symbols-b-i.js":"5b46c803cb28","newcm/svg/dynamic/symbols.js":"629d90db0edb","newcm/svg/dynamic/variants.js":"4e1f9f17375f","output/chtml.js":"5d5b042e61cc","output/svg.js":"80dce4c46e24","sre/require.mjs":"399cff836df7","sre/speech-worker.js":"7a5881c8d623","tex-chtml.js":"0095e3ad23ef","ui/lazy.js":"0e29a52c0a41","ui/menu.js":"89acf19e02fc","ui/safe.js":"46674b4bd6cd"};
  function versioned(path, prefix = '') {
    const version = versions[prefix + path];
    return version ? path + '?v=' + version : path;
  }

  // MathJax 会在运算符处换行，只让换行后仍放不下的行内公式单独滚动。
  function watchInlineMath() {
    if (!window.ResizeObserver) return;
    const groups = new Map();
    document.querySelectorAll('article .content mjx-container:not([display])').forEach(math => {
      const block = math.closest('p, li, td, th, h1, h2, h3, h4, h5, h6, blockquote, div');
      if (!block) return;
      if (!groups.has(block)) groups.set(block, { formulas: [] });
      groups.get(block).formulas.push(math);
    });

    const observer = new ResizeObserver(entries => {
      const changed = [];
      for (const { target, contentRect } of entries) {
        const group = groups.get(target);
        if (group.width === contentRect.width) continue;
        group.width = contentRect.width;
        if (group.width) changed.push(group);
      }
      // 先恢复自然排版，再统一测量，避免在每个公式上反复触发重排。
      for (const { formulas } of changed) {
        formulas.forEach(math => math.classList.remove('math-scroll'));
      }
      const wide = changed.flatMap(({ formulas, width }) =>
        formulas.filter(math => math.getBoundingClientRect().width > width + 0.5)
      );
      wide.forEach(math => math.classList.add('math-scroll'));
    });
    for (const block of groups.keys()) observer.observe(block);
  }

  window.MathJax = {
    startup: {
      async pageReady() {
        await MathJax.startup.defaultPageReady();
        await document.fonts.ready;
        watchInlineMath();
      }
    },
    loader: {
      paths: { mathjax: root.slice(0, -1), 'mathjax-newcm': root + 'newcm' },
      // Resolve the package name and .js extension before looking up its version.
      pathFilters: [[file => {
        if (file.name.startsWith(root)) file.name = root + versioned(file.name.slice(root.length));
        return true;
      }, 100]]
    },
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
      worker: {
        path: root + 'sre',
        maps: root + 'sre/mathmaps',
        worker: versioned('speech-worker.js', 'sre/')
      }
    }
  };
})();
