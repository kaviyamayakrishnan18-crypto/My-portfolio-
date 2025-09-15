// Add event listener to the navigation links
document.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        document.querySelector(targetId).scrollIntoView({ behavior: 'smooth' });
    });
});

// Add event listener to the contact form
document.querySelector('.contact-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.querySelector('input[name="name"]').value;
    const email = document.querySelector('input[name="email"]').value;
    const message = document.querySelector('textarea[name="message"]').value;
    console.log(name, email, message);
    // Send the form data to your server or email
});

// Add animation to the project showcase
const projects = document.querySelectorAll('.project');
projects.forEach((project) => {
    project.addEventListener('mouseover', () => {
        project.style.transform = 'scale(1.05)';
    });
    project.addEventListener('mouseout', () => {
        project.style.transform = 'scale(1)';
    });
});