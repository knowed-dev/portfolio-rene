// Scroll animation
const faders = document.querySelectorAll('.fade-in');

const appearOptions = {
    threshold: 0.2
};

const appearOnScroll = new IntersectionObserver(function(entries, observer){
    entries.forEach(entry=>{
        if(!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
    });
}, appearOptions);

faders.forEach(fader=>{
    appearOnScroll.observe(fader);
});

// Theme toggle
const toggleBtn = document.getElementById('themeToggle');

toggleBtn.addEventListener('click', ()=>{
    document.body.classList.toggle('light');
});