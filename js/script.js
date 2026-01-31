// Welcome message with user name
document.addEventListener('DOMContentLoaded', function() {
    // Ask for user's name when page loads
    const userName = prompt("What is your name?");
    
    if (userName && userName.trim() !== "") {
        document.getElementById('userName').textContent = userName;
    } else {
        document.getElementById('userName').textContent = "Guest";
    }

    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// Form Validation
const messageForm = document.getElementById('messageForm');

messageForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Clear previous error messages
    clearErrors();
    
    // Get form values
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    
    let isValid = true;
    
    // Validate Name
    if (name === "") {
        showError('nameError', 'Name is required');
        isValid = false;
    } else if (name.length < 3) {
        showError('nameError', 'Name must be at least 3 characters');
        isValid = false;
    } else if (!/^[a-zA-Z\s]+$/.test(name)) {
        showError('nameError', 'Name can only contain letters and spaces');
        isValid = false;
    }
    
    // Validate Email
    if (email === "") {
        showError('emailError', 'Email is required');
        isValid = false;
    } else if (!isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
        isValid = false;
    }
    
    // Validate Phone
    if (phone === "") {
        showError('phoneError', 'Phone number is required');
        isValid = false;
    } else if (!isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number (min 10 digits)');
        isValid = false;
    }
    
    // Validate Message
    if (message === "") {
        showError('messageError', 'Message is required');
        isValid = false;
    } else if (message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
        isValid = false;
    }
    
    // If all validations pass, display output
    if (isValid) {
        displayOutput(name, email, phone, message);
        
        // Optional: Show success message
        alert('Form submitted successfully!');
        
        // Optional: Reset form
        // messageForm.reset();
    }
});

// Real-time validation
document.getElementById('name').addEventListener('blur', function() {
    const name = this.value.trim();
    if (name !== "" && name.length < 3) {
        showError('nameError', 'Name must be at least 3 characters');
    } else if (name !== "" && !/^[a-zA-Z\s]+$/.test(name)) {
        showError('nameError', 'Name can only contain letters and spaces');
    } else {
        clearError('nameError');
    }
});

document.getElementById('email').addEventListener('blur', function() {
    const email = this.value.trim();
    if (email !== "" && !isValidEmail(email)) {
        showError('emailError', 'Please enter a valid email address');
    } else {
        clearError('emailError');
    }
});

document.getElementById('phone').addEventListener('blur', function() {
    const phone = this.value.trim();
    if (phone !== "" && !isValidPhone(phone)) {
        showError('phoneError', 'Please enter a valid phone number (min 10 digits)');
    } else {
        clearError('phoneError');
    }
});

document.getElementById('message').addEventListener('blur', function() {
    const message = this.value.trim();
    if (message !== "" && message.length < 10) {
        showError('messageError', 'Message must be at least 10 characters');
    } else {
        clearError('messageError');
    }
});

// Helper Functions

function showError(elementId, message) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = message;
    errorElement.style.display = 'block';
}

function clearError(elementId) {
    const errorElement = document.getElementById(elementId);
    errorElement.textContent = '';
    errorElement.style.display = 'none';
}

function clearErrors() {
    const errorElements = document.querySelectorAll('.error-message');
    errorElements.forEach(element => {
        element.textContent = '';
        element.style.display = 'none';
    });
}

function isValidEmail(email) {
    // Regular expression for email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isValidPhone(phone) {
    // Remove all non-digit characters
    const phoneDigits = phone.replace(/\D/g, '');
    // Check if phone has at least 10 digits
    return phoneDigits.length >= 10;
}

function displayOutput(name, email, phone, message) {
    document.getElementById('outputName').textContent = name;
    document.getElementById('outputEmail').textContent = email;
    document.getElementById('outputPhone').textContent = phone;
    document.getElementById('outputMessage').textContent = message;
}