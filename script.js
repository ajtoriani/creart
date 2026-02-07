document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // CONFIGURAÇÃO
    // ==========================================
    const photoConfig = {
        igreja: 0, 
        corredor: 62,
        buque: 0,
    };

    const numeroCreuzeli = "5511982962173";

    gsap.registerPlugin(ScrollToPlugin);

    // Zoom Simples (Sem botões injetados dentro dele)
    let lightbox = new SimpleLightbox('.gallery a', { 
        overlayOpacity: 0.95,
        showCounter: false,
        captionsData: 'title', // Pega o título normal
        download: true,
        animationSpeed: 200,
        fadeSpeed: 200
    });

    // ==========================================
    // HERO SLIDER
    // ==========================================
    const slides = document.querySelectorAll('.slide');
    const totalSlides = slides.length;
    let currentSlide = 0;

    gsap.set(slides, { opacity: 0, scale: 1.15, zIndex: 0, display: "block" });
    gsap.set(slides[0], { opacity: 1, scale: 1, zIndex: 1 });

    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        gsap.set(slides[next], { zIndex: 2, opacity: 0, scale: 1.15 });
        gsap.set(slides[currentSlide], { zIndex: 1, opacity: 1 });
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(slides[currentSlide], { zIndex: 0, opacity: 0 });
                gsap.set(slides[next], { zIndex: 1 });
                currentSlide = next;
            }
        });
        tl.to(slides[next], { duration: 2.5, opacity: 1, scale: 1, ease: "power2.inOut" });
    }
    setInterval(nextSlide, 5000);

    const header = document.getElementById('main-header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
    });

    const heroCta = document.getElementById('hero-cta');
    if(heroCta) {
        heroCta.addEventListener('click', (e) => {
            e.preventDefault();
            gsap.to(window, { duration: 1, scrollTo: { y: "#gallery-anchor", offsetY: 120 }, ease: "power3.inOut" });
        });
    }

    // ==========================================
    // GALERIA
    // ==========================================
    const galleryGrid = document.getElementById('gallery-grid');
    const loader = document.getElementById('loader');
    const endMessage = document.getElementById('end-message');
    const folderFab = document.getElementById('my-folder-fab');
    const folderCountSpan = document.getElementById('folder-count');
    const clearBtn = document.getElementById('clear-favorites');

    let favorites = JSON.parse(localStorage.getItem('creartFavorites')) || [];
    let currentView = [];
    let loadedCount = 0;
    const batchSize = 20;

    function initGallery() {
        let allPhotos = [];
        
        for (const [category, count] of Object.entries(photoConfig)) {
            for (let i = 1; i <= count; i++) {
                // PADRÃO DE ARQUIVO QUE FUNCIONOU: igreja- (1).jpeg
                allPhotos.push({
                    src: `./img/${category}- (${i}).jpeg`, 
                    category: category,
                    id: `${category}-${i}`
                });
            }
        }
        
        currentView = allPhotos; // Sem shuffle
        loadNextBatch();
        updateFolderUI();
    }

    function loadNextBatch() {
        const nextBatch = currentView.slice(loadedCount, loadedCount + batchSize);

        if (nextBatch.length === 0) {
            loader.style.display = 'none';
            if(loadedCount > 0) endMessage.style.display = 'block';
            return;
        }

        const fragment = document.createDocumentFragment();

        nextBatch.forEach(photo => {
            const isFav = favorites.includes(photo.id);
            const activeClass = isFav ? 'active' : '';
            const titleRef = `Ref: ${photo.id.toUpperCase()}`;

            const div = document.createElement('div');
            div.className = 'pin-item';
            
            // Estrutura Clássica que funcionava
            // O <a> envolve tudo para o Lightbox funcionar
            // Mas os botões internos têm stopPropagation para não ativar o lightbox
            
            div.innerHTML = `
                <div class="pin-inner">
                    <a href="${photo.src}" title="${titleRef}">
                        <img src="${photo.src}" alt="${titleRef}" loading="lazy">
                        
                        <div class="pin-overlay">
                            <div class="top-actions">
                                <div class="btn-icon" onclick="event.preventDefault(); event.stopPropagation(); sendSingle('${photo.id}')">
                                    <i class="fab fa-whatsapp"></i>
                                </div>
                                <div class="btn-icon btn-heart ${activeClass}" onclick="event.preventDefault(); event.stopPropagation(); toggleFavorite('${photo.id}', this)">
                                    <i class="fas fa-heart"></i>
                                </div>
                            </div>
                            <div class="bottom-info">
                                <span>#${photo.id}</span>
                            </div>
                        </div>
                    </a>
                </div>
            `;
            fragment.appendChild(div);
        });

        galleryGrid.appendChild(fragment);
        loadedCount += nextBatch.length;
        lightbox.refresh();
        
        gsap.fromTo('.pin-item:not(.animated)', 
            { opacity: 0, y: 30 }, 
            { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, className: "pin-item animated" }
        );
    }

    // ==========================================
    // FAVORITOS
    // ==========================================

    window.toggleFavorite = function(id, btnElement) {
        if (favorites.includes(id)) {
            favorites = favorites.filter(fav => fav !== id);
            btnElement.classList.remove('active');
        } else {
            favorites.push(id);
            btnElement.classList.add('active');
            gsap.fromTo(folderFab, {scale: 1}, {scale: 1.2, duration: 0.1, yoyo: true, repeat: 1});
        }
        localStorage.setItem('creartFavorites', JSON.stringify(favorites));
        updateFolderUI();
    };

    function updateFolderUI() {
        folderCountSpan.innerText = favorites.length;
        if (favorites.length > 0) {
            folderFab.classList.remove('hidden');
            if(clearBtn) clearBtn.classList.remove('hidden');
        } else {
            folderFab.classList.add('hidden');
            if(clearBtn) clearBtn.classList.add('hidden');
        }
    }

    folderFab.addEventListener('click', () => {
        if (favorites.length === 0) return;
        const listaFormatada = favorites.map(id => `- ${id.toUpperCase()}`).join('%0A');
        const texto = `Olá Creuzeli! ❤️%0A` +
                      `Separei minha pasta de referências no site:%0A%0A` +
                      `*Total:* ${favorites.length} inspirações%0A` +
                      `------------------%0A` +
                      `${listaFormatada}%0A` +
                      `------------------`;
        window.open(`https://wa.me/${numeroCreuzeli}?text=${texto}`, '_blank');
    });

    window.sendSingle = function(id) {
        const texto = `Oi! Amei essa referência específica: *${id.toUpperCase()}*.`;
        window.open(`https://wa.me/${numeroCreuzeli}?text=${texto}`, '_blank');
    };

    if(clearBtn) {
        clearBtn.addEventListener('click', () => {
            if(confirm('Deseja limpar sua pasta de referências?')) {
                favorites = [];
                localStorage.setItem('creartFavorites', JSON.stringify([]));
                updateFolderUI();
                document.querySelectorAll('.btn-heart').forEach(b => b.classList.remove('active'));
            }
        });
    }

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.getAttribute('data-filter');
            galleryGrid.innerHTML = '';
            loadedCount = 0;
            loader.style.display = 'block';
            endMessage.style.display = 'none';

            let allList = [];
            for (const [cat, count] of Object.entries(photoConfig)) {
                for (let i = 1; i <= count; i++) {
                    allList.push({ 
                        src: `./img/${cat}- (${i}).jpeg`, 
                        category: cat, 
                        id: `${cat}-${i}` 
                    });
                }
            }

            if (filter === 'all') {
                currentView = allList;
            } else {
                currentView = allList.filter(p => p.category === filter);
            }
            loadNextBatch();
        });
    });

    window.addEventListener('scroll', () => {
        if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 500) {
            loadNextBatch();
        }
    });

    initGallery();
});