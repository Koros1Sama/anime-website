// ===== Favorites Page JavaScript =====
$(document).ready(function() {
    
    // ===== Filter Functionality =====
    $('.filter-btn').on('click', function() {
        const filterValue = $(this).data('filter');
        
        // Update active button
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        // Filter items
        if (filterValue === 'all') {
            $('.favorite-item').fadeIn(300);
        } else {
            $('.favorite-item').each(function() {
                const categories = $(this).data('category');
                if (categories && categories.includes(filterValue)) {
                    $(this).fadeIn(300);
                } else {
                    $(this).fadeOut(300);
                }
            });
        }
        
        // Show toast notification
        const filterText = $(this).text().trim();
        showToast(`تم تطبيق فلتر: ${filterText}`, 'success', 2000);
    });
    
    // ===== Add to Favorites Functionality =====
    $('.add-to-favorites').on('click', function(e) {
        e.stopPropagation();
        
        const animeId = $(this).data('anime');
        const button = $(this);
        const icon = button.find('i');
        
        // Get current favorites from localStorage
        let favorites = storage.get('favorites', []);
        
        if (favorites.includes(animeId)) {
            // Remove from favorites
            favorites = favorites.filter(id => id !== animeId);
            button.removeClass('added');
            icon.removeClass('fas').addClass('far');
            showToast('تم إزالة الأنمي من المفضلة', 'warning');
        } else {
            // Add to favorites
            favorites.push(animeId);
            button.addClass('added');
            icon.removeClass('far').addClass('fas');
            showToast('تم إضافة الأنمي للمفضلة', 'success');
            
            // Add animation
            button.addClass('pulse');
            setTimeout(() => {
                button.removeClass('pulse');
            }, 600);
        }
        
        // Save to localStorage
        storage.set('favorites', favorites);
        updateFavoritesCount();
    });
    
    // ===== Update Favorites Count =====
    function updateFavoritesCount() {
        const favorites = storage.get('favorites', []);
        const count = favorites.length;
        
        // Update count in navigation or header
        let countBadge = $('.favorites-count');
        if (countBadge.length === 0) {
            countBadge = $('<span class="favorites-count badge">0</span>');
            $('.nav-link[href="favorites.html"]').append(countBadge);
        }
        
        countBadge.text(count);
        
        if (count > 0) {
            countBadge.show().addClass('pulse');
            setTimeout(() => {
                countBadge.removeClass('pulse');
            }, 600);
        } else {
            countBadge.hide();
        }
    }
    
    // ===== Initialize Favorites State =====
    function initializeFavorites() {
        const favorites = storage.get('favorites', []);
        
        $('.add-to-favorites').each(function() {
            const animeId = $(this).data('anime');
            const icon = $(this).find('i');
            
            if (favorites.includes(animeId)) {
                $(this).addClass('added');
                icon.removeClass('far').addClass('fas');
            }
        });
        
        updateFavoritesCount();
    }
    
    // ===== Anime Card Hover Effects =====
    $('.favorite-card').on('mouseenter', function() {
        $(this).find('.card-overlay').css('opacity', '1');
        $(this).find('img').css('transform', 'scale(1.1)');
    }).on('mouseleave', function() {
        $(this).find('.card-overlay').css('opacity', '0');
        $(this).find('img').css('transform', 'scale(1)');
    });
    
    // ===== Sort Functionality =====
    const sortSelect = $(`
        <div class="sort-container">
            <label for="sortSelect"><i class="fas fa-sort"></i> ترتيب حسب:</label>
            <select id="sortSelect" class="sort-select">
                <option value="name">الاسم</option>
                <option value="rating">التقييم</option>
                <option value="episodes">عدد الحلقات</option>
                <option value="year">سنة الإصدار</option>
            </select>
        </div>
    `);
    
    $('.filter-buttons').after(sortSelect);
    
    $('#sortSelect').on('change', function() {
        const sortBy = $(this).val();
        sortAnimeItems(sortBy);
        showToast(`تم ترتيب الأنميات حسب ${$(this).find('option:selected').text()}`, 'success', 2000);
    });
    
    function sortAnimeItems(sortBy) {
        const container = $('.favorites-grid');
        const items = container.children('.favorite-item').get();
        
        items.sort(function(a, b) {
            let aVal, bVal;
            
            switch(sortBy) {
                case 'name':
                    aVal = $(a).find('h3').text().toLowerCase();
                    bVal = $(b).find('h3').text().toLowerCase();
                    return aVal.localeCompare(bVal);
                    
                case 'rating':
                    aVal = parseFloat($(a).find('.card-info p:contains("التقييم")').text().match(/[\d.]+/)?.[0] || 0);
                    bVal = parseFloat($(b).find('.card-info p:contains("التقييم")').text().match(/[\d.]+/)?.[0] || 0);
                    return bVal - aVal; // Descending order
                    
                case 'episodes':
                    aVal = parseInt($(a).find('.card-info p:contains("الحلقات")').text().match(/\d+/)?.[0] || 0);
                    bVal = parseInt($(b).find('.card-info p:contains("الحلقات")').text().match(/\d+/)?.[0] || 0);
                    return bVal - aVal; // Descending order
                    
                case 'year':
                    aVal = parseInt($(a).find('.card-info p:contains("سنة")').text().match(/\d{4}/)?.[0] || 0);
                    bVal = parseInt($(b).find('.card-info p:contains("سنة")').text().match(/\d{4}/)?.[0] || 0);
                    return bVal - aVal; // Descending order
                    
                default:
                    return 0;
            }
        });
        
        // Animate the reordering
        container.fadeOut(200, function() {
            $.each(items, function(index, item) {
                container.append(item);
            });
            container.fadeIn(200);
        });
    }
    
    // ===== Statistics Animation =====
    function animateStats() {
        $('.anime-stats-table tbody tr').each(function(index) {
            $(this).css('opacity', '0').delay(index * 100).animate({
                opacity: 1
            }, 300);
        });
    }
    
    // ===== Intersection Observer for Stats =====
    if ('IntersectionObserver' in window) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateStats();
                    statsObserver.unobserve(entry.target);
                }
            });
        });
        
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            statsObserver.observe(statsSection);
        }
    }
    
    // ===== Export Favorites =====
    const exportBtn = $(`
        <button class="export-btn" title="تصدير المفضلة">
            <i class="fas fa-download"></i> تصدير المفضلة
        </button>
    `);
    
    $('.page-header .container').append(exportBtn);
    
    exportBtn.on('click', function() {
        const favorites = storage.get('favorites', []);
        
        if (favorites.length === 0) {
            showToast('لا توجد أنميات في المفضلة للتصدير', 'warning');
            return;
        }
        
        const favoritesList = favorites.map(id => {
            const card = $(`.add-to-favorites[data-anime="${id}"]`).closest('.favorite-item');
            const name = card.find('h3').text();
            const rating = card.find('.card-info p:contains("التقييم")').text();
            const episodes = card.find('.card-info p:contains("الحلقات")').text();
            
            return {
                id: id,
                name: name,
                rating: rating,
                episodes: episodes,
                dateAdded: new Date().toISOString()
            };
        });
        
        const dataStr = JSON.stringify(favoritesList, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = 'my-favorite-anime.json';
        link.click();
        
        showToast('تم تصدير قائمة المفضلة بنجاح', 'success');
    });
    
    // ===== Import Favorites =====
    const importBtn = $(`
        <button class="import-btn" title="استيراد المفضلة">
            <i class="fas fa-upload"></i> استيراد المفضلة
        </button>
    `);
    
    const fileInput = $('<input type="file" accept=".json" style="display: none;">');
    
    $('.page-header .container').append(importBtn).append(fileInput);
    
    importBtn.on('click', function() {
        fileInput.click();
    });
    
    fileInput.on('change', function(e) {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            try {
                const importedData = JSON.parse(e.target.result);
                const importedIds = importedData.map(item => item.id);
                
                storage.set('favorites', importedIds);
                initializeFavorites();
                
                showToast(`تم استيراد ${importedIds.length} أنمي للمفضلة`, 'success');
            } catch (error) {
                showToast('خطأ في قراءة الملف', 'error');
            }
        };
        reader.readAsText(file);
    });
    
    // ===== Search in Favorites =====
    const searchInput = $(`
        <div class="favorites-search">
            <input type="text" placeholder="ابحث في المفضلة..." id="favoritesSearch">
            <i class="fas fa-search"></i>
        </div>
    `);
    
    $('.filter-buttons').before(searchInput);
    
    $('#favoritesSearch').on('input', function() {
        const searchTerm = $(this).val().toLowerCase();
        
        $('.favorite-item').each(function() {
            const animeName = $(this).find('h3').text().toLowerCase();
            const animeGenres = $(this).find('.genre').map(function() {
                return $(this).text().toLowerCase();
            }).get().join(' ');
            
            if (animeName.includes(searchTerm) || animeGenres.includes(searchTerm)) {
                $(this).show();
            } else {
                $(this).hide();
            }
        });
    });
    
    // ===== Initialize Page =====
    initializeFavorites();
    
    // Add custom CSS for favorites page
    const favoritesCSS = `
        <style>
        .favorites-count {
            background: var(--accent-color);
            color: var(--white-color);
            border-radius: 50%;
            padding: 0.2rem 0.5rem;
            font-size: 0.8rem;
            margin-right: 0.5rem;
            min-width: 20px;
            text-align: center;
        }
        
        .sort-container {
            display: flex;
            align-items: center;
            gap: 1rem;
            margin-bottom: 2rem;
            justify-content: center;
        }
        
        .sort-select {
            padding: 0.5rem 1rem;
            border: 2px solid var(--border-color);
            border-radius: 25px;
            background-color: var(--white-color);
            cursor: pointer;
        }
        
        .export-btn, .import-btn {
            background: var(--gradient-accent);
            color: var(--white-color);
            border: none;
            padding: 0.75rem 1.5rem;
            border-radius: 25px;
            cursor: pointer;
            margin: 0 0.5rem;
            transition: all 0.3s ease;
        }
        
        .export-btn:hover, .import-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        }
        
        .favorites-search {
            position: relative;
            max-width: 400px;
            margin: 0 auto 2rem;
        }
        
        .favorites-search input {
            width: 100%;
            padding: 1rem 3rem 1rem 1rem;
            border: 2px solid var(--border-color);
            border-radius: 25px;
            font-size: 1rem;
        }
        
        .favorites-search i {
            position: absolute;
            left: 1rem;
            top: 50%;
            transform: translateY(-50%);
            color: var(--text-light);
        }
        
        .add-to-favorites.added {
            background: var(--gradient-secondary);
        }
        
        @media (max-width: 768px) {
            .sort-container {
                flex-direction: column;
                align-items: stretch;
            }
            
            .export-btn, .import-btn {
                margin: 0.25rem 0;
                width: 100%;
            }
        }
        </style>
    `;
    
    $('head').append(favoritesCSS);
    
    console.log('صفحة المفضلة - تم تحميل الوظائف بنجاح!');
});

