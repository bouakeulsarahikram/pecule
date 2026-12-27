// Applique le dernier thème avant le premier affichage, pour éviter un flash blanc.
try { var t = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'); document.documentElement.dataset.theme = t; if (t === 'dark') document.querySelector('meta[name=theme-color]').content = '#0f1719'; } catch (e) {}
