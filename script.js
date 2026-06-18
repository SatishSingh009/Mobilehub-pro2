/* ==========================================
   MOBILEHUB PRO JAVASCRIPT - COMPLETE CODE
========================================== */


let cartCount = 0;


function showToast(message) {
    let toast = document.createElement("div");
    toast.className = "toast";
    toast.innerHTML = message;
    document.body.appendChild(toast);

    setTimeout(() => {
        toast.classList.add("show");
    }, 100);

    
    setTimeout(() => {
        toast.classList.remove("show");
        setTimeout(() => {
            toast.remove();
        }, 500);
    }, 2000);
}


function addToCart() {
    cartCount++;
    const cartBadge = document.getElementById("cartCount");
    if (cartBadge) {
        cartBadge.innerHTML = cartCount;
    }
    showToast("✅ Product Added To Cart");
}


document.addEventListener("DOMContentLoaded", () => {

    /* ==========================================
          FEATURED PHONE SHOWCASE & IMAGE ZOOM
    ========================================== */
    const featuredImage = document.getElementById("featuredImage");
    const phoneImages = [
        "iphone-front.png",
        "iphone-side.png",
        "iphone-back.png",
        "iphone-angle.png"
    ];
    let currentPhone = 0;

    if (featuredImage) {
       
        featuredImage.style.transition = "opacity 0.3s ease, transform 0.3s ease";

        // Auto Rotate Every 3 Seconds
        setInterval(() => {
            currentPhone = (currentPhone + 1) % phoneImages.length;
            featuredImage.style.opacity = "0";
            setTimeout(() => {
                featuredImage.src = phoneImages[currentPhone];
                featuredImage.style.opacity = "1";
            }, 300);
        }, 3000);

        // Image Zoom Effect
        featuredImage.addEventListener("mouseenter", () => {
            featuredImage.style.transform = "scale(1.15)";
        });
        featuredImage.addEventListener("mouseleave", () => {
            featuredImage.style.transform = "scale(1)";
        });
    }

    // Thumbnail Click Global Function 
    window.changeFeatured = function(src) {
        if (featuredImage) {
            featuredImage.style.opacity = "0";
            setTimeout(() => {
                featuredImage.src = src;
                featuredImage.style.opacity = "1";
            }, 250);
        }
    };

    /* ==========================================
          STORAGE BUTTON ACTIVE
    ========================================== */
    const storageButtons = document.querySelectorAll(".storage-section button");
    storageButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            storageButtons.forEach(b => b.classList.remove("active-storage"));
            btn.classList.add("active-storage");
            showToast("💾 " + btn.innerText + " Selected");
        });
    });

    /* ==========================================
          COLOR SELECT
    ========================================== */
    const colors = document.querySelectorAll(".colors span");
    colors.forEach(color => {
        color.addEventListener("click", () => {
            colors.forEach(c => {
                c.style.transform = "scale(1)";
                c.style.border = "3px solid white";
            });
            color.style.transform = "scale(1.25)";
            color.style.border = "3px solid #ff9800";
            showToast("🎨 Color Selected");
        });
    });

    /* ==========================================
          BUY NOW & CART BUTTONS
    ========================================== */
    const buyBtn = document.querySelector(".buy-btn");
    if (buyBtn) {
        buyBtn.addEventListener("click", () => {
            showToast("⚡ Redirecting To Checkout...");
            setTimeout(() => {
                window.scrollTo({ top: 0, behavior: "smooth" });
            }, 1000);
        });
    }

    const cartBtn = document.querySelector(".cart-btn");
    if (cartBtn) {
        cartBtn.addEventListener("click", () => {
            addToCart();
        });
    }

    /* ==========================================
          WISHLIST BUTTON
    ========================================== */
    const wishBtn = document.querySelector(".wish-btn");
    if (wishBtn) {
        let liked = false;
        wishBtn.addEventListener("click", () => {
            liked = !liked;
            if (liked) {
                wishBtn.innerHTML = "❤ Added";
                wishBtn.style.background = "#d50000";
                showToast("❤ Added To Wishlist");
            } else {
                wishBtn.innerHTML = "❤ Wishlist";
                wishBtn.style.background = "#e91e63";
                showToast("❌ Removed From Wishlist");
            }
        });
    }

    /* ==========================================
          HERO SLIDER (From Part 1)
    ========================================== */
    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;

    function showSlide(index) {
        if (slides.length === 0) return;
        slides.forEach(slide => slide.classList.remove("active"));
        slides[index].classList.add("active");
    }

    if (slides.length > 0) {
        setInterval(() => {
            currentSlide = (currentSlide + 1) % slides.length;
            showSlide(currentSlide);
        }, 5000);
    }

    /* ==========================================
          SEARCH FUNCTION
    ========================================== */
    const searchInput = document.getElementById("searchInput");
    if (searchInput) {
        searchInput.addEventListener("keyup", function () {
            const value = this.value.toLowerCase();
            const cards = document.querySelectorAll(".product-card");

            cards.forEach(card => {
                const heading = card.querySelector("h3");
                if (heading) {
                    const productName = heading.innerHTML.toLowerCase();
                    card.style.display = productName.includes(value) ? "block" : "none";
                }
            });
        });
    }

    /* ==========================
          SMOOTH SCROLL
    ========================== */
    document.querySelectorAll("a[href^='#']").forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const targetElement = document.querySelector(this.getAttribute("href"));
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    /* ==========================
          BACK TO TOP BUTTON
    ========================== */
    const topBtn = document.getElementById("topBtn");
    if (topBtn) {
        window.addEventListener("scroll", () => {
            if (document.body.scrollTop > 400 || document.documentElement.scrollTop > 400) {
                topBtn.style.display = "block";
            } else {
                topBtn.style.display = "none";
            }
        });

        topBtn.onclick = function () {
            window.scrollTo({ top: 0, behavior: "smooth" });
        };
    }

    /* ==========================================
          SPEC CARD HOVER & FULL SPECIFICATION
    ========================================== */
    const specs = document.querySelectorAll(".spec-grid div");
    specs.forEach(card => {
        card.style.transition = "transform 0.3s ease";
        card.addEventListener("mouseenter", () => {
            card.style.transform = "translateY(-10px) scale(1.05)";
        });
        card.addEventListener("mouseleave", () => {
            card.style.transform = "translateY(0) scale(1)";
        });
    });

    const toggleSpec = document.getElementById("toggleSpec");
    const specContent = document.getElementById("specContent");
    if (toggleSpec && specContent) {
        toggleSpec.onclick = function () {
            if (specContent.style.display === "block") {
                specContent.style.display = "none";
                toggleSpec.innerHTML = "Show Details";
            } else {
                specContent.style.display = "block";
                toggleSpec.innerHTML = "Hide Details";
            }
        };
    }

    /* ==========================================
          PARALLAX IMAGE EFFECT
    ========================================== */
    const slider = document.querySelector(".phone-slider");
    if (slider) {
        const img = slider.querySelector("img");
        if (img) {
            img.style.transition = "transform 0.1s ease-out";
            slider.addEventListener("mousemove", (e) => {
                const rect = slider.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                const rotateY = (x - rect.width / 2) / 20;
                const rotateX = (rect.height / 2 - y) / 20;
                img.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.08)`;
            });

            slider.addEventListener("mouseleave", () => {
                img.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
            });
        }
    }

    /* ==========================================
          NEWSLETTER VALIDATION
    ========================================== */
    const subscribeBtn = document.querySelector(".newsletter button");
    const emailInput = document.querySelector(".newsletter input");

    if (subscribeBtn && emailInput) {
        subscribeBtn.addEventListener("click", () => {
            const email = emailInput.value.trim();
            const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

            if (email === "") {
                showToast("❌ Please Enter Email");
            } else if (!pattern.test(email)) {
                showToast("❌ Invalid Email");
            } else {
                showToast("✅ Successfully Subscribed");
                emailInput.value = "";
            }
        });
    }

    /* ==========================================
          RANDOM VIEW COUNTER & FLASH OFFER
    ========================================== */
    const featureList = document.querySelector(".feature-list");
    if (featureList) {
        const views = Math.floor(Math.random() * 800) + 1200;
        const sold = Math.floor(Math.random() * 200) + 150;
        featureList.innerHTML += `<br><br>👁 <b>${views}</b> people viewed today <br> 🔥 <b>${sold}</b> sold today`;
    }

    setTimeout(() => {
        showToast("🎉 Flat 20% OFF Today Only!");
        showToast("🔥 Featured Phone Flat ₹20,000 OFF");
    }, 4000);

    /* ==========================================
          LIVE COUNTERS
    ========================================== */
    setInterval(() => {
        const watching = document.getElementById("watchingCount");
        if (watching) watching.innerHTML = Math.floor(Math.random() * 100) + 180;
    }, 3000);

    setInterval(() => {
        const soldCount = document.getElementById("soldCount");
        if (soldCount) soldCount.innerHTML = Math.floor(Math.random() * 500) + 300;
    }, 5000);

    setInterval(() => {
        const stockCount = document.getElementById("stockCount");
        if (stockCount) stockCount.innerHTML = Math.floor(Math.random() * 30) + 10;
    }, 7000);

    /* ==========================================
          COUNTDOWN TIMER (From Part 2)
    ========================================== */
    const timer = document.getElementById("offerTimer");
    if (timer) {
        let hours = 5, minutes = 59, seconds = 59;
        const countdown = setInterval(() => {
            seconds--;
            if (seconds < 0) { seconds = 59; minutes--; }
            if (minutes < 0) { minutes = 59; hours--; }
            if (hours < 0) {
                clearInterval(countdown);
                hours = 0; minutes = 0; seconds = 0;
            }
            timer.innerHTML = String(hours).padStart(2, '0') + "h : " + 
                              String(minutes).padStart(2, '0') + "m : " + 
                              String(seconds).padStart(2, '0') + "s";
        }, 1000);
    }

    /* ==========================================
          PRODUCT FILTER
    ========================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    filterButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            let category = btn.dataset.filter;
            const cards = document.querySelectorAll(".product-card");

            cards.forEach(card => {
                if (category === "all" || card.dataset.category === category) {
                    card.style.display = "block";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    /* ==========================================
          FAQ ACCORDION
    ========================================== */
    document.querySelectorAll(".faq-item").forEach(item => {
        item.onclick = function () {
            const ans = this.querySelector(".answer");
            if (ans) {
                ans.style.display = ans.style.display === "block" ? "none" : "block";
            }
        };
    });

    /* ==========================================
          CART DRAWER & FLASH SALE BUTTONS
    ========================================== */
    const drawer = document.getElementById("cartDrawer");
    const cart = document.querySelector(".cart");
    const closeCart = document.getElementById("closeCart");

    if (cart && drawer) {
        cart.onclick = function () { drawer.classList.add("active"); };
    }
    if (closeCart && drawer) {
        closeCart.onclick = function () { drawer.classList.remove("active"); };
    }

    document.querySelectorAll(".flash-card button").forEach(btn => {
        btn.onclick = function () {
            addToCart();
            showToast("🔥 Flash Sale Product Added");
        };
    });

    /* ==========================================
          DARK MODE TOGGLE
    ========================================== */
    const theme = document.getElementById("themeToggle");
    if (theme) {
        theme.onclick = function () {
            document.body.classList.toggle("dark");
            if (document.body.classList.contains("dark")) {
                theme.innerHTML = "☀";
                showToast("Dark Mode Enabled");
            } else {
                theme.innerHTML = "🌙";
                showToast("Light Mode Enabled");
            }
        };
    }

    /* ==========================================
          AI RECOMMENDATIONS & BUTTONS
    ========================================== */
    document.querySelectorAll(".ai-card button").forEach(btn => {
        btn.onclick = function () {
            addToCart();
            showToast("🤖 AI Recommended Product Added");
        };
    });

    const aiNames = ["📱 iPhone 17 Pro", "🔥 Galaxy S25 Ultra", "⚡ OnePlus 13", "📸 Vivo X200 Pro", "🚀 Nothing Phone 3"];
    setInterval(() => {
        const random = aiNames[Math.floor(Math.random() * aiNames.length)];
        showToast("Recommended : " + random);
    }, 25000);

    /* ==========================================
          NOTIFICATION SYSTEM
    ========================================== */
    const notification = document.querySelector(".notification");
    if (notification) {
        notification.onclick = function () {
            showToast("🔔 New Offers Available");
            const notifCount = document.getElementById("notificationCount");
            if (notifCount) notifCount.innerHTML = "0";
        };
    }

    /* ==========================================
          LOGIN / SIGNUP POPUPS
    ========================================== */
    const loginPopup = document.getElementById("loginPopup");
    const signupPopup = document.getElementById("signupPopup");
    const logo = document.querySelector(".logo");
    const closePopup = document.querySelector(".closePopup");
    const closeSignup = document.querySelector(".closeSignup");
    const openSignup = document.getElementById("openSignup");

    if (logo && loginPopup) { logo.onclick = () => { loginPopup.style.display = "flex"; }; }
    if (closePopup && loginPopup) { closePopup.onclick = () => { loginPopup.style.display = "none"; }; }
    if (closeSignup && signupPopup) { closeSignup.onclick = () => { signupPopup.style.display = "none"; }; }
    if (openSignup && loginPopup && signupPopup) {
        openSignup.onclick = () => {
            loginPopup.style.display = "none";
            signupPopup.style.display = "flex";
        };
    }

    /* ==========================================
          PINCODE & COUPON CHECK
    ========================================== */
    const checkPin = document.getElementById("checkPin");
    if (checkPin) {
        checkPin.onclick = () => {
            const pin = document.getElementById("pincode").value;
            const result = document.getElementById("pinResult");
            if (result) {
                if (pin.length === 6) {
                    result.innerHTML = "✅ Delivery Available";
                    result.style.color = "green";
                } else {
                    result.innerHTML = "❌ Invalid Pincode";
                    result.style.color = "red";
                }
            }
        };
    }

    const applyCoupon = document.getElementById("applyCoupon");
    if (applyCoupon) {
        applyCoupon.onclick = () => {
            const code = document.getElementById("couponCode").value;
            const msg = document.getElementById("couponMessage");
            if (msg) {
                if (code === "SAVE20") {
                    msg.innerHTML = "🎉 Coupon Applied (20% OFF)";
                    msg.style.color = "green";
                } else {
                    msg.innerHTML = "❌ Invalid Coupon";
                    msg.style.color = "red";
                }
            }
        };
    }

    /* ==========================================
          VOICE SEARCH (Web Speech API)
    ========================================== */
    const voiceBtn = document.getElementById("voiceBtn");
    if (voiceBtn && ('webkitSpeechRecognition' in window || 'speechRecognition' in window)) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        const recognition = new SpeechRecognition();
        
        voiceBtn.onclick = () => { recognition.start(); };
        recognition.onresult = (event) => {
            const searchInput = document.getElementById("searchInput");
            if (searchInput) searchInput.value = event.results[0][0].transcript;
        };
    }

    /* ==========================================
          FOOTER YEAR AUTO UPDATE
    ========================================== */
    const year = document.getElementById("year");
    if (year) { year.innerHTML = new Date().getFullYear(); }

}); // DOMContentLoaded End


/* ==========================================
       GLOBAL EVENT LISTENERS (BODY/WINDOW)
========================================== */

// KEYBOARD SHORTCUT ("/" to focus search)
document.addEventListener("keydown", (e) => {
    const searchInput = document.getElementById("searchInput");
    if (e.key === "/" && searchInput) {
        e.preventDefault();
        searchInput.focus();
    }
});

// RIGHT CLICK DISABLE
document.addEventListener("contextmenu", (e) => e.preventDefault());

// COPY PROTECTION
document.addEventListener("copy", () => showToast("⚠️ Copy Disabled"));

// ONLINE / OFFLINE STATUS
window.addEventListener("offline", () => showToast("❌ Internet Disconnected"));
window.addEventListener("online", () => showToast("✅ Internet Connected"));

// PAGE VISIBILITY
document.addEventListener("visibilitychange", () => {
    console.log(document.hidden ? "User Left Website" : "User Returned");
});

// LOADING EFFECT & PERFORMANCE ANIMATION SETUP
window.addEventListener("load", () => {
    document.body.classList.add("loaded");
});

window.addEventListener("scroll", () => {
    document.querySelectorAll(".progress span").forEach(bar => {
       
        bar.style.width = bar.style.width; 
    });
});

console.log("✅ MobileHub Pro Fully Compiled & Loaded Successfully");