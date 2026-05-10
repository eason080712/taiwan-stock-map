// ===== State =====
const state = {
  activeTopic: 'tech-supply-chain',
  activeTab: 'overview',
  priceData: {},      // ticker -> { price, change, changePercent }
  rawData: null,
  searchQuery: '',
  selectedTicker: null,
  expandedCards: new Set(),
  apiOk: false
};

// ===== TWSE API =====
const TWSE_API = 'https://openapi.twse.com.tw/v1/exchangeReport/STOCK_DAY_ALL';

async function fetchPrices() {
  setApiStatus('loading', '載入中...');
  try {
    const res = await fetch(TWSE_API, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();

    state.priceData = {};
    for (const item of data) {
      const price = parseFloat(item.ClosingPrice);
      if (isNaN(price)) continue;
      const rawChange = (item.Change || '').replace(/\s/g, '');
      const change = rawChange === '0' || rawChange === '' ? 0
        : parseFloat(rawChange.replace(/^\+/, '')) || 0;
      const prevPrice = price - change;
      const changePercent = prevPrice > 0 ? (change / prevPrice) * 100 : 0;
      state.priceData[item.Code] = { price, change, changePercent };
    }

    const now = new Date();
    document.getElementById('update-time').textContent =
      `${now.getHours().toString().padStart(2,'0')}:${now.getMinutes().toString().padStart(2,'0')}:${now.getSeconds().toString().padStart(2,'0')}`;
    setApiStatus('ok', '✓ 即時');
    state.apiOk = true;
  } catch (err) {
    console.warn('TWSE API error:', err);
    // API 失敗時保留週五收盤資料，不清空
    if (Object.keys(state.priceData).length === 0 && window.FRIDAY_PRICES) {
      state.priceData = window.FRIDAY_PRICES;
    }
    const hasData = Object.keys(state.priceData).length > 0;
    setApiStatus('error', hasData ? '⚠ 顯示05/08收盤' : '⚠ 無資料');
    state.apiOk = false;
  }
}

function setApiStatus(type, text) {
  const el = document.getElementById('api-status');
  el.className = 'api-status ' + type;
  el.textContent = text;
}

// ===== Data Helpers =====
function getActiveTopic() {
  return state.rawData.topics.find(t => t.id === state.activeTopic);
}

function getAllCompanies(topic) {
  return topic.layers.flatMap(l =>
    l.companies.map(c => ({
      ...c,
      layerId: l.id,
      layerName: l.shortName,
      layerColor: l.color,
      layerTextColor: l.textColor,
      ...getPriceInfo(c.ticker)
    }))
  );
}

function getPriceInfo(ticker) {
  const p = state.priceData[ticker];
  if (!p) return { price: null, change: null, changePercent: null };
  return p;
}

function getCellColor(changePercent, baseColor) {
  if (changePercent === null || isNaN(changePercent)) return baseColor;
  const clamped = Math.max(-5, Math.min(5, changePercent));
  if (clamped >= 0) {
    return d3.interpolateRgb(baseColor, '#22c55e')(clamped / 5 * 0.75);
  } else {
    return d3.interpolateRgb(baseColor, '#ef4444')(Math.abs(clamped) / 5 * 0.75);
  }
}

function formatChange(changePercent, change) {
  if (changePercent === null) return { text: '--', cls: 'flat' };
  const arrow = changePercent > 0 ? '▲' : changePercent < 0 ? '▼' : '─';
  const sign = changePercent > 0 ? '+' : '';
  const cls = changePercent > 0 ? 'up' : changePercent < 0 ? 'down' : 'flat';
  return {
    text: `${arrow}${sign}${changePercent.toFixed(2)}%`,
    absTxt: `${sign}${change !== null ? change.toFixed(2) : '--'}`,
    cls
  };
}

// ===== Sidebar =====
function renderSidebar() {
  const sidebar = document.getElementById('sidebar');
  sidebar.innerHTML = `<div class="sidebar-section-title">產業主題</div>`;
  for (const topic of state.rawData.topics) {
    const div = document.createElement('div');
    div.className = 'topic-item' + (topic.id === state.activeTopic ? ' active' : '');
    div.dataset.topicId = topic.id;
    div.innerHTML = `<span class="topic-icon">${topic.icon}</span><span class="topic-name">${topic.name}</span>`;
    div.addEventListener('click', () => switchTopic(topic.id));
    sidebar.appendChild(div);
  }
}

function switchTopic(topicId) {
  state.activeTopic = topicId;
  state.selectedTicker = null;
  state.expandedCards.clear();
  document.querySelectorAll('.topic-item').forEach(el => {
    el.classList.toggle('active', el.dataset.topicId === topicId);
  });
  renderActiveView();
}

// ===== Tabs =====
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.tab-btn').forEach(el => {
    el.classList.toggle('active', el.dataset.tab === tabId);
  });
  renderContent();
}

// ===== Treemap (D3) =====
function renderTreemap() {
  const container = document.getElementById('treemap-container');
  if (!container) return;

  const topic = getActiveTopic();
  const width = container.clientWidth;
  const height = Math.max(340, Math.min(480, window.innerHeight * 0.42));

  container.innerHTML = '';

  // Legend
  const legendDiv = document.createElement('div');
  legendDiv.id = 'treemap-legend';
  legendDiv.innerHTML = `
    ${topic.layers.map(l => `
      <div class="legend-item">
        <div class="legend-dot" style="background:${l.color}"></div>
        <span>${l.shortName}</span>
      </div>`).join('')}
    <div class="legend-scale">
      <span>跌5%</span>
      <div class="legend-bar"></div>
      <span>漲5%</span>
    </div>`;
  container.appendChild(legendDiv);

  const svg = d3.select(container)
    .append('svg')
    .attr('id', 'treemap-svg')
    .attr('width', width)
    .attr('height', height);

  // Tooltip
  const tooltip = document.getElementById('tooltip');

  const hierarchyData = {
    name: 'root',
    children: topic.layers.map(layer => ({
      name: layer.name,
      layerId: layer.id,
      color: layer.color,
      textColor: layer.textColor,
      children: layer.companies.map(c => ({
        ...c,
        layerColor: layer.color,
        layerTextColor: layer.textColor,
        value: 1,
        ...getPriceInfo(c.ticker)
      }))
    }))
  };

  const root = d3.hierarchy(hierarchyData)
    .sum(d => d.value)
    .sort((a, b) => b.value - a.value);

  d3.treemap()
    .size([width, height])
    .paddingOuter(6)
    .paddingTop(26)
    .paddingInner(3)
    .round(true)(root);

  // Layer group backgrounds + labels
  const layerGroups = svg.selectAll('.layer-group')
    .data(root.children)
    .join('g')
    .attr('class', 'layer-group');

  layerGroups.append('rect')
    .attr('class', 'layer-bg')
    .attr('x', d => d.x0)
    .attr('y', d => d.y0)
    .attr('width', d => d.x1 - d.x0)
    .attr('height', d => d.y1 - d.y0)
    .attr('fill', d => d.data.color)
    .attr('rx', 6);

  layerGroups.append('text')
    .attr('class', 'layer-label')
    .attr('x', d => d.x0 + 7)
    .attr('y', d => d.y0 + 6)
    .text(d => d.data.name)
    .attr('fill', d => d.data.textColor);

  // Company cells
  const cells = svg.selectAll('.company-cell')
    .data(root.leaves())
    .join('g')
    .attr('class', d =>
      'company-cell' + (d.data.ticker === state.selectedTicker ? ' selected' : ''))
    .attr('transform', d => `translate(${d.x0},${d.y0})`);

  cells.append('rect')
    .attr('width', d => Math.max(0, d.x1 - d.x0))
    .attr('height', d => Math.max(0, d.y1 - d.y0))
    .attr('fill', d => getCellColor(d.data.changePercent, d.data.layerColor));

  cells.each(function(d) {
    const w = d.x1 - d.x0;
    const h = d.y1 - d.y0;
    const g = d3.select(this);
    const cx = w / 2, cy = h / 2;

    if (w < 30 || h < 20) return;

    const hasPrice = d.data.price !== null;
    const { text: changeTxt, cls: changeCls } = formatChange(d.data.changePercent, d.data.change);

    if (h >= 70 && hasPrice) {
      g.append('text').attr('class', 'cell-ticker').attr('x', cx).attr('y', cy - 16).text(d.data.ticker);
      g.append('text').attr('class', 'cell-name').attr('x', cx).attr('y', cy - 2).text(d.data.name);
      g.append('text').attr('class', 'cell-change')
        .attr('x', cx).attr('y', cy + 12)
        .attr('fill', changeCls === 'up' ? '#4ade80' : changeCls === 'down' ? '#f87171' : '#94a3b8')
        .text(changeTxt);
      if (w > 60) {
        g.append('text').attr('class', 'cell-price').attr('x', cx).attr('y', cy + 24)
          .text(`NT$${d.data.price.toFixed(1)}`);
      }
    } else if (h >= 44) {
      g.append('text').attr('class', 'cell-ticker').attr('x', cx).attr('y', cy - 7).text(d.data.ticker);
      if (w > 50) {
        g.append('text').attr('class', 'cell-name').attr('x', cx).attr('y', cy + 6).text(d.data.name);
      }
    } else {
      g.append('text').attr('class', 'cell-ticker').attr('x', cx).attr('y', cy).text(d.data.ticker);
    }
  });

  // Events
  cells
    .on('mousemove', function(event, d) {
      const { text: changeTxt, absTxt, cls } = formatChange(d.data.changePercent, d.data.change);
      const priceHtml = d.data.price !== null
        ? `<div class="tt-price">NT$ ${d.data.price.toFixed(2)}</div>
           <div class="tt-change-${cls}">${changeTxt} (${absTxt})</div>`
        : `<div class="tt-change-flat">股價載入中...</div>`;

      tooltip.innerHTML = `
        <div class="tt-header">
          <span class="tt-ticker">${d.data.ticker}</span>
          <span class="tt-name">${d.data.name}</span>
        </div>
        ${priceHtml}
        <hr class="tt-divider">
        <div class="tt-row"><span>毛利率</span><span>${d.data.gross_margin}</span></div>
        <div class="tt-row"><span>關鍵驅動</span><span>${d.data.key_driver}</span></div>
        <div class="tt-row"><span>風險</span><span>${d.data.risk}</span></div>`;

      const tx = Math.min(event.clientX + 14, window.innerWidth - 260);
      const ty = Math.min(event.clientY + 14, window.innerHeight - 180);
      tooltip.style.left = tx + 'px';
      tooltip.style.top = ty + 'px';
      tooltip.classList.add('visible');
    })
    .on('mouseleave', () => tooltip.classList.remove('visible'))
    .on('click', function(event, d) {
      state.selectedTicker = state.selectedTicker === d.data.ticker ? null : d.data.ticker;
      svg.selectAll('.company-cell')
        .classed('selected', dd => dd.data.ticker === state.selectedTicker);
      scrollToCard(d.data.ticker);
    });
}

function scrollToCard(ticker) {
  const card = document.querySelector(`.company-card[data-ticker="${ticker}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    state.expandedCards.add(ticker);
    renderCards(true);
  }
}

// ===== Company Cards =====
function renderCards(skipScroll) {
  const topic = getActiveTopic();
  const all = getAllCompanies(topic);
  const q = state.searchQuery.toLowerCase();
  const filtered = q
    ? all.filter(c => c.ticker.includes(q) || c.name.includes(q) || c.fullName.includes(q))
    : all;

  const container = document.getElementById('cards-container');
  if (!container) return;

  container.innerHTML = `
    <div id="cards-header">
      <div id="cards-title">共 ${filtered.length} 家公司</div>
    </div>
    <div id="cards-grid"></div>`;

  const grid = container.querySelector('#cards-grid');

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="no-results">找不到「${state.searchQuery}」相關公司</div>`;
    return;
  }

  for (const c of filtered) {
    const isSelected = c.ticker === state.selectedTicker;
    const isExpanded = state.expandedCards.has(c.ticker);
    const { text: changeTxt, cls: changeCls } = formatChange(c.changePercent, c.change);

    const card = document.createElement('div');
    card.className = 'company-card' + (isSelected ? ' selected' : '');
    card.dataset.ticker = c.ticker;
    card.style.borderTopColor = c.layerColor;

    const priceHtml = c.price !== null
      ? `<div class="card-price-row">
           <span class="card-price">NT$ ${c.price.toFixed(2)}</span>
           <span class="card-change ${changeCls}">${changeTxt}</span>
         </div>`
      : `<div class="card-no-data">--</div>`;

    card.innerHTML = `
      <div class="card-header">
        <span class="card-ticker">${c.ticker}</span>
        <span class="card-badge" style="background:${c.layerColor}22;color:${c.layerTextColor}">${c.layerName}</span>
      </div>
      <div class="card-name">${c.fullName}</div>
      ${priceHtml}
      <hr class="card-divider">
      <div class="card-meta">
        <div>毛利率：${c.gross_margin}</div>
        <div>驅動：${c.key_driver}</div>
      </div>
      <div class="card-detail${isExpanded ? ' visible' : ''}">
        <div class="card-detail-desc">${c.desc}</div>
        <div class="card-detail-row">
          <span class="detail-label">風險</span>
          <span class="detail-value risk-text">${c.risk}</span>
        </div>
        <div class="card-detail-row">
          <span class="detail-label">敏感度</span>
          <span class="detail-value">${c.sensitivity}</span>
        </div>
      </div>`;

    card.addEventListener('click', () => {
      state.selectedTicker = isSelected ? null : c.ticker;
      if (state.expandedCards.has(c.ticker)) {
        state.expandedCards.delete(c.ticker);
      } else {
        state.expandedCards.add(c.ticker);
      }
      renderCards(true);
      // Sync treemap selection
      if (document.getElementById('treemap-svg')) {
        d3.selectAll('.company-cell')
          .classed('selected', d => d.data.ticker === state.selectedTicker);
      }
    });

    grid.appendChild(card);
  }

  if (!skipScroll && state.selectedTicker) {
    const sel = grid.querySelector(`.company-card[data-ticker="${state.selectedTicker}"]`);
    if (sel) sel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }
}

// ===== Relations Tab =====
function renderRelations() {
  const topic = getActiveTopic();
  const container = document.getElementById('relations-container');
  if (!container) return;

  let html = `
    <div class="relation-title">${topic.icon} ${topic.name} 上下游關聯</div>
    <div class="relation-subtitle">點擊公司可查看詳細資訊</div>
    <div class="supply-chain-flow">`;

  for (let i = 0; i < topic.layers.length; i++) {
    const layer = topic.layers[i];
    const priceInfos = layer.companies.map(c => ({ ...c, ...getPriceInfo(c.ticker) }));

    html += `
      <div class="flow-layer">
        <div class="flow-layer-label" style="background:${layer.color}22;color:${layer.textColor}">${layer.shortName}</div>
        <div class="flow-companies" style="border-color:${layer.color}44">
          ${priceInfos.map(c => {
            const { text, cls } = formatChange(c.changePercent, c.change);
            return `<div class="flow-company" data-ticker="${c.ticker}">
              <div class="ticker">${c.ticker} <span class="card-change ${cls}" style="font-size:10px">${text}</span></div>
              <div class="fname">${c.name}</div>
            </div>`;
          }).join('')}
        </div>
      </div>
      ${i < topic.layers.length - 1 ? '<div class="flow-arrow">↓</div>' : ''}`;
  }

  html += `</div>`;

  // Cycle section
  html += `
    <div class="cycle-section">
      <div class="cycle-title">⏱️ 景氣傳導順序</div>
      <div class="cycle-steps">
        <div class="cycle-step">
          <div class="step-num">1</div>
          <div class="step-label">上游訊號</div>
          <div class="step-detail">矽晶圓報價回升<br>設備商接單增加</div>
        </div>
        <div class="cycle-arrow">→</div>
        <div class="cycle-step">
          <div class="step-num">2</div>
          <div class="step-label">中游確認</div>
          <div class="step-detail">晶圓廠稼動率>90%<br>IC設計庫存去化</div>
        </div>
        <div class="cycle-arrow">→</div>
        <div class="cycle-step">
          <div class="step-num">3</div>
          <div class="step-label">下游跟進</div>
          <div class="step-detail">封測稼動率>85%<br>系統廠出貨量增加</div>
        </div>
        <div class="cycle-arrow">→</div>
        <div class="cycle-step">
          <div class="step-num" style="background:#15803d">★</div>
          <div class="step-label">景氣旺季</div>
          <div class="step-detail">股價通常提前<br>6-9個月反映</div>
        </div>
      </div>
    </div>`;

  container.innerHTML = html;

  // Events
  container.querySelectorAll('.flow-company').forEach(el => {
    el.addEventListener('click', () => {
      state.selectedTicker = el.dataset.ticker;
      switchTab('cards');
    });
  });
}

// ===== Active View =====
function renderContent() {
  const content = document.getElementById('content');
  content.innerHTML = '';

  if (state.activeTab === 'overview') {
    const treemapDiv = document.createElement('div');
    treemapDiv.id = 'treemap-container';
    content.appendChild(treemapDiv);

    const cardsDiv = document.createElement('div');
    cardsDiv.id = 'cards-container';
    content.appendChild(cardsDiv);

    renderTreemap();
    renderCards();
  } else if (state.activeTab === 'cards') {
    const cardsDiv = document.createElement('div');
    cardsDiv.id = 'cards-container';
    content.appendChild(cardsDiv);
    renderCards();
  } else if (state.activeTab === 'relations') {
    const relDiv = document.createElement('div');
    relDiv.id = 'relations-container';
    relDiv.className = 'relations-view';
    content.appendChild(relDiv);
    renderRelations();
  }
}

function renderActiveView() {
  renderSidebar();
  renderContent();
}

// ===== Search =====
function initSearch() {
  const input = document.getElementById('search-input');
  input.addEventListener('input', e => {
    state.searchQuery = e.target.value.trim();
    if (state.searchQuery) {
      if (state.activeTab !== 'cards') {
        switchTab('cards');
        document.querySelectorAll('.tab-btn').forEach(el =>
          el.classList.toggle('active', el.dataset.tab === 'cards'));
        return;
      }
    }
    renderCards();
  });
}

// ===== Resize =====
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    if (state.activeTab === 'overview') renderTreemap();
  }, 200);
});

// ===== Refresh Button =====
function initRefreshBtn() {
  document.getElementById('refresh-btn').addEventListener('click', async () => {
    await fetchPrices();
    renderContent();
  });
}

// ===== Tab Events =====
function initTabs() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => switchTab(btn.dataset.tab));
  });
}

// ===== Auto Refresh =====
function startAutoRefresh() {
  setInterval(async () => {
    await fetchPrices();
    // Silently update prices in current view
    if (state.activeTab === 'overview') {
      renderTreemap();
      renderCards(true);
    } else if (state.activeTab === 'cards') {
      renderCards(true);
    } else if (state.activeTab === 'relations') {
      renderRelations();
    }
  }, 60000);
}

// ===== Init =====
async function init() {
  if (!window.STOCKS_DATA) {
    document.getElementById('content').innerHTML =
      '<div class="error-msg">⚠️ 無法載入資料，請確認 data/stocks-data.js 存在</div>';
    return;
  }
  state.rawData = window.STOCKS_DATA;

  // 先用週五收盤價預載，讓畫面立即顯示
  if (window.FRIDAY_PRICES) {
    state.priceData = window.FRIDAY_PRICES;
    const el = document.getElementById('update-time');
    if (el) el.textContent = '2026-05-08';
    setApiStatus('ok', '05/08 收盤');
  }

  renderSidebar();
  initTabs();
  initSearch();
  initRefreshBtn();

  // 先渲染，再嘗試更新即時價格
  renderActiveView();

  // 嘗試從 API 取得最新資料
  await fetchPrices();
  renderActiveView();
  startAutoRefresh();
}

document.addEventListener('DOMContentLoaded', init);
