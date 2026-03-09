const sections = document.querySelectorAll(".section");

function revealSections() {

sections.forEach(section => {

const sectionTop = section.getBoundingClientRect().top;

if(sectionTop < window.innerHeight - 100){
section.classList.add("active");
}

});

}

window.addEventListener("scroll", revealSections);

revealSections();