// Pseudo phone sign-in and redirect
document.getElementById('signin-form').addEventListener('submit', function(e){
    e.preventDefault(); // prevent actual form submission
    const phone = document.getElementById('phone').value;
    if(phone && phone.length >= 10){
        alert(`Welcome! Signing in with ${phone}`);
        window.location.href = '/index/'; // Django route for feed page
    } else {
        alert('Please enter a valid phone number');
    }
});

// Download button click
document.getElementById('download-btn').addEventListener('click', function(){
    alert("Redirecting to download Elevate app...");
    // Replace with actual download link if available
});
