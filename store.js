// Renders catalog.js into any <div data-catalog="bags|shoes|watches|new|sale|all">, and product.html.
(function () {
    const all = window.OMEGA_PRODUCTS || [];
    const DM = 'https://ig.me/m/hubluxoraa';
    const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const price = p => `<div class="st-price">$${esc(p.price)}${p.was > p.price ? `<s>$${esc(p.was)}</s>` : ''}</div>`;
    const empty = (title, text) => `<div class="st-empty"><h2>${title}</h2><p>${text}</p><a class="oh-btn" href="${DM}" target="_blank" rel="noopener">Ask on Instagram</a></div>`;

    document.querySelectorAll('[data-catalog]').forEach(grid => {
        const type = grid.dataset.catalog;
        const base = all.filter(p => type === 'all' || (type === 'new' ? p.isNew : type === 'sale' ? p.was > p.price : p.category === type));
        const tools = document.querySelector('.st-tools');
        const draw = () => {
            let list = base.slice();
            if (tools && !tools.hidden) {
                const q = tools.querySelector('input').value.trim().toLowerCase();
                const sort = tools.querySelector('select').value;
                list = list.filter(p => (p.title + ' ' + p.description + ' ' + p.category).toLowerCase().includes(q));
                if (sort) list.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price);
            }
            grid.innerHTML = list.map(p => `<a class="st-card" href="product.html?id=${encodeURIComponent(p.id)}"><img src="${esc(p.image)}" alt="${esc(p.title)}" loading="lazy" width="600" height="600"><h3>${esc(p.title)}</h3>${price(p)}</a>`).join('')
                || (base.length ? empty('Nothing matches', 'Try another word, or ask us directly.') : empty('New collection coming soon', 'We are adding new pieces now. Message us to hear when they arrive.'));
        };
        if (tools && base.length) { tools.hidden = false; tools.addEventListener('input', draw); }
        draw();
    });

    const pdp = document.getElementById('product');
    if (pdp) {
        const p = all.find(x => x.id === new URLSearchParams(location.search).get('id'));
        if (!p) { pdp.innerHTML = empty('This piece is no longer listed', 'See what is new, or ask us for something similar.'); return; }
        document.title = `${p.title} | Omega Hub`;
        pdp.innerHTML = `<div class="st-pdp"><img src="${esc(p.image)}" alt="${esc(p.title)}" width="800" height="800"><div><h1>${esc(p.title)}</h1>${price(p)}<p>${esc(p.description)}</p><a class="oh-btn" href="${DM}?text=${encodeURIComponent(`Hi! I would like to order: ${p.title} ($${p.price})`)}" target="_blank" rel="noopener">Order by Instagram DM</a></div></div>`;
    }
})();
