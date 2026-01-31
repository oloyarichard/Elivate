// Wait until the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
    // Like button functionality
    const likeButtons = document.querySelectorAll('.action-bar .like');
    
    likeButtons.forEach(button => {
        let liked = false;
        let count = 0;
        button.addEventListener('click', () => {
            liked = !liked;
            if (liked) {
                count++;
                button.style.color = 'red';
            } else {
                count--;
                button.style.color = 'black';
            }
            button.textContent = `❤️ ${count}`;
        });
    });

    // Quiz button popup
    const quizButtons = document.querySelectorAll('.action-bar .quiz');
    
    quizButtons.forEach(button => {
        button.addEventListener('click', () => {
            alert("Quiz feature coming soon! 🚀");
        });
    });

    // Optional: Auto-play next video when scrolling
    const videos = document.querySelectorAll('video');
    
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.play();
            } else {
                entry.target.pause();
            }
        });
    }, {threshold: 0.7});
    
    videos.forEach(video => {
        observer.observe(video);
    });
});
