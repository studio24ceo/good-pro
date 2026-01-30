// App Logic
document.addEventListener('DOMContentLoaded', () => {
    initSearch();
    renderDashboard();

    // Initial load simulation
    console.log("App Initialized");
});

const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const dashboard = document.getElementById('dashboard');
const stockDetail = document.getElementById('stockDetail');

// --- Search Functionality ---
function initSearch() {
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.trim();
        if (query.length < 1) {
            searchResults.classList.add('hidden');
            return;
        }

        const matches = MOCK_DATA.stocks.filter(stock =>
            stock.name.includes(query) || stock.code.includes(query)
        );

        renderSearchResults(matches);
    });

    // Close search results when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box')) {
            searchResults.classList.add('hidden');
        }
    });
}

function renderSearchResults(matches) {
    searchResults.innerHTML = '';
    if (matches.length === 0) {
        searchResults.classList.add('hidden');
        return;
    }

    matches.forEach(stock => {
        const div = document.createElement('div');
        div.className = 'search-item';
        div.innerHTML = `
            <span class="name">${stock.name}</span>
            <span class="code">${stock.code}</span>
        `;
        div.addEventListener('click', () => {
            showStockDetail(stock);
            searchResults.classList.add('hidden');
            searchInput.value = ''; // Clear search
        });
        searchResults.appendChild(div);
    });

    searchResults.classList.remove('hidden');
}

// --- Dashboard Rendering ---
function renderDashboard() {
    // 1. Top Issues
    const newsList = document.getElementById('topNewsList');
    newsList.innerHTML = MOCK_DATA.issues.map(issue => `
        <li>
            <a href="#">${issue.title}</a>
            <span class="news-source">${issue.source}</span>
        </li>
    `).join('');

    // 2. Rising Stocks (Sorted by Rate Descending Mock)
    const risingStocks = [...MOCK_DATA.stocks].sort((a, b) => b.rate - a.rate).slice(0, 5);
    const risingList = document.getElementById('risingStocksList');
    risingList.innerHTML = risingStocks.map(stock => {
        const colorClass = stock.rate > 0 ? 'up-color' : (stock.rate < 0 ? 'down-color' : '');
        // Note: Inline styles for quick redness since we defined color vars but helper classes need specific application
        // Let's rely on a helper function for styling
        const style = stock.rate > 0 ? 'color: var(--up-color)' : (stock.rate < 0 ? 'color: var(--down-color)' : '');
        const symbol = stock.rate > 0 ? '▲' : (stock.rate < 0 ? '▼' : '-');

        return `
            <tr>
                <td><a href="#" onclick="handleStockClick('${stock.code}'); return false;">${stock.name}</a></td>
                <td style="${style}">${stock.price.toLocaleString()}</td>
                <td style="${style}">
                    ${symbol} ${Math.abs(stock.rate)}%
                </td>
            </tr>
        `;
    }).join('');

    // 3. Popular Themes
    const themeBox = document.getElementById('popularThemes');
    themeBox.innerHTML = MOCK_DATA.themes.map(theme => `
        <div class="chip">#${theme}</div>
    `).join('');
}

// --- Stock Detail View ---
function showStockDetail(stock) {
    // Hide dashboard, show detail
    dashboard.classList.add('hidden');
    stockDetail.classList.remove('hidden');

    // Populate Data
    document.getElementById('detailName').textContent = stock.name;
    document.getElementById('detailCode').textContent = stock.code;

    const priceEl = document.getElementById('detailPrice');
    const changeEl = document.getElementById('detailChange');

    priceEl.textContent = stock.price.toLocaleString();
    priceEl.style.color = stock.rate > 0 ? 'var(--up-color)' : (stock.rate < 0 ? 'var(--down-color)' : '#333');

    const symbol = stock.rate > 0 ? '▲' : (stock.rate < 0 ? '▼' : '-');
    changeEl.textContent = `${symbol} ${Math.abs(stock.change).toLocaleString()} (${stock.rate}%)`;
    changeEl.className = `change ${stock.rate > 0 ? 'up' : (stock.rate < 0 ? 'down' : '')}`;

    // Generate specific issues
    const issues = getStockIssues(stock.name);
    const issuesList = document.getElementById('stockIssues');
    issuesList.innerHTML = issues.map(title => `
        <li style="padding: 10px 0; border-bottom: 1px solid #eee;">
            <a href="#" style="display:block; font-size:15px;">${title}</a>
            <span style="font-size:12px; color:#999;">증권뉴스 · 1시간 전</span>
        </li>
    `).join('');
}

// Global handler for links in the dashboard table
window.handleStockClick = (code) => {
    const stock = MOCK_DATA.stocks.find(s => s.code === code);
    if (stock) {
        showStockDetail(stock);
    }
};
