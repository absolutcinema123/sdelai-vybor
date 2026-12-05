(() => {
  const root = document.getElementById('root');
  const template = document.getElementById('more-trainers');

  function mount() {
    const links = root.querySelector('.scenario-links');
    if (!links) return;
    if (!links.querySelector('.more-trainers')) {
      links.append(template.content.cloneNode(true));
    }
    observer.disconnect();
  }

  const observer = new MutationObserver(mount);
  observer.observe(root, { childList: true, subtree: true });
  mount();
})();
