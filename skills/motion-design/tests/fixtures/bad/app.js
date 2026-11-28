window.addEventListener('scroll', () => {
  header.style.transform = `translateY(${window.scrollY / 2}px)`;
});
setInterval(() => { box.style.left = `${x++}px`; }, 16);
el.addEventListener('touchmove', onMove);
