// ===== Authentication Page JavaScript =====
$(document).ready(function() {
    
    // ===== Tab Switching =====
    $('.tab-btn').on('click', function() {
        const tabId = $(this).data('tab');
        
        // Update active tab button
        $('.tab-btn').removeClass('active');
        $(this).addClass('active');
        
        // Show corresponding form
        $('.auth-form').removeClass('active');
        $(`#${tabId}`).addClass('active');
        
        // Clear any existing errors
        clearAllErrors();
    });
    
    // ===== Login Form Validation & Submission =====
    $('#loginForm').on('submit', function(e) {
        e.preventDefault();
        
        const email = $('#loginEmail');
        const password = $('#loginPassword');
        let isValid = true;
        
        // Validate email
        if (!validateField(email, { required: true, email: true })) {
            isValid = false;
        }
        
        // Validate password
        if (!validateField(password, { required: true, minLength: 6 })) {
            isValid = false;
        }
        
        if (isValid) {
            performLogin(email.val(), password.val());
        }
    });
    
    function performLogin(email, password) {
        showLoading();
        
        // Simulate API call
        setTimeout(() => {
            hideLoading();
            
            // Check credentials (in real app, this would be server-side)
            const users = storage.get('registeredUsers', []);
            const user = users.find(u => u.email === email && u.password === password);
            
            if (user) {
                // Successful login
                storage.set('currentUser', user);
                showToast('تم تسجيل الدخول بنجاح!', 'success');
                
                // Redirect to home page after 2 seconds
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 2000);
            } else {
                showToast('البريد الإلكتروني أو كلمة المرور غير صحيحة', 'error');
            }
        }, 1500);
    }
    
    // ===== Register Form Validation & Submission =====
    $('#registerForm').on('submit', function(e) {
        e.preventDefault();
        
        const firstName = $('#firstName');
        const lastName = $('#lastName');
        const email = $('#registerEmail');
        const username = $('#username');
        const password = $('#registerPassword');
        const confirmPassword = $('#confirmPassword');
        const birthDate = $('#birthDate');
        const favoriteAnime = $('#favoriteAnime');
        const agreeTerms = $('#agreeTerms');
        
        let isValid = true;
        
        // Validate all fields
        if (!validateField(firstName, { required: true, minLength: 2 })) isValid = false;
        if (!validateField(lastName, { required: true, minLength: 2 })) isValid = false;
        if (!validateField(email, { required: true, email: true })) isValid = false;
        if (!validateField(username, { required: true, minLength: 3 })) isValid = false;
        if (!validateField(password, { required: true, password: true, minLength: 8 })) isValid = false;
        if (!validateField(birthDate, { required: true })) isValid = false;
        if (!validateField(favoriteAnime, { required: true })) isValid = false;
        
        // Validate password confirmation
        if (!validatePasswordConfirmation(password, confirmPassword)) isValid = false;
        
        // Validate age
        if (!validateAge(birthDate)) isValid = false;
        
        // Validate terms agreement
        if (!validateTermsAgreement(agreeTerms)) isValid = false;
        
        // Check if email/username already exists
        if (!checkEmailUsername(email, username)) isValid = false;
        
        if (isValid) {
            performRegistration({
                firstName: firstName.val(),
                lastName: lastName.val(),
                email: email.val(),
                username: username.val(),
                password: password.val(),
                birthDate: birthDate.val(),
                favoriteAnime: favoriteAnime.val(),
                newsletter: $('#newsletter').is(':checked'),
                registrationDate: new Date().toISOString()
            });
        }
    });
    
    function validatePasswordConfirmation(password, confirmPassword) {
        const isValid = password.val() === confirmPassword.val();
        const errorElement = $('#confirmPasswordError');
        
        if (!isValid) {
            confirmPassword.addClass('error');
            errorElement.show().text('كلمات المرور غير متطابقة');
        } else {
            confirmPassword.removeClass('error');
            errorElement.hide();
        }
        
        return isValid;
    }
    
    function validateAge(birthDate) {
        const today = new Date();
        const birth = new Date(birthDate.val());
        const age = today.getFullYear() - birth.getFullYear();
        const monthDiff = today.getMonth() - birth.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
            age--;
        }
        
        const isValid = age >= 13;
        const errorElement = $('#birthDateError');
        
        if (!isValid) {
            birthDate.addClass('error');
            errorElement.show().text('يجب أن يكون العمر 13 سنة أو أكثر');
        } else {
            birthDate.removeClass('error');
            errorElement.hide();
        }
        
        return isValid;
    }
    
    function validateTermsAgreement(agreeTerms) {
        const isValid = agreeTerms.is(':checked');
        const errorElement = $('#agreeTermsError');
        
        if (!isValid) {
            errorElement.show().text('يجب الموافقة على الشروط والأحكام');
        } else {
            errorElement.hide();
        }
        
        return isValid;
    }
    
    function checkEmailUsername(email, username) {
        const users = storage.get('registeredUsers', []);
        const emailExists = users.some(u => u.email === email.val());
        const usernameExists = users.some(u => u.username === username.val());
        
        let isValid = true;
        
        if (emailExists) {
            email.addClass('error');
            $('#registerEmailError').show().text('البريد الإلكتروني مستخدم بالفعل');
            isValid = false;
        }
        
        if (usernameExists) {
            username.addClass('error');
            $('#usernameError').show().text('اسم المستخدم مستخدم بالفعل');
            isValid = false;
        }
        
        return isValid;
    }
    
    function performRegistration(userData) {
        showLoading();
        
        // Simulate API call
        setTimeout(() => {
            hideLoading();
            
            // Save user data
            const users = storage.get('registeredUsers', []);
            users.push(userData);
            storage.set('registeredUsers', users);
            
            // Auto-login the user
            storage.set('currentUser', userData);
            
            showToast('تم إنشاء الحساب بنجاح!', 'success');
            
            // Send welcome email (simulation)
            if (userData.newsletter) {
                showToast('تم الاشتراك في النشرة الإخبارية', 'success', 4000);
            }
            
            // Redirect to home page after 3 seconds
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 3000);
        }, 2000);
    }
    
    // ===== Real-time Password Strength Indicator =====
    $('#registerPassword').on('input', function() {
        const password = $(this).val();
        const strengthIndicator = $('#passwordStrength');
        
        if (password.length === 0) {
            strengthIndicator.hide();
            return;
        }
        
        const strength = getPasswordStrength(password);
        let strengthClass = '';
        let strengthText = '';
        
        if (strength.score < 2) {
            strengthClass = 'weak';
            strengthText = 'ضعيف جداً';
        } else if (strength.score < 3) {
            strengthClass = 'fair';
            strengthText = 'ضعيف';
        } else if (strength.score < 4) {
            strengthClass = 'good';
            strengthText = 'متوسط';
        } else {
            strengthClass = 'strong';
            strengthText = 'قوي';
        }
        
        strengthIndicator.show()
            .removeClass('weak fair good strong')
            .addClass(strengthClass)
            .html(`
                <div class="strength-bar">
                    <div class="strength-fill"></div>
                </div>
                <span class="strength-text">${strengthText}</span>
            `);
    });
    
    function getPasswordStrength(password) {
        let score = 0;
        
        // Length check
        if (password.length >= 8) score++;
        if (password.length >= 12) score++;
        
        // Character variety checks
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        return { score };
    }
    
    // ===== Real-time Field Validation =====
    $('#registerEmail').on('blur', function() {
        validateField($(this), { required: true, email: true });
    });
    
    $('#username').on('blur', function() {
        validateField($(this), { required: true, minLength: 3 });
        
        // Check username availability
        const users = storage.get('registeredUsers', []);
        const usernameExists = users.some(u => u.username === $(this).val());
        
        if (usernameExists) {
            $(this).addClass('error');
            $('#usernameError').show().text('اسم المستخدم غير متاح');
        }
    });
    
    $('#confirmPassword').on('input', function() {
        if ($(this).val().length > 0) {
            validatePasswordConfirmation($('#registerPassword'), $(this));
        }
    });
    
    // ===== Social Login Simulation =====
    $('.social-btn').on('click', function() {
        const provider = $(this).hasClass('google') ? 'Google' : 'Facebook';
        
        showLoading();
        
        // Simulate social login
        setTimeout(() => {
            hideLoading();
            
            // Create mock user data
            const socialUser = {
                firstName: 'مستخدم',
                lastName: provider,
                email: `user@${provider.toLowerCase()}.com`,
                username: `${provider.toLowerCase()}_user`,
                loginMethod: provider,
                registrationDate: new Date().toISOString()
            };
            
            storage.set('currentUser', socialUser);
            showToast(`تم تسجيل الدخول عبر ${provider} بنجاح!`, 'success');
            
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }, 1500);
    });
    
    // ===== Forgot Password =====
    $('.forgot-password').on('click', function(e) {
        e.preventDefault();
        
        const email = prompt('يرجى إدخال بريدك الإلكتروني لإعادة تعيين كلمة المرور:');
        
        if (email && isValidEmail(email)) {
            showLoading();
            
            setTimeout(() => {
                hideLoading();
                showToast('تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني', 'success', 5000);
            }, 1000);
        } else if (email) {
            showToast('يرجى إدخال بريد إلكتروني صحيح', 'error');
        }
    });
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    // ===== Clear Errors Helper =====
    function clearAllErrors() {
        $('.error-message').hide();
        $('input, select').removeClass('error');
    }
    
    // ===== Character Counter for Username =====
    $('#username').on('input', function() {
        const maxLength = 20;
        const currentLength = $(this).val().length;
        
        let counter = $('.username-counter');
        if (counter.length === 0) {
            counter = $('<div class="character-counter username-counter"></div>');
            $(this).after(counter);
        }
        
        counter.text(`${currentLength}/${maxLength}`);
        
        if (currentLength > maxLength * 0.8) {
            counter.addClass('warning');
        } else {
            counter.removeClass('warning');
        }
    });
    
    // ===== Auto-save Form Data =====
    const formFields = ['#firstName', '#lastName', '#registerEmail', '#username', '#birthDate', '#favoriteAnime'];
    
    formFields.forEach(field => {
        $(field).on('input change', function() {
            const formData = storage.get('registrationFormData', {});
            formData[$(this).attr('id')] = $(this).val();
            storage.set('registrationFormData', formData);
        });
    });
    
    // ===== Restore Form Data =====
    function restoreFormData() {
        const formData = storage.get('registrationFormData', {});
        
        Object.keys(formData).forEach(fieldId => {
            $(`#${fieldId}`).val(formData[fieldId]);
        });
    }
    
    // ===== Clear Form Data on Successful Registration =====
    function clearFormData() {
        storage.remove('registrationFormData');
    }
    
    // ===== Check if User is Already Logged In =====
    function checkLoginStatus() {
        const currentUser = storage.get('currentUser');
        
        if (currentUser) {
            showToast('أنت مسجل دخول بالفعل', 'success');
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    }
    
    // ===== Initialize Page =====
    restoreFormData();
    checkLoginStatus();
    
    // Add custom CSS for auth page
    const authCSS = `
        <style>
        .strength-bar {
            width: 100%;
            height: 6px;
            background-color: var(--border-color);
            border-radius: 3px;
            overflow: hidden;
            margin-bottom: 0.5rem;
        }
        
        .strength-fill {
            height: 100%;
            transition: all 0.3s ease;
            border-radius: 3px;
        }
        
        .password-strength.weak .strength-fill {
            width: 25%;
            background-color: var(--danger-color);
        }
        
        .password-strength.fair .strength-fill {
            width: 50%;
            background-color: var(--warning-color);
        }
        
        .password-strength.good .strength-fill {
            width: 75%;
            background-color: #3498db;
        }
        
        .password-strength.strong .strength-fill {
            width: 100%;
            background-color: var(--success-color);
        }
        
        .strength-text {
            font-size: 0.9rem;
            font-weight: 600;
        }
        
        .password-strength.weak .strength-text { color: var(--danger-color); }
        .password-strength.fair .strength-text { color: var(--warning-color); }
        .password-strength.good .strength-text { color: #3498db; }
        .password-strength.strong .strength-text { color: var(--success-color); }
        
        .character-counter {
            font-size: 0.8rem;
            color: var(--text-light);
            text-align: left;
            margin-top: 0.25rem;
        }
        
        .character-counter.warning {
            color: var(--warning-color);
        }
        
        .auth-form {
            animation: fadeIn 0.3s ease;
        }
        
        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }
        
        .form-group input:focus,
        .form-group select:focus {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(52, 152, 219, 0.2);
        }
        
        .social-btn {
            position: relative;
            overflow: hidden;
        }
        
        .social-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
            transition: left 0.5s;
        }
        
        .social-btn:hover::before {
            left: 100%;
        }
        
        .checkbox-container {
            transition: all 0.3s ease;
        }
        
        .checkbox-container:hover {
            transform: translateX(2px);
        }
        
        @media (max-width: 768px) {
            .auth-container {
                margin: 1rem;
                border-radius: 15px;
            }
            
            .form-row {
                grid-template-columns: 1fr;
            }
            
            .social-buttons {
                flex-direction: column;
            }
        }
        </style>
    `;
    
    $('head').append(authCSS);
    
    console.log('صفحة تسجيل الدخول - تم تحميل الوظائف بنجاح!');
});

