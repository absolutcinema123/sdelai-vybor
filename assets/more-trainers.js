(() => {
  const root = document.getElementById('root');
  const galaxy = document.getElementById('galaxy-trainers');
  const cards = document.getElementById('additional-trainer-links');

  function mount() {
    const orbit = root.querySelector('.hero .orbit');
    const links = root.querySelector('.scenario-links');
    if (!orbit || !links) return;
    if (!orbit.classList.contains('orbit-expanded')) {
      orbit.classList.add('orbit-expanded');
      orbit.querySelector('.orbit-pause').before(galaxy.content.cloneNode(true));
    }
    if (!links.querySelector('.extra-trainer-link')) {
      links.append(cards.content.cloneNode(true));
    }
    observer.disconnect();
  }

  const observer = new MutationObserver(mount);
  observer.observe(root, { childList: true, subtree: true });
  mount();
})();
