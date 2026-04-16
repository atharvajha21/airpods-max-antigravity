const html = document.documentElement;
const canvas = document.getElementById("product-canvas");
const context = canvas.getContext("2d");

const frameCount = 240;
const currentFrame = index => (
  `assets/frames/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
)

const images = [];
let imagesLoaded = 0;

// Preload Images
const preloadImages = () => {
  for (let i = 1; i <= frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
        imagesLoaded++;
        // If it's the first image, render it immediately
        if (i === 1) {
            render(0);
        }
    };
    images.push(img);
  }
};

function resize() {
    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    
    // Lock the CSS layout size
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    
    // Re-render current frame on resize
    const maxScroll = html.scrollHeight - window.innerHeight;
    if (maxScroll <= 0) return;
    const scrollFraction = html.scrollTop / maxScroll;
    const frameIndex = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
    
    render(frameIndex);
}

function render(index) {
    if (!images[index]) return;
    const img = images[index];
    
    if (img.complete) {
        drawContain(img);
    } else {
        img.onload = () => drawContain(img);
    }
}

function drawContain(img) {
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let drawWidth, drawHeight;
    
    // Contain logic
    if (canvasRatio > imgRatio) {
        drawHeight = canvas.height;
        drawWidth = img.width * (canvas.height / img.height);
    } else {
        drawWidth = canvas.width;
        drawHeight = img.height * (canvas.width / img.width);
    }
    
    const offsetX = (canvas.width - drawWidth) / 2;
    const offsetY = (canvas.height - drawHeight) / 2;
    
    // Clear and fill with deep dark color to match frames seamlessly
    context.fillStyle = "#000000";
    context.fillRect(0, 0, canvas.width, canvas.height);
    
    context.imageSmoothingEnabled = true;
    context.imageSmoothingQuality = "high";
    context.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

// Scroll Mapping logic
window.addEventListener('scroll', () => {  
  const scrollTop = html.scrollTop;
  const maxScroll = html.scrollHeight - window.innerHeight;
  const scrollFraction = scrollTop / maxScroll;
  
  const frameIndex = Math.min(
    frameCount - 1,
    Math.floor(scrollFraction * frameCount)
  );
  
  requestAnimationFrame(() => render(frameIndex));
});

// Intersection Observer for Story Beats
const sections = document.querySelectorAll('.story-section');
const observerOptions = {
    root: null,
    rootMargin: '-10% 0px -40% 0px', // Trigger towards the middle of the screen
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('active');
        } else {
            entry.target.classList.remove('active');
        }
    });
}, observerOptions);

sections.forEach(section => observer.observe(section));

// Navbar fade in behavior
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 100) {
        navbar.classList.remove('opacity-0', 'translate-y-[-10px]');
        navbar.classList.add('opacity-100', 'translate-y-0');
    } else {
        navbar.classList.add('opacity-0', 'translate-y-[-10px]');
        navbar.classList.remove('opacity-100', 'translate-y-0');
    }
});

// Initialization
window.addEventListener('resize', resize);
resize(); // Set initial canvas bounds
preloadImages();
