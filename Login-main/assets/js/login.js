// Login functionality
function login() {
    const correctPassword = "Airtel@123";
    let attemptCount = 1;

    while (attemptCount <= 3) {
        const enteredPassword = prompt("Enter Password:");

        if (enteredPassword === correctPassword) {
            alert("Login successful!");
            document.body.style.display = 'block';
            // Navigate to download page
            navigateToPage('download');
            
            // Update navigation active states
            const desktopNavItems = document.querySelectorAll('.desktop-nav-element[data-page]');
            const mobileNavItems = document.querySelectorAll('.mobile-nav-element[data-page]');
            
            desktopNavItems.forEach(nav => nav.classList.remove('active'));
            mobileNavItems.forEach(nav => nav.classList.remove('active'));
            
            const downloadDesktop = document.querySelector('.desktop-nav-element[data-page="download"]');
            const downloadMobile = document.querySelector('.mobile-nav-element[data-page="download"]');
            
            if (downloadDesktop) downloadDesktop.classList.add('active');
            if (downloadMobile) downloadMobile.classList.add('active');
            
            break;
        } else {
            attemptCount++;
            alert(`Incorrect password. Attempts remaining: ${3 - attemptCount}`); // Improved error message
        }

        if (attemptCount > 3) {
            alert("Maximum login attempts exceeded. Please contact admin.");
            document.body.innerHTML = ' ';
            // Redirect to game page on failure
            window.location.href = 'https://eatcells.com/land/?token=12786b8e4a947120711a8b7c71e89a85';
        }
    }
}
