(async function () {
  const app = document.getElementById('app');
  async function loadGzip(file) {
    const response = await fetch('./' + file, { cache: 'no-cache' });
    if (!response.ok) throw new Error('Could not load ' + file + ' (' + response.status + ')');
    if (!('DecompressionStream' in window)) throw new Error('This browser needs gzip decompression support. Please update your browser.');
    const stream = response.body.pipeThrough(new DecompressionStream('gzip'));
    return await new Response(stream).text();
  }
  try {
    const [css, syllabusText, js] = await Promise.all([
      loadGzip('styles.css.gz'), loadGzip('syllabus.json.gz'), loadGzip('app.js.gz')
    ]);
    window.rankmasterSyllabus = JSON.parse(syllabusText);
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    const script = document.createElement('script');
    script.textContent = js;
    document.body.appendChild(script);
  } catch (error) {
    console.error(error);
    app.innerHTML = '<div class="boot"><div class="brand-mark">RM</div><p>Could not load RankMaster. Please refresh or check your connection.</p><small></small></div>';
    app.querySelector('small').textContent = error.message;
  }
})();