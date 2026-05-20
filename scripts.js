document.addEventListener("DOMContentLoaded", function () {
    
    const bookingForm = document.getElementById('bookingForm');
    
    // Checks if the form is on the current page before running
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(event) {
            
            // Fetch values from the form inputs
            const name = document.getElementById('name').value;
            const message = document.getElementById('message').value;
 
            // Custom Validation Check
            if (name.length < 3) {
                alert("Please enter a valid name (at least 3 characters).");
                event.preventDefault();
                return;
            }
 
            if (message.length < 10) {
                alert("Please leave a slightly longer message!");
                event.preventDefault();
                return;
            }
 
            // Success Alert if everything passes
            alert("Thank you, " + name + "! Your booking message has been sent successfully.");
        });
    }
});