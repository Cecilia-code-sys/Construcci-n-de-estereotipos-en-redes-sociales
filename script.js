const navLinks = document.querySelectorAll("nav ul li a");
const sections = document.querySelectorAll("main section");

function showSection(id) {
  sections.forEach(section => {
    section.classList.remove("visible");
    if (section.id === id) {
      section.classList.add("visible");
    }
  });
}

navLinks.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault();
    navLinks.forEach(l => l.classList.remove("active"));
    link.classList.add("active");
    const sectionId = link.getAttribute("data-section");
    showSection(sectionId);
  });
});

showSection("problema");
