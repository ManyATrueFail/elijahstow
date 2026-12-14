async function loadFeaturedProjects() {
  const preview = document.querySelector('[data-project-preview]');
  if (!preview) return;

  try {
    const response = await fetch('projects.html');
    if (!response.ok) throw new Error(`Projects request failed: ${response.status}`);
    const documentFromProjects = new DOMParser().parseFromString(await response.text(), 'text/html');
    const projects = [...documentFromProjects.querySelectorAll('main .project')].slice(0, 2);

    preview.replaceChildren(...projects.map((project, index) => {
      const title = project.querySelector('h2')?.textContent.trim() || 'Project';
      const description = project.querySelector('p')?.textContent.trim() || '';
      const tags = [...project.querySelectorAll('.tag')].map(tag => `<span class="tag">${tag.textContent.trim()}</span>`).join('');
      const images = (project.dataset.images || '').split('|').filter(Boolean);
      const artwork = images.length
        ? `<div class="project-art project-image-art" aria-label="${title} project images">${images.map((image, imageIndex) => `<img src="${image}" alt="${title} project image ${imageIndex + 1}" />`).join('')}</div>`
        : '';
      const card = document.createElement('article');
      card.className = `project reveal visible${images.length ? '' : ' project-no-image'}`;
      card.innerHTML = `
        ${artwork}
        <div class="project-info">
          <div class="project-number">0${index + 1} / PROJECT</div>
          <h3>${title}</h3><p>${description}</p><div class="tags">${tags}</div>
        </div>`;
      return card;
    }));
  } catch (error) {
    console.warn('Featured projects could not be loaded.', error);
  }
}

loadFeaturedProjects();
