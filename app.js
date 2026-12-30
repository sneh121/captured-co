
/* =========================================
   NAVIGATION ITEMS
========================================= */

const navItems = [
    ['Home', 'index.html'],
    ['Services', 'services.html'],
    ['Portfolio', 'portfolio.html'],
    ['About', 'about.html'],
    ['Contact', 'contact.html']
];


/* =========================================
   HEADER FUNCTION
========================================= */

function header() {
    const current = location.pathname.split('/').pop() || 'index.html';

    return `
        <header class="site-header">
            <div class="container nav-wrap">

                <a class="logo" href="index.html">
                    captured<span>.co</span>
                </a>

                <button class="menu-toggle" aria-label="Toggle navigation">
                    ☰
                </button>

                <nav class="nav-links">
                    ${navItems.map(([n, u]) => `
                        <a class="${current === u ? 'active' : ''}" href="${u}">
                            ${n}
                        </a>
                    `).join('')}
                </nav>

                <a class="nav-cta" href="contact.html">
                    Start a Project ↗
                </a>

            </div>
        </header>
    `;
}


/* =========================================
   FOOTER FUNCTION
========================================= */

function footer() {
    return `
        <footer class="site-footer">
            <div class="container">

                <div class="footer-grid">

                    <div>
                        <a class="logo" href="index.html">
                            captured<span>.co</span>
                        </a>

                        <p>
                            Creative storytelling, thoughtful strategy and
                            visual content that helps brands make a lasting impression.
                        </p>

                        <span class="eyebrow">
                            Every frame tells a story.
                        </span>
                    </div>

                    <div>
                        <h4>Explore</h4>

                        <div class="footer-links">
                            <a href="services.html">Our Services</a>
                            <a href="portfolio.html">Our Work</a>
                            <a href="about.html">About captured.co</a>
                            <a href="contact.html">Get in Touch</a>
                        </div>
                    </div>

                    <div>
                        <h4>Connect</h4>

                        <div class="footer-links">
                            <a href="https://www.instagram.com/captured._co" target="_blank" rel="noopener">
                                Instagram ↗
                            </a>

                            <a href="https://wa.me/7016166323" target="_blank" rel="noopener">
                                WhatsApp ↗
                            </a>

                            <a href="mailto:captured.co79@gmail.com">
                                captured.co79@gmail.com
                            </a>
                        </div>
                    </div>

                </div>

                <div class="footer-bottom">
                    <span>
                        © <span id="year"></span> captured.co. All rights reserved.
                    </span>

                    <span>
                        Independent creative & digital marketing studio.
                    </span>
                </div>

            </div>
        </footer>

        <a
            class="whatsapp"
            href="https://wa.me/917016166323"
            target="_blank"
            rel="noopener"
            aria-label="Chat on WhatsApp"
        >
            WA
        </a>
    `;
}


/* =========================================
   DOM CONTENT LOADED
========================================= */

document.addEventListener('DOMContentLoaded', () => {

    // Insert Header
    document.getElementById('site-header').innerHTML = header();

    // Insert Footer
    document.getElementById('site-footer').innerHTML = footer();

    // Update Copyright Year
    document.getElementById('year').textContent = new Date().getFullYear();

    // Mobile Navigation Toggle
    const toggle = document.querySelector('.menu-toggle');

    toggle?.addEventListener('click', () => {
        document.querySelector('.nav-links').classList.toggle('open');
    });

    // Scroll Reveal Animation
    const observer = new IntersectionObserver(
        entries => entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add('visible');
                observer.unobserve(e.target);
            }
        }),
        {
            threshold: .12
        }
    );

    document.querySelectorAll('.reveal').forEach(el => {
        observer.observe(el);
    });

});


/* =========================================
   PROJECT CARD FUNCTION
========================================= */

function projectCard(p) {

    const label =
        p.type === 'video'
            ? '▶ VIDEO'
            : p.type === 'design'
                ? '✳ DESIGN'
                : '▧ IMAGE';

    const visual = p.type === 'video'
        ? `<video src="${p.media}" ${p.cover ? `poster="${p.cover}"` : ''} muted autoplay loop playsinline preload="metadata" aria-label="${p.title}"></video>`
        : `<img src="${p.cover || p.media}" alt="${p.title}" loading="lazy">`;

    return `
        <article class="portfolio-item reveal">
            <div class="portfolio-thumb" data-project="${p.id}">
                ${visual}
                <span class="play">${p.type === 'video' ? '▶' : '↗'}</span>
            </div>
            <div class="portfolio-info">
                <small>${label} · ${p.category}</small>
                <h3>${p.title}</h3>
                <p>${p.description || ''}</p>
            </div>
        </article>
    `;
}

/* =========================================
   OPEN PROJECT MODAL
========================================= */

function openProject(p) {

    const modal = document.getElementById('media-modal');
    const box = document.getElementById('media-content');
    if (!modal || !box) return;

    let media = '';

    if (p.type === 'video') {

        if (/youtube\.com|youtu\.be|vimeo\.com/.test(p.media)) {

            let url = p.media;

            if (url.includes('youtu.be/')) {
                url = 'https://www.youtube.com/embed/' +
                    url.split('youtu.be/')[1].split(/[?&]/)[0];
            }

            if (url.includes('watch?v=')) {
                url = 'https://www.youtube.com/embed/' +
                    url.split('watch?v=')[1].split('&')[0];
            }

            media = `
                <iframe
                    src="${url}"
                    title="${p.title}"
                    allow="autoplay; encrypted-media; picture-in-picture"
                    allowfullscreen
                ></iframe>
            `;

        } else {

            media = `
                <video
                    src="${p.media}"
                    controls
                    autoplay
                    playsinline
                ></video>
            `;

        }

    } else {

        media = `
            <img
                src="${p.media}"
                alt="${p.title}"
            >
        `;

    }

    box.innerHTML = media;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');

}


/* =========================================
   INITIALIZE PORTFOLIO
========================================= */

function initPortfolio() {

    const grid = document.getElementById('portfolio-grid');

    if (!grid) return;

    const projects = window.CAPTURED_PROJECTS || [];

    let active = 'all';

    // Render Portfolio Projects
    function render() {

        const list = projects.filter(
            p => active === 'all' || p.type === active
        );

        grid.innerHTML = list.length
            ? list.map(projectCard).join('')
            : `
                <div class="empty-state">
                    No projects in this category yet.
                    Add your work in
                    <b>projects.js</b>.
                </div>
            `;

        // Project Click Events
        grid.querySelectorAll('[data-project]').forEach(el => {

            el.addEventListener('click', () => {

                const p = projects.find(
                    x => x.id === Number(el.dataset.project)
                );

                if (p) openProject(p);

            });

        });

        // Portfolio Reveal Animation
        const obs = new IntersectionObserver(
            es => es.forEach(e => {

                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    obs.unobserve(e.target);
                }

            })
        );

        grid.querySelectorAll('.reveal').forEach(el => {
            obs.observe(el);
        });

    }

    // Portfolio Filter Buttons
    document.querySelectorAll('[data-filter]').forEach(btn => {

        btn.addEventListener('click', () => {

            document.querySelectorAll('[data-filter]').forEach(b => {
                b.classList.remove('active');
            });

            btn.classList.add('active');

            active = btn.dataset.filter;

            render();

        });

    });

    // Initial Render
    render();

    // Modal Events
    const modal = document.getElementById('media-modal');

    modal?.querySelector('.modal-close').addEventListener('click', closeModal);

    modal?.addEventListener('click', e => {

        if (e.target === modal) {
            closeModal();
        }

    });

    // Close Modal with Escape Key
    document.addEventListener('keydown', e => {

        if (e.key === 'Escape') {
            closeModal();
        }

    });

}


/* =========================================
   CLOSE PROJECT MODAL
========================================= */

function closeModal() {

    const modal = document.getElementById('media-modal');

    if (!modal) return;

    modal.classList.remove('open');

    modal.setAttribute('aria-hidden', 'true');

    document.getElementById('media-content').innerHTML = '';

}


/* =========================================
   INITIALIZE FEATURED PROJECTS
========================================= */

function initFeatured() {
    const track = document.getElementById('featured-media-track');
    if (!track) return;

    const all = window.CAPTURED_PROJECTS || [];
    const selected = all.filter(p => p.featured === true);
    const videos = all.filter(p => p.type === 'video').slice(0, 5);
    const stills = all.filter(p => p.type === 'image' || p.type === 'design').slice(0, 3);

    // Mix the selected items in a single row (not separate video/image sections).
    const mixed = [];
    for (let i = 0; i < Math.max(videos.length, stills.length); i++) {
        if (videos[i]) mixed.push(videos[i]);
        if (stills[i]) mixed.push(stills[i]);
    }

    function mediaCard(p) {
        const visual = p.type === 'video'
            ? `<video src="${p.media}" muted autoplay loop playsinline preload="metadata" aria-label="${p.title}"></video>`
            : `<img src="${p.media}" alt="${p.title}" loading="lazy">`;
        return `
            <button class="featured-media-card" type="button" data-featured-project="${p.id}" aria-label="${p.type === 'video' ? 'Play video' : 'View image'}: ${p.title}">
                ${visual}
                <span class="featured-media-shade"></span>
                <span class="featured-media-play">${p.type === 'video' ? '▶' : '↗'}</span>
                <span class="featured-media-caption">${p.title}</span>
            </button>`;
    }

    if (!mixed.length) {
        track.innerHTML = '<div class="empty-state">Add your media to the asset folders and register it in projects.js.</div>';
        return;
    }

    // Duplicate the row for a continuous marquee loop.
    track.innerHTML = [...mixed, ...mixed].map(mediaCard).join('');

    track.querySelectorAll('[data-featured-project]').forEach(card => {
        card.addEventListener('click', () => {
            const project = mixed.find(p => p.id === Number(card.dataset.featuredProject));
            if (project) openProject(project);
        });
    });

    const modal = document.getElementById('media-modal');
    modal?.querySelector('.modal-close')?.addEventListener('click', closeModal);
    modal?.addEventListener('click', event => {
        if (event.target === modal) closeModal();
    });

    // Autoplay is muted for browser compatibility; pause videos when row is off-screen.
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            entry.target.querySelectorAll('video').forEach(video => {
                if (entry.isIntersecting) {
                    const promise = video.play();
                    if (promise?.catch) promise.catch(() => {});
                } else {
                    video.pause();
                }
            });
        });
    }, { threshold: 0.05 });
    observer.observe(track);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        track.style.animation = 'none';
    }
}

/* =========================================
   INITIALIZE CONTACT FORM
========================================= */

function initContact() {

    const form = document.getElementById('contact-form');

    if (!form) return;

    form.addEventListener('submit', e => {

        e.preventDefault();

        const d = new FormData(form);

        const subject = encodeURIComponent(
            'New project enquiry — captured.co'
        );

        const body = encodeURIComponent(`
Name: ${d.get('name')}
Email: ${d.get('email')}
Service: ${d.get('service')}
Budget: ${d.get('budget') || 'Not specified'}

Message:
${d.get('message')}
        `);

        window.location.href =
            `mailto:hello@captured.co?subject=${subject}&body=${body}`;

        document.getElementById('form-status').textContent =
            'Your email app should open with your enquiry. Update hello@captured.co in app.js if needed.';

    });

}
