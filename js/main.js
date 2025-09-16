// ===== Main JavaScript File =====
$(document).ready(function() {
    
    // ===== Mobile Navigation Toggle =====
    const hamburger = $('.hamburger');
    const navMenu = $('.nav-menu');
    
    hamburger.on('click', function() {
        hamburger.toggleClass('active');
        navMenu.toggleClass('active');
    });
    
    // Close mobile menu when clicking on a link
    $('.nav-link').on('click', function() {
        hamburger.removeClass('active');
        navMenu.removeClass('active');
    });
    
    // ===== Image Slider (Simple WowSlider Alternative) =====
    let currentSlide = 0;
    const slides = $('.slider-image');
    const totalSlides = slides.length;
    
    function showSlide(index) {
        slides.removeClass('active');
        slides.eq(index).addClass('active');
    }
    
    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        showSlide(currentSlide);
    }
    
    // Auto-advance slides every 4 seconds
    if (slides.length > 0) {
        setInterval(nextSlide, 4000);
    }
    
    // ===== Smooth Scrolling =====
    $('a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const target = $(this.getAttribute('href'));
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });
    
    // ===== Scroll to Top Button =====
    const scrollTopBtn = $('<button class="scroll-top-btn"><i class="fas fa-arrow-up"></i></button>');
    $('body').append(scrollTopBtn);
    
    $(window).on('scroll', function() {
        if ($(window).scrollTop() > 300) {
            scrollTopBtn.addClass('show');
        } else {
            scrollTopBtn.removeClass('show');
        }
    });
    
    scrollTopBtn.on('click', function() {
        $('html, body').animate({scrollTop: 0}, 800);
    });
    
    // ===== Animate on Scroll =====
    function animateOnScroll() {
        $('.anime-card, .character-card, .favorite-item').each(function() {
            const elementTop = $(this).offset().top;
            const elementBottom = elementTop + $(this).outerHeight();
            const viewportTop = $(window).scrollTop();
            const viewportBottom = viewportTop + $(window).height();
            
            if (elementBottom > viewportTop && elementTop < viewportBottom) {
                $(this).addClass('fade-in-up');
            }
        });
    }
    
    $(window).on('scroll', animateOnScroll);
    animateOnScroll(); // Run on page load
    
    // ===== Toast Notification System =====
    window.showToast = function(message, type = 'success', duration = 3000) {
        const toast = $(`
            <div class="toast ${type}">
                <i class="fas ${getToastIcon(type)}"></i>
                <span>${message}</span>
            </div>
        `);
        
        $('body').append(toast);
        
        setTimeout(() => {
            toast.addClass('show');
        }, 100);
        
        setTimeout(() => {
            toast.removeClass('show');
            setTimeout(() => {
                toast.remove();
            }, 300);
        }, duration);
    };
    
    function getToastIcon(type) {
        switch(type) {
            case 'success': return 'fa-check-circle';
            case 'error': return 'fa-exclamation-circle';
            case 'warning': return 'fa-exclamation-triangle';
            default: return 'fa-info-circle';
        }
    }
    
    // ===== Form Validation Helper =====
    window.validateField = function(field, rules) {
        const value = field.val().trim();
        const errorElement = $(`#${field.attr('id')}Error`);
        let isValid = true;
        let errorMessage = '';
        
        // Required validation
        if (rules.required && !value) {
            isValid = false;
            errorMessage = 'هذا الحقل مطلوب';
        }
        
        // Email validation
        if (rules.email && value && !isValidEmail(value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
        }
        
        // Min length validation
        if (rules.minLength && value && value.length < rules.minLength) {
            isValid = false;
            errorMessage = `يجب أن يكون الحد الأدنى ${rules.minLength} أحرف`;
        }
        
        // Max length validation
        if (rules.maxLength && value && value.length > rules.maxLength) {
            isValid = false;
            errorMessage = `يجب أن يكون الحد الأقصى ${rules.maxLength} حرف`;
        }
        
        // Password strength validation
        if (rules.password && value) {
            const strength = getPasswordStrength(value);
            if (strength.score < 3) {
                isValid = false;
                errorMessage = 'كلمة المرور ضعيفة جداً';
            }
        }
        
        // Show/hide error message
        if (isValid) {
            field.removeClass('error');
            errorElement.hide().text('');
        } else {
            field.addClass('error');
            errorElement.show().text(errorMessage);
        }
        
        return isValid;
    };
    
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    
    function getPasswordStrength(password) {
        let score = 0;
        let feedback = [];
        
        if (password.length >= 8) score++;
        if (/[a-z]/.test(password)) score++;
        if (/[A-Z]/.test(password)) score++;
        if (/[0-9]/.test(password)) score++;
        if (/[^A-Za-z0-9]/.test(password)) score++;
        
        if (score < 2) {
            feedback.push('ضعيف جداً');
        } else if (score < 3) {
            feedback.push('ضعيف');
        } else if (score < 4) {
            feedback.push('متوسط');
        } else {
            feedback.push('قوي');
        }
        
        return { score, feedback: feedback.join(', ') };
    }
    
    // ===== Password Toggle Functionality =====
    $('.toggle-password').on('click', function() {
        const targetId = $(this).data('target');
        const passwordField = $(`#${targetId}`);
        const icon = $(this).find('i');
        
        if (passwordField.attr('type') === 'password') {
            passwordField.attr('type', 'text');
            icon.removeClass('fa-eye').addClass('fa-eye-slash');
        } else {
            passwordField.attr('type', 'password');
            icon.removeClass('fa-eye-slash').addClass('fa-eye');
        }
    });
    
    // ===== Loading Spinner =====
    window.showLoading = function() {
        const loader = $(`
            <div class="loading-overlay">
                <div class="loading-spinner">
                    <i class="fas fa-spinner fa-spin"></i>
                    <p>جاري التحميل...</p>
                </div>
            </div>
        `);
        $('body').append(loader);
    };
    
    window.hideLoading = function() {
        $('.loading-overlay').remove();
    };
    
    // ===== Search Functionality =====
    window.performSearch = function(query, items, searchFields) {
        const results = [];
        const searchTerm = query.toLowerCase().trim();
        
        if (!searchTerm) {
            return items;
        }
        
        items.each(function() {
            const item = $(this);
            let found = false;
            
            searchFields.forEach(field => {
                const fieldValue = item.find(field).text().toLowerCase();
                if (fieldValue.includes(searchTerm)) {
                    found = true;
                }
            });
            
            if (found) {
                results.push(item);
            }
        });
        
        return $(results);
    };
    
    // ===== Local Storage Helper =====
    window.storage = {
        set: function(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch (e) {
                console.error('Error saving to localStorage:', e);
                return false;
            }
        },
        
        get: function(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch (e) {
                console.error('Error reading from localStorage:', e);
                return defaultValue;
            }
        },
        
        remove: function(key) {
            try {
                localStorage.removeItem(key);
                return true;
            } catch (e) {
                console.error('Error removing from localStorage:', e);
                return false;
            }
        }
    };
    
    // ===== AJAX Helper =====
    window.ajaxRequest = function(options) {
        const defaults = {
            method: 'GET',
            dataType: 'json',
            timeout: 10000,
            beforeSend: function() {
                showLoading();
            },
            complete: function() {
                hideLoading();
            },
            error: function(xhr, status, error) {
                console.error('AJAX Error:', error);
                showToast('حدث خطأ في الاتصال', 'error');
            }
        };
        
        const settings = $.extend({}, defaults, options);
        return $.ajax(settings);
    };
    
    // ===== Explore Button Animation =====
    $('#exploreBtn').on('click', function() {
        $(this).addClass('pulse');
        setTimeout(() => {
            $(this).removeClass('pulse');
        }, 1000);
        
        // Scroll to featured anime section
        $('html, body').animate({
            scrollTop: $('.featured-anime').offset().top - 80
        }, 800);
        
        showToast('مرحباً بك في عالم الأنميات!', 'success');
    });
    
    // ===== Lazy Loading for Images =====
    function lazyLoadImages() {
        const images = $('img[data-src]');
        
        images.each(function() {
            const img = $(this);
            const rect = this.getBoundingClientRect();
            
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                img.attr('src', img.data('src'));
                img.removeAttr('data-src');
                img.addClass('loaded');
            }
        });
    }
    
    $(window).on('scroll', lazyLoadImages);
    lazyLoadImages(); // Run on page load
    
    // ===== Theme Toggle (Optional) =====
    const themeToggle = $('<button class="theme-toggle"><i class="fas fa-moon"></i></button>');
    $('.nav-container').append(themeToggle);
    
    themeToggle.on('click', function() {
        $('body').toggleClass('dark-theme');
        const icon = $(this).find('i');
        
        if ($('body').hasClass('dark-theme')) {
            icon.removeClass('fa-moon').addClass('fa-sun');
            storage.set('theme', 'dark');
        } else {
            icon.removeClass('fa-sun').addClass('fa-moon');
            storage.set('theme', 'light');
        }
    });
    
    // Load saved theme
    const savedTheme = storage.get('theme');
    if (savedTheme === 'dark') {
        $('body').addClass('dark-theme');
        themeToggle.find('i').removeClass('fa-moon').addClass('fa-sun');
    }
    
    // ===== Initialize Page =====
    console.log('عالم الأنميات - تم تحميل الموقع بنجاح!');
    
    // Add some initial animations
    setTimeout(() => {
        $('.hero-content').addClass('fade-in-up');
        $('.hero-image').addClass('slide-in-right');
    }, 500);
});

// ===== Additional CSS for JavaScript features =====
const additionalCSS = `
<style>
.scroll-top-btn {
    position: fixed;
    bottom: 20px;
    left: 20px;
    background: var(--gradient-primary);
    color: var(--white-color);
    border: none;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    cursor: pointer;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
    transition: all 0.3s ease;
    opacity: 0;
    visibility: hidden;
    z-index: 1000;
}

.scroll-top-btn.show {
    opacity: 1;
    visibility: visible;
}

.scroll-top-btn:hover {
    transform: translateY(-3px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
}

.loading-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.7);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    backdrop-filter: blur(5px);
}

.loading-spinner {
    text-align: center;
    color: var(--white-color);
}

.loading-spinner i {
    font-size: 3rem;
    margin-bottom: 1rem;
}

.loading-spinner p {
    font-size: 1.1rem;
    color: var(--white-color);
}

.theme-toggle {
    background: rgba(255, 255, 255, 0.1);
    color: var(--white-color);
    border: none;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-right: 1rem;
}

.theme-toggle:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
}

.error {
    border-color: var(--danger-color) !important;
    box-shadow: 0 0 0 2px rgba(231, 76, 60, 0.2);
}

.loaded {
    opacity: 1;
    transition: opacity 0.3s ease;
}

.dark-theme {
    --light-color: #2c3e50;
    --white-color: #34495e;
    --text-color: #ecf0f1;
    --text-light: #bdc3c7;
    --border-color: #7f8c8d;
}

.dark-theme .navbar {
    background: linear-gradient(135deg, #2c3e50 0%, #34495e 100%);
}

.dark-theme .featured-anime,
.dark-theme .contact-content,
.dark-theme .characters-content,
.dark-theme .favorites-content {
    background-color: #2c3e50;
}

@media (max-width: 768px) {
    .theme-toggle {
        margin-right: 0;
        margin-left: 1rem;
    }
    
    .scroll-top-btn {
        bottom: 80px;
        left: 15px;
        width: 45px;
        height: 45px;
    }
}
</style>
`;

// Inject additional CSS
$('head').append(additionalCSS);

