const header = document.querySelector('.site-header');

function updateScrollOffset() {
  const headerHeight = Math.ceil(header.getBoundingClientRect().height);

  document.documentElement.style.setProperty(
    '--header-height',
    `${headerHeight}px`
  );
}

if (header) {
  updateScrollOffset();

  if ('ResizeObserver' in window) {
    const observer = new ResizeObserver(updateScrollOffset);
    observer.observe(header, { box: 'border-box' });
  } else {
    window.addEventListener('resize', updateScrollOffset);
  }
}