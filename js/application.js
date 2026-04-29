document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('jobApplicationForm');
    const formHeader = document.getElementById('formHeader');
    
    // Form elements
    const fullName = document.getElementById('fullName');
    const phoneNumber = document.getElementById('phoneNumber');
    const emailAddress = document.getElementById('emailAddress');
    const programmingLanguage = document.getElementById('programmingLanguage');
    const companyBenefit = document.getElementById('companyBenefit');
    
    // Status containers
    const formErrors = document.getElementById('formErrors');
    const formSuccess = document.getElementById('formSuccess');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        resetErrors();
        let isValid = true;
        
        // 1. Validate Full Name
        if (fullName.value.trim() === '') {
            showError(fullName, 'nameError', 'Please enter your full name.');
            isValid = false;
        }

        // 2. Validate Phone Number
        const phoneRegex = /^[\+]?[(]?[0-9]{1,3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{3,8}$/im;
        if (phoneNumber.value.trim() === '') {
            showError(phoneNumber, 'phoneError', 'Please enter your phone number.');
            isValid = false;
        } else if (!phoneRegex.test(phoneNumber.value.trim())) {
            showError(phoneNumber, 'phoneError', 'Please enter a valid phone number including country code.');
            isValid = false;
        }

        // 3. Validate Email Address
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailAddress.value.trim() === '') {
            showError(emailAddress, 'emailError', 'Please enter your email address.');
            isValid = false;
        } else if (!emailRegex.test(emailAddress.value.trim())) {
            showError(emailAddress, 'emailError', 'Please enter a valid email address (e.g., user@domain.com).');
            isValid = false;
        }

        // 4. Validate Programming Language
        if (programmingLanguage.value === '') {
            showError(programmingLanguage, 'languageError', 'Please select a programming language.');
            isValid = false;
        }

        // 5. Validate Company Benefit
        if (companyBenefit.value.trim() === '') {
            showError(companyBenefit, 'benefitError', 'Please explain how you will benefit the company.');
            isValid = false;
        } else if (companyBenefit.value.trim().length < 10) {
            showError(companyBenefit, 'benefitError', 'Please provide a bit more detail (minimum 10 characters).');
            isValid = false;
        }

        // Final Submission Check
        if (isValid) {
            // Hide the form and header, then show success message
            form.style.display = 'none';
            formHeader.style.display = 'none';
            formSuccess.style.display = 'block';
            
            // Scroll smoothly to the success message
            formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
            formErrors.textContent = "Please fix the errors highlighted below.";
            formErrors.style.display = 'block';
            formErrors.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    });

    function showError(inputElement, errorElementId, message) {
        inputElement.classList.add('input-error');
        const errorSpan = document.getElementById(errorElementId);
        errorSpan.textContent = message;
        errorSpan.style.display = 'block';
    }

    function resetErrors() {
        formErrors.style.display = 'none';
        const inputs = form.querySelectorAll('input, select, textarea');
        inputs.forEach(input => input.classList.remove('input-error'));
        const errorSpans = form.querySelectorAll('.error-text');
        errorSpans.forEach(span => span.style.display = 'none');
    }
});