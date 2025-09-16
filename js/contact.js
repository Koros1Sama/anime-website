// ===== Contact Page JavaScript =====
$(document).ready(function() {
    
    // ===== Contact Form Validation & Submission =====
    $('#contactForm').on('submit', function(e) {
        e.preventDefault();
        
        const name = $('#contactName');
        const email = $('#contactEmail');
        const phone = $('#contactPhone');
        const subject = $('#contactSubject');
        const message = $('#contactMessage');
        
        let isValid = true;
        
        // Validate required fields
        if (!validateField(name, { required: true, minLength: 2 })) isValid = false;
        if (!validateField(email, { required: true, email: true })) isValid = false;
        if (!validateField(subject, { required: true })) isValid = false;
        if (!validateField(message, { required: true, minLength: 10, maxLength: 500 })) isValid = false;
        
        // Validate phone if provided
        if (phone.val().trim() && !validatePhoneNumber(phone)) isValid = false;
        
        if (isValid) {
            submitContactForm({
                name: name.val(),
                email: email.val(),
                phone: phone.val(),
                subject: subject.val(),
                message: message.val(),
                copyMe: $('#copyMe').is(':checked'),
                timestamp: new Date().toISOString()
            });
        }
    });
    
    function validatePhoneNumber(phoneField) {
        const phoneValue = phoneField.val().trim();
        const phoneRegex = /^(\+966|0)?[5][0-9]{8}$/; // Saudi phone number format
        const isValid = phoneRegex.test(phoneValue);
        
        if (!isValid) {
            phoneField.addClass('error');
            // No error message element for phone, so we'll create one
            let errorElement = $('#phoneError');
            if (errorElement.length === 0) {
                errorElement = $('<div class="error-message" id="phoneError"></div>');
                phoneField.after(errorElement);
            }
            errorElement.show().text('يرجى إدخال رقم هاتف صحيح (مثال: 0501234567)');
        } else {
            phoneField.removeClass('error');
            $('#phoneError').hide();
        }
        
        return isValid;
    }
    
    function submitContactForm(formData) {
        showLoading();
        
        // Simulate form submission
        setTimeout(() => {
            hideLoading();
            
            // Save message to localStorage (in real app, this would go to server)
            const messages = storage.get('contactMessages', []);
            messages.push(formData);
            storage.set('contactMessages', messages);
            
            // Show success message
            showToast('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success', 5000);
            
            // Clear form
            $('#contactForm')[0].reset();
            updateCharacterCount();
            
            // Send copy to user if requested
            if (formData.copyMe) {
                setTimeout(() => {
                    showToast('تم إرسال نسخة من الرسالة إلى بريدك الإلكتروني', 'success', 3000);
                }, 1000);
            }
            
            // Show confirmation modal
            showConfirmationModal(formData);
            
        }, 2000);
    }
    
    function showConfirmationModal(formData) {
        const confirmationHTML = `
            <div class="confirmation-content">
                <div class="confirmation-header">
                    <i class="fas fa-check-circle success-icon"></i>
                    <h2>تم إرسال رسالتك بنجاح!</h2>
                </div>
                
                <div class="message-summary">
                    <h3>ملخص الرسالة:</h3>
                    <div class="summary-item">
                        <strong>الاسم:</strong> ${formData.name}
                    </div>
                    <div class="summary-item">
                        <strong>البريد الإلكتروني:</strong> ${formData.email}
                    </div>
                    <div class="summary-item">
                        <strong>الموضوع:</strong> ${$('#contactSubject option:selected').text()}
                    </div>
                    <div class="summary-item">
                        <strong>الرسالة:</strong> ${formData.message.substring(0, 100)}${formData.message.length > 100 ? '...' : ''}
                    </div>
                </div>
                
                <div class="next-steps">
                    <h3>الخطوات التالية:</h3>
                    <ul>
                        <li><i class="fas fa-clock"></i> سنراجع رسالتك خلال 24 ساعة</li>
                        <li><i class="fas fa-reply"></i> سنرد عليك عبر البريد الإلكتروني</li>
                        <li><i class="fas fa-phone"></i> قد نتصل بك إذا كان الأمر عاجلاً</li>
                    </ul>
                </div>
                
                <div class="confirmation-actions">
                    <button class="btn-primary" onclick="$('#characterModal').fadeOut()">
                        <i class="fas fa-check"></i> حسناً
                    </button>
                    <button class="btn-secondary" onclick="window.location.href='index.html'">
                        <i class="fas fa-home"></i> العودة للرئيسية
                    </button>
                </div>
            </div>
        `;
        
        $('#modalContent').html(confirmationHTML);
        $('#characterModal').fadeIn(300);
    }
    
    // ===== Character Counter for Message =====
    $('#contactMessage').on('input', updateCharacterCount);
    
    function updateCharacterCount() {
        const message = $('#contactMessage').val();
        const currentLength = message.length;
        const maxLength = 500;
        
        $('#charCount').text(currentLength);
        
        const counter = $('.character-count');
        if (currentLength > maxLength * 0.8) {
            counter.addClass('warning');
        } else {
            counter.removeClass('warning');
        }
        
        if (currentLength > maxLength) {
            counter.addClass('error');
            $('#contactMessage').addClass('error');
        } else {
            counter.removeClass('error');
            $('#contactMessage').removeClass('error');
        }
    }
    
    // ===== FAQ Accordion =====
    $('.faq-question').on('click', function() {
        const faqItem = $(this).parent();
        const isActive = faqItem.hasClass('active');
        
        // Close all FAQ items
        $('.faq-item').removeClass('active');
        
        // Open clicked item if it wasn't active
        if (!isActive) {
            faqItem.addClass('active');
        }
    });
    
    // ===== Auto-fill Form from User Data =====
    function autoFillForm() {
        const currentUser = storage.get('currentUser');
        
        if (currentUser) {
            if (currentUser.firstName && currentUser.lastName) {
                $('#contactName').val(`${currentUser.firstName} ${currentUser.lastName}`);
            }
            if (currentUser.email) {
                $('#contactEmail').val(currentUser.email);
            }
            
            showToast('تم ملء البيانات تلقائياً من حسابك', 'success', 3000);
        }
    }
    
    // ===== Quick Contact Buttons =====
    const quickContactButtons = `
        <div class="quick-contact-buttons">
            <h3><i class="fas fa-rocket"></i> تواصل سريع</h3>
            <div class="quick-buttons">
                <button class="quick-btn" data-subject="technical">
                    <i class="fas fa-bug"></i>
                    مشكلة تقنية
                </button>
                <button class="quick-btn" data-subject="suggestion">
                    <i class="fas fa-lightbulb"></i>
                    اقتراح
                </button>
                <button class="quick-btn" data-subject="partnership">
                    <i class="fas fa-handshake"></i>
                    شراكة
                </button>
                <button class="quick-btn" data-subject="general">
                    <i class="fas fa-question"></i>
                    استفسار عام
                </button>
            </div>
        </div>
    `;
    
    $('.contact-form').before(quickContactButtons);
    
    $('.quick-btn').on('click', function() {
        const subjectValue = $(this).data('subject');
        const subjectText = $(this).text().trim();
        
        $('#contactSubject').val(subjectValue);
        $('#contactMessage').focus();
        
        // Pre-fill message based on subject
        let messageTemplate = '';
        switch(subjectValue) {
            case 'technical':
                messageTemplate = 'أواجه مشكلة تقنية في الموقع وهي: ';
                break;
            case 'suggestion':
                messageTemplate = 'لدي اقتراح لتحسين الموقع وهو: ';
                break;
            case 'partnership':
                messageTemplate = 'أرغب في مناقشة فرصة شراكة معكم: ';
                break;
            case 'general':
                messageTemplate = 'لدي استفسار عام وهو: ';
                break;
        }
        
        $('#contactMessage').val(messageTemplate);
        updateCharacterCount();
        
        showToast(`تم اختيار موضوع: ${subjectText}`, 'success', 2000);
        
        // Scroll to message field
        $('html, body').animate({
            scrollTop: $('#contactMessage').offset().top - 100
        }, 500);
    });
    
    // ===== Contact Information Click Actions =====
    $('.info-item').on('click', function() {
        const infoType = $(this).find('h3').text();
        
        if (infoType.includes('الهاتف')) {
            const phoneNumber = $(this).find('p').text().split('\n')[0];
            if (confirm(`هل تريد الاتصال على ${phoneNumber}؟`)) {
                window.location.href = `tel:${phoneNumber}`;
            }
        } else if (infoType.includes('البريد')) {
            const email = $(this).find('p').text().split('\n')[0];
            if (confirm(`هل تريد إرسال بريد إلكتروني إلى ${email}؟`)) {
                window.location.href = `mailto:${email}`;
            }
        } else if (infoType.includes('العنوان')) {
            const address = $(this).find('p').text();
            if (confirm('هل تريد فتح الخريطة؟')) {
                window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, '_blank');
            }
        }
    });
    
    // ===== Map Button Action =====
    $('.map-btn').on('click', function() {
        const address = 'الرياض، المملكة العربية السعودية، حي الملك فهد';
        window.open(`https://maps.google.com/?q=${encodeURIComponent(address)}`, '_blank');
    });
    
    // ===== Social Links Actions =====
    $('.social-link').on('click', function(e) {
        e.preventDefault();
        const platform = $(this).find('span').text();
        
        // Simulate social media links
        const socialUrls = {
            'Facebook': 'https://facebook.com/animeworld',
            'Twitter': 'https://twitter.com/animeworld',
            'Instagram': 'https://instagram.com/animeworld',
            'YouTube': 'https://youtube.com/animeworld',
            'Discord': 'https://discord.gg/animeworld'
        };
        
        if (socialUrls[platform]) {
            window.open(socialUrls[platform], '_blank');
        }
        
        showToast(`تم فتح ${platform}`, 'success', 2000);
    });
    
    // ===== Form Auto-save =====
    const contactFormFields = ['#contactName', '#contactEmail', '#contactPhone', '#contactSubject', '#contactMessage'];
    
    contactFormFields.forEach(field => {
        $(field).on('input change', function() {
            const formData = storage.get('contactFormData', {});
            formData[$(this).attr('id')] = $(this).val();
            storage.set('contactFormData', formData);
        });
    });
    
    // ===== Restore Form Data =====
    function restoreContactFormData() {
        const formData = storage.get('contactFormData', {});
        
        Object.keys(formData).forEach(fieldId => {
            $(`#${fieldId}`).val(formData[fieldId]);
        });
        
        updateCharacterCount();
    }
    
    // ===== Clear Form Data on Successful Submission =====
    function clearContactFormData() {
        storage.remove('contactFormData');
    }
    
    // ===== Contact Statistics =====
    function showContactStats() {
        const messages = storage.get('contactMessages', []);
        const totalMessages = messages.length;
        
        if (totalMessages > 0) {
            const statsHTML = `
                <div class="contact-stats">
                    <div class="stat-item">
                        <i class="fas fa-envelope"></i>
                        <span class="stat-number">${totalMessages}</span>
                        <span class="stat-label">رسالة مرسلة</span>
                    </div>
                </div>
            `;
            
            $('.contact-info-section').append(statsHTML);
        }
    }
    
    // ===== Live Chat Simulation =====
    const liveChatButton = `
        <button class="live-chat-btn" title="دردشة مباشرة">
            <i class="fas fa-comments"></i>
            <span class="chat-badge">متاح</span>
        </button>
    `;
    
    $('body').append(liveChatButton);
    
    $('.live-chat-btn').on('click', function() {
        showToast('خدمة الدردشة المباشرة ستكون متاحة قريباً!', 'info', 4000);
        
        // Simulate chat availability
        $(this).find('.chat-badge').text('غير متاح').removeClass('available').addClass('unavailable');
        
        setTimeout(() => {
            $(this).find('.chat-badge').text('متاح').removeClass('unavailable').addClass('available');
        }, 10000);
    });
    
    // ===== Initialize Page =====
    restoreContactFormData();
    autoFillForm();
    showContactStats();
    updateCharacterCount();
    
    // Add custom CSS for contact page
    const contactCSS = `
        <style>
        .character-count.warning {
            color: var(--warning-color);
        }
        
        .character-count.error {
            color: var(--danger-color);
        }
        
        .quick-contact-buttons {
            background-color: var(--light-color);
            padding: 2rem;
            border-radius: 15px;
            margin-bottom: 2rem;
        }
        
        .quick-contact-buttons h3 {
            text-align: center;
            margin-bottom: 1.5rem;
            color: var(--dark-color);
        }
        
        .quick-buttons {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
        }
        
        .quick-btn {
            background: var(--gradient-primary);
            color: var(--white-color);
            border: none;
            padding: 1rem;
            border-radius: 10px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
            justify-content: center;
        }
        
        .quick-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .info-item {
            cursor: pointer;
            transition: all 0.3s ease;
        }
        
        .info-item:hover {
            background-color: var(--light-color);
            border-radius: 10px;
            transform: translateX(5px);
        }
        
        .confirmation-content {
            text-align: center;
            padding: 2rem;
        }
        
        .confirmation-header {
            margin-bottom: 2rem;
        }
        
        .success-icon {
            font-size: 4rem;
            color: var(--success-color);
            margin-bottom: 1rem;
        }
        
        .confirmation-header h2 {
            color: var(--success-color);
            margin-bottom: 0;
        }
        
        .message-summary {
            background-color: var(--light-color);
            padding: 1.5rem;
            border-radius: 10px;
            margin-bottom: 2rem;
            text-align: right;
        }
        
        .summary-item {
            margin-bottom: 0.5rem;
            padding: 0.5rem 0;
            border-bottom: 1px solid var(--border-color);
        }
        
        .summary-item:last-child {
            border-bottom: none;
        }
        
        .next-steps ul {
            list-style: none;
            text-align: right;
        }
        
        .next-steps li {
            margin-bottom: 0.5rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .next-steps i {
            color: var(--secondary-color);
        }
        
        .confirmation-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
        }
        
        .btn-primary, .btn-secondary {
            padding: 0.75rem 1.5rem;
            border: none;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .btn-primary {
            background: var(--gradient-primary);
            color: var(--white-color);
        }
        
        .btn-secondary {
            background: var(--gradient-secondary);
            color: var(--white-color);
        }
        
        .btn-primary:hover, .btn-secondary:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .contact-stats {
            background: var(--gradient-accent);
            color: var(--white-color);
            padding: 1rem;
            border-radius: 10px;
            margin-top: 1rem;
            text-align: center;
        }
        
        .contact-stats .stat-item {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 0.5rem;
        }
        
        .contact-stats .stat-number {
            font-size: 2rem;
            font-weight: bold;
        }
        
        .contact-stats .stat-label {
            font-size: 0.9rem;
            opacity: 0.9;
        }
        
        .live-chat-btn {
            position: fixed;
            bottom: 20px;
            left: 20px;
            background: var(--gradient-accent);
            color: var(--white-color);
            border: none;
            width: 60px;
            height: 60px;
            border-radius: 50%;
            cursor: pointer;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
            z-index: 1000;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
        }
        
        .live-chat-btn:hover {
            transform: scale(1.1);
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
        }
        
        .chat-badge {
            position: absolute;
            top: -5px;
            right: -5px;
            background: var(--success-color);
            color: var(--white-color);
            font-size: 0.7rem;
            padding: 0.2rem 0.4rem;
            border-radius: 10px;
            white-space: nowrap;
        }
        
        .chat-badge.unavailable {
            background: var(--danger-color);
        }
        
        .faq-item.active .faq-answer {
            animation: slideDown 0.3s ease;
        }
        
        @keyframes slideDown {
            from {
                opacity: 0;
                max-height: 0;
            }
            to {
                opacity: 1;
                max-height: 200px;
            }
        }
        
        @media (max-width: 768px) {
            .quick-buttons {
                grid-template-columns: 1fr;
            }
            
            .confirmation-actions {
                flex-direction: column;
            }
            
            .live-chat-btn {
                bottom: 80px;
            }
        }
        </style>
    `;
    
    $('head').append(contactCSS);
    
    console.log('صفحة تواصل معنا - تم تحميل الوظائف بنجاح!');
});

