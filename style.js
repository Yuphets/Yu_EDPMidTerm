const hamburger = document.getElementById('hamburger');
const sidebar = document.getElementById('sidebar');
const sidebarClose = document.getElementById('sidebar-close');
const parallaxBg = document.getElementById('parallax-bg');
const themeToggle = document.getElementById('theme-toggle');
const featuredVideo = document.getElementById('featured-video');
const playBtn = document.getElementById('play-btn');
const pauseBtn = document.getElementById('pause-btn');
const muteBtn = document.getElementById('mute-btn');
const sections = document.querySelectorAll('section');
const projectCards = document.querySelectorAll('.project-card');
const skillItems = document.querySelectorAll('.skill-item');
const aboutContent = document.querySelector('.about-content');
const videoContainer = document.querySelector('.video-container');
const contactForm = document.querySelector('.contact-form');
const heroSection = document.querySelector('.hero');
const navLinks = document.querySelectorAll('.nav-links a, .sidebar-links a');

hamburger.addEventListener('click', () => {
    sidebar.classList.add('active');
});

sidebarClose.addEventListener('click', () => {
    sidebar.classList.remove('active');
});

document.addEventListener('click', (e) => {
    if (!sidebar.contains(e.target) && !hamburger.contains(e.target) && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
    
    if (e.key === 'ArrowDown') {
        e.preventDefault();
        window.scrollBy({ top: window.innerHeight * 0.9, behavior: 'smooth' });
    }
    
    if (e.key === 'ArrowUp') {
        e.preventDefault();
        window.scrollBy({ top: -window.innerHeight * 0.9, behavior: 'smooth' });
    }
});

window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const rate = scrolled * 0.5;
    parallaxBg.style.transform = `translate3d(0, ${rate}px, 0)`;
    
    if (scrolled > 50) {
        heroSection.classList.add('visible');
    }
});

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    const icon = themeToggle.querySelector('i');
    if (document.body.classList.contains('dark-mode')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
});

playBtn.addEventListener('click', () => {
    featuredVideo.play();
    playBtn.innerHTML = '<i class="fas fa-play"></i> Playing';
});

pauseBtn.addEventListener('click', () => {
    featuredVideo.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
});

muteBtn.addEventListener('click', () => {
    featuredVideo.muted = !featuredVideo.muted;
    muteBtn.innerHTML = featuredVideo.muted 
        ? '<i class="fas fa-volume-mute"></i> Unmute' 
        : '<i class="fas fa-volume-up"></i> Mute';
});

const videoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            featuredVideo.play();
            playBtn.innerHTML = '<i class="fas fa-play"></i> Playing';
        } else {
            featuredVideo.pause();
            playBtn.innerHTML = '<i class="fas fa-play"></i> Play';
        }
    });
}, { threshold: 0.5 });

videoObserver.observe(featuredVideo);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.1 });

sections.forEach(section => {
    if (section.id !== 'home') {
        revealObserver.observe(section);
    }
});

if (aboutContent) revealObserver.observe(aboutContent);
if (videoContainer) revealObserver.observe(videoContainer);
if (contactForm) revealObserver.observe(contactForm);

projectCards.forEach(card => revealObserver.observe(card));
skillItems.forEach(skill => revealObserver.observe(skill));

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            window.scrollTo({
                top: targetSection.offsetTop - 80,
                behavior: 'smooth'
            });
            
            if (sidebar.classList.contains('active')) {
                sidebar.classList.remove('active');
            }
        }
    });
});

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Thank you for your message! This is a demo form, so no data was actually sent.');
    contactForm.reset();
});

heroSection.addEventListener('mousemove', (e) => {
    const xAxis = (window.innerWidth / 2 - e.pageX) / 25;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 25;
    parallaxBg.style.transform = `translate3d(${xAxis}px, ${yAxis}px, 0)`;
});

heroSection.addEventListener('mouseleave', () => {
    parallaxBg.style.transform = 'translate3d(0, 0, 0)';
});

projectCards.forEach(card => {
    card.addEventListener('mouseenter', (e) => {
        setTimeout(() => {
            e.currentTarget.style.transform = 'translateY(-10px)';
        }, 50);
    });
    
    card.addEventListener('mouseleave', (e) => {
        e.currentTarget.style.transform = 'translateY(0)';
    });
});

window.addEventListener('load', () => {
    heroSection.classList.add('visible');
});

window.addEventListener('resize', () => {
    if (window.innerWidth > 768 && sidebar.classList.contains('active')) {
        sidebar.classList.remove('active');
    }
});
