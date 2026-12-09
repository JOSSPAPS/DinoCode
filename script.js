(() => {
  const menuToggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  menuToggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.textContent = open ? '×' : '☰';
  });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.textContent = '☰';
  }));
  const copyButton = document.getElementById('copyCode');
  copyButton.addEventListener('click', async () => {
    const code = `# Mi primer programa en DinoCode\nhuevo nombre <- "Dino"\nhuevo puntos <- 10\n\nrugir("Hola", nombre)\n\nsi_ve puntos >= 10 haz\n    rugir("¡Excelente trabajo!")\nsino\n    rugir("Sigue practicando")\nfin_si`;
    try {
      await navigator.clipboard.writeText(code);
      copyButton.textContent = '¡Copiado! ✓';
      setTimeout(() => copyButton.textContent = 'Copiar código ⧉', 1800);
    } catch (_) { copyButton.textContent = 'Selecciona el código'; }
  });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
