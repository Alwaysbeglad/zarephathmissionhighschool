const notices = [
    { id: 1, title: 'School Reopens from 22 June', date: '15 Jun 2024', category: 'General' },
    { id: 2, title: 'School Timing: 9:00 AM – 12:00 PM', date: '15 Jun 2024', category: 'Timing' },
    { id: 3, title: 'Kabir Jayanti Holiday', date: '10 Jun 2024', category: 'Holiday' },
    { id: 4, title: 'Teacher Document Submission Notice', date: '8 Jun 2024', category: 'Staff' },
    { id: 5, title: 'Parents Bus Fee Notice', date: '5 Jun 2024', category: 'Fees' },
    { id: 6, title: 'Admission Open 2024-25', date: '1 Jun 2024', category: 'Admission' },
    { id: 7, title: 'Vacancy Notice - English Teacher', date: '28 May 2024', category: 'Vacancy' },
    { id: 8, title: 'Vacancy Notice - Social Science Teacher', date: '28 May 2024', category: 'Vacancy' }
];

document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        document.getElementById('loading-screen').classList.add('hidden');
    }, 1500);

    setTimeout(() => {
        document.getElementById('admission-popup').classList.add('show');
    }, 3000);

    document.querySelector('.close-popup').addEventListener('click', () => {
        document.getElementById('admission-popup').classList.remove('show');
    });

    document.getElementById('admission-popup').addEventListener('click', (e) => {
        if (e.target.classList.contains('popup-overlay')) {
            document.getElementById('admission-popup').classList.remove('show');
        }
    });

    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    const backToTop = document.getElementById('back-to-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTop.classList.add('show');
        } else {
            backToTop.classList.remove('show');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
        });
    });

    const darkModeBtn = document.getElementById('dark-mode-btn');
    const darkModeIcon = darkModeBtn.querySelector('i');
    if (localStorage.getItem('darkMode') === 'true') {
        document.body.classList.add('dark-mode');
        darkModeIcon.classList.remove('fa-moon');
        darkModeIcon.classList.add('fa-sun');
    }

    darkModeBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            darkModeIcon.classList.remove('fa-moon');
            darkModeIcon.classList.add('fa-sun');
            localStorage.setItem('darkMode', 'true');
        } else {
            darkModeIcon.classList.remove('fa-sun');
            darkModeIcon.classList.add('fa-moon');
            localStorage.setItem('darkMode', 'false');
        }
    });

    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    mobileMenuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileMenuBtn.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    const searchBtn = document.getElementById('search-btn');
    const searchOverlay = document.getElementById('search-overlay');
    const closeSearch = document.getElementById('close-search');

    searchBtn.addEventListener('click', () => {
        searchOverlay.classList.add('show');
        document.getElementById('search-input').focus();
    });

    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('show');
    });

    searchOverlay.addEventListener('click', (e) => {
        if (e.target.classList.contains('search-overlay')) {
            searchOverlay.classList.remove('show');
        }
    });

    const texts = [
        'Nurturing Young Minds for a Brighter Future',
        'Knowledge • Character • Excellence',
        'Empowering Students to Succeed',
        'Building Tomorrow\'s Leaders Today'
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingElement = document.getElementById('typing-text');

    function typeEffect() {
        const currentText = texts[textIndex];
        if (!isDeleting) {
            typingElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentText.length) {
                isDeleting = true;
                setTimeout(typeEffect, 2000);
                return;
            }
        } else {
            typingElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
            }
        }
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
    typeEffect();

    const counters = document.querySelectorAll('.counter');
    const observerOptions = { threshold: 0.5 };

    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const counter = entry.target;
                const target = parseInt(counter.getAttribute('data-target'));
                let count = 0;
                const increment = target / 100;

                const updateCounter = () => {
                    if (count < target) {
                        count += increment;
                        counter.textContent = Math.ceil(count);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.textContent = target + '+';
                    }
                };
                updateCounter();
                counterObserver.unobserve(counter);
            }
        });
    }, observerOptions);

    counters.forEach(counter => counterObserver.observe(counter));

    const announcementsList = document.getElementById('announcements-list');
    if (announcementsList) {
        const recentNotices = notices.slice(0, 3);
        recentNotices.forEach(notice => {
            const card = document.createElement('div');
            card.className = 'announcement-card';
            card.innerHTML = `
                <div class="announcement-date"><i class="far fa-calendar"></i> ${notice.date}</div>
                <h4>${notice.title}</h4>
                <span class="badge">${notice.category}</span>
            `;
            announcementsList.appendChild(card);
        });
    }
});
