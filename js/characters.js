// ===== Characters Page JavaScript =====
$(document).ready(function() {
    
    // ===== Character Search Functionality =====
    $('#characterSearch, #searchBtn').on('input click', function(e) {
        if (e.type === 'click') e.preventDefault();
        
        const searchTerm = $('#characterSearch').val().toLowerCase().trim();
        
        $('.character-card').each(function() {
            const characterName = $(this).find('h3').text().toLowerCase();
            const animeName = $(this).find('.anime-name').text().toLowerCase();
            
            if (characterName.includes(searchTerm) || animeName.includes(searchTerm)) {
                $(this).fadeIn(300);
            } else {
                $(this).fadeOut(300);
            }
        });
        
        // Show search results count
        const visibleCards = $('.character-card:visible').length;
        showSearchResults(visibleCards, searchTerm);
    });
    
    function showSearchResults(count, term) {
        let resultsMessage = $('.search-results');
        
        if (resultsMessage.length === 0) {
            resultsMessage = $('<div class="search-results"></div>');
            $('.characters-grid').before(resultsMessage);
        }
        
        if (term) {
            resultsMessage.html(`
                <i class="fas fa-search"></i>
                تم العثور على <strong>${count}</strong> شخصية تحتوي على "<strong>${term}</strong>"
            `).show();
        } else {
            resultsMessage.hide();
        }
    }
    
    // ===== Modal Functionality =====
    const modal = $('#characterModal');
    const modalContent = $('#modalContent');
    const closeBtn = $('.close');
    
    // Character data (in real app, this would come from API)
    const characterData = {
        'eren': {
            name: 'إيرين ييجر',
            anime: 'Attack on Titan',
            image: '../images/attack_on_titan_2.jpg',
            description: 'الشخصية الرئيسية في أنمي Attack on Titan. شاب مصمم على القضاء على جميع العمالقة والانتقام لوالدته.',
            age: '19',
            height: '183 سم',
            abilities: ['تحول إلى عملاق', 'قوة الإرادة', 'القتال'],
            quotes: [
                'سأقضي على جميع العمالقة!',
                'إذا لم نقاتل، فلن ننتصر!',
                'الحرية هي أهم شيء في الحياة'
            ]
        },
        'naruto': {
            name: 'ناروتو أوزوماكي',
            anime: 'Naruto',
            image: '../images/naruto_2.webp',
            description: 'نينجا شاب من قرية الورق المخفية، يحلم بأن يصبح هوكاجي ويحصل على اعتراف الجميع.',
            age: '17',
            height: '166 سم',
            abilities: ['راسينجان', 'وضع الحكيم', 'كيوبي'],
            quotes: [
                'لن أتراجع أبداً، هذا هو طريق النينجا!',
                'سأصبح هوكاجي يوماً ما!',
                'الأصدقاء هم أهم شيء في الحياة'
            ]
        },
        'luffy': {
            name: 'مونكي دي لوفي',
            anime: 'One Piece',
            image: '../images/one_piece_2.jpg',
            description: 'قبطان طاقم قراصنة القبعة القشية، يحلم بأن يصبح ملك القراصنة ويجد الكنز الأسطوري One Piece.',
            age: '19',
            height: '174 سم',
            abilities: ['قوة المطاط', 'هاكي', 'جير الثاني والثالث'],
            quotes: [
                'سأصبح ملك القراصنة!',
                'لن أتخلى عن أصدقائي أبداً!',
                'المغامرة تنتظرنا!'
            ]
        },
        'deku': {
            name: 'إيزوكو ميدوريا',
            anime: 'My Hero Academia',
            image: '../images/my_hero_academia_2.jpg',
            description: 'طالب في أكاديمية يو إيه للأبطال، ولد بدون قوة خارقة لكنه ورث قوة One For All من All Might.',
            age: '16',
            height: '166 سم',
            abilities: ['One For All', 'Full Cowling', 'Detroit Smash'],
            quotes: [
                'سأصبح بطلاً عظيماً!',
                'Plus Ultra!',
                'لن أتخلى عن حلمي!'
            ]
        }
    };
    
    // Open modal with character details
    $('.view-details').on('click', function(e) {
        e.preventDefault();
        const characterId = $(this).data('character');
        
        // Show loading
        showLoading();
        
        // Simulate AJAX request
        setTimeout(() => {
            loadCharacterDetails(characterId);
            hideLoading();
        }, 800);
    });
    
    function loadCharacterDetails(characterId) {
        const character = characterData[characterId];
        
        if (!character) {
            showToast('لم يتم العثور على بيانات الشخصية', 'error');
            return;
        }
        
        const modalHTML = `
            <div class="character-modal-content">
                <div class="character-header">
                    <img src="${character.image}" alt="${character.name}" class="character-modal-image">
                    <div class="character-basic-info">
                        <h2>${character.name}</h2>
                        <p class="anime-title"><i class="fas fa-tv"></i> ${character.anime}</p>
                        <div class="character-stats-modal">
                            <div class="stat-item">
                                <i class="fas fa-birthday-cake"></i>
                                <span>العمر: ${character.age}</span>
                            </div>
                            <div class="stat-item">
                                <i class="fas fa-ruler-vertical"></i>
                                <span>الطول: ${character.height}</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="character-description">
                    <h3><i class="fas fa-info-circle"></i> الوصف</h3>
                    <p>${character.description}</p>
                </div>
                
                <div class="character-abilities">
                    <h3><i class="fas fa-magic"></i> القدرات</h3>
                    <div class="abilities-list">
                        ${character.abilities.map(ability => `<span class="ability-tag">${ability}</span>`).join('')}
                    </div>
                </div>
                
                <div class="character-quotes">
                    <h3><i class="fas fa-quote-right"></i> أشهر الأقوال</h3>
                    <div class="quotes-list">
                        ${character.quotes.map(quote => `
                            <blockquote class="character-quote">
                                <i class="fas fa-quote-left"></i>
                                ${quote}
                                <i class="fas fa-quote-right"></i>
                            </blockquote>
                        `).join('')}
                    </div>
                </div>
                
                <div class="character-actions">
                    <button class="action-btn favorite-character" data-character="${characterId}">
                        <i class="fas fa-heart"></i> إضافة للمفضلة
                    </button>
                    <button class="action-btn share-character" data-character="${characterId}">
                        <i class="fas fa-share"></i> مشاركة
                    </button>
                </div>
            </div>
        `;
        
        modalContent.html(modalHTML);
        modal.fadeIn(300);
        
        // Initialize modal actions
        initializeModalActions(characterId);
        
        showToast(`تم تحميل بيانات ${character.name}`, 'success', 2000);
    }
    
    function initializeModalActions(characterId) {
        // Favorite character
        $('.favorite-character').on('click', function() {
            const character = characterData[characterId];
            let favoriteCharacters = storage.get('favoriteCharacters', []);
            
            if (favoriteCharacters.includes(characterId)) {
                favoriteCharacters = favoriteCharacters.filter(id => id !== characterId);
                $(this).removeClass('active');
                showToast(`تم إزالة ${character.name} من المفضلة`, 'warning');
            } else {
                favoriteCharacters.push(characterId);
                $(this).addClass('active');
                showToast(`تم إضافة ${character.name} للمفضلة`, 'success');
            }
            
            storage.set('favoriteCharacters', favoriteCharacters);
        });
        
        // Share character
        $('.share-character').on('click', function() {
            const character = characterData[characterId];
            
            if (navigator.share) {
                navigator.share({
                    title: character.name,
                    text: `تعرف على شخصية ${character.name} من أنمي ${character.anime}`,
                    url: window.location.href
                });
            } else {
                // Fallback: copy to clipboard
                const shareText = `تعرف على شخصية ${character.name} من أنمي ${character.anime} - ${window.location.href}`;
                navigator.clipboard.writeText(shareText).then(() => {
                    showToast('تم نسخ رابط المشاركة', 'success');
                });
            }
        });
        
        // Check if character is already in favorites
        const favoriteCharacters = storage.get('favoriteCharacters', []);
        if (favoriteCharacters.includes(characterId)) {
            $('.favorite-character').addClass('active');
        }
    }
    
    // Close modal
    closeBtn.on('click', function() {
        modal.fadeOut(300);
    });
    
    $(window).on('click', function(e) {
        if (e.target === modal[0]) {
            modal.fadeOut(300);
        }
    });
    
    // Close modal with Escape key
    $(document).on('keydown', function(e) {
        if (e.key === 'Escape' && modal.is(':visible')) {
            modal.fadeOut(300);
        }
    });
    
    // ===== Character Categories Filter =====
    $('.category-item').on('click', function() {
        const categoryType = $(this).find('h3').text();
        
        // This would filter characters by category in a real app
        showToast(`تم اختيار فئة: ${categoryType}`, 'success', 2000);
        
        // Scroll to characters grid
        $('html, body').animate({
            scrollTop: $('.characters-grid').offset().top - 100
        }, 800);
    });
    
    // ===== Character Comparison Feature =====
    let selectedCharacters = [];
    
    $('.character-card').on('click', function(e) {
        if (e.target.closest('.view-details')) return;
        
        const characterId = $(this).data('character');
        const isSelected = $(this).hasClass('selected');
        
        if (isSelected) {
            // Deselect
            $(this).removeClass('selected');
            selectedCharacters = selectedCharacters.filter(id => id !== characterId);
        } else {
            // Select (max 3 characters)
            if (selectedCharacters.length >= 3) {
                showToast('يمكنك مقارنة 3 شخصيات كحد أقصى', 'warning');
                return;
            }
            
            $(this).addClass('selected');
            selectedCharacters.push(characterId);
        }
        
        updateComparisonButton();
    });
    
    function updateComparisonButton() {
        let compareBtn = $('.compare-characters-btn');
        
        if (compareBtn.length === 0) {
            compareBtn = $(`
                <button class="compare-characters-btn">
                    <i class="fas fa-balance-scale"></i>
                    مقارنة الشخصيات (<span class="count">0</span>)
                </button>
            `);
            $('.characters-grid').after(compareBtn);
            
            compareBtn.on('click', function() {
                if (selectedCharacters.length < 2) {
                    showToast('يجب اختيار شخصيتين على الأقل للمقارنة', 'warning');
                    return;
                }
                
                showCharacterComparison();
            });
        }
        
        compareBtn.find('.count').text(selectedCharacters.length);
        
        if (selectedCharacters.length > 0) {
            compareBtn.show().addClass('pulse');
            setTimeout(() => compareBtn.removeClass('pulse'), 600);
        } else {
            compareBtn.hide();
        }
    }
    
    function showCharacterComparison() {
        const comparisonHTML = `
            <div class="character-comparison">
                <h3><i class="fas fa-balance-scale"></i> مقارنة الشخصيات</h3>
                <div class="comparison-grid">
                    ${selectedCharacters.map(id => {
                        const character = characterData[id];
                        return `
                            <div class="comparison-card">
                                <img src="${character.image}" alt="${character.name}">
                                <h4>${character.name}</h4>
                                <p class="anime-name">${character.anime}</p>
                                <div class="comparison-stats">
                                    <div class="stat">العمر: ${character.age}</div>
                                    <div class="stat">الطول: ${character.height}</div>
                                    <div class="stat">القدرات: ${character.abilities.length}</div>
                                </div>
                            </div>
                        `;
                    }).join('')}
                </div>
                <button class="clear-comparison">
                    <i class="fas fa-times"></i> مسح المقارنة
                </button>
            </div>
        `;
        
        modalContent.html(comparisonHTML);
        modal.fadeIn(300);
        
        $('.clear-comparison').on('click', function() {
            selectedCharacters = [];
            $('.character-card').removeClass('selected');
            updateComparisonButton();
            modal.fadeOut(300);
            showToast('تم مسح المقارنة', 'success');
        });
    }
    
    // ===== Random Character Feature =====
    const randomBtn = $(`
        <button class="random-character-btn" title="شخصية عشوائية">
            <i class="fas fa-random"></i> شخصية عشوائية
        </button>
    `);
    
    $('.search-bar').after(randomBtn);
    
    randomBtn.on('click', function() {
        const characterIds = Object.keys(characterData);
        const randomId = characterIds[Math.floor(Math.random() * characterIds.length)];
        
        // Highlight the random character
        $('.character-card').removeClass('highlight');
        $(`.character-card[data-character="${randomId}"]`).addClass('highlight');
        
        // Scroll to the character
        const targetCard = $(`.character-card[data-character="${randomId}"]`);
        $('html, body').animate({
            scrollTop: targetCard.offset().top - 150
        }, 800);
        
        showToast(`تم اختيار ${characterData[randomId].name} عشوائياً!`, 'success');
        
        // Remove highlight after 3 seconds
        setTimeout(() => {
            targetCard.removeClass('highlight');
        }, 3000);
    });
    
    // ===== Character Statistics =====
    function showCharacterStats() {
        const totalCharacters = Object.keys(characterData).length;
        const animeCount = [...new Set(Object.values(characterData).map(c => c.anime))].length;
        const avgAge = Math.round(Object.values(characterData).reduce((sum, c) => sum + parseInt(c.age), 0) / totalCharacters);
        
        const statsHTML = `
            <div class="character-stats-widget">
                <h3><i class="fas fa-chart-bar"></i> إحصائيات الشخصيات</h3>
                <div class="stats-grid">
                    <div class="stat-card">
                        <i class="fas fa-users"></i>
                        <div class="stat-number">${totalCharacters}</div>
                        <div class="stat-label">إجمالي الشخصيات</div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-tv"></i>
                        <div class="stat-number">${animeCount}</div>
                        <div class="stat-label">عدد الأنميات</div>
                    </div>
                    <div class="stat-card">
                        <i class="fas fa-birthday-cake"></i>
                        <div class="stat-number">${avgAge}</div>
                        <div class="stat-label">متوسط العمر</div>
                    </div>
                </div>
            </div>
        `;
        
        $('.character-categories').after(statsHTML);
    }
    
    // ===== Initialize Page =====
    showCharacterStats();
    
    // Add custom CSS for characters page
    const charactersCSS = `
        <style>
        .search-results {
            text-align: center;
            padding: 1rem;
            background-color: var(--light-color);
            border-radius: 10px;
            margin-bottom: 2rem;
            color: var(--text-color);
        }
        
        .character-modal-content {
            max-height: 80vh;
            overflow-y: auto;
        }
        
        .character-header {
            display: flex;
            gap: 2rem;
            margin-bottom: 2rem;
            align-items: flex-start;
        }
        
        .character-modal-image {
            width: 200px;
            height: 250px;
            object-fit: cover;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        }
        
        .character-basic-info h2 {
            color: var(--dark-color);
            margin-bottom: 0.5rem;
        }
        
        .anime-title {
            color: var(--secondary-color);
            font-weight: 600;
            margin-bottom: 1rem;
        }
        
        .character-stats-modal {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        .stat-item {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            color: var(--text-light);
        }
        
        .stat-item i {
            color: var(--secondary-color);
            width: 20px;
        }
        
        .character-description,
        .character-abilities,
        .character-quotes {
            margin-bottom: 2rem;
        }
        
        .character-description h3,
        .character-abilities h3,
        .character-quotes h3 {
            color: var(--dark-color);
            margin-bottom: 1rem;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .abilities-list {
            display: flex;
            flex-wrap: wrap;
            gap: 0.5rem;
        }
        
        .ability-tag {
            background: var(--gradient-primary);
            color: var(--white-color);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            font-size: 0.9rem;
        }
        
        .quotes-list {
            display: flex;
            flex-direction: column;
            gap: 1rem;
        }
        
        .character-quote {
            background-color: var(--light-color);
            padding: 1rem;
            border-radius: 10px;
            border-right: 4px solid var(--secondary-color);
            font-style: italic;
            position: relative;
        }
        
        .character-quote .fa-quote-left {
            position: absolute;
            top: 0.5rem;
            right: 0.5rem;
            color: var(--secondary-color);
            opacity: 0.3;
        }
        
        .character-quote .fa-quote-right {
            position: absolute;
            bottom: 0.5rem;
            left: 0.5rem;
            color: var(--secondary-color);
            opacity: 0.3;
        }
        
        .character-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
            margin-top: 2rem;
        }
        
        .action-btn {
            background: var(--gradient-primary);
            color: var(--white-color);
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 0.5rem;
        }
        
        .action-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .action-btn.active {
            background: var(--gradient-secondary);
        }
        
        .character-card.selected {
            transform: scale(0.95);
            box-shadow: 0 0 0 3px var(--secondary-color);
        }
        
        .character-card.highlight {
            animation: highlight 1s ease-in-out 3;
        }
        
        @keyframes highlight {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.05); }
        }
        
        .compare-characters-btn {
            position: fixed;
            bottom: 20px;
            right: 20px;
            background: var(--gradient-accent);
            color: var(--white-color);
            border: none;
            padding: 1rem 1.5rem;
            border-radius: 50px;
            cursor: pointer;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
            z-index: 1000;
            display: none;
        }
        
        .compare-characters-btn:hover {
            transform: translateY(-3px);
            box-shadow: 0 15px 35px rgba(0, 0, 0, 0.3);
        }
        
        .random-character-btn {
            background: var(--gradient-secondary);
            color: var(--white-color);
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            margin: 1rem auto;
            display: block;
            transition: all 0.3s ease;
        }
        
        .random-character-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .comparison-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-bottom: 2rem;
        }
        
        .comparison-card {
            background-color: var(--light-color);
            padding: 1rem;
            border-radius: 10px;
            text-align: center;
        }
        
        .comparison-card img {
            width: 80px;
            height: 100px;
            object-fit: cover;
            border-radius: 8px;
            margin-bottom: 0.5rem;
        }
        
        .comparison-stats {
            display: flex;
            flex-direction: column;
            gap: 0.25rem;
            font-size: 0.9rem;
            color: var(--text-light);
        }
        
        .clear-comparison {
            background: var(--danger-color);
            color: var(--white-color);
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 20px;
            cursor: pointer;
            display: block;
            margin: 0 auto;
        }
        
        .character-stats-widget {
            background-color: var(--white-color);
            padding: 2rem;
            border-radius: 15px;
            box-shadow: 0 10px 30px var(--shadow-color);
            margin: 3rem 0;
        }
        
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1rem;
            margin-top: 1rem;
        }
        
        .stat-card {
            text-align: center;
            padding: 1rem;
            background: var(--gradient-primary);
            color: var(--white-color);
            border-radius: 10px;
        }
        
        .stat-card i {
            font-size: 2rem;
            margin-bottom: 0.5rem;
        }
        
        .stat-number {
            font-size: 2rem;
            font-weight: bold;
            margin-bottom: 0.25rem;
        }
        
        .stat-label {
            font-size: 0.9rem;
            opacity: 0.9;
        }
        
        @media (max-width: 768px) {
            .character-header {
                flex-direction: column;
                text-align: center;
            }
            
            .character-modal-image {
                width: 150px;
                height: 200px;
                margin: 0 auto;
            }
            
            .character-actions {
                flex-direction: column;
            }
            
            .compare-characters-btn {
                bottom: 80px;
                right: 10px;
                left: 10px;
                border-radius: 25px;
            }
        }
        </style>
    `;
    
    $('head').append(charactersCSS);
    
    console.log('صفحة الشخصيات - تم تحميل الوظائف بنجاح!');
});

