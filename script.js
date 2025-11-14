// 等待 DOM 加载完成
document.addEventListener('DOMContentLoaded', function() {
    // 获取所有元素
    const filterButtons = document.querySelectorAll('.filter-btn');
    const resourceCategories = document.querySelectorAll('.resource-category');
    const searchInput = document.getElementById('searchInput');
    const resourceCards = document.querySelectorAll('.resource-card');

    let currentFilter = 'all';

    // 分类筛选功能
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的 active 类
            filterButtons.forEach(btn => btn.classList.remove('active'));

            // 为当前按钮添加 active 类
            this.classList.add('active');

            // 获取选中的分类
            const category = this.getAttribute('data-category');
            currentFilter = category;

            // 清空搜索框
            searchInput.value = '';

            // 显示/隐藏相应的分类
            filterResources(category);
        });
    });

    // 搜索功能
    searchInput.addEventListener('input', function() {
        const searchTerm = this.value.toLowerCase().trim();

        if (searchTerm === '') {
            // 如果搜索框为空，恢复到当前筛选状态
            filterResources(currentFilter);
            return;
        }

        // 显示所有分类
        resourceCategories.forEach(category => {
            category.classList.remove('hidden');
        });

        // 搜索所有资源卡片
        let hasResults = false;

        resourceCategories.forEach(category => {
            let categoryHasResults = false;
            const cards = category.querySelectorAll('.resource-card');

            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                const description = card.querySelector('.description').textContent.toLowerCase();
                const level = card.querySelector('.level').textContent.toLowerCase();
                const source = card.querySelector('.source').textContent.toLowerCase();

                // 检查是否匹配搜索词
                if (title.includes(searchTerm) ||
                    description.includes(searchTerm) ||
                    level.includes(searchTerm) ||
                    source.includes(searchTerm)) {
                    card.style.display = 'flex';
                    categoryHasResults = true;
                    hasResults = true;
                } else {
                    card.style.display = 'none';
                }
            });

            // 如果该分类没有匹配结果，隐藏整个分类
            if (!categoryHasResults) {
                category.classList.add('hidden');
            }
        });

        // 显示/隐藏无结果提示
        showNoResultsMessage(!hasResults, searchTerm);
    });

    // 筛选资源函数
    function filterResources(category) {
        removeNoResultsMessage();

        if (category === 'all') {
            // 显示所有分类和卡片
            resourceCategories.forEach(cat => {
                cat.classList.remove('hidden');
                const cards = cat.querySelectorAll('.resource-card');
                cards.forEach(card => card.style.display = 'flex');
            });
        } else {
            // 显示选中的分类，隐藏其他分类
            resourceCategories.forEach(cat => {
                const catCategory = cat.getAttribute('data-category');
                if (catCategory === category) {
                    cat.classList.remove('hidden');
                    const cards = cat.querySelectorAll('.resource-card');
                    cards.forEach(card => card.style.display = 'flex');
                } else {
                    cat.classList.add('hidden');
                }
            });
        }

        // 平滑滚动到内容区域
        if (category !== 'all') {
            const targetCategory = document.querySelector(`[data-category="${category}"]`);
            if (targetCategory) {
                setTimeout(() => {
                    targetCategory.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 100);
            }
        }
    }

    // 显示无结果提示
    function showNoResultsMessage(show, searchTerm) {
        removeNoResultsMessage();

        if (show) {
            const noResultsDiv = document.createElement('div');
            noResultsDiv.className = 'no-results';
            noResultsDiv.innerHTML = `
                <h3>未找到相关资源</h3>
                <p>没有找到与 "${searchTerm}" 相关的资源，请尝试其他关键词。</p>
            `;

            const main = document.querySelector('main');
            main.appendChild(noResultsDiv);
        }
    }

    // 移除无结果提示
    function removeNoResultsMessage() {
        const existingMessage = document.querySelector('.no-results');
        if (existingMessage) {
            existingMessage.remove();
        }
    }

    // 为资源链接添加占位符功能（实际使用时可替换为真实链接）
    const resourceLinks = document.querySelectorAll('.resource-link');
    resourceLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const resourceName = this.closest('.resource-card').querySelector('h3').textContent;
            alert(`提示：这是一个演示页面。\n\n在实际使用中，这里将跳转到 "${resourceName}" 的详细页面或外部链接。\n\n建议：请手动搜索该资源名称以获取更多信息。`);
        });
    });

    // 添加页面加载动画
    resourceCategories.forEach((category, index) => {
        category.style.animationDelay = `${index * 0.1}s`;
    });

    // 响应式导航栏固定效果
    let lastScroll = 0;
    const nav = document.querySelector('.filter-nav');

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll <= 0) {
            nav.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.1)';
        } else {
            nav.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.15)';
        }

        lastScroll = currentScroll;
    });

    // 添加键盘快捷键支持
    document.addEventListener('keydown', function(e) {
        // 按 / 键聚焦到搜索框
        if (e.key === '/' && document.activeElement !== searchInput) {
            e.preventDefault();
            searchInput.focus();
        }

        // 按 Escape 键清空搜索
        if (e.key === 'Escape' && document.activeElement === searchInput) {
            searchInput.value = '';
            searchInput.dispatchEvent(new Event('input'));
            searchInput.blur();
        }
    });

    // 添加搜索框占位符动画
    const placeholders = [
        '搜索资源名称或描述...',
        '试试搜索 "Duolingo"',
        '试试搜索 "A1"',
        '试试搜索 "播客"',
        '试试搜索 "词典"'
    ];

    let placeholderIndex = 0;

    setInterval(() => {
        if (document.activeElement !== searchInput && searchInput.value === '') {
            placeholderIndex = (placeholderIndex + 1) % placeholders.length;
            searchInput.placeholder = placeholders[placeholderIndex];
        }
    }, 3000);

    // 统计资源数量并在控制台显示
    console.log('=== 德语学习资源平台统计 ===');
    resourceCategories.forEach(category => {
        const categoryName = category.querySelector('h2').textContent;
        const cardCount = category.querySelectorAll('.resource-card').length;
        console.log(`${categoryName}: ${cardCount} 个资源`);
    });
    console.log(`总计: ${resourceCards.length} 个资源`);
    console.log('===========================');
});
