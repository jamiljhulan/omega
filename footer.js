// Site footer. Styles live in site.css.
(function () {
    const slot = document.getElementById('footer-placeholder');
    if (!slot) return;
    const col = (title, links) => `<div><h3>${title}</h3><ul>${links.map(([h, l]) => `<li><a href="${h}">${l}</a></li>`).join('')}</ul></div>`;

    slot.innerHTML = `
    <footer class="oh-footer">
        <section class="oh-news" id="newsletter" aria-labelledby="oh-news-title"><div>
            <div>
                <h2 id="oh-news-title">Hear about new arrivals first</h2>
                <p>New pieces and subscriber offers by email. Unsubscribe anytime.</p>
            </div>
            <div>
                <form method="POST" action="https://53adb30d.sibforms.com/serve/MUIFAHsUqO6iIeLnwRz9E0okZv-N0lTq98esabXVi8Trh1FY0JEsYgqGDt4b_Kr9oQ2jfX7feNhIdw1q8LzHm6bnI0DcyxbRfhOpSb7DjOEC4oNyf9Ggp6skHRzIL0FDIP_nU88kD0LIpnbu-xUQi2OfrXBXsAkwQ_471CKw0-g0cB4OAhpRqg5_xLDo-BFyWEY8tNGn7gEivWDGSA==" target="oh-news-frame">
                    <input type="email" name="EMAIL" placeholder="Your email address" required aria-label="Email address" autocomplete="email">
                    <input type="text" name="email_address_check" value="" style="display:none" tabindex="-1" autocomplete="off">
                    <input type="hidden" name="locale" value="en">
                    <button class="oh-btn" type="submit">Subscribe</button>
                </form>
                <p class="oh-msg" role="status" hidden>Almost done. Check your inbox for the confirmation link.</p>
                <iframe name="oh-news-frame" title="Newsletter signup" hidden></iframe>
            </div>
        </div></section>

        <div class="oh-cols">
            <div>
                <a class="oh-logo" href="index.html">Omega <span>Hub</span></a>
                <p>Handbags, shoes and watches for women across California. You approve a video of your piece before it ships.</p>
                <div class="oh-contact">
                    <a href="https://instagram.com/hubluxoraa" target="_blank" rel="noopener"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.2"/></svg>@hubluxoraa</a>
                    <a href="mailto:hello@omegafashion.online"><svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2.5" y="4.5" width="19" height="15" rx="2"/><path d="m3 6 9 7 9-7"/></svg>hello@omegafashion.online</a>
                </div>
            </div>
            ${col('Shop', [['new-in.html', 'New in'], ['bags.html', 'Bags'], ['shoes.html', 'Shoes'], ['watches.html', 'Watches'], ['shop.html', 'Shop all'], ['sale.html', 'Sale']])}
            ${col('Help', [['shipping.html', 'Shipping'], ['returns.html', 'Returns'], ['track-order.html', 'Track your order'], ['faqs.html', 'FAQs'], ['about.html', 'About us']])}
            ${col('California', [['oakland.html', 'Oakland'], ['bay-area.html', 'Bay Area'], ['riverside.html', 'Riverside'], ['discover.html', 'Style guides'], ['blog.html', 'Journal']])}
        </div>

        <div class="oh-legal"><div>
            <span>&copy; ${new Date().getFullYear()} Omega Hub Online. All rights reserved.</span>
            <span><a href="privacy-policy.html">Privacy</a><a href="terms-of-service.html">Terms</a></span>
        </div></div>
    </footer>`;

    slot.querySelector('form').addEventListener('submit', () => {
        setTimeout(() => { slot.querySelector('.oh-msg').hidden = false; }, 400);
    });
})();
