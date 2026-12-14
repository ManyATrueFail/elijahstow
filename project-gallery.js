const firstProject = document.querySelector('.project');
if (firstProject) {
  firstProject.insertAdjacentHTML('afterend', `
    <section class="project-gallery" aria-label="Front Wheel Center project images">
      <figure><img src="Images/Front Wheel Center FEA.png" alt="Front Wheel Center finite element analysis showing von Mises stress results" /><figcaption>Front Wheel Center / FEA stress study</figcaption></figure>
      <figure><img src="Images/In Context Front Wheel Center.png" alt="Front Wheel Center installed in the complete wheel assembly" /><figcaption>Front Wheel Center / in context assembly</figcaption></figure>
    </section>
  `);
}
