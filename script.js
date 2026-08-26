// =========================================================
// Mobile Navigation Menu
// =========================================================

function toggleMenu() {
    const nav = document.getElementById("navLinks");
    nav.classList.toggle("show");
}


// =========================================================
// Sticky header shadow state
// =========================================================

const siteHeader = document.querySelector("header");

if (siteHeader) {
    const updateHeaderState = function() {
        if (window.scrollY > 12) {
            siteHeader.classList.add("scrolled");
        } else {
            siteHeader.classList.remove("scrolled");
        }
    };
    updateHeaderState();
    window.addEventListener("scroll", updateHeaderState);
}


// =========================================================
// Scroll reveal animation
// =========================================================

const revealTargets = document.querySelectorAll(
    ".card, .benefit-card, .step, .usage-box, .product-card, " +
    ".content-with-image, .faq, .photo-strip img, .similar-card"
);

revealTargets.forEach(function(el) {
    el.classList.add("reveal");
});

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry, index) {
            if (entry.isIntersecting) {
                setTimeout(function() {
                    entry.target.classList.add("in-view");
                }, (index % 6) * 70);
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealTargets.forEach(function(el) {
        revealObserver.observe(el);
    });

} else {
    revealTargets.forEach(function(el) {
        el.classList.add("in-view");
    });
}


// =========================================================
// Lightbox for gallery / photo-strip images
// =========================================================

(function() {
    const galleryImages = document.querySelectorAll(".photo-strip img, .wide-figure");
    if (!galleryImages.length) return;

    const lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = '<img src="" alt="">';
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector("img");

    galleryImages.forEach(function(img) {
        img.addEventListener("click", function() {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || "";
            lightbox.classList.add("show");
        });
    });

    lightbox.addEventListener("click", function() {
        lightbox.classList.remove("show");
    });

    document.addEventListener("keydown", function(event) {
        if (event.key === "Escape") {
            lightbox.classList.remove("show");
        }
    });
})();


// =========================================================
// FAQ Accordion
// =========================================================

const questions = document.querySelectorAll(".question");

questions.forEach(function(question) {

    question.addEventListener("click", function() {

        const answer = this.nextElementSibling;
        const symbol = this.querySelector("span");

        answer.classList.toggle("show");

        if (answer.classList.contains("show")) {
            symbol.textContent = "−";
        } else {
            symbol.textContent = "+";
        }

    });

});


// =========================================================
// Shop - Product Catalog (Amazon-style detail view)
// =========================================================

const products = {

    small: {
        name: "PureCup Classic — Small",
        sizeLabel: "S",
        sizeClass: "size-s",
        price: "₹499",
        oldPrice: "₹649",
        discount: "23% OFF",
        rating: "★★★★★",
        reviews: "186 reviews",
        selectValue: "PureCup Classic - Small (₹499)",
        description:
            "Light flow, 20–25 ml capacity. PureCup Small is ideal for " +
            "teens, first-time users and anyone with lighter flow days. " +
            "Made from 100% medical grade silicone for a soft, comfortable fit.",
        features: [
            "100% medical grade silicone — hypoallergenic & toxin free",
            "Up to 12 hours of leak-free protection",
            "EasyRelease™ textured stem for easy removal",
            "Reusable for up to 5 years",
            "Comes with a soft cotton storage pouch"
        ],
        images: [
            "images/green-cup-on-wood.jpg",
            "images/cup-in-hand-green.jpg",
            "images/green-cup-in-hand-2.jpg",
            "images/green-cup-on-towel.jpg",
            "images/cup-under-tap.jpg",
            "images/three-cups-slab.jpg"
        ]
    },

    medium: {
        name: "PureCup Classic — Medium",
        sizeLabel: "M",
        sizeClass: "size-m",
        price: "₹499",
        oldPrice: "₹649",
        discount: "23% OFF",
        rating: "★★★★★",
        reviews: "342 reviews",
        selectValue: "PureCup Classic - Medium (₹499)",
        description:
            "Regular flow, 25–30 ml capacity. Our most popular size, " +
            "PureCup Medium is designed to fit comfortably for most " +
            "users on regular flow days.",
        features: [
            "100% medical grade silicone — hypoallergenic & toxin free",
            "Up to 12 hours of leak-free protection",
            "EasyRelease™ textured stem for easy removal",
            "Reusable for up to 5 years",
            "Comes with a soft cotton storage pouch"
        ],
        images: [
            "images/purple-cup-in-hand.jpg",
            "images/purple-cup-in-hand-2.jpg",
            "images/purple-cups-hands.jpg",
            "images/three-cups-cloth.jpg",
            "images/color-swatches.jpg"
        ]
    },

    large: {
        name: "PureCup Classic — Large",
        sizeLabel: "L",
        sizeClass: "size-l",
        price: "₹549",
        oldPrice: "₹699",
        discount: "21% OFF",
        rating: "★★★★☆",
        reviews: "129 reviews",
        selectValue: "PureCup Classic - Large (₹549)",
        description:
            "Heavy flow, 30–35 ml capacity. Best suited for those over " +
            "30, or with a heavier flow, or who have given birth vaginally.",
        features: [
            "100% medical grade silicone — hypoallergenic & toxin free",
            "Up to 12 hours of leak-free protection",
            "EasyRelease™ textured stem for easy removal",
            "Reusable for up to 5 years",
            "Comes with a soft cotton storage pouch"
        ],
        images: [
            "images/sand-cup-oil-tray.jpg",
            "images/three-cups-bathroom.jpg",
            "images/three-cups-slab.jpg",
            "images/cup-labeled-diagram.jpg",
            "images/box-front-3.jpg"
        ]
    },

    kit: {
        name: "PureCup Starter Kit",
        sizeLabel: "Kit",
        sizeClass: "size-kit",
        price: "₹699",
        oldPrice: "₹899",
        discount: "22% OFF",
        rating: "★★★★★",
        reviews: "97 reviews",
        selectValue: "PureCup Starter Kit (₹699)",
        description:
            "Everything a first-time user needs — a PureCup menstrual " +
            "cup, a sterilising pouch and a soft travel case, all in " +
            "reusable, recyclable packaging.",
        features: [
            "Includes 1 menstrual cup + 1 cotton storage pouch",
            "Great for gifting or trying PureCup for the first time",
            "Recyclable, plastic-free packaging",
            "Comes with the EasyStart guide (how to use, size guide, FAQs)",
            "Free size exchange within 15 days"
        ],
        images: [
            "images/hero-box-pouch.jpg",
            "images/box-and-pouch-2.jpg",
            "images/box-and-pouch-3.jpg",
            "images/pouch-standalone.jpg",
            "images/hand-unzip-bag.jpg",
            "images/packed-suitcase.jpg"
        ]
    }
};

const shopGrid = document.getElementById("shopGrid");
const productDetail = document.getElementById("productDetail");

if (shopGrid && productDetail) {

    function showProductDetail(id) {

        const p = products[id];
        if (!p) return;

        document.getElementById("detailSizeChip").textContent = p.sizeLabel;
        document.getElementById("detailSizeChip").className = "size-chip " + p.sizeClass;
        document.getElementById("detailTitle").textContent = p.name;
        document.getElementById("detailStars").innerHTML =
            p.rating + ' <span>(' + p.reviews + ')</span>';
        document.getElementById("detailPrice").textContent = p.price;
        document.getElementById("detailOldPrice").textContent = p.oldPrice;
        document.getElementById("detailDiscount").textContent = p.discount;
        document.getElementById("detailDescription").textContent = p.description;

        const featuresList = document.getElementById("detailFeatures");
        featuresList.innerHTML = "";
        p.features.forEach(function(feature) {
            const li = document.createElement("li");
            li.textContent = feature;
            featuresList.appendChild(li);
        });

        const mainImg = document.getElementById("detailMainImg");
        mainImg.src = p.images[0];
        mainImg.alt = p.name;

        const thumbs = document.getElementById("detailThumbs");
        thumbs.innerHTML = "";
        p.images.forEach(function(src, index) {
            const thumb = document.createElement("img");
            thumb.src = src;
            thumb.alt = p.name + " photo " + (index + 1);
            if (index === 0) thumb.classList.add("active-thumb");

            thumb.addEventListener("click", function() {
                mainImg.src = src;
                thumbs.querySelectorAll("img").forEach(function(t) {
                    t.classList.remove("active-thumb");
                });
                thumb.classList.add("active-thumb");
            });

            thumbs.appendChild(thumb);
        });

        document.getElementById("detailQty").value = 1;

        // Similar products = all other products
        const similarWrap = document.getElementById("similarProducts");
        similarWrap.innerHTML = "";

        Object.keys(products).forEach(function(otherId) {
            if (otherId === id) return;

            const other = products[otherId];
            const card = document.createElement("div");
            card.className = "similar-card";
            card.innerHTML =
                '<img src="' + other.images[0] + '" alt="' + other.name + '">' +
                '<h4>' + other.name + '</h4>' +
                '<div class="stars">' + other.rating + '</div>' +
                '<div class="price">' + other.price + '</div>';

            card.addEventListener("click", function() {
                showProductDetail(otherId);
                productDetail.scrollIntoView({ behavior: "smooth" });
            });

            similarWrap.appendChild(card);
        });

        // Buy Now / Add to order form
        document.getElementById("detailBuyNow").onclick = function() {
            selectProductInOrderForm(p.selectValue, document.getElementById("detailQty").value);
            document.getElementById("orderSection").scrollIntoView({ behavior: "smooth" });
        };
        document.getElementById("detailAddOrder").onclick = function() {
            selectProductInOrderForm(p.selectValue, document.getElementById("detailQty").value);
            document.getElementById("orderSection").scrollIntoView({ behavior: "smooth" });
        };

        shopGrid.style.display = "none";
        productDetail.classList.add("show");
        window.scrollTo({ top: productDetail.offsetTop - 90, behavior: "smooth" });
    }

    function selectProductInOrderForm(selectValue, quantity) {
        const select = document.getElementById("product");
        select.value = selectValue;

        const qtyInput = document.getElementById("quantity");
        if (qtyInput && quantity) qtyInput.value = quantity;
    }

    document.querySelectorAll(".product-card").forEach(function(card) {
        card.addEventListener("click", function() {
            showProductDetail(card.getAttribute("data-id"));
        });
    });

    const backToShop = document.getElementById("backToShop");
    if (backToShop) {
        backToShop.addEventListener("click", function() {
            productDetail.classList.remove("show");
            shopGrid.style.display = "grid";
            shopGrid.scrollIntoView({ behavior: "smooth" });
        });
    }
}


// =========================================================
// Shop - Order Form Validation
// =========================================================

const orderForm = document.getElementById("orderForm");

if (orderForm) {

    orderForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const product = document.getElementById("product").value;
        const name = document.getElementById("orderName").value.trim();
        const phone = document.getElementById("orderPhone").value.trim();
        const address = document.getElementById("orderAddress").value.trim();

        const orderMessage = document.getElementById("orderMessage");

        if (product === "" || name === "" || phone === "" || address === "") {

            orderMessage.textContent =
                "Please fill in all required fields.";

            orderMessage.style.color = "#C0392B";

        } else {

            orderMessage.textContent =
                "Thank you! Your order has been placed. We'll contact you shortly to confirm.";

            orderMessage.style.color = "#6C8967";

            orderForm.reset();
        }

    });

}


// =========================================================
// Shop - Order via WhatsApp
// =========================================================

const whatsappButton = document.getElementById("whatsappOrder");

if (whatsappButton) {

    whatsappButton.addEventListener("click", function() {

        const product = document.getElementById("product").value || "a PureCup product";
        const quantity = document.getElementById("quantity").value || "1";
        const name = document.getElementById("orderName").value.trim() || "there";

        const text = "Hi PureCup! I'm " + name + " and I'd like to order " +
            quantity + " x " + product + ".";

        const url = "https://wa.me/919876543210?text=" + encodeURIComponent(text);

        window.open(url, "_blank");
    });

}


// =========================================================
// Contact Form Validation
// =========================================================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        if (name === "" || email === "" || message === "") {

            formMessage.textContent =
                "Please fill in all the fields.";

            formMessage.style.color = "#C0392B";

        } else {

            formMessage.textContent =
                "Thank you! Your message has been submitted.";

            formMessage.style.color = "#6C8967";

            form.reset();
        }

    });

}
