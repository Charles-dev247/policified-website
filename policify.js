(function () {
    const navToggle = document.getElementById("navToggle");
    const primaryNav = document.getElementById("primaryNav");

    if (navToggle && primaryNav) {
        navToggle.addEventListener("click", () => {
            const isOpen = primaryNav.classList.toggle("is-open");
            navToggle.setAttribute("aria-expanded", String(isOpen));
        });

        primaryNav.querySelectorAll("a").forEach((link) => {
            link.addEventListener("click", () => {
                primaryNav.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
            });
        });
    }

    // FAQ Accordion
    const faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach((item) => {
        const btn = item.querySelector(".faq-question");
        const answer = item.querySelector(".faq-answer");
        if (!btn || !answer) return;

        btn.addEventListener("click", () => {
            const willOpen = !item.classList.contains("is-open");
            faqItems.forEach((other) => {
                other.classList.remove("is-open");
                const otherBtn = other.querySelector(".faq-question");
                const otherAnswer = other.querySelector(".faq-answer");
                if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
                if (otherAnswer) otherAnswer.hidden = true;
            });

            if (willOpen) {
                item.classList.add("is-open");
                btn.setAttribute("aria-expanded", "true");
                answer.hidden = false;
            }
        });
    });

    // Modal helpers
    const closeAllModals = () => {
        document.querySelectorAll(".modal-overlay").forEach((modal) => {
            modal.hidden = true;
        });
    };

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
        btn.addEventListener("click", closeAllModals);
    });

    document.querySelectorAll(".modal-overlay").forEach((overlay) => {
        overlay.addEventListener("click", (e) => {
            if (e.target === overlay) closeAllModals();
        });
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeAllModals();
    });

    // Policy Generator Modal
    const generatorModal = document.getElementById("generatorModal");
    const generatorForm = document.getElementById("generatorForm");
    const docTypeSelect = document.getElementById("docType");
    const generatedOutputWrap = document.getElementById("generatedOutputWrap");
    const generatedOutput = document.getElementById("generatedOutput");
    const copyDocBtn = document.getElementById("copyDocBtn");
    const downloadDocBtn = document.getElementById("downloadDocBtn");

    function openGeneratorModal(type) {
        closeAllModals();
        if (docTypeSelect && (type === "terms" || type === "privacy")) {
            docTypeSelect.value = type;
        }
        if (generatorModal) generatorModal.hidden = false;
    }

    document.querySelectorAll("[data-open-generator]").forEach((btn) => {
        btn.addEventListener("click", () => {
            openGeneratorModal(btn.getAttribute("data-open-generator"));
        });
    });

    const footerProductSelect = document.getElementById("footerProductSelect");
    if (footerProductSelect) {
        footerProductSelect.addEventListener("change", () => {
            if (footerProductSelect.value) {
                openGeneratorModal(footerProductSelect.value);
                footerProductSelect.value = "";
            }
        });
    }

    if (generatorForm) {
        generatorForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const type = docTypeSelect ? docTypeSelect.value : "terms";
            const business = document.getElementById("businessName").value.trim();
            const url = document.getElementById("websiteUrl").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const today = new Date().toISOString().split("T")[0];

            const text =
                type === "privacy"
                    ? `PRIVACY POLICY FOR ${business.toUpperCase()}\nLast updated: ${today}\n\n` +
                      `${business} ("we", "our", or "us") operates ${url}. This Privacy Policy informs you of our policies regarding the collection, use, and disclosure of personal data when you use our service.\n\n` +
                      `1. Information We Collect\nWe may collect contact information such as your name and email address when voluntarily submitted.\n\n` +
                      `2. How We Use Information\nWe use collected data to provide, maintain, and improve our services and respond to inquiries.\n\n` +
                      `3. Contact Us\nIf you have any questions about this Privacy Policy, please contact us at ${email}.`
                    : `TERMS AND CONDITIONS FOR ${business.toUpperCase()}\nLast updated: ${today}\n\n` +
                      `Welcome to ${business}! By accessing or using ${url}, you agree to be bound by these Terms and Conditions.\n\n` +
                      `1. Acceptable Use\nYou agree to use our website only for lawful purposes and in a way that does not infringe the rights of others.\n\n` +
                      `2. Intellectual Property\nAll content, trademarks, and materials on ${url} are the property of ${business}.\n\n` +
                      `3. Limitation of Liability\n${business} shall not be liable for any indirect or consequential damages arising from the use of this website.\n\n` +
                      `4. Contact Us\nFor questions regarding these terms, contact us at ${email}.`;

            if (generatedOutput && generatedOutputWrap) {
                generatedOutput.value = text;
                generatedOutputWrap.hidden = false;
            }
        });
    }

    if (copyDocBtn && generatedOutput) {
        copyDocBtn.addEventListener("click", async () => {
            try {
                await navigator.clipboard.writeText(generatedOutput.value);
                copyDocBtn.textContent = "Copied!";
                setTimeout(() => {
                    copyDocBtn.textContent = "Copy Text";
                }, 1500);
            } catch {
                generatedOutput.select();
                document.execCommand("copy");
            }
        });
    }

    if (downloadDocBtn && generatedOutput) {
        downloadDocBtn.addEventListener("click", () => {
            const type = docTypeSelect && docTypeSelect.value === "privacy" ? "privacy-policy" : "terms-and-conditions";
            const blob = new Blob([generatedOutput.value], { type: "text/plain;charset=utf-8" });
            const link = document.createElement("a");
            link.href = URL.createObjectURL(blob);
            link.download = `${type}.txt`;
            link.click();
            URL.revokeObjectURL(link.href);
        });
    }

    // Auth Modal
    const authModal = document.getElementById("authModal");
    const authTabs = document.querySelectorAll("[data-auth-tab]");
    const authNameGroup = document.getElementById("authNameGroup");
    const authSubmitBtn = document.getElementById("authSubmitBtn");
    const authForm = document.getElementById("authForm");
    const authStatus = document.getElementById("authStatus");
    let currentAuthMode = "login";

    function setAuthMode(mode) {
        currentAuthMode = mode === "signup" ? "signup" : "login";
        authTabs.forEach((tab) => {
            tab.classList.toggle("is-active", tab.getAttribute("data-auth-tab") === currentAuthMode);
        });
        if (authNameGroup) authNameGroup.hidden = currentAuthMode !== "signup";
        if (authSubmitBtn) authSubmitBtn.textContent = currentAuthMode === "signup" ? "Create Account" : "Login";
        if (authStatus) authStatus.textContent = "";
    }

    document.querySelectorAll("[data-open-auth]").forEach((btn) => {
        btn.addEventListener("click", () => {
            closeAllModals();
            if (primaryNav && navToggle) {
                primaryNav.classList.remove("is-open");
                navToggle.setAttribute("aria-expanded", "false");
            }
            setAuthMode(btn.getAttribute("data-open-auth"));
            if (authModal) authModal.hidden = false;
        });
    });

    authTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            setAuthMode(tab.getAttribute("data-auth-tab"));
        });
    });

    if (authForm) {
        authForm.addEventListener("submit", (e) => {
            e.preventDefault();
            if (authStatus) {
                authStatus.textContent =
                    currentAuthMode === "signup"
                        ? "Account created! You can now generate and save policies."
                        : "Logged in successfully!";
            }
        });
    }
})();
