document.addEventListener('keydown', function(event) {
    if (event.key === 'ArrowLeft') {
        const links = Array.from(document.querySelectorAll('.nav-hint'));
        const prev = links.find(l => l.textContent.includes('Prev'));
        if (prev && prev.getAttribute('href')) {
            window.location.href = prev.getAttribute('href');
        }
    } else if (event.key === 'ArrowRight') {
        const links = Array.from(document.querySelectorAll('.nav-hint'));
        const next = links.find(l => l.textContent.includes('Next'));
        if (next && next.getAttribute('href')) {
            window.location.href = next.getAttribute('href');
        }
    }
});
