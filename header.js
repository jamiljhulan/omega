// Omega Hub global header (injected into #header-placeholder on every page)
const OH_IG = "https://ig.me/m/hubluxoraa";
const OH_MARK = `<svg class="oh-mark" viewBox="0 0 100 100" aria-hidden="true" focusable="false"><rect width="100" height="100" rx="22" fill="#0B0B0B"/><circle cx="50" cy="50" r="38" fill="none" stroke="#C9A45C" stroke-width="1.6" opacity=".55"/><path d="M31 72h12c-9.5-4.6-15-13.4-15-23.6C28 35.6 37.8 26 50 26s22 9.6 22 22.4c0 10.2-5.5 19-15 23.6h12" fill="none" stroke="#D9B66A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const OH_IG_ICON = `<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>`;
const OH_LINKS = [
    ["new-in.html", "New In"],
    ["bags.html", "Bags"],
    ["shoes.html", "Shoes"],
    ["watches.html", "Watches"],
    ["discover.html", "Collections"],
    ["blog.html", "Journal"],
    ["sale.html", "Sale", "oh-sale"],
];

const headerHTML = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600&family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">

    <header class="oh-header">
        <div class="oh-topbar" role="note">
            <p class="oh-msg is-on">Complimentary expedited shipping across California</p>
            <p class="oh-msg">An HD video of your exact piece before it ships</p>
            <p class="oh-msg">DM <a href="${OH_IG}" target="_blank" rel="noopener">@hubluxoraa</a> to order</p>
        </div>

        <div class="oh-bar">
            <button class="oh-toggle" aria-label="Open menu" aria-expanded="false" aria-controls="oh-drawer">
                <span></span><span></span><span></span>
            </button>

            <a href="index.html" class="oh-brand" aria-label="Omega Hub home">
                ${OH_MARK}
                <span class="oh-word">OMEGA HUB</span>
            </a>

            <nav class="oh-nav" aria-label="Main">
                <ul>
                    ${OH_LINKS.map(([h, t, c]) => `<li><a href="${h}" class="oh-link ${c || ""}">${t}</a></li>`).join("")}
                </ul>
            </nav>

            <a href="${OH_IG}" target="_blank" rel="noopener" class="oh-dm" aria-label="Order by Instagram DM">
                ${OH_IG_ICON}<span>DM to Order</span>
            </a>
        </div>

        <div class="oh-drawer" id="oh-drawer" aria-hidden="true">
            <nav aria-label="Mobile">
                ${OH_LINKS.map(([h, t, c]) => `<a href="${h}" class="oh-dlink ${c || ""}">${t}</a>`).join("")}
            </nav>
            <div class="oh-dfoot">
                <div class="oh-subcats"><a href="sunglasses.html">Sunglasses</a> &middot; <a href="belts.html">Belts</a> &middot; <a href="wallets.html">Wallets</a> &middot; <a href="jewelry.html">Jewelry</a> &middot; <a href="clothing.html">Clothing</a></div>
                <a href="contact.html" class="oh-dlink-sm">Contact us</a>
                <div class="oh-cities">We deliver to <a href="oakland.html">Oakland</a> &middot; <a href="bay-area.html">Bay Area</a> &middot; <a href="riverside.html">Riverside</a></div>
                <a href="${OH_IG}" target="_blank" rel="noopener" class="oh-dm oh-dm-lg">${OH_IG_ICON}<span>DM @hubluxoraa</span></a>
            </div>
        </div>
    </header>

    <style>
        :root { --oh-ink:#0B0B0B; --oh-gold:#C9A45C; --oh-gold-2:#D9B66A; --oh-line:#ECE8E1; --oh-cream:#FAF8F4; }
        body { padding-top: 112px; margin: 0; }

        .oh-header { position: fixed; inset: 0 0 auto 0; z-index: 1000; background: #fff;
            transition: transform .4s cubic-bezier(.16,1,.3,1), box-shadow .3s ease; }
        .oh-header.is-scrolled { box-shadow: 0 6px 24px rgba(0,0,0,.06); }

        /* Announcement bar */
        .oh-topbar { position: relative; height: 36px; background: var(--oh-ink); overflow: hidden; }
        .oh-msg { position: absolute; inset: 0; margin: 0; display: flex; align-items: center; justify-content: center;
            font: 500 .72rem/1 'Inter', sans-serif; letter-spacing: .18em; text-transform: uppercase; color: #EDE6D8;
            opacity: 0; transform: translateY(6px); transition: opacity .5s ease, transform .5s ease; white-space: nowrap; padding: 0 12px; }
        .oh-msg.is-on { opacity: 1; transform: none; }
        .oh-msg a { color: var(--oh-gold-2); text-decoration: none; margin: 0 .4em; }

        /* Main bar */
        .oh-bar { max-width: 1400px; margin: 0 auto; height: 76px; padding: 0 4%;
            display: grid; grid-template-columns: auto 1fr auto; align-items: center; gap: 32px;
            border-bottom: 1px solid var(--oh-line); }
        .oh-brand { display: inline-flex; align-items: center; gap: 12px; text-decoration: none; color: var(--oh-ink); white-space: nowrap; }
        .oh-mark { width: 38px; height: 38px; flex: none; }
        .oh-word { font: 600 1.3rem/1 'Playfair Display', Georgia, serif; letter-spacing: .16em; }

        .oh-nav ul { display: flex; justify-content: center; gap: 30px; list-style: none; margin: 0; padding: 0; }
        .oh-link { position: relative; display: inline-block; padding: 8px 0; white-space: nowrap; text-decoration: none;
            font: 600 .76rem/1 'Inter', sans-serif; letter-spacing: .16em; text-transform: uppercase; color: var(--oh-ink); transition: color .25s ease; }
        .oh-link::after { content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1.5px; background: var(--oh-gold);
            transform: scaleX(0); transform-origin: left; transition: transform .3s cubic-bezier(.19,1,.22,1); }
        .oh-link:hover, .oh-link.is-active { color: #8A6D33; }
        .oh-link:hover::after, .oh-link.is-active::after { transform: scaleX(1); }
        .oh-sale { color: #A4161A; }

        .oh-dm { display: inline-flex; align-items: center; gap: 8px; white-space: nowrap; text-decoration: none;
            padding: 11px 20px; border-radius: 999px; background: var(--oh-ink); color: #fff;
            font: 600 .74rem/1 'Inter', sans-serif; letter-spacing: .14em; text-transform: uppercase;
            transition: background .25s ease, color .25s ease, transform .2s ease; }
        .oh-dm:hover { background: var(--oh-gold); color: var(--oh-ink); transform: translateY(-1px); }

        /* Mobile */
        .oh-toggle { display: none; width: 40px; height: 40px; padding: 0; border: 0; background: none; cursor: pointer;
            flex-direction: column; align-items: center; justify-content: center; gap: 6px; }
        .oh-toggle span { display: block; width: 22px; height: 1.5px; background: var(--oh-ink); transition: transform .3s ease, opacity .3s ease; }
        .oh-toggle[aria-expanded="true"] span:nth-child(1) { transform: translateY(7.5px) rotate(45deg); }
        .oh-toggle[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
        .oh-toggle[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7.5px) rotate(-45deg); }

        .oh-drawer { position: fixed; top: 112px; left: 0; right: 0; bottom: 0; background: var(--oh-cream);
            padding: 32px 8% 40px; display: flex; flex-direction: column; justify-content: space-between;
            transform: translateX(-100%); transition: transform .4s cubic-bezier(.19,1,.22,1); overflow-y: auto; }
        .oh-drawer.is-open { transform: none; }
        .oh-drawer nav { display: flex; flex-direction: column; }
        .oh-dlink { font: 600 1.7rem/1.2 'Playfair Display', Georgia, serif; color: var(--oh-ink); text-decoration: none;
            padding: 14px 0; border-bottom: 1px solid var(--oh-line); }
        .oh-dlink.oh-sale { color: #A4161A; }
        .oh-dfoot { display: flex; flex-direction: column; gap: 18px; margin-top: 28px;
            font: 500 .8rem/1.6 'Inter', sans-serif; letter-spacing: .12em; text-transform: uppercase; color: #666; }
        .oh-dfoot a:not(.oh-dm) { color: #666; text-decoration: none; }
        .oh-subcats a { color: var(--oh-ink) !important; }
        .oh-dlink-sm { color: var(--oh-ink) !important; font-weight: 600; }
        .oh-dm-lg { justify-content: center; padding: 16px 24px; font-size: .8rem; }

        @media (max-width: 1180px) { .oh-nav ul { gap: 20px; } .oh-link { letter-spacing: .12em; } }
        @media (max-width: 1024px) {
            .oh-bar { grid-template-columns: 40px 1fr 40px; gap: 12px; }
            .oh-toggle { display: flex; }
            .oh-nav { display: none; }
            .oh-brand { justify-self: center; }
            .oh-bar > .oh-dm { padding: 0; width: 40px; height: 40px; justify-content: center; background: none; color: var(--oh-ink); }
            .oh-bar > .oh-dm span { display: none; }
        }
        @media (max-width: 420px) {
            .oh-word { font-size: 1.05rem; letter-spacing: .12em; }
            .oh-mark { width: 32px; height: 32px; }
            .oh-msg { font-size: .62rem; letter-spacing: .12em; }
        }
    </style>
`;

document.getElementById("header-placeholder").innerHTML = headerHTML;

(function initOmegaHeader() {
    const header = document.querySelector(".oh-header");
    const toggle = document.querySelector(".oh-toggle");
    const drawer = document.getElementById("oh-drawer");
    let open = false;

    // Mark the current page in the menu
    const here = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    document.querySelectorAll(".oh-link, .oh-dlink").forEach(a => {
        const h = a.getAttribute("href").toLowerCase();
        if (h === here || (here.startsWith("blog") && h === "blog.html")) {
            a.classList.add("is-active");
            a.setAttribute("aria-current", "page");
        }
    });

    // Rotating announcement messages
    const msgs = document.querySelectorAll(".oh-msg");
    let i = 0;
    if (msgs.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setInterval(() => {
            msgs[i].classList.remove("is-on");
            i = (i + 1) % msgs.length;
            msgs[i].classList.add("is-on");
        }, 4000);
    }

    // Mobile drawer
    function setOpen(v) {
        open = v;
        toggle.setAttribute("aria-expanded", v);
        toggle.setAttribute("aria-label", v ? "Close menu" : "Open menu");
        drawer.classList.toggle("is-open", v);
        drawer.setAttribute("aria-hidden", !v);
        document.body.style.overflow = v ? "hidden" : "";
    }
    toggle.addEventListener("click", () => setOpen(!open));
    document.addEventListener("keydown", e => { if (e.key === "Escape" && open) setOpen(false); });
    window.addEventListener("resize", () => { if (open && innerWidth > 1024) setOpen(false); });

    // Hide on scroll down, show on scroll up
    let last = 0;
    window.addEventListener("scroll", () => {
        const y = window.pageYOffset;
        header.classList.toggle("is-scrolled", y > 10);
        if (open) return;
        if (y <= 0 || y < last) header.style.transform = "translateY(0)";
        else if (y > last && y > 120) header.style.transform = "translateY(-100%)";
        last = y;
    }, { passive: true });
})();
