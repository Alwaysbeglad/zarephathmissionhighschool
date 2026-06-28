const galleryItems = [
    { id: 1, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20annual%20day%20celebration%20students%20performing&image_size=square', category: 'events', title: 'Annual Day' },
    { id: 2, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20sports%20day%20students%20running%20race&image_size=square', category: 'sports', title: 'Sports Day' },
    { id: 3, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=classroom%20students%20learning%20smart%20class&image_size=square', category: 'classroom', title: 'Smart Classes' },
    { id: 4, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20science%20lab%20students%20experiment&image_size=square', category: 'lab', title: 'Science Lab' },
    { id: 5, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20library%20students%20reading%20books&image_size=square', category: 'library', title: 'Library' },
    { id: 6, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=independence%20day%20celebration%20school%20students&image_size=square', category: 'events', title: 'Independence Day' },
    { id: 7, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=republic%20day%20parade%20school%20students&image_size=square', category: 'events', title: 'Republic Day' },
    { id: 8, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20bus%20students%20boarding&image_size=square', category: 'transport', title: 'School Bus' },
    { id: 9, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20computer%20lab%20students%20coding&image_size=square', category: 'lab', title: 'Computer Lab' },
    { id: 10, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=teachers%20staff%20group%20photo%20school&image_size=square', category: 'teachers', title: 'Our Teachers' },
    { id: 11, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20campus%20garden%20students%20playing&image_size=square', category: 'campus', title: 'Campus' },
    { id: 12, src: 'https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=school%20music%20room%20students%20singing&image_size=square', category: 'activities', title: 'Music Room' }
];

document.addEventListener('DOMContentLoaded', function() {
    const galleryGrid = document.getElementById('gallery-grid');
    const filterButtons = document.querySelectorAll('.filter-btn');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const closeLightbox = document.getElementById('close-lightbox');

    function renderGallery(filter = 'all') {
        galleryGrid.innerHTML = '';
        const filtered = filter === 'all' ? galleryItems : galleryItems.filter(item => item.category === filter);
        filtered.forEach(item => {
            const galleryItem = document.createElement('div');
            galleryItem.className = 'gallery-item';
            galleryItem.innerHTML = `
                <img src="${item.src}" alt="${item.title}" loading="lazy">
                <div class="gallery-overlay">
                    <h4>${item.title}</h4>
                    <button class="view-full"><i class="fas fa-search-plus"></i></button>
                </div>
            `;
            galleryItem.querySelector('.view-full').addEventListener('click', () => {
                lightbox.classList.add('show');
                lightboxImg.src = item.src;
                lightboxTitle.textContent = item.title;
            });
            galleryGrid.appendChild(galleryItem);
        });
    }

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderGallery(btn.getAttribute('data-filter'));
        });
    });

    closeLightbox.addEventListener('click', () => {
        lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.remove('show');
        }
    });

    renderGallery();
});
