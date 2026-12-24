// Site header. Styles live in site.css.
(function () {
    const slot = document.getElementById('header-placeholder');
    if (!slot) return;
    const DM = 'https://ig.me/m/hubluxoraa';
    const links = [['new-in.html', 'New In'], ['bags.html', 'Bags'], ['shoes.html', 'Shoes'], ['watches.html', 'Watches'], ['sale.html', 'Sale'], ['blog.html', 'Journal'], ['about.html', 'About']];
    const page = location.pathname.split('/').pop() || 'index.html';
    const item = ([href, label]) => `<a href="${href}"${href === page || (href === 'blog.html' && page.startsWith('blog-')) ? ' aria-current="page"' : ''}>${label}</a>`;
    const ig = '<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".6" fill="currentColor"/></svg>';

    slot.innerHTML = `
    <header class="oh-header">
        <div class="oh-bar">Free shipping to California <a href="shipping.html">Delivery details</a></div>
        <div class="oh-row">
            <button class="oh-toggle" type="button" aria-label="Menu" aria-expanded="false" aria-controls="oh-drawer"><i></i><i></i><i></i></button>
            <a class="oh-logo" href="index.html" aria-label="Omega Hub home">Omega <span>Hub</span></a>
            <nav class="oh-nav" aria-label="Main"><ul>${links.map(l => `<li>${item(l)}</li>`).join('')}</ul></nav>
            <a class="oh-btn oh-cta" href="${DM}" target="_blank" rel="noopener" aria-label="Order by Instagram DM">${ig}<span>Order by DM</span></a>
        </div>
        <div class="oh-drawer" id="oh-drawer">
            <nav aria-label="Mobile">${links.map(item).join('')}
                <a class="oh-small" href="track-order.html">Track your order</a>
                <a class="oh-small" href="faqs.html">FAQs</a>
            </nav>
            <a class="oh-btn" href="${DM}" target="_blank" rel="noopener">${ig}Message @hubluxoraa</a>
        </div>
    </header>`;

    const header = slot.querySelector('.oh-header');
    const toggle = slot.querySelector('.oh-toggle');
    const drawer = slot.querySelector('.oh-drawer');
    const setOpen = open => {
        toggle.setAttribute('aria-expanded', open);
        drawer.classList.toggle('is-open', open);
        document.body.style.overflow = open ? 'hidden' : '';
    };
    const isOpen = () => drawer.classList.contains('is-open');
    toggle.addEventListener('click', () => setOpen(!isOpen()));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && isOpen()) { setOpen(false); toggle.focus(); } });
    window.matchMedia('(min-width:1061px)').addEventListener('change', e => { if (e.matches) setOpen(false); });

    // Hide on scroll down, show on scroll up or keyboard focus
    let last = 0;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        if (!isOpen() && Math.abs(y - last) > 6) { header.classList.toggle('is-hidden', y > last && y > 140); last = y; }
    }, { passive: true });
    header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
})();
