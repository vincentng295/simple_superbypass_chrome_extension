function bypassMetaTags() {
  const metaTags = document.querySelectorAll('meta[http-equiv="Content-Security-Policy"], meta[http-equiv="X-Frame-Options"]');
  metaTags.forEach(tag => {
    tag.remove();
  });
}

bypassMetaTags();

const observer = new MutationObserver(() => {
  bypassMetaTags();
});

observer.observe(document.documentElement, {
  childList: true,
  subtree: true
});