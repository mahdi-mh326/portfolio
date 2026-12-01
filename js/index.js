// ===== MOMENTS & MEMORIES SPOTLIGHT (HOMEPAGE) =====
const memoryStage = document.getElementById('memoryStage');
const memoryBadge = document.getElementById('memoryBadge');
const memoryCounter = document.getElementById('memoryCounter');
const memoryStatusText = document.getElementById('memoryStatusText');
const memoryTitle = document.getElementById('memoryTitle');
const memoryDesc = document.getElementById('memoryDesc');
const memoryThumbs = document.getElementById('memoryThumbs');
const prevMemoryBtn = document.getElementById('prevMemoryBtn');
const nextMemoryBtn = document.getElementById('nextMemoryBtn');
const toggleMemoryPlayBtn = document.getElementById('toggleMemoryPlayBtn');

const memoriesData = [
    {
        src: 'images/memories/thesis/825336425_1100417755833833_7646495291839290713_n.jpg',
        tag: 'Academic Milestone',
        title: 'B.Sc. Thesis Defense — Explainable AI',
        desc: 'Presenting our bound undergraduate thesis on a hybrid MLP-XAI personalized medical recommendation system in front of IUBAT.'
    },
    {
        src: 'images/memories/thesis/DSC06496.JPG',
        tag: 'Thesis Team',
        title: 'Defense Day at IUBAT Campus',
        desc: 'Standing alongside teammates in formal attire after our undergraduate thesis defense session.'
    },
    {
        src: 'images/memories/flashmob/SS_09439.JPG',
        tag: 'Campus Life',
        title: 'Behind the Scenes — Campus Event',
        desc: 'Candid moment with fellow organizers coordinating between segments during campus festivities.'
    },
    {
        src: 'images/memories/flashmob/SS_09414.JPG',
        tag: 'IUBAT IT Society',
        title: 'Flashmob & CSE Community',
        desc: 'With friends and performers from the Computer Science & Engineering department and IUBAT IT Society.'
    },
    {
        src: 'images/memories/flashmob/SS_09421.JPG',
        tag: 'Campus Culture',
        title: 'University Cultural Celebration',
        desc: 'Full group snapshot capturing the energy and teamwork of campus cultural and tech club activities.'
    },
    {
        src: 'images/memories/flashmob/SS_09442.JPG',
        tag: 'Team Spirit',
        title: 'IUBAT Campus Gathering',
        desc: 'Celebrating collaborative student life and cultural performances together on campus.'
    },
    {
        src: 'images/memories/cultural adda/518166134_747785214430424_457693233676211831_n.jpg',
        tag: 'Cultural Adda',
        title: 'IUBAT Cultural Adda Session',
        desc: 'Lively classroom gathering with classmates and club members sharing stories, music, and camaraderie.'
    },
    {
        src: 'images/memories/honda mango fest/518989378_754325757109703_326258674040047248_n.jpg',
        tag: 'Ride & Fest',
        title: 'Honda Mango Fest 2025',
        desc: 'With fellow riders at the Bangladesh Honda Mango Fest community meetup in July 2025.'
    },
    {
        src: 'images/memories/honda mango fest/518359700_754326030443009_150629225696387128_n.jpg',
        tag: 'Exploration',
        title: 'Honda Community Frame',
        desc: 'Capturing a fun solo frame at the Bangladesh Honda Private Limited Mango Fest event.'
    },
    {
        src: 'images/memories/honda mango fest/518405911_754326120443000_1509350768006048586_n.jpg',
        tag: 'Outdoors',
        title: 'On the Road — Hornet 2.0 Meet',
        desc: 'Taking a breather outdoors between riding activities and community hangouts.'
    },
    {
        src: 'images/memories/honda mango fest/518413689_754326160442996_6618820359921614087_n.jpg',
        tag: 'Event Highlight',
        title: 'Mango Fest Main Stage',
        desc: 'At the main stage backdrop enjoying bike culture, travel, and community spirit.'
    },
    {
        src: 'images/memories/childhood with father/476677921_639981855210761_7032620055322344031_n.jpg',
        tag: 'Roots',
        title: 'Childhood Memory with Father',
        desc: 'One of my earliest cherished memories outdoors with my father — where curiosity and exploration began.'
    }
];

if (memoryStage && memoryThumbs && memoriesData.length > 0) {
    let currentMemory = 0;
    let memoryTimer = null;
    let isMemoryPaused = false;

    memoryStage.querySelectorAll('.memory-slide').forEach(el => el.remove());
    memoryThumbs.innerHTML = '';

    const slideElements = [];
    const thumbButtons = [];

    memoriesData.forEach((item, idx) => {
        const slide = document.createElement('div');
        slide.className = `memory-slide ${idx === 0 ? 'active' : ''}`;

        const backdrop = document.createElement('div');
        backdrop.className = 'memory-backdrop';
        backdrop.style.backgroundImage = `url("${encodeURI(item.src)}")`;

        const img = document.createElement('img');
        img.src = item.src;
        img.alt = item.title;
        if (idx > 0) img.loading = 'lazy';

        slide.appendChild(backdrop);
        slide.appendChild(img);
        memoryStage.appendChild(slide);
        slideElements.push(slide);

        const thumb = document.createElement('button');
        thumb.type = 'button';
        thumb.className = `memory-thumb ${idx === 0 ? 'active' : ''}`;
        thumb.setAttribute('aria-label', `View memory ${idx + 1}: ${item.title}`);

        const thumbImg = document.createElement('img');
        thumbImg.src = item.src;
        thumbImg.alt = item.title;
        thumbImg.loading = 'lazy';

        thumb.appendChild(thumbImg);
        thumb.addEventListener('click', () => {
            showMemory(idx);
            restartMemoryAuto();
        });
        memoryThumbs.appendChild(thumb);
        thumbButtons.push(thumb);
    });

    function showMemory(index) {
        currentMemory = (index + memoriesData.length) % memoriesData.length;
        const item = memoriesData[currentMemory];

        slideElements.forEach((el, i) => el.classList.toggle('active', i === currentMemory));
        thumbButtons.forEach((btn, i) => btn.classList.toggle('active', i === currentMemory));

        if (memoryBadge) memoryBadge.textContent = item.tag;
        if (memoryCounter) {
            const num = String(currentMemory + 1).padStart(2, '0');
            const total = String(memoriesData.length).padStart(2, '0');
            memoryCounter.textContent = `${num} / ${total}`;
        }
        if (memoryTitle) memoryTitle.textContent = item.title;
        if (memoryDesc) memoryDesc.textContent = item.desc;
    }

    function startMemoryAuto() {
        if (isMemoryPaused || memoryTimer) return;
        memoryTimer = setInterval(() => {
            showMemory(currentMemory + 1);
        }, 4500);
    }

    function stopMemoryAuto() {
        if (memoryTimer) {
            clearInterval(memoryTimer);
            memoryTimer = null;
        }
    }

    function restartMemoryAuto() {
        stopMemoryAuto();
        startMemoryAuto();
    }

    if (prevMemoryBtn) {
        prevMemoryBtn.addEventListener('click', () => {
            showMemory(currentMemory - 1);
            restartMemoryAuto();
        });
    }

    if (nextMemoryBtn) {
        nextMemoryBtn.addEventListener('click', () => {
            showMemory(currentMemory + 1);
            restartMemoryAuto();
        });
    }

    if (toggleMemoryPlayBtn) {
        toggleMemoryPlayBtn.addEventListener('click', () => {
            isMemoryPaused = !isMemoryPaused;
            if (isMemoryPaused) {
                stopMemoryAuto();
                toggleMemoryPlayBtn.textContent = 'Play';
                if (memoryStatusText) memoryStatusText.textContent = 'Paused';
            } else {
                startMemoryAuto();
                toggleMemoryPlayBtn.textContent = 'Pause';
                if (memoryStatusText) memoryStatusText.textContent = 'Auto Slideshow';
            }
        });
    }

    const spotlight = document.querySelector('.memories-spotlight');
    if (spotlight) {
        spotlight.addEventListener('mouseenter', stopMemoryAuto);
        spotlight.addEventListener('mouseleave', () => {
            if (!isMemoryPaused) startMemoryAuto();
        });
    }

    // Click main stage photo to open in full lightbox
    memoryStage.addEventListener('click', () => {
        const overlay = document.getElementById('photoOverlay');
        const overlayImg = overlay ? overlay.querySelector('img') : null;
        if (overlay && overlayImg) {
            overlayImg.dataset.prevSrc = overlayImg.src;
            overlayImg.src = memoriesData[currentMemory].src;
            overlay.classList.add('active');
        }
    });

    showMemory(0);
    startMemoryAuto();
}

// Restore profile photo in lightbox if opened from navbar logo after viewing a memory
const logoBtnForLightbox = document.getElementById('logoBtn');
if (logoBtnForLightbox) {
    logoBtnForLightbox.addEventListener('click', () => {
        const overlay = document.getElementById('photoOverlay');
        const overlayImg = overlay ? overlay.querySelector('img') : null;
        if (overlayImg) {
            overlayImg.src = 'images/DP.jpg';
        }
    }, true);
}

// ===== CERTIFICATIONS SLIDER (HOMEPAGE) =====
const certSlides = document.querySelectorAll('.cert-slide');
const prevBtn = document.getElementById('prevCertBtn');
const nextBtn = document.getElementById('nextCertBtn');
const sliderDotsContainer = document.getElementById('sliderDots');

if (certSlides.length > 0) {
    let currentSlide = 0;
    let autoPlayInterval = null;

    if (sliderDotsContainer) {
        sliderDotsContainer.innerHTML = '';
        certSlides.forEach((_, idx) => {
            const dot = document.createElement('div');
            dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoPlay();
            });
            sliderDotsContainer.appendChild(dot);
        });
    }

    function updateDots() {
        if (sliderDotsContainer) {
            const dots = sliderDotsContainer.querySelectorAll('.slider-dot');
            dots.forEach((dot, idx) => {
                dot.classList.toggle('active', idx === currentSlide);
            });
        }
    }

    function showSlide(index) {
        certSlides.forEach(slide => slide.classList.remove('active'));
        certSlides[index].classList.add('active');
        updateDots();
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % certSlides.length;
        showSlide(currentSlide);
    }

    function prevSlide() {
        currentSlide = (currentSlide - 1 + certSlides.length) % certSlides.length;
        showSlide(currentSlide);
    }

    function goToSlide(index) {
        currentSlide = index;
        showSlide(currentSlide);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            nextSlide();
            resetAutoPlay();
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            prevSlide();
            resetAutoPlay();
        });
    }

    function startAutoPlay() {
        if (!autoPlayInterval) {
            autoPlayInterval = setInterval(nextSlide, 4500);
        }
    }

    function stopAutoPlay() {
        if (autoPlayInterval) {
            clearInterval(autoPlayInterval);
            autoPlayInterval = null;
        }
    }

    function resetAutoPlay() {
        stopAutoPlay();
        startAutoPlay();
    }

    const showcase = document.querySelector('.cert-showcase');
    if (showcase) {
        showcase.addEventListener('mouseenter', stopAutoPlay);
        showcase.addEventListener('mouseleave', startAutoPlay);
    }

    startAutoPlay();
}
