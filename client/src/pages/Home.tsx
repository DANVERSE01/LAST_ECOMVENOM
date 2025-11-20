import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Translation dictionary for bilingual support
const translations = {
  ar: {
    lang: "ar",
    dir: "rtl",
    langToggle: "EN",
    trustBar: "انضم إلى 2,847+ رائد أعمال حققوا التحول",
    heroTitle: "ECOMVENOM",
    heroSubtitle: "حوّل السم إلى ذهب",
    heroHeadline: "الطريق الحقيقي للـ 6 أرقام",
    heroDescription: "ما يخفونه عنك عن بناء متاجر مليونية من الصفر",
    heroCta: "اكتشف السر الآن",
    heroStats1: "2,847",
    heroStats1Label: "رائد أعمال",
    heroStats2: "$12.3M",
    heroStats2Label: "إجمالي المبيعات",
    heroStats3: "90",
    heroStats3Label: "يوم للإتقان",
    painTitle: "ما لا يخبرك به أحد",
    pain1Title: "استنزاف رأس المال بلا عائد",
    pain1Desc: "إعلانات عشوائية بدون استراتيجية تسويقية مدروسة تحرق الميزانية في أيام",
    pain2Title: "موردون يدمرون السمعة",
    pain2Desc: "شحن متأخر، جودة رديئة، عملاء غاضبون - دورة لا تنتهي من الخسائر",
    pain3Title: "اختبار عشوائي للمنتجات",
    pain3Desc: "شهور من التجربة والخطأ بدون منهجية علمية لتحديد المنتجات الرابحة",
    pain4Title: "معلومات متناقضة ومشتتة",
    pain4Desc: "آلاف الفيديوهات والكورسات المتناقضة تزيد الحيرة بدلاً من الوضوح",
    solutionTitle: "السر وراء المتاجر المليونية",
    pillar1Title: "المنتجات التي يخفيها الجميع",
    pillar1Desc: "الطريقة الحقيقية لاكتشاف الكنوز قبل أن يراها المنافسون",
    pillar2Title: "الإعلانات التي تطبع المال",
    pillar2Desc: "النظام الذي يحول كل دولار إلى 5 - بدون حرق ميزانية",
    pillar3Title: "الموردون السريون",
    pillar3Desc: "الشبكة الخاصة التي لا يعرفها إلا أصحاب الـ 7 أرقام",
    pillar4Title: "الفرق بين الفشل والثروة",
    pillar4Desc: "التفاصيل الصغيرة التي تحول الزوار إلى مشترين مهووسين",
    proofTitle: "نتائج حقيقية من طلاب حقيقيين",
    testimonial1: "\"طبقت النظام بانضباط لمدة 90 يوماً. النتيجة: متجر يحقق $15K شهرياً. المحتوى عملي وخالٍ من الحشو.\" - أحمد محمود",
    testimonial2: "\"تعلمت التفكير الاستراتيجي بدلاً من التجربة العشوائية. الآن أختار المنتجات بثقة ووضوح.\" - سارة عبدالله",
    testimonial3: "\"المنهجية واضحة والخطوات منطقية. استغرق الأمر وقتاً، لكن النتائج تستحق الصبر.\" - محمد رضا",
    curriculumTitle: "المنهج: 6 وحدات للإتقان",
    curriculumDesc: "برنامج متكامل يأخذك من المبتدئ إلى المحترف في 90 يوماً",
    module1: "الأساسيات والبنية التحتية",
    module2: "منهجية صيد المنتجات",
    module3: "إتقان الإعلانات المدفوعة",
    module4: "تحسين معدل التحويل",
    module5: "بناء شبكة الموردين",
    module6: "التوسع والأتمتة",
    guaranteeTitle: "التزامنا تجاهك",
    guaranteeText: "نقدم محتوى عملي مُختبر ودعم مستمر. هدفنا ليس بيع أحلام، بل تمكينك من بناء عمل حقيقي ومستدام. النجاح يتطلب التزام، ونحن ملتزمون بدعمك في كل خطوة.",
    faqTitle: "أسئلة شائعة",
    faq1Q: "هل أحتاج خبرة سابقة في التجارة الإلكترونية؟",
    faq1A: "لا. البرنامج مصمم للمبتدئين ويبدأ من الأساسيات حتى الاحتراف.",
    faq2Q: "ما هو رأس المال المطلوب للبدء؟",
    faq2A: "ننصح بميزانية 500-1000 دولار للإعلانات والأدوات، لكن يمكن البدء بأقل.",
    faq3Q: "متى يمكنني توقع النتائج الأولى؟",
    faq3A: "معظم الطلاب يحققون مبيعاتهم الأولى خلال 30-60 يوماً من التطبيق الجاد.",
    faq4Q: "هل الدعم الفني متوفر؟",
    faq4A: "نعم، تحصل على وصول لمجتمع خاص ودعم مباشر من فريق متخصص.",
    finalCtaTitle: "النظام الذي يخفونه عنك",
    finalCtaSubtitle: "احصل على الوصول الكامل مجاناً - قبل أن نغلق الباب",
    finalCtaButton: "اكشف السر الآن",
    commitmentBadge: "محتوى مجاني 100% • دعم مستمر • مجتمع نشط",
    footerLinks: "الشروط والأحكام | سياسة الخصوصية | اتصل بنا",
    footerDisclaimer: "إخلاء مسؤولية: النتائج الفردية تختلف بناءً على الجهد والالتزام. النجاح يتطلب عمل جاد ومثابرة.",
    footerCopyright: "© 2024 ECOMVENOM. جميع الحقوق محفوظة.",
  },
  en: {
    lang: "en",
    dir: "ltr",
    langToggle: "AR",
    trustBar: "Join 2,847+ Entrepreneurs Who Achieved Transformation",
    heroTitle: "ECOMVENOM",
    heroSubtitle: "Turn Venom Into Gold",
    heroHeadline: "The Real Path to 6 Figures",
    heroDescription: "What they hide from you about building million-dollar stores from scratch",
    heroCta: "Discover The Secret Now",
    heroStats1: "2,847",
    heroStats1Label: "Entrepreneurs",
    heroStats2: "$12.3M",
    heroStats2Label: "Total Sales",
    heroStats3: "90",
    heroStats3Label: "Days to Master",
    painTitle: "What Nobody Tells You",
    pain1Title: "Capital Drain With No Return",
    pain1Desc: "Random ads without strategic marketing plan burn budget in days",
    pain2Title: "Suppliers Destroying Reputation",
    pain2Desc: "Late shipping, poor quality, angry customers - endless cycle of losses",
    pain3Title: "Random Product Testing",
    pain3Desc: "Months of trial and error without scientific methodology to identify winners",
    pain4Title: "Contradictory Scattered Information",
    pain4Desc: "Thousands of contradicting videos and courses increase confusion instead of clarity",
    solutionTitle: "The Secret Behind Million-Dollar Stores",
    pillar1Title: "The Products Everyone Hides",
    pillar1Desc: "The real way to discover treasures before competitors see them",
    pillar2Title: "Ads That Print Money",
    pillar2Desc: "The system that turns every dollar into 5 - without burning budget",
    pillar3Title: "The Secret Suppliers",
    pillar3Desc: "The private network only known to 7-figure earners",
    pillar4Title: "The Difference Between Failure & Wealth",
    pillar4Desc: "The tiny details that turn visitors into obsessed buyers",
    proofTitle: "Real Results from Real Students",
    testimonial1: '"Applied the system with discipline for 90 days. Result: store generating $15K monthly. Content is practical and fluff-free." - Ahmed Mahmoud',
    testimonial2: '"Learned strategic thinking instead of random testing. Now I choose products with confidence and clarity." - Sarah Abdullah',
    testimonial3: '"Methodology is clear and steps are logical. It took time, but results are worth the patience." - Mohamed Reda',
    curriculumTitle: "Curriculum: 6 Modules to Mastery",
    curriculumDesc: "Integrated program taking you from beginner to professional in 90 days",
    module1: "Foundations & Infrastructure",
    module2: "Product Hunting Methodology",
    module3: "Paid Advertising Mastery",
    module4: "Conversion Rate Optimization",
    module5: "Building Supplier Network",
    module6: "Scaling & Automation",
    guaranteeTitle: "Our Commitment to You",
    guaranteeText: "We provide practical tested content and continuous support. Our goal is not selling dreams, but empowering you to build a real sustainable business. Success requires commitment, and we're committed to supporting you every step.",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Do I need prior e-commerce experience?",
    faq1A: "No. The program is designed for beginners and starts from basics to professionalism.",
    faq2Q: "What capital is required to start?",
    faq2A: "We recommend $500-1000 budget for ads and tools, but you can start with less.",
    faq3Q: "When can I expect first results?",
    faq3A: "Most students achieve their first sales within 30-60 days of serious implementation.",
    faq4Q: "Is technical support available?",
    faq4A: "Yes, you get access to a private community and direct support from specialized team.",
    finalCtaTitle: "The System They Hide From You",
    finalCtaSubtitle: "Get full access for free - before we close the door",
    finalCtaButton: "Reveal The Secret Now",
    commitmentBadge: "100% Free Content • Continuous Support • Active Community",
    footerLinks: "Terms & Conditions | Privacy Policy | Contact Us",
    footerDisclaimer: "Disclaimer: Individual results vary based on effort and commitment. Success requires hard work and perseverance.",
    footerCopyright: "© 2024 ECOMVENOM. All Rights Reserved.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("en");
  const t = translations[lang];
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [scrollY, setScrollY] = useState(0);

  // Track mouse position
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("scroll", handleScroll);
    
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Advanced 3D Animation with Three.js
  useEffect(() => {
    if (!canvasRef.current || typeof window === "undefined" || !(window as any).THREE) return;

    try {
      const THREE = (window as any).THREE;
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      const renderer = new THREE.WebGLRenderer({ 
        canvas: canvasRef.current, 
        alpha: true, 
        antialias: true 
      });
      
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      camera.position.z = 5;

      // Create sophisticated geometry
      const geometry = new THREE.IcosahedronGeometry(2, 3);
      
      const material = new THREE.MeshStandardMaterial({
        color: 0x50C878, // Emerald
        metalness: 0.8,
        roughness: 0.2,
        emissive: 0xD4AF37, // Gold
        emissiveIntensity: 0.1,
        wireframe: false,
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      // Particles
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 150;
      const positions = new Float32Array(particlesCount * 3);
      
      for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 15;
      }
      
      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      
      const particlesMaterial = new THREE.PointsMaterial({
        color: 0xD4AF37, // Gold
        size: 0.03,
        transparent: true,
        opacity: 0.5,
      });
      
      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);

      // Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 0.4);
      scene.add(ambientLight);
      
      const pointLight1 = new THREE.PointLight(0x50C878, 1.5, 100);
      pointLight1.position.set(5, 5, 5);
      scene.add(pointLight1);
      
      const pointLight2 = new THREE.PointLight(0xD4AF37, 1, 100);
      pointLight2.position.set(-5, -5, 5);
      scene.add(pointLight2);

      let mouseX = 0;
      let mouseY = 0;
      let targetX = 0;
      let targetY = 0;

      const handleMouseMove = (event: MouseEvent) => {
        mouseX = (event.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
      };

      window.addEventListener('mousemove', handleMouseMove);

      const animate = () => {
        requestAnimationFrame(animate);

        targetX += (mouseX - targetX) * 0.03;
        targetY += (mouseY - targetY) * 0.03;

        mesh.rotation.x += 0.001;
        mesh.rotation.y += 0.002;
        
        mesh.rotation.y = targetX * 0.3;
        mesh.rotation.x = targetY * 0.3;

        const scale = 1 + Math.sin(Date.now() * 0.0008) * 0.05;
        mesh.scale.set(scale, scale, scale);

        particles.rotation.y += 0.0003;
        
        const positions = particles.geometry.attributes.position.array as Float32Array;
        for (let i = 0; i < particlesCount; i++) {
          const i3 = i * 3;
          positions[i3 + 1] += Math.sin(Date.now() * 0.0008 + i) * 0.001;
        }
        particles.geometry.attributes.position.needsUpdate = true;

        renderer.render(scene, camera);
      };

      animate();

      const handleResize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('mousemove', handleMouseMove);
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
      };
    } catch (error) {
      console.error("3D initialization failed:", error);
    }
  }, []);

  // GSAP Scroll Animations
  useEffect(() => {
    if (typeof window === "undefined" || !(window as any).gsap) return;

    const gsap = (window as any).gsap;
    gsap.registerPlugin((window as any).ScrollTrigger);

    gsap.utils.toArray(".animate-fade-up").forEach((section: any) => {
      gsap.from(section, {
        scrollTrigger: {
          trigger: section,
          start: "top 85%",
          end: "top 30%",
          toggleActions: "play none none reverse",
        },
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power2.out",
      });
    });

  }, []);

  const toggleLanguage = () => {
    setLang(lang === "ar" ? "en" : "ar");
    document.documentElement.setAttribute("lang", t.lang === "ar" ? "en" : "ar");
    document.documentElement.setAttribute("dir", t.dir === "rtl" ? "ltr" : "rtl");
  };

  const handleEnrollment = () => {
    window.location.href = `/enroll?lang=${lang}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden relative" dir={t.dir}>
      {/* 3D Background Canvas */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 w-full h-full pointer-events-none z-0"
        style={{ opacity: 0.15 }}
      />

      {/* Premium Pattern Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-5"
        style={{
          backgroundImage: "url(/pattern-premium.png)",
          backgroundSize: "400px 400px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Content */}
      <div className="relative z-10">
        {/* Sticky Navigation */}
        <nav className="sticky top-0 z-50 backdrop-blur-2xl bg-background/80 border-b border-primary/10">
          <div className="container mx-auto px-6 py-5 flex items-center justify-between">
            <img 
              src="/logo-3d-venom-pro.png" 
              alt="ECOMVENOM" 
              className="h-20 w-auto transition-all duration-500 hover:scale-110 hover:rotate-2 animate-fade-in"
              style={{
                display: 'block',
                background: 'transparent',
                padding: 0,
                margin: 0,
                border: 0,
                boxShadow: '0 10px 35px rgba(0, 0, 0, 0.4), 0 0 25px rgba(255, 215, 0, 0.3), 0 0 50px rgba(80, 200, 120, 0.2)',
                filter: 'brightness(1.1) contrast(1.15) saturate(1.1)',
                willChange: 'transform',
                animation: 'pulse-glow 3s ease-in-out infinite'
              }}
            />
            <div className="flex items-center gap-8">
              <span className="text-sm text-muted-foreground hidden md:block font-medium">
                {t.trustBar}
              </span>
              <Button
                variant="outline"
                size="sm"
                onClick={toggleLanguage}
                className="border-primary/20 hover:border-primary hover:bg-primary/5 font-semibold"
              >
                {t.langToggle}
              </Button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-20">
          {/* Hero Background */}
          <div 
            className="absolute inset-0 z-0"
            style={{
              backgroundImage: "url(/premium-hero.png)",
              backgroundSize: "cover",
              backgroundPosition: "center",
              opacity: 0.25,
            }}
          />
          
          <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-0" />

          <div className="container relative z-10 text-center px-6 py-16">
            {/* Subtitle Badge */}
            <div className="mb-8 animate-fade-up">
              <span className="inline-block px-6 py-3 bg-primary/10 backdrop-blur-sm border border-primary/20 rounded-full text-primary text-sm font-bold uppercase tracking-widest">
                {t.heroSubtitle}
              </span>
            </div>

            {/* Epic 3D Venom Character - Integrated & Animated */}
            <div className="relative mb-16 animate-fade-up">
              <div className="relative max-w-6xl mx-auto">
                {/* Gradient Glow Background */}
                <div 
                  className="absolute inset-0 blur-3xl opacity-30"
                  style={{
                    background: 'radial-gradient(circle, rgba(212, 175, 55, 0.4) 0%, rgba(80, 200, 120, 0.3) 50%, transparent 70%)'
                  }}
                />
                
                {/* 3D Venom Character */}
                <img 
                  src="/venom-3d-isolated.png" 
                  alt="Venom" 
                  className="relative z-10 w-full max-w-3xl h-auto mx-auto"
                  style={{
                    display: 'block',
                    background: 'transparent',
                    padding: 0,
                    margin: '0 auto',
                    border: 0,
                    filter: 'brightness(1.15) contrast(1.2) saturate(1.1) drop-shadow(0 30px 60px rgba(0, 0, 0, 0.6)) drop-shadow(0 0 80px rgba(80, 200, 120, 0.3))',
                    willChange: 'transform, filter',
                    animation: 'venom-breathe 5s ease-in-out infinite, float 8s ease-in-out infinite'
                  }}
                />
                
                {/* Floating Particles */}
                <div className="absolute inset-0 pointer-events-none">
                  {[...Array(8)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 bg-primary/30 rounded-full"
                      style={{
                        left: `${20 + i * 10}%`,
                        top: `${30 + (i % 3) * 20}%`,
                        animation: `float ${4 + i * 0.5}s ease-in-out infinite`,
                        animationDelay: `${i * 0.3}s`
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black mb-8 leading-tight animate-fade-up">
              <span className="inline-block bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                {t.heroHeadline}
              </span>
            </h1>

            {/* Description */}
            <p className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-4xl mx-auto mb-12 leading-relaxed font-light animate-fade-up">
              {t.heroDescription}
            </p>

            {/* CTA Button */}
            <Button
              size="lg"
              onClick={handleEnrollment}
              className="text-xl px-12 py-8 font-bold bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/30 transition-all transform hover:scale-105 mb-20 animate-fade-up"
            >
              {t.heroCta}
            </Button>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-4xl mx-auto animate-fade-up">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">{t.heroStats1}</div>
                <div className="text-sm text-muted-foreground font-medium">{t.heroStats1Label}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-secondary mb-2">{t.heroStats2}</div>
                <div className="text-sm text-muted-foreground font-medium">{t.heroStats2Label}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-primary mb-2">{t.heroStats3}</div>
                <div className="text-sm text-muted-foreground font-medium">{t.heroStats3Label}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Pain Points */}
        <section className="py-32 animate-fade-up relative">
          <div className="container px-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-20">
              {t.painTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {[
                { title: t.pain1Title, desc: t.pain1Desc, icon: "fa-fire-flame-curved" },
                { title: t.pain2Title, desc: t.pain2Desc, icon: "fa-truck-fast" },
                { title: t.pain3Title, desc: t.pain3Desc, icon: "fa-box-open" },
                { title: t.pain4Title, desc: t.pain4Desc, icon: "fa-compass" },
              ].map((pain, index) => (
                <Card
                  key={index}
                  className="p-8 bg-card/60 backdrop-blur-md border-border/50 hover:border-primary/30 transition-all hover:shadow-xl hover:shadow-primary/10 group"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center group-hover:bg-destructive/20 transition-colors">
                        <i className={`fas ${pain.icon} text-2xl text-destructive`}></i>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3">{pain.title}</h3>
                      <p className="text-muted-foreground leading-relaxed font-light">{pain.desc}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Solution - 4 Pillars */}
        <section className="py-32 animate-fade-up relative">
          <div className="container px-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-20">
              {t.solutionTitle}
            </h2>
            <div className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              {[
                { title: t.pillar1Title, desc: t.pillar1Desc, icon: "fa-bullseye" },
                { title: t.pillar2Title, desc: t.pillar2Desc, icon: "fa-chart-line" },
                { title: t.pillar3Title, desc: t.pillar3Desc, icon: "fa-handshake" },
                { title: t.pillar4Title, desc: t.pillar4Desc, icon: "fa-arrow-trend-up" },
              ].map((pillar, index) => (
                <Card
                  key={index}
                  className="p-8 bg-card/60 backdrop-blur-md border-primary/20 hover:border-primary/50 transition-all hover:shadow-xl hover:shadow-primary/20 group transform hover:scale-105"
                >
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                        <i className={`fas ${pillar.icon} text-2xl text-primary`}></i>
                      </div>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold mb-3 text-primary">{pillar.title}</h3>
                      <p className="text-muted-foreground leading-relaxed font-light">{pillar.desc}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof */}
        <section className="py-32 animate-fade-up relative">
          <div className="container px-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-20">
              {t.proofTitle}
            </h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {[t.testimonial1, t.testimonial2, t.testimonial3].map((testimonial, index) => (
                <Card
                  key={index}
                  className="p-8 bg-card/60 backdrop-blur-md border-border/50 hover:border-secondary/30 transition-all"
                >
                  <p className="text-lg leading-relaxed italic font-light">{testimonial}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Curriculum */}
        <section className="py-32 animate-fade-up relative">
          <div className="container px-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black text-center mb-8">
              {t.curriculumTitle}
            </h2>
            <p className="text-xl text-center text-muted-foreground mb-20 max-w-3xl mx-auto font-light">
              {t.curriculumDesc}
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
              {[t.module1, t.module2, t.module3, t.module4, t.module5, t.module6].map((module, index) => (
                <Card
                  key={index}
                  className="p-6 bg-card/60 backdrop-blur-md border-primary/10 hover:border-primary/30 transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-black text-xl group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {index + 1}
                    </div>
                    <h3 className="text-lg font-bold">{module}</h3>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Guarantee */}
        <section className="py-32 animate-fade-up relative">
          <div className="container max-w-4xl px-6">
            <Card className="p-12 bg-card/60 backdrop-blur-md border-secondary/30 text-center">
              <div className="text-6xl mb-6">🛡️</div>
              <h2 className="text-3xl sm:text-4xl font-black mb-6">{t.guaranteeTitle}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed font-light">
                {t.guaranteeText}
              </p>
            </Card>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-32 animate-fade-up relative">
          <div className="container max-w-4xl px-6">
            <h2 className="text-4xl sm:text-5xl font-black text-center mb-20">
              {t.faqTitle}
            </h2>
            <div className="space-y-6">
              {[
                { q: t.faq1Q, a: t.faq1A },
                { q: t.faq2Q, a: t.faq2A },
                { q: t.faq3Q, a: t.faq3A },
                { q: t.faq4Q, a: t.faq4A },
              ].map((faq, index) => (
                <Card key={index} className="p-8 bg-card/60 backdrop-blur-md border-border/50">
                  <h3 className="text-xl font-bold mb-3 text-primary">{faq.q}</h3>
                  <p className="text-muted-foreground leading-relaxed font-light">{faq.a}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-32 animate-fade-up relative">
          <div className="container max-w-4xl text-center px-6">
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-black mb-8">
              {t.finalCtaTitle}
            </h2>
            <p className="text-xl text-muted-foreground mb-12 font-light">
              {t.finalCtaSubtitle}
            </p>
            <Button
              size="lg"
              onClick={handleEnrollment}
              className="text-2xl px-16 py-10 font-black bg-gradient-to-r from-primary to-secondary hover:shadow-2xl hover:shadow-primary/40 transition-all transform hover:scale-105"
            >
              {t.finalCtaButton}
            </Button>
            <div className="mt-8 flex items-center justify-center gap-4 text-muted-foreground font-light">
              <i className="fas fa-graduation-cap text-xl"></i>
              <span>{t.commitmentBadge}</span>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 border-t border-primary/10 bg-background/50 backdrop-blur-sm">
          <div className="container text-center space-y-4 px-6">
            <div className="text-sm text-muted-foreground font-light">
              {t.footerLinks}
            </div>
            <div className="text-xs text-muted-foreground/60 font-light">
              {t.footerDisclaimer}
            </div>
            <div className="text-xs text-muted-foreground/60 font-light">
              {t.footerCopyright}
            </div>
          </div>
        </footer>
      </div>

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/201234567890"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-8 right-8 z-50 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-110"
        title="تواصل عبر واتساب"
      >
        <i className="fab fa-whatsapp text-3xl text-white"></i>
      </a>
    </div>
  );
}
