// ==================== قاموس اللغتين ====================
const translations = {
    en: {
        site_title: "Full Triumph Advanced company",
        nav_home: "Home",
        nav_about: "About Us",
        nav_services: "Services",
        nav_projects: "Projects",
        nav_why: "Why Us",
        nav_contact: "Contact",
        hero_title: "We deliver technology-driven solutions",
        hero_subtitle: "Your reliable partner for smart property maintenance in Saudi Arabia. We deliver technology-driven solutions.",
        btn_projects: "View Projects",
        btn_contact: "Contact Us",
        about_title: "What We Do",
        about_us: "Construction and Infrastructures",
        about_p: "Delivering infrastructure solutions and projects with precision and quality.",
        vision: "Premium Supply Services",
        vision_p: "Reliable sourcing and delivery of different kind of supplies and equipment for every project need.",
        mission: "Digital Client Portal",
        mission_p: "Website for tracking services.",
        values: "Event Planning",
        values_p: "Experienced team, flawless organization for impactful events.",
        challenges_title: "Property Maintenance Challenges in KSA",
        challenges_p: "Property owners waste time searching for trusted technicians, comparing prices, and tracking maintenance requests.",
        challenges_title_one: "Finding Reliable Technicians",
        challenges_title_p1: "Difficulty finding qualified help, especially for urgent issues.",
        challenges_title_two: "Inconsistent Service Quality",
        challenges_title_p2: "Variable skills and opaque pricing lead to poor work",
        challenges_title_there: "Complicated Booking",
        challenges_title_p3: "Traditional methods are inefficient, lack progress visibility.",

        services_title: "Our Services",
        s2_T1 :"Subscription Plans",
        s1: "Preventative Maintenance",
        s1_p1: "Packages for HVAC, Plumbing, Electrical and infrastructures",
        s1_span1: "for Homeowners, Property Managers",
        s2_T2 :"On-Demand Services",
        s2: "Infrastructures project entertainment supplies",
        s1_p2: "Event Management & Creation Project operating Providing Equipment and supplies",
        s1_span2: "All Customers",
        s2_T3 :"Digital Platform Access",
        s3: "Web Portal",
        s1_p3: "Tracking, Payment, Reports",
        s1_span3: "All Customers",
        project01 : "Current Project",
        project01p1 : "Jeddah Future Beach Operating public Toilets with our partner SIA company",
        project01p2 : "Jeddah- North Obhur Construction, Maintenance and Operating of public Toilets Laperla Beach.",
        project01p3 : "Jeddah- Construction, Maintenance and Operating of Al-Zahraa Park.",
        project02 : "Future Beach Infrastructure",
        project02p1 : "Jeddah Future Beach Project with our partner SIA company",
        project03 : "Fast and Reliable Shipping",
        project03p1 : "Ensure fast and high-quality shipping from the supplier to the customer by cooperating with shipping companies to enhance customer satisfaction and build trust in their delivery services.",
        project04 : "Entertainments",
        project04p1 : "",
        project05 : "International Days & Awareness Campaigns",
        project05p1 : "Specialize in organizing and activating events, offering comprehensive planning, to promote community engagement",
        project05p2 : "Event planning of ASP campaign at King Fahad Armed Forces Hospital (KFAFH) -Jeddah.",
        project05p3 : "Event planning of CSSD week at King Abdullah Specialized Children's Hospital (KASCH) - National Guard Jeddah.",
        project06 : "Equipment and Supplies",
        project06p1 : "",

        projects_title: "Our Projects",
        f_all: "All",
        f_pro: "projects",
        f_ser: "Services",
        f_fun: "Entertainments",
        f_event: "Events Planning",
        f_equ: "Equipment and Supplies",
        why_title: "Why Choose Us",
        why_titlep: "Technology, quality, and operational excellence provide key advantages",
        w1: "Superior User Experience",
        wp1: "Over 16 years in the Saudi contracting and property services and medical sector and legal affairs.",
        w2: "Innovations",
        wp2: "We have a professional team capable of innovation.",
        w3: "Quality Assurance Focus",
        wp3: "High-quality and professional execution",
        w4: "Local Optimization",
        wp4: "Managed projects and operations, understands local client needs",
        stat1: "Projects Completed",
        stat2: "Happy Clients",
        stat3: "Expert Engineers",
        stat4: "Years Experience",
        test_title: "Clients Testimonials",
        clients_A : "Partners in Success",
        contact_title: "Contact Us",
        send: "Send Message",
        lang_btn: "عربي"
    },
    ar: {
        site_title: "شركة فول تريومف المتقدمة",
        nav_home: "الرئيسية",
        nav_about: "من نحن",
        nav_services: "خدماتنا",
        nav_projects: "مشاريعنا",
        nav_why: "لماذا نحن",
        nav_contact: "اتصل بنا",
        hero_title: "نقدم حلولاً تعتمد على التكنولوجيا",
        hero_subtitle: "شريكك الموثوق لصيانة العقارات الذكية في المملكة العربية السعودية. نقدم حلولاً تعتمد على التكنولوجيا.",
        btn_projects: "رؤية المشاريع",
        btn_contact: "اتصل بنا",
        about_title: "ما نقوم به",
        about_us: "الإنشاءات والبنية التحتية",
        about_p: "تقديم حلول ومشاريع البنية التحتية بدقة وجودة عاليتين.",
        vision: "خدمات التوريد المتميزة",
        vision_p: "توفير مصادر موثوقة وتوصيل أنواع مختلفة من اللوازم والمعدات لتلبية جميع احتياجات المشاريع.",
        mission: "بوابة العملاء الرقمية",
        mission_p: "موقع إلكتروني لخدمات التتبع.",
        values: "تخطيط الفعاليات",
        values_p: "فريق ذو خبرة، وتنظيم لا تشوبه شائبة لفعاليات مؤثرة.",
        challenges_title: "تحديات صيانة العقارات في المملكة العربية السعودية",
        challenges_p: "يُهدر مالكو العقارات الوقت في البحث عن فنيين موثوق بهم، ومقارنة الأسعار، وتتبع طلبات الصيانة.",
        challenges_title_one: "إيجاد فنيين موثوقين",
        challenges_title_p1: "صعوبة في إيجاد مساعدة مؤهلة، خاصة في المسائل العاجلة.",
        challenges_title_two: "جودة الخدمة غير متسقة",
        challenges_title_p2: "تؤدي المهارات المتفاوتة والتسعير غير الشفاف إلى عمل رديء.",
        challenges_title_there: "حجز معقد",
        challenges_title_p3: "الأساليب التقليدية غير فعالة، وتفتقر إلى وضوح التقدم المحرز",
        services_title: "خدماتنا",
        s2_T1 :"خطط الاشتراك",
        s1: "الصيانة الوقائية",
        s1_p1: "باقات خدمات التكييف والتهوية، والسباكة، والكهرباء، والبنية التحتية",
        s1_span1: "لأصحاب المنازل ومديري العقارات",
        s2_T2 :"خدمات حسب الطلب",
        s2: "مشروع البنية التحتية، لوازم الترفيه",
        s1_p2: "إدارة الفعاليات وتنظيمها تشغيل المشاريع وتوفير المعدات واللوازم",
        s1_span2: "جميع العملاء",
        s2_T3 :"الوصول إلى المنصة الرقمية",
        s3: "بوابة إلكترونية",
        s1_p3: "التتبع، الدفع، التقارير",
        s1_span3: "جميع العملاء",
        project01 : "المشروع الحالي",
        project01p1 : "تشغيل دورات المياه العامة في شاطئ جدة المستقبلي بالتعاون مع شركة الخطوط الجوية السعودية الشريكة",
        project01p2 : "جدة - شمال أبحر: إنشاء وصيانة وتشغيل دورات المياه العامة في شاطئ لابيرلا.",
        project01p3 : "جدة - إنشاء وصيانة وتشغيل حديقة الزهراء.",
        project02 : "البنية التحتية المستقبلية للشواطئ",
        project02p1 : "مشروع شاطئ جدة المستقبلي بالتعاون مع شركة SIA الشريكة لنا",
        project03 : "شحن سريع وموثوق",
        project03p1 : "ضمان شحن سريع وعالي الجودة من المورد إلى العميل من خلال التعاون مع شركات الشحن لتعزيز رضا العملاء وبناء الثقة في خدمات التوصيل الخاصة بهم.",
        project04 : "وسائل الترفيه",
        project04p1 : "",
        project05 : "الأيام الدولية وحملات التوعية",
        project05p1 : "متخصصون في تنظيم وتفعيل الفعاليات، وتقديم تخطيط شامل، لتعزيز المشاركة المجتمعية",
        project05p2 : "تخطيط فعاليات حملة ASP في مستشفى الملك فهد للقوات المسلحة (KFAFH) - جدة.",
        project05p3 : "التخطيط لفعاليات أسبوع التعقيم المركزي في مستشفى الملك عبد الله التخصصي للأطفال (كاش) - الحرس الوطني بجدة.",
        project06 : "المعدات واللوازم",
        project06p1 : "",

        projects_title: "مشاريعنا",
        f_all: "الكل",
        f_pro: "المشاريع",
        f_ser: "الخدمات",
        f_fun: "وسائل الترفيه",
        f_event: "تخطيط الفعاليات",
        f_equ: "المعدات واللوازم",
        why_title: "لماذا تختارنا",
        why_titlep: "توفر التكنولوجيا والجودة والتميز التشغيلي مزايا رئيسية",
        w1: "سنوات من الخبرة",
        wp1: "أكثر من 16 عامًا في السعودية خدمات المقاولات والعقارات والقطاع الطبي والشؤون القانونية.",
        w2: "ابتكارات",
        wp2: "لدينا فريق محترف قادر على الابداع",
        w3: "جودة التنفيذ",
        wp3: "تنفيذ عالي الجودة و احترافية",
        w4: "تحسين محلي",
        wp4: "إدارة المشاريع والعمليات فهم احتياجات العملاء المحليين",
        stat1: "مشروع مكتمل",
        stat2: "عميل سعيد",
        stat3: "مهندس خبير",
        stat4: "سنوات خبرة",
        test_title: "آراء العملاء",
        clients_A : "شركاء النجاح",
        contact_title: "اتصل بنا",
        send: "إرسال الرسالة",
        lang_btn: "English"
    }
};

let currentLang = 'en';

// تفعيل ميزة تغيير اللغة وتبديل اتجاه الاتجاه (RTL / LTR)
document.getElementById('lang-toggle').addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ar' : 'en';
    document.documentElement.setAttribute('lang', currentLang);
    document.documentElement.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');
    
    document.querySelectorAll('[data-i18n]').forEach(elem => {
        const key = elem.getAttribute('data-i18n');
        if (elem.tagName === 'TITLE') document.title = translations[currentLang][key];
        else elem.textContent = translations[currentLang][key];
    });
    document.getElementById('lang-toggle').textContent = translations[currentLang].lang_btn;
});

// ==================== Mobile Menu ====================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');
mobileMenuBtn.addEventListener('click', () => navLinks.classList.toggle('active'));

// ==================== Scroll Animations & Back To Top ====================
const revealElements = document.querySelectorAll('.reveal');
const backToTop = document.getElementById('back-to-top');

const scrollHandler = () => {
    // أنيميشن ظهور العناصر عند التمرير
    revealElements.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) el.classList.add('active');
    });

    // إظهار وإخفاء زر العودة للأعلى
    if (window.scrollY > 400) backToTop.style.display = "block";
    else backToTop.style.display = "none";
};

window.addEventListener('scroll', scrollHandler);
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// ==================== العداد التلقائي (Counter Animation) ====================
const counters = document.querySelectorAll('.counter');
const startCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const speed = 200; 
            const inc = target / speed;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 15);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
};

// تشغيل العداد فقط عند الوصول للقسم الخاص به
const statsSection = document.querySelector('.stats-section');
const observer = new IntersectionObserver((entries) => {
    if(entries[0].isIntersecting) {
        startCounters();
        observer.disconnect(); // يشتغل مرة واحدة فقط
    }
}, { threshold: 0.5 });
observer.observe(statsSection);

// ==================== تصفية المشاريع (Gallery Filter) ====================
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filterValue = btn.getAttribute('data-filter');

        galleryItems.forEach(item => {
            if (filterValue === 'all' || item.classList.contains(filterValue)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ==================== ميزة الـ Lightbox للصور ====================
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
document.querySelectorAll('.lightbox-trigger').forEach(img => {
    img.addEventListener('click', () => {
        lightbox.style.display = 'flex';
        lightboxImg.src = img.src;
    });
});
document.querySelector('.close-lightbox').addEventListener('click', () => lightbox.style.display = 'none');
lightbox.addEventListener('click', (e) => { if(e.target !== lightboxImg) lightbox.style.display = 'none'; });