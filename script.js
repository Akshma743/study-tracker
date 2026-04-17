// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Navbar background on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(0,0,0,0.95)';
        navbar.style.backdropFilter = 'blur(10px)';
    } else {
        navbar.style.background = 'rgba(0,0,0,0.8)';
        navbar.style.backdropFilter = 'none';
    }
});

// Animate skill bars when in viewport
function animateSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    skillBars.forEach(bar => {
        const rect = bar.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const width = bar.getAttribute('data-width');
            bar.style.width = width;
        }
    });
}

// Intersection Observer for skill bars
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateSkillBars();
        }
    });
}, { threshold: 0.5 });

observer.observe(document.querySelector('#skills'));

// Projects data
const projects = [
    {
        title: "E-Commerce Website",
        description: "Fully responsive shopping platform with cart functionality",
        image: "https://via.placeholder.com/400x250/0d6efd/ffffff?text=E-Commerce",
        technologies: ["HTML", "CSS", "JavaScript", "Bootstrap"],
        link: "#"
    },
    {
        title: "Task Management App",
        description: "Modern task manager with drag & drop functionality",
        image: "https://via.placeholder.com/400x250/28a745/ffffff?text=Task+Manager",
        technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
        link: "#"
    },
    {
        title: "Weather Dashboard",
        description: "Real-time weather app with API integration",
        image: "https://via.placeholder.com/400x250/ffc107/000000?text=Weather+App",
        technologies: ["HTML", "CSS", "JavaScript", "API"],
        link: "#"
    },
    {
        title: "Portfolio Website",
        description: "This very website you're viewing right now!",
        image: "https://via.placeholder.com/400x250/6f42c1/ffffff?text=Portfolio",
        technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"],
        link: "#"
    }
];

// Load projects dynamically
function loadProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = projects.map(project => `
        <div class="col-lg-6 col-xl-3">
            <div class="card h-100 shadow-sm hover-card border-0 project-card">
                <img src="${project.image}" class="card-img-top" alt="${project.title}">
                <div class="card-body d-flex flex-column">
                    <h5 class="card-title">${project.title}</h5>
                    <p class="card-text flex-grow-1">${project.description}</p>
                    <div class="tech-tags mb-3">
                        ${project.technologies.map(tech => `<span class="badge bg-primary me-1">${tech}</span>`).join('')}
                    </div>
                    <a href="${project.link}" class="btn btn-outline-primary mt-auto">View Project</a>
                </div>
            </div>
        </div>
    `).join('');
}

// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulate form submission
    const btn = this.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i>Sending...';
    btn.disabled = true;
    
    setTimeout(() => {
        alert('Thank you for your message! I will get back to you soon. 🚀');
        this.reset();
        btn.innerHTML = originalText;
        btn.disabled = false;
    }, 2000);
});

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    loadProjects();
    
    // Typing effect for hero text (optional enhancement)
    const heroText = document.querySelector('.lead');
    if (heroText) {
        const text = heroText.textContent;
        heroText.textContent = '';
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                heroText.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        }
       setTimeout(typeWriter, 1000); // Start after 1 second
    }
    
    // Counter animation for stats
    function animateCounters() {
        const counters = document.querySelectorAll('.card-body h5');
        counters.forEach(counter => {
            const target = parseInt(counter.textContent);
            let current = 0;
            const increment = target / 100;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 20);
        });
    }
    
    // Trigger counter animation when about section is visible
    const aboutObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                aboutObserver.unobserve(entry.target);
            }
        });
    });
    
    aboutObserver.observe(document.querySelector('#about'));
    
    // Parallax effect for hero section
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero-section');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.5}px)`;
        }
    });
});