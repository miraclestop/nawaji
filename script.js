// =====================================
// 1. TRANSLATIONS
// =====================================

const translations = {
    ar: {
        page_title: "تعاونية النواجي الفلاحية | منتجات الأركان",
        nav_home: "الرئيسية", nav_products: "منتجاتنا", nav_about: "من نحن",
        nav_contact: "اتصل بنا", choose_language: "اختر لغتك",
        hero_title_1: "منتجات الأركان الطبيعية", hero_title_2: "من قلب كلميم",
        hero_subtitle: "جودة عالية • طبيعية • أصيلة", hero_button: "اكتشف منتجاتنا 🌿",
        hero_placeholder: "مكان الصورة الرئيسية",
        feature_1_title: "منتجات طبيعية", feature_1_text: "جودة طبيعية",
        feature_2_title: "جودة مضمونة", feature_2_text: "عناية بالمنتجات",
        feature_3_title: "شحن سريع وآمن", feature_3_text: "توصيل الطلبات",
        feature_4_title: "دعم التعاون المحلي", feature_4_text: "منتوجات من كلميم",
        products_title: "🌿 منتجاتنا المميزة 🌿",
        product_image_1: "مكان صورة زيت الأركان", product_image_2: "مكان صورة أملو",
        product_image_3: "مكان صورة الصابون", product_image_4: "مكان صورة كريم الأركان",
        product_1: "زيت الأركان الغذائي والتجميلي", product_2: "أملو باللوز والعسل",
        product_3: "صابون الأركان الطبيعي", product_4: "كريم الأركان للوجه",
        price_later: "الثمن لاحقاً", add_to_cart: "🛒 أضف إلى السلة",
        about_image: "مكان صورة التعاونية", about_title: "🌿 عن تعاونية النواجي الفلاحية",
        about_description: "تعاونية النواجي الفلاحية، المتواجدة بمدينة كلميم، تهدف إلى تثمين منتجات الأركان ودعم المنتوج المحلي، وتقديم منتجات طبيعية عالية الجودة.",
        location: "كلميم - المغرب", owner: "المالكة: زهرة باعوس",
        activity: "إنتاج وتسويق منتجات الأركان", about_button: "معرفة المزيد ←",
        footer_title: "🌳 تعاونية النواجي الفلاحية",
        footer_subtitle: "منتجات طبيعية من قلب كلميم",
        copyright: "© جميع الحقوق محفوظة لتعاونية النواجي الفلاحية"
    },

    en: {
        page_title: "Al-Nowaji Agricultural Cooperative | Argan Products",
        nav_home: "Home", nav_products: "Our Products", nav_about: "About Us",
        nav_contact: "Contact", choose_language: "Choose Your Language",
        hero_title_1: "Natural Argan Products", hero_title_2: "From the Heart of Guelmim",
        hero_subtitle: "High Quality • Natural • Authentic",
        hero_button: "Discover Our Products 🌿", hero_placeholder: "Main Image",
        feature_1_title: "Natural Products", feature_1_text: "Naturally Pure Quality",
        feature_2_title: "Guaranteed Quality", feature_2_text: "Carefully Selected Products",
        feature_3_title: "Fast & Safe Shipping", feature_3_text: "Order Delivery",
        feature_4_title: "Supporting Local Cooperatives", feature_4_text: "Products from Guelmim",
        products_title: "🌿 Our Featured Products 🌿",
        product_image_1: "Argan Oil Image", product_image_2: "Amlou Image",
        product_image_3: "Argan Soap Image", product_image_4: "Argan Cream Image",
        product_1: "Food & Cosmetic Argan Oil", product_2: "Almond & Honey Amlou",
        product_3: "Natural Argan Soap", product_4: "Argan Face Cream",
        price_later: "Price to be announced", add_to_cart: "🛒 Add to Cart",
        about_image: "Cooperative Image", about_title: "🌿 About Al-Nowaji Cooperative",
        about_description: "Based in Guelmim, Al-Nowaji Agricultural Cooperative aims to promote argan products, support local production, and offer high-quality natural products.",
        location: "Guelmim - Morocco", owner: "Owner: Zahra Baous",
        activity: "Production and Marketing of Argan Products",
        about_button: "Learn More ←",
        footer_title: "🌳 Al-Nowaji Agricultural Cooperative",
        footer_subtitle: "Natural Products from Guelmim",
        copyright: "© All rights reserved to Al-Nowaji Agricultural Cooperative"
    },

    fr: {
        page_title: "Coopérative Agricole Al-Nowaji | Produits d'Argan",
        nav_home: "Accueil", nav_products: "Nos produits", nav_about: "À propos",
        nav_contact: "Contact", choose_language: "Choisissez votre langue",
        hero_title_1: "Produits Naturels à l'Argan", hero_title_2: "Au Cœur de Guelmim",
        hero_subtitle: "Haute Qualité • Naturel • Authentique",
        hero_button: "Découvrez nos produits 🌿", hero_placeholder: "Image principale",
        feature_1_title: "Produits Naturels", feature_1_text: "Qualité naturelle",
        feature_2_title: "Qualité Garantie", feature_2_text: "Produits soigneusement sélectionnés",
        feature_3_title: "Livraison Rapide et Sécurisée", feature_3_text: "Livraison des commandes",
        feature_4_title: "Soutien aux Coopératives Locales", feature_4_text: "Produits de Guelmim",
        products_title: "🌿 Nos Produits Vedettes 🌿",
        product_image_1: "Image de l'huile d'argan", product_image_2: "Image de l'amlou",
        product_image_3: "Image du savon", product_image_4: "Image de la crème d'argan",
        product_1: "Huile d'Argan Alimentaire et Cosmétique",
        product_2: "Amlou aux Amandes et au Miel",
        product_3: "Savon Naturel à l'Argan", product_4: "Crème Visage à l'Argan",
        price_later: "Prix à annoncer", add_to_cart: "🛒 Ajouter au panier",
        about_image: "Image de la coopérative",
        about_title: "🌿 À propos de la Coopérative Al-Nowaji",
        about_description: "Située à Guelmim, la coopérative agricole Al-Nowaji valorise les produits de l'argan, soutient la production locale et propose des produits naturels de haute qualité.",
        location: "Guelmim - Maroc", owner: "Propriétaire : Zahra Baous",
        activity: "Production et commercialisation de produits d'argan",
        about_button: "En savoir plus ←",
        footer_title: "🌳 Coopérative Agricole Al-Nowaji",
        footer_subtitle: "Des produits naturels au cœur de Guelmim",
        copyright: "© Tous droits réservés à la Coopérative Agricole Al-Nowaji"
    },

    es: {
        page_title: "Cooperativa Agrícola Al-Nowaji | Productos de Argán",
        nav_home: "Inicio", nav_products: "Productos", nav_about: "Sobre Nosotros",
        nav_contact: "Contacto", choose_language: "Elige tu idioma",
        hero_title_1: "Productos Naturales de Argán", hero_title_2: "Desde el Corazón de Guelmim",
        hero_subtitle: "Alta Calidad • Natural • Auténtico",
        hero_button: "Descubre nuestros productos 🌿", hero_placeholder: "Imagen principal",
        feature_1_title: "Productos Naturales", feature_1_text: "Calidad natural",
        feature_2_title: "Calidad Garantizada", feature_2_text: "Productos cuidadosamente seleccionados",
        feature_3_title: "Envío Rápido y Seguro", feature_3_text: "Entrega de pedidos",
        feature_4_title: "Apoyo a las Cooperativas Locales", feature_4_text: "Productos de Guelmim",
        products_title: "🌿 Nuestros Productos Destacados 🌿",
        product_image_1: "Imagen de aceite de argán", product_image_2: "Imagen de amlou",
        product_image_3: "Imagen de jabón de argán", product_image_4: "Imagen de crema de argán",
        product_1: "Aceite de Argán Alimentario y Cosmético",
        product_2: "Amlou de Almendras y Miel", product_3: "Jabón Natural de Argán",
        product_4: "Crema Facial de Argán", price_later: "Precio próximamente",
        add_to_cart: "🛒 Añadir al carrito", about_image: "Imagen de la cooperativa",
        about_title: "🌿 Sobre la Cooperativa Al-Nowaji",
        about_description: "Situada en Guelmim, la cooperativa agrícola Al-Nowaji busca promover los productos de argán, apoyar la producción local y ofrecer productos naturales de alta calidad.",
        location: "Guelmim - Marruecos", owner: "Propietaria: Zahra Baous",
        activity: "Producción y comercialización de productos de argán",
        about_button: "Saber más ←",
        footer_title: "🌳 Cooperativa Agrícola Al-Nowaji",
        footer_subtitle: "Productos naturales desde Guelmim",
        copyright: "© Todos los derechos reservados a la Cooperativa Agrícola Al-Nowaji"
    },

    de: {
        page_title: "Landwirtschaftliche Kooperative Al-Nowaji | Arganprodukte",
        nav_home: "Startseite", nav_products: "Unsere Produkte", nav_about: "Über uns",
        nav_contact: "Kontakt", choose_language: "Sprache auswählen",
        hero_title_1: "Natürliche Arganprodukte", hero_title_2: "Aus dem Herzen von Guelmim",
        hero_subtitle: "Hohe Qualität • Natürlich • Authentisch",
        hero_button: "Unsere Produkte entdecken 🌿", hero_placeholder: "Hauptbild",
        feature_1_title: "Natürliche Produkte", feature_1_text: "Natürliche Qualität",
        feature_2_title: "Garantierte Qualität", feature_2_text: "Sorgfältig ausgewählte Produkte",
        feature_3_title: "Schneller und sicherer Versand", feature_3_text: "Lieferung der Bestellungen",
        feature_4_title: "Unterstützung lokaler Kooperativen", feature_4_text: "Produkte aus Guelmim",
        products_title: "🌿 Unsere ausgewählten Produkte 🌿",
        product_image_1: "Bild von Arganöl", product_image_2: "Bild von Amlou",
        product_image_3: "Bild von Arganseife", product_image_4: "Bild von Argancreme",
        product_1: "Arganöl für Ernährung und Kosmetik", product_2: "Amlou mit Mandeln und Honig",
        product_3: "Natürliche Arganseife", product_4: "Argan-Gesichtscreme",
        price_later: "Preis folgt", add_to_cart: "🛒 In den Warenkorb",
        about_image: "Bild der Kooperative", about_title: "🌿 Über die Kooperative Al-Nowaji",
        about_description: "Die landwirtschaftliche Kooperative Al-Nowaji in Guelmim fördert Arganprodukte, unterstützt die lokale Produktion und bietet natürliche Produkte von hoher Qualität an.",
        location: "Guelmim - Marokko", owner: "Inhaberin: Zahra Baous",
        activity: "Herstellung und Vermarktung von Arganprodukten",
        about_button: "Mehr erfahren ←",
        footer_title: "🌳 Landwirtschaftliche Kooperative Al-Nowaji",
        footer_subtitle: "Natürliche Produkte aus Guelmim",
        copyright: "© Alle Rechte vorbehalten der Landwirtschaftlichen Kooperative Al-Nowaji"
    },

    it: {
        page_title: "Cooperativa Agricola Al-Nowaji | Prodotti all'Argan",
        nav_home: "Home", nav_products: "I nostri prodotti", nav_about: "Chi siamo",
        nav_contact: "Contatti", choose_language: "Scegli la tua lingua",
        hero_title_1: "Prodotti Naturali all'Argan", hero_title_2: "Dal Cuore di Guelmim",
        hero_subtitle: "Alta Qualità • Naturale • Autentico",
        hero_button: "Scopri i nostri prodotti 🌿", hero_placeholder: "Immagine principale",
        feature_1_title: "Prodotti Naturali", feature_1_text: "Qualità naturale",
        feature_2_title: "Qualità Garantita", feature_2_text: "Prodotti selezionati con cura",
        feature_3_title: "Spedizione Rapida e Sicura", feature_3_text: "Consegna degli ordini",
        feature_4_title: "Sostegno alle Cooperative Locali", feature_4_text: "Prodotti di Guelmim",
        products_title: "🌿 I Nostri Prodotti in Evidenza 🌿",
        product_image_1: "Immagine dell'olio di argan", product_image_2: "Immagine dell'amlou",
        product_image_3: "Immagine del sapone di argan", product_image_4: "Immagine della crema di argan",
        product_1: "Olio di Argan Alimentare e Cosmetico",
        product_2: "Amlou con Mandorle e Miele", product_3: "Sapone Naturale all'Argan",
        product_4: "Crema Viso all'Argan", price_later: "Prezzo da definire",
        add_to_cart: "🛒 Aggiungi al carrello", about_image: "Immagine della cooperativa",
        about_title: "🌿 Sulla Cooperativa Al-Nowaji",
        about_description: "Situata a Guelmim, la cooperativa agricola Al-Nowaji valorizza i prodotti di argan, sostiene la produzione locale e offre prodotti naturali di alta qualità.",
        location: "Guelmim - Marocco", owner: "Proprietaria: Zahra Baous",
        activity: "Produzione e commercializzazione di prodotti all'argan",
        about_button: "Scopri di più ←",
        footer_title: "🌳 Cooperativa Agricola Al-Nowaji",
        footer_subtitle: "Prodotti naturali dal cuore di Guelmim",
        copyright: "© Tutti i diritti riservati alla Cooperativa Agricola Al-Nowaji"
    }
};


// =====================================
// 2. PRODUCT DATA & SUPABASE
// =====================================

const productPrices = {
    1: 300,
    2: 100,
    3: 150,
    4: 100
};

const productImages = {
    1: "argan-oil.jpg",
    2: "amlou.jpg",
    3: "argan-soap.jpg",
    4: "argan-cream.jpg"
};

const whatsappNumber = "212606381853";

const SUPABASE_URL = "https://uwakfvdhxhxgrmgoyqdk.supabase.co";

const SUPABASE_KEY = "sb_publishable_xmCdPhbalGBAlnF8ndun9w_Hea1aO6a";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY,
    {
        auth: {
            persistSession: false,
            autoRefreshToken: false,
            detectSessionInUrl: false
        }
    }
);



// =====================================
// 3. DISCOUNT & MONEY FUNCTIONS
// =====================================

function getProductDiscount(quantity) {
    if (quantity >= 6) return 0.10;
    if (quantity >= 4) return 0.05;
    return 0;
}

function calculateProductTotal(productId, quantity) {
    const unitPrice = productPrices[productId] || 0;
    const subtotal = unitPrice * quantity;
    const discountRate = getProductDiscount(quantity);
    const discountAmount = subtotal * discountRate;

    return {
        unitPrice,
        subtotal,
        discountRate,
        discountAmount,
        finalTotal: subtotal - discountAmount
    };
}

function formatMoney(amount) {
    return `${Number(amount).toLocaleString("fr-FR")} DH`;
}

function getSavedCart() {
    try {
        const saved = JSON.parse(localStorage.getItem("nowajiCart")) || [];
        if (!Array.isArray(saved)) return [];

        return saved
            .map(item => ({
                id: Number(item.id),
                quantity: Number(item.quantity)
            }))
            .filter(item =>
                productPrices[item.id] &&
                Number.isInteger(item.quantity) &&
                item.quantity > 0
            );
    } catch (error) {
        return [];
    }
}

function saveSharedCart(cart) {
    try {
        localStorage.setItem("nowajiCart", JSON.stringify(cart));
    } catch (error) {
        console.warn("Could not save cart.");
    }
}

function getCurrentLanguage() {
    const language = document.documentElement.lang || "ar";
    return translations[language] ? language : "ar";
}

function getProductName(productId) {
    const language = getCurrentLanguage();
    return translations[language][`product_${productId}`] ||
        translations.ar[`product_${productId}`];
}


// =====================================
// 4. LANGUAGE SYSTEM
// =====================================

function changeLanguage(language) {
    const selectedLanguage = translations[language];
    if (!selectedLanguage) return;

    document.documentElement.lang = language;
    document.documentElement.dir = language === "ar" ? "rtl" : "ltr";

    if (selectedLanguage.page_title) {
        document.title = selectedLanguage.page_title;
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");

        if (selectedLanguage[key]) {
            element.textContent = selectedLanguage[key];
        }
    });

    document.querySelectorAll(".language-option").forEach(button => {
        button.classList.toggle(
            "selected",
            button.dataset.lang === language
        );
    });

    try {
        localStorage.setItem("nowajiLanguage", language);
    } catch (error) {}

    if (typeof window.renderNowajiCart === "function") {
        window.renderNowajiCart();
    }

    if (typeof window.renderBookingPage === "function") {
        window.renderBookingPage();
    }
}


// =====================================
// 5. MAIN INITIALIZATION
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    let savedLanguage = "ar";

    try {
        savedLanguage = localStorage.getItem("nowajiLanguage") || "ar";
    } catch (error) {}

    changeLanguage(savedLanguage);


    // LANGUAGE POPUP

    const languageButton = document.getElementById("languageButton");
    const languageOverlay = document.getElementById("languageOverlay");
    const closeLanguage = document.getElementById("closeLanguage");

    if (languageButton && languageOverlay) {
        languageButton.addEventListener("click", () => {
            languageOverlay.classList.add("active");
        });
    }

    if (closeLanguage && languageOverlay) {
        closeLanguage.addEventListener("click", () => {
            languageOverlay.classList.remove("active");
        });
    }

    if (languageOverlay) {
        languageOverlay.addEventListener("click", event => {
            if (event.target === languageOverlay) {
                languageOverlay.classList.remove("active");
            }
        });
    }

    document.querySelectorAll(".language-option").forEach(button => {
        button.addEventListener("click", () => {
            changeLanguage(button.dataset.lang);

            if (languageOverlay) {
                languageOverlay.classList.remove("active");
            }
        });
    });


    // HERO SLIDER

    const slides = document.querySelectorAll(
        ".hero-slideshow .hero-slide, .hero-slideshow .hero-video-slide"
    );

    const dots = document.querySelectorAll(".slider-dot");
    let currentSlide = 0;

    if (slides.length && dots.length) {
        slides[0].classList.add("active");

        function showSlide(nextSlide) {
            const current = slides[currentSlide];
            const next = slides[nextSlide];

            current.classList.remove("active");
            current.classList.add("exit");
            next.classList.add("active");

            if (current.tagName === "VIDEO") {
                current.pause();
                current.currentTime = 0;
            }

            if (next.tagName === "VIDEO") {
                next.currentTime = 0;
                next.play().catch(() => {});
            }

            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === nextSlide);
            });

            setTimeout(() => current.classList.remove("exit"), 850);
            currentSlide = nextSlide;
        }

        setInterval(() => {
            showSlide((currentSlide + 1) % slides.length);
        }, 3000);
    }


    // =====================================
    // 6. SHOPPING CART
    // =====================================

    const cartButton = document.getElementById("cartButton");
    const cartCount = document.getElementById("cartCount");

    let cart = getSavedCart();

    const cartOverlay = document.createElement("div");
    cartOverlay.className = "cart-overlay";
    cartOverlay.id = "cartOverlay";

    cartOverlay.innerHTML = `
        <div class="cart-popup">
            <button class="cart-close" id="cartClose">✕</button>
            <h2 id="cartTitle"></h2>
            <div id="cartItems"></div>
            <div id="cartSummary"></div>
            <button class="cart-checkout" id="cartCheckout">إتمام الطلبية</button>
            <button class="cart-continue" id="cartContinue">مواصلة التسوق</button>
        </div>
    `;

    document.body.appendChild(cartOverlay);

    const cartItems = document.getElementById("cartItems");
    const cartClose = document.getElementById("cartClose");
    const cartContinue = document.getElementById("cartContinue");
    const cartCheckout = document.getElementById("cartCheckout");
    const cartTitle = document.getElementById("cartTitle");
    const cartSummary = document.getElementById("cartSummary");

    const cartStyle = document.createElement("style");

    cartStyle.textContent = `
        .cart-checkout {
            width: 100%;
            padding: 14px;
            margin-top: 15px;
            border: none;
            border-radius: 10px;
            background: #238b50;
            color: white;
            font-size: 15px;
            font-weight: 800;
            cursor: pointer;
        }

        .cart-checkout:hover {
            background: #245c36;
        }

        .cart-checkout:disabled {
            opacity: .45;
            cursor: not-allowed;
        }
    `;

    document.head.appendChild(cartStyle);


    function updateCartCount() {
        const total = cart.reduce(
            (sum, item) => sum + item.quantity,
            0
        );

        if (cartCount) cartCount.textContent = total;
    }


    function showCartNotification(type, message) {
        const old = document.querySelector(".cart-notification");
        if (old) old.remove();

        const notification = document.createElement("div");
        notification.className = `cart-notification ${type}`;

        const icon = document.createElement("span");
        icon.className = "notification-icon";
        icon.textContent = type === "success" ? "✓" : "✕";

        const text = document.createElement("span");
        text.textContent = message;

        notification.append(icon, text);
        document.body.appendChild(notification);

        requestAnimationFrame(() => notification.classList.add("show"));

        setTimeout(() => {
            notification.classList.remove("show");
            setTimeout(() => notification.remove(), 350);
        }, 2800);
    }


    function saveCart() {
        saveSharedCart(cart);
        updateCartCount();
    }


    function addToCart(productId) {
        const existing = cart.find(item => item.id === productId);

        if (existing) {
            existing.quantity++;
        } else {
            cart.push({
                id: productId,
                quantity: 1
            });
        }

        saveCart();
        renderCart();

        const messages = {
            ar: "تمت إضافة العنصر إلى السلة بنجاح",
            en: "Item successfully added to cart",
            fr: "Article ajouté au panier avec succès",
            es: "Artículo añadido al carrito correctamente",
            de: "Artikel erfolgreich zum Warenkorb hinzugefügt",
            it: "Articolo aggiunto al carrello con éxito"
        };

        showCartNotification(
            "success",
            messages[getCurrentLanguage()] || messages.ar
        );
    }


    function renderCart() {
        const language = getCurrentLanguage();

        const cartText = {
            ar: {
                title: "سلة المشتريات",
                empty: "السلة فارغة حالياً",
                remove: "حذف",
                continue: "مواصلة التسوق",
                checkout: "إتمام الطلبية",
                unit: "ثمن القطعة",
                subtotal: "المجموع قبل التخفيض",
                discount: "التخفيض",
                total: "المجموع النهائي",
                hint: "زيد من نفس المنتوج باش تستافد من التخفيض"
            },
            en: {
                title: "Shopping Cart",
                empty: "Your cart is currently empty",
                remove: "Remove",
                continue: "Continue Shopping",
                checkout: "Continue to Checkout",
                unit: "Unit price",
                subtotal: "Subtotal before discount",
                discount: "Discount",
                total: "Final total",
                hint: "Add more of the same product to get a discount"
            },
            fr: {
                title: "Votre panier",
                empty: "Votre panier est actuellement vide",
                remove: "Supprimer",
                continue: "Continuer les achats",
                checkout: "Passer la commande",
                unit: "Prix unitaire",
                subtotal: "Total avant réduction",
                discount: "Réduction",
                total: "Total final",
                hint: "Ajoutez plus du même produit pour obtenir une réduction"
            },
            es: {
                title: "Carrito de compras",
                empty: "Tu carrito está vacío",
                remove: "Eliminar",
                continue: "Seguir comprando",
                checkout: "Continuar con el pedido",
                unit: "Precio por unidad",
                subtotal: "Subtotal antes del descuento",
                discount: "Descuento",
                total: "Total final",
                hint: "Añade más unidades del mismo producto para obtener un descuento"
            },
            de: {
                title: "Warenkorb",
                empty: "Ihr Warenkorb ist derzeit leer",
                remove: "Entfernen",
                continue: "Weiter einkaufen",
                checkout: "Zur Kasse",
                unit: "Stückpreis",
                subtotal: "Zwischensumme vor Rabatt",
                discount: "Rabatt",
                total: "Endbetrag",
                hint: "Fügen Sie mehr vom selben Produkt hinzu, um Rabatt zu erhalten"
            },
            it: {
                title: "Carrello",
                empty: "Il carrello è attualmente vuoto",
                remove: "Rimuovi",
                continue: "Continua gli acquisti",
                checkout: "Procedi all'ordine",
                unit: "Prezzo unitario",
                subtotal: "Subtotale prima dello sconto",
                discount: "Sconto",
                total: "Totale",
                hint: "Aggiungi più unità dello stesso prodotto per ottenere uno sconto"
            }
        };

        const t = cartText[language] || cartText.ar;

        cartTitle.textContent = t.title;
        cartContinue.textContent = t.continue;
        cartCheckout.textContent = t.checkout;

        cartItems.innerHTML = "";
        cartSummary.innerHTML = "";

        if (!cart.length) {
            cartItems.innerHTML = `<p class="cart-empty">${t.empty}</p>`;
            cartCheckout.disabled = true;
            updateCartCount();
            return;
        }

        cartCheckout.disabled = false;

        let subtotalAll = 0;
        let discountAll = 0;
        let totalAll = 0;

        cart.forEach(item => {
            const id = item.id;
            const quantity = item.quantity;
            const calculation = calculateProductTotal(id, quantity);

            subtotalAll += calculation.subtotal;
            discountAll += calculation.discountAmount;
            totalAll += calculation.finalTotal;

            const element = document.createElement("div");
            element.className = "cart-item";

            element.innerHTML = `
                <div class="cart-item-image">
                    <img src="${productImages[id]}" alt=""
                        style="width:85px;height:85px;object-fit:cover;border-radius:10px;">
                </div>

                <div class="cart-item-info">
                    <h3 class="cart-product-name"></h3>
                    <p>${t.unit}: <strong>${formatMoney(calculation.unitPrice)}</strong></p>

                    <div class="cart-quantity">
                        <button data-action="minus" data-id="${id}">−</button>
                        <span>${quantity}</span>
                        <button data-action="plus" data-id="${id}">+</button>
                    </div>

                    <p>${t.subtotal}: <strong>${formatMoney(calculation.subtotal)}</strong></p>

                    <p style="color:${calculation.discountRate ? "green" : "#888"}">
                        ${calculation.discountRate
                            ? `${t.discount} (${calculation.discountRate * 100}%): -${formatMoney(calculation.discountAmount)}`
                            : t.hint}
                    </p>

                    <p>${t.total}: <strong style="color:#245c36">
                        ${formatMoney(calculation.finalTotal)}
                    </strong></p>
                </div>

                <button class="cart-remove" data-action="remove" data-id="${id}">
                    ${t.remove}
                </button>
            `;

            element.querySelector(".cart-product-name").textContent =
                getProductName(id);

            cartItems.appendChild(element);
        });

        cartSummary.innerHTML = `
            <div class="cart-summary-row">
                <span>${t.subtotal}</span>
                <strong>${formatMoney(subtotalAll)}</strong>
            </div>

            <div class="cart-summary-row" style="color:green">
                <span>${t.discount}</span>
                <strong>- ${formatMoney(discountAll)}</strong>
            </div>

            <div class="cart-summary-row cart-final-total">
                <span>${t.total}</span>
                <strong>${formatMoney(totalAll)}</strong>
            </div>
        `;

        updateCartCount();
    }

    window.renderNowajiCart = renderCart;


    document.querySelectorAll(".product-card").forEach((card, index) => {
        const button = card.querySelector(".add-to-cart");
        if (!button) return;

        const productId = Number(card.dataset.productId) || index + 1;

        button.addEventListener("click", () => {
            addToCart(productId);
        });
    });


    if (cartButton) {
        cartButton.addEventListener("click", () => {
            renderCart();
            cartOverlay.classList.add("active");
        });
    }


    function closeCart() {
        cartOverlay.classList.remove("active");
    }

    cartClose.addEventListener("click", closeCart);
    cartContinue.addEventListener("click", closeCart);

    cartOverlay.addEventListener("click", event => {
        if (event.target === cartOverlay) closeCart();
    });


    cartCheckout.addEventListener("click", () => {
        if (!cart.length) return;

        saveCart();
        window.location.href = "booking.html";
    });


    cartItems.addEventListener("click", event => {
        const button = event.target.closest("button[data-action]");
        if (!button) return;

        const action = button.dataset.action;
        const id = Number(button.dataset.id);

        const item = cart.find(product => product.id === id);
        if (!item) return;

        if (action === "plus") item.quantity++;

        if (action === "minus") {
            item.quantity--;

            if (item.quantity <= 0) {
                cart = cart.filter(product => product.id !== id);
            }
        }

        if (action === "remove") {
            cart = cart.filter(product => product.id !== id);

            const messages = {
                ar: "تمت إزالة العنصر من السلة بنجاح",
                en: "Item successfully removed from cart",
                fr: "Article supprimé du panier avec succès",
                es: "Artículo eliminado del carrito correctamente",
                de: "Artikel erfolgreich aus dem Warenkorb entfernt",
                it: "Articolo rimosso dal carrello con éxito"
            };

            showCartNotification(
                "error",
                messages[getCurrentLanguage()] || messages.ar
            );
        }

        saveCart();
        renderCart();
    });


    saveCart();
    renderCart();


    // =====================================
    // 7. BOOKING PAGE
    // =====================================

    const bookingProducts = document.getElementById("bookingProducts");

    // إذا ما كناش في booking.html، نوقفو هنا
    if (!bookingProducts) return;

    const bookingForm = document.getElementById("bookingForm");


    // -------------------------------------
    // FORM VALIDATION
    // -------------------------------------

    const validationFields = {
        firstName: {
            input: document.getElementById("customerFirstName"),
            error: document.getElementById("firstNameError"),
            message: "المرجو كتابة الاسم الشخصي بالحروف اللاتينية فقط، مثال: Yassine."
        },

        lastName: {
            input: document.getElementById("customerLastName"),
            error: document.getElementById("lastNameError"),
            message: "المرجو كتابة النسب بالحروف اللاتينية فقط، مثال: Boukhair."
        },

        city: {
            input: document.getElementById("customerCity"),
            error: document.getElementById("cityError"),
            message: "المرجو إدخال اسم المدينة بشكل صحيح."
        },

        phone: {
            input: document.getElementById("customerPhone"),
            error: document.getElementById("phoneError"),
            message: "المرجو إدخال رقم هاتف مغربي صحيح."
        },

        address: {
            input: document.getElementById("customerAddress"),
            error: document.getElementById("addressError"),
            message: "المرجو إدخال العنوان بالتفصيل."
        },

        email: {
            input: document.getElementById("customerEmail"),
            error: document.getElementById("emailError"),
            message: "البريد الإلكتروني غير صحيح."
        }
    };

    let validationStarted = false;


    function getFieldError(fieldName) {
        const field = validationFields[fieldName];
        if (!field || !field.input) return "";

        const value = field.input.value.trim();

        if (fieldName === "firstName" || fieldName === "lastName") {
            if (!value) {
                return fieldName === "firstName"
                    ? "المرجو إدخال الاسم الشخصي، هذا الحقل ضروري."
                    : "المرجو إدخال النسب، هذا الحقل ضروري.";
            }

            const latinNamePattern =
                /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?:[ '-][A-Za-zÀ-ÖØ-öø-ÿ]+)*$/;

            if (!latinNamePattern.test(value)) return field.message;
        }

        if (fieldName === "city") {
            if (!value) return "المرجو إدخال المدينة، هذا الحقل ضروري.";

            const cityPattern =
                /^[\p{L}\p{M}]+(?:[\s'-][\p{L}\p{M}]+)*$/u;

            if (!cityPattern.test(value)) {
                return "المرجو كتابة اسم المدينة بالحروف فقط.";
            }
        }

        if (fieldName === "phone") {
            if (!value) return "المرجو إدخال رقم الهاتف، هذا الحقل ضروري.";

            const normalizedPhone = value.replace(/[\s()-]/g, "");

            const moroccanPhonePattern =
                /^(?:0[5-7]\d{8}|\+212[5-7]\d{8}|00212[5-7]\d{8})$/;

            if (!moroccanPhonePattern.test(normalizedPhone)) {
                return field.message;
            }
        }

        if (fieldName === "address") {
            if (!value) return "المرجو إدخال العنوان بالتفصيل، هذا الحقل ضروري.";
            if (value.length < 5) return "المرجو إدخال عنوان أكثر تفصيلاً.";
        }

        if (fieldName === "email") {
            if (!value) return "";

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(value)) return field.message;
        }

        return "";
    }


    function validateOneField(fieldName) {
        const field = validationFields[fieldName];

        if (!field || !field.input || !field.error) return true;

        const errorMessage = getFieldError(fieldName);

        if (errorMessage) {
            field.input.classList.add("invalid");
            field.input.classList.remove("valid");
            field.input.setAttribute("aria-invalid", "true");
            field.error.textContent = errorMessage;
            field.error.classList.add("show");

            return false;
        }

        field.input.classList.remove("invalid");
        field.input.removeAttribute("aria-invalid");

        field.error.textContent = "";
        field.error.classList.remove("show");

        if (field.input.value.trim()) {
            field.input.classList.add("valid");
        } else {
            field.input.classList.remove("valid");
        }

        return true;
    }


    function validateBookingForm() {
        validationStarted = true;

        let formIsValid = true;
        let firstInvalidField = null;

        Object.keys(validationFields).forEach(fieldName => {
            const isValid = validateOneField(fieldName);

            if (!isValid) {
                formIsValid = false;

                if (!firstInvalidField) {
                    firstInvalidField = validationFields[fieldName].input;
                }
            }
        });

        if (!formIsValid && firstInvalidField) {
            firstInvalidField.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            setTimeout(() => {
                firstInvalidField.focus({ preventScroll: true });
            }, 350);
        }

        return formIsValid;
    }


    Object.keys(validationFields).forEach(fieldName => {
        const field = validationFields[fieldName];

        if (!field.input) return;

        field.input.addEventListener("input", () => {
            if (
                validationStarted ||
                field.input.classList.contains("invalid")
            ) {
                validateOneField(fieldName);
            }
        });

        field.input.addEventListener("blur", () => {
            if (validationStarted) {
                validateOneField(fieldName);
            }
        });
    });


    // -------------------------------------
    // PAYMENT
    // -------------------------------------

    const paymentChoice = document.getElementById("paymentChoice");
    const paymentModal = document.getElementById("paymentModal");
    const paymentMethod = document.getElementById("paymentMethod");
    const paymentStatus = document.getElementById("paymentStatus");

    const confirmPaymentButton =
        document.getElementById("confirmPaymentButton");

    const cancelPaymentButton =
        document.getElementById("cancelPaymentButton");

    const completeOrderButton =
        document.getElementById("completeOrderButton");

    const subtotalElement =
        document.getElementById("bookingSubtotal");

    const discountElement =
        document.getElementById("bookingDiscount");

    const totalElement =
        document.getElementById("bookingTotal");

    let bookingCart = getSavedCart();
    let orderIsBeingSaved = false;


    // -------------------------------------
    // BOOKING SUMMARY
    // -------------------------------------

    function updateBookingSummary() {
        let subtotal = 0;
        let discount = 0;
        let total = 0;

        bookingCart.forEach(item => {
            const calculation = calculateProductTotal(
                item.id,
                item.quantity
            );

            subtotal += calculation.subtotal;
            discount += calculation.discountAmount;
            total += calculation.finalTotal;
        });

        if (subtotalElement) {
            subtotalElement.textContent = formatMoney(subtotal);
        }

        if (discountElement) {
            discountElement.textContent = `- ${formatMoney(discount)}`;
        }

        if (totalElement) {
            totalElement.textContent = formatMoney(total);
        }

        return { subtotal, discount, total };
    }


    // -------------------------------------
    // RENDER BOOKING PRODUCTS
    // -------------------------------------

    function renderBookingPage() {
        bookingCart = getSavedCart();
        bookingProducts.innerHTML = "";

        if (!bookingCart.length) {
            bookingProducts.innerHTML = `
                <div class="booking-empty">
                    <p>السلة فارغة حالياً.</p>
                    <p>ارجع إلى المتجر واختر المنتجات التي تريد شراءها.</p>
                    <a href="index.html">العودة إلى المتجر</a>
                </div>
            `;

            if (completeOrderButton) {
                completeOrderButton.disabled = true;
            }

            updateBookingSummary();
            return;
        }

        if (completeOrderButton) {
            completeOrderButton.disabled = false;
        }

        bookingCart.forEach(item => {
            const id = item.id;
            const quantity = item.quantity;

            const calculation = calculateProductTotal(id, quantity);

            const product = document.createElement("div");
            product.className = "booking-product";

            product.innerHTML = `
                <img src="${productImages[id]}" alt="">

                <div>
                    <h3 class="booking-product-name"></h3>

                    <p>
                        ثمن القطعة:
                        ${formatMoney(calculation.unitPrice)}
                    </p>

                    <p>
                        المجموع:
                        <strong>${formatMoney(calculation.finalTotal)}</strong>
                    </p>

                    <div class="booking-product-controls">
                        <button type="button"
                            data-booking-action="minus"
                            data-id="${id}">−</button>

                        <strong>${quantity}</strong>

                        <button type="button"
                            data-booking-action="plus"
                            data-id="${id}">+</button>

                        <button type="button"
                            class="booking-remove"
                            data-booking-action="remove"
                            data-id="${id}">حذف</button>
                    </div>

                    ${
                        calculation.discountRate > 0
                        ? `<p style="color:#238b50;margin-top:8px">
                            تخفيض ${calculation.discountRate * 100}%:
                            -${formatMoney(calculation.discountAmount)}
                           </p>`
                        : ""
                    }
                </div>
            `;

            product.querySelector(".booking-product-name").textContent =
                getProductName(id);

            const image = product.querySelector("img");

            image.onerror = function () {
                this.style.opacity = ".3";
                this.alt = "صورة المنتج";
            };

            bookingProducts.appendChild(product);
        });

        updateBookingSummary();
    }

    window.renderBookingPage = renderBookingPage;


    bookingProducts.addEventListener("click", event => {
        const button = event.target.closest(
            "button[data-booking-action]"
        );

        if (!button) return;

        const action = button.dataset.bookingAction;
        const id = Number(button.dataset.id);

        const item = bookingCart.find(product => product.id === id);
        if (!item) return;

        if (action === "plus") {
            item.quantity++;
        }

        if (action === "minus") {
            item.quantity--;

            if (item.quantity <= 0) {
                bookingCart = bookingCart.filter(
                    product => product.id !== id
                );
            }
        }

        if (action === "remove") {
            bookingCart = bookingCart.filter(
                product => product.id !== id
            );
        }

        saveSharedCart(bookingCart);
        renderBookingPage();
    });


    // -------------------------------------
    // PAYMENT MODAL EVENTS
    // -------------------------------------

    if (paymentChoice && paymentModal) {
        paymentChoice.addEventListener("click", () => {
            paymentModal.classList.add("active");
        });
    }

    if (confirmPaymentButton) {
        confirmPaymentButton.addEventListener("click", () => {
            if (paymentMethod) {
                paymentMethod.value = "الدفع عند الاستلام";
            }

            if (paymentStatus) {
                paymentStatus.textContent =
                    "تم اختيار الدفع عند الاستلام ✓";

                paymentStatus.style.color = "#238b50";
            }

            paymentModal.classList.remove("active");
        });
    }

    if (cancelPaymentButton) {
        cancelPaymentButton.addEventListener("click", () => {
            paymentModal.classList.remove("active");
        });
    }

    if (paymentModal) {
        paymentModal.addEventListener("click", event => {
            if (event.target === paymentModal) {
                paymentModal.classList.remove("active");
            }
        });
    }


    // =====================================
    // 8. SAVE ORDER IN SUPABASE
    // =====================================

    async function saveOrderToSupabase(customerData, items) {
        if (!supabaseClient) {
            throw new Error(
                "تعذر تشغيل Supabase. تحقق من تحميل المكتبة وإعدادات الاتصال."
            );
        }

        const rpcItems = items.map(item => ({
            product_id: item.id,
            quantity: item.quantity
        }));
        
console.log("Supabase URL:", SUPABASE_URL);
console.log("Supabase client:", supabaseClient);

        const { data, error } = await supabaseClient.rpc(
            "create_nowaji_order",
            {
                p_first_name: customerData.firstName,
                p_last_name: customerData.lastName,
                p_city: customerData.city,
                p_phone: customerData.phone,
                p_address: customerData.address,
                p_email: customerData.email || null,
                p_items: rpcItems
            }
        );

        if (error) {
            console.error("Supabase order error:", error);
            throw new Error(
                error.message || "حدث خطأ أثناء حفظ الطلب في قاعدة البيانات."
            );
        }

        // دالة RETURNS TABLE قد ترجع Array أو Object
        const result = Array.isArray(data) ? data[0] : data;

        if (!result || !result.new_invoice_number) {
            console.error("Unexpected RPC response:", data);

            throw new Error(
                "تم الاتصال بقاعدة البيانات، لكن لم يتم استلام رقم الفاتورة."
            );
        }

        return {
            orderId: result.new_order_id,
            invoiceNumber: result.new_invoice_number
        };
    }


    // =====================================
    // 9. SEND ORDER TO WHATSAPP
    // =====================================

    if (completeOrderButton) {
        completeOrderButton.addEventListener("click", async () => {

            if (orderIsBeingSaved) return;

            bookingCart = getSavedCart();

            if (!bookingCart.length) {
                alert("السلة فارغة. أضف المنتجات أولاً.");
                return;
            }

            if (!validateBookingForm()) return;

            if (
                !paymentMethod ||
                paymentMethod.value !== "الدفع عند الاستلام"
            ) {
                alert("المرجو اختيار الدفع عند الاستلام.");
                return;
            }

            const firstName =
                document.getElementById("customerFirstName").value.trim();

            const lastName =
                document.getElementById("customerLastName").value.trim();

            const city =
                document.getElementById("customerCity").value.trim();

            const phone =
                document.getElementById("customerPhone").value.trim();

            const address =
                document.getElementById("customerAddress").value.trim();

            const email =
                document.getElementById("customerEmail").value.trim();

            const customerData = {
                firstName,
                lastName,
                fullName: `${firstName} ${lastName}`,
                city,
                phone,
                address,
                email
            };

            const itemsToSave = bookingCart.map(item => ({
                id: item.id,
                quantity: item.quantity
            }));

            orderIsBeingSaved = true;

            completeOrderButton.disabled = true;
            completeOrderButton.textContent = "جارٍ تسجيل الطلب...";

            try {
                // أولاً: حفظ الطلب في قاعدة البيانات
                const savedOrder = await saveOrderToSupabase(
                    customerData,
                    itemsToSave
                );

                const invoiceNumber = savedOrder.invoiceNumber;

                // ثانياً: إعداد تفاصيل رسالة WhatsApp
                const productLines = itemsToSave.map(item => {
                    const calculation = calculateProductTotal(
                        item.id,
                        item.quantity
                    );

                    return [
                        `• ${getProductName(item.id)}`,
                        `  الكمية: ${item.quantity}`,
                        `  ثمن القطعة: ${formatMoney(calculation.unitPrice)}`,
                        `  التخفيض: ${calculation.discountRate * 100}%`,
                        `  مجموع المنتوج: ${formatMoney(calculation.finalTotal)}`
                    ].join("\n");
                }).join("\n\n");

                // المجموع الظاهر للزبون
                const summary = itemsToSave.reduce((result, item) => {
                    const calculation = calculateProductTotal(
                        item.id,
                        item.quantity
                    );

                    result.subtotal += calculation.subtotal;
                    result.discount += calculation.discountAmount;
                    result.total += calculation.finalTotal;

                    return result;
                }, {
                    subtotal: 0,
                    discount: 0,
                    total: 0
                });

                const message = `
🌿 *طلبية جديدة - تعاونية النواجي الفلاحية*

🧾 *رقم الفاتورة:* ${invoiceNumber}

👤 *معلومات الزبون*
الاسم الكامل: ${customerData.fullName}
الهاتف: ${customerData.phone}
البريد الإلكتروني: ${customerData.email || "غير محدد"}
المدينة: ${customerData.city}
العنوان: ${customerData.address}

🛍️ *المنتجات المطلوبة*
${productLines}

💰 *ملخص الحساب*
المجموع قبل التخفيض: ${formatMoney(summary.subtotal)}
مجموع التخفيض: ${formatMoney(summary.discount)}
*المبلغ النهائي: ${formatMoney(summary.total)}*

💵 طريقة الدفع: الدفع عند الاستلام

تم تسجيل الطلب في قاعدة البيانات.

شكراً لكم.
                `.trim();

                const whatsappURL =
                    `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

                // الطلب تسجل بنجاح، نفرغ السلة لتجنب تسجيله مرة ثانية
                saveSharedCart([]);
                bookingCart = [];
                renderBookingPage();

                // فتح WhatsApp بعد نجاح التسجيل
                window.location.href = whatsappURL;

            } catch (error) {
                console.error("Order submission failed:", error);

                alert(
                    "لم نتمكن من تسجيل الطلب.\n\n" +
                    (error.message || "يرجى المحاولة مرة أخرى.")
                );

                // لا نفرغ السلة عند فشل التسجيل
                orderIsBeingSaved = false;

                completeOrderButton.disabled = false;
                completeOrderButton.textContent =
                    "تأكيد الطلب وإتمام العملية";
            }
        });
    }


    // FIRST DISPLAY
    renderBookingPage();

});
