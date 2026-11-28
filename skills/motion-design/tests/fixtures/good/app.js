const reduce = matchMedia('(prefers-reduced-motion: reduce)');
window.addEventListener('scroll', onScroll, { passive: true });
function onScroll() { requestAnimationFrame(update); }
// setInterval(() => el.style.left = '1px') is only a comment
