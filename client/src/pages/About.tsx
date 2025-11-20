import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

const translations = {
  ar: {
    heroTitle: "يوسف عادل",
    heroSubtitle: "مؤسس ECOMVENOM",
    heroTagline: "من الفشل المتكرر إلى بناء إمبراطورية رقمية",
    storyTitle: "رحلتي في عالم الدروبشيبينغ",
    story1: "بدأت رحلتي في عام 2018 كطالب جامعي يبحث عن مصدر دخل إضافي. جربت الدروبشيبينغ لأول مرة وخسرت 800 دولار في شهرين. كانت البداية صعبة - إعلانات فاشلة، موردون غير موثوقين، ومنتجات لا تُباع.",
    story2: "لكن بدلاً من الاستسلام، قررت دراسة السوق بعمق. قضيت 6 أشهر في تحليل آلاف المنتجات، دراسة سلوك المستهلكين، وفهم خوارزميات الإعلانات. طورت منهجية علمية لاختيار المنتجات بناءً على البيانات، ليس الحدس.",
    story3: "في عام 2019، حققت أول 10,000 دولار في شهر واحد. كان ذلك نقطة التحول. واصلت التطوير والتحسين، وبحلول عام 2020، كنت أدير 3 متاجر تحقق أكثر من 50,000 دولار شهرياً.",
    story4: "اليوم، هدفي ليس فقط بناء متاجر ناجحة، بل تمكين رواد الأعمال العرب من تحقيق نفس النجاح. ECOMVENOM هو تجسيد لكل ما تعلمته - نظام مُختبر، واقعي، وقابل للتكرار.",
    
    journeyTitle: "معالم الرحلة",
    milestones: [
      { year: "2018", title: "البداية", desc: "أول متجر دروبشيبينغ - خسارة 800$" },
      { year: "2019", title: "الاختراق", desc: "أول 10K$ في شهر واحد" },
      { year: "2020", title: "التوسع", desc: "3 متاجر تحقق +50K$ شهرياً" },
      { year: "2021", title: "التعليم", desc: "إطلاق ECOMVENOM لتمكين الآخرين" },
      { year: "2022", title: "التأثير", desc: "مساعدة 1000+ طالب على البدء" },
      { year: "2024", title: "الإمبراطورية", desc: "2,847+ طالب | $12.3M+ مبيعات إجمالية" },
    ],

    achievementsTitle: "الإنجازات والخبرات",
    achievements: [
      "بناء وإدارة 7 متاجر دروبشيبينغ ناجحة",
      "تحقيق أكثر من $2.5M في المبيعات الشخصية",
      "تدريب 2,847+ رائد أعمال عربي",
      "خبرة 6+ سنوات في التجارة الإلكترونية",
      "متخصص في Facebook Ads و TikTok Ads",
      "شبكة موردين موثوقة في 12 دولة",
    ],

    philosophyTitle: "فلسفتي في التعليم",
    philosophy: "أؤمن بالتعليم الواقعي البعيد عن المبالغات. النجاح في الدروبشيبينغ ليس سحراً - إنه علم، استراتيجية، وانضباط. لا أعدك بالثراء السريع، بل أعدك بنظام مُثبت إذا طبقته بجدية، ستحقق نتائج حقيقية ومستدامة.",

    ctaTitle: "هل أنت مستعد لبدء رحلتك؟",
    ctaButton: "انضم مجاناً الآن",
    backButton: "العودة للصفحة الرئيسية",
  },
  en: {
    heroTitle: "Youssef Adel",
    heroSubtitle: "Founder of ECOMVENOM",
    heroTagline: "From Repeated Failure to Building a Digital Empire",
    storyTitle: "My Journey in Dropshipping",
    story1: "I started my journey in 2018 as a university student looking for extra income. I tried dropshipping for the first time and lost $800 in two months. The beginning was tough - failed ads, unreliable suppliers, and products that wouldn't sell.",
    story2: "But instead of giving up, I decided to study the market deeply. I spent 6 months analyzing thousands of products, studying consumer behavior, and understanding ad algorithms. I developed a scientific methodology for choosing products based on data, not intuition.",
    story3: "In 2019, I made my first $10,000 in one month. That was the turning point. I continued developing and improving, and by 2020, I was running 3 stores generating over $50,000 monthly.",
    story4: "Today, my goal isn't just building successful stores, but empowering Arab entrepreneurs to achieve the same success. ECOMVENOM embodies everything I've learned - a tested, realistic, and repeatable system.",
    
    journeyTitle: "Journey Milestones",
    milestones: [
      { year: "2018", title: "The Beginning", desc: "First dropshipping store - lost $800" },
      { year: "2019", title: "Breakthrough", desc: "First $10K in one month" },
      { year: "2020", title: "Expansion", desc: "3 stores generating +$50K monthly" },
      { year: "2021", title: "Education", desc: "Launched ECOMVENOM to empower others" },
      { year: "2022", title: "Impact", desc: "Helped 1000+ students get started" },
      { year: "2024", title: "Empire", desc: "2,847+ students | $12.3M+ total sales" },
    ],

    achievementsTitle: "Achievements & Experience",
    achievements: [
      "Built and managed 7 successful dropshipping stores",
      "Generated over $2.5M in personal sales",
      "Trained 2,847+ Arab entrepreneurs",
      "6+ years of e-commerce experience",
      "Specialist in Facebook Ads & TikTok Ads",
      "Trusted supplier network in 12 countries",
    ],

    philosophyTitle: "My Teaching Philosophy",
    philosophy: "I believe in realistic education away from exaggerations. Success in dropshipping isn't magic - it's science, strategy, and discipline. I don't promise quick riches, but I promise a proven system that, if applied seriously, will deliver real and sustainable results.",

    ctaTitle: "Are You Ready to Start Your Journey?",
    ctaButton: "Join Free Now",
    backButton: "Back to Homepage",
  },
};

export default function About() {
  const [, navigate] = useLocation();
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get("lang") as "ar" | "en" | null;
  const [lang, setLang] = useState<"ar" | "en">(langParam || "ar");
  const t = translations[lang];

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }, [lang]);

  // GSAP Animations
  useEffect(() => {
    if (typeof window === "undefined" || !(window as any).gsap) return;

    const gsap = (window as any).gsap;
    const ScrollTrigger = (window as any).ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    // Hero animation
    gsap.from(".hero-content", {
      opacity: 0,
      y: 50,
      duration: 1,
      ease: "power2.out",
    });

    // Story paragraphs
    gsap.from(".story-paragraph", {
      scrollTrigger: {
        trigger: ".story-section",
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.2,
      ease: "power2.out",
    });

    // Timeline
    gsap.from(".milestone-item", {
      scrollTrigger: {
        trigger: ".journey-section",
        start: "top 80%",
      },
      opacity: 0,
      x: lang === "ar" ? 50 : -50,
      duration: 0.6,
      stagger: 0.15,
      ease: "power2.out",
    });

    // Achievements
    gsap.from(".achievement-item", {
      scrollTrigger: {
        trigger: ".achievements-section",
        start: "top 80%",
      },
      opacity: 0,
      scale: 0.9,
      duration: 0.5,
      stagger: 0.1,
      ease: "back.out(1.7)",
    });
  }, [lang]);

  const handleEnroll = () => {
    navigate(`/enroll?lang=${lang}`);
  };

  const handleBackHome = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-background text-foreground" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Background Pattern */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-5"
        style={{
          backgroundImage: "url(/pattern-premium.png)",
          backgroundSize: "400px 400px",
          backgroundRepeat: "repeat",
        }}
      />

      {/* Hero Section */}
      <section className="relative z-10 pt-24 pb-16 px-6">
        <div className="container max-w-5xl mx-auto">
          <div className="hero-content grid md:grid-cols-2 gap-12 items-center">
            {/* Photo */}
            <div className="order-2 md:order-1">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-3xl blur-3xl"></div>
                <img 
                  src="/founder-youssef.png" 
                  alt="Youssef Adel" 
                  className="relative rounded-3xl shadow-2xl w-full"
                />
              </div>
            </div>

            {/* Text */}
            <div className="order-1 md:order-2 text-center md:text-start">
              <h1 className="text-5xl md:text-6xl font-black mb-4 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent">
                {t.heroTitle}
              </h1>
              <p className="text-2xl font-bold text-secondary mb-6">
                {t.heroSubtitle}
              </p>
              <p className="text-xl text-muted-foreground leading-relaxed">
                {t.heroTagline}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section relative z-10 py-16 px-6">
        <div className="container max-w-4xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">
            {t.storyTitle}
          </h2>
          <div className="space-y-8">
            <p className="story-paragraph text-lg text-muted-foreground leading-relaxed">
              {t.story1}
            </p>
            <p className="story-paragraph text-lg text-muted-foreground leading-relaxed">
              {t.story2}
            </p>
            <p className="story-paragraph text-lg text-muted-foreground leading-relaxed">
              {t.story3}
            </p>
            <p className="story-paragraph text-lg text-muted-foreground leading-relaxed">
              {t.story4}
            </p>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="journey-section relative z-10 py-16 px-6 bg-card/30">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-black mb-16 text-center">
            {t.journeyTitle}
          </h2>
          <div className="space-y-6">
            {t.milestones.map((milestone, index) => (
              <Card key={index} className="milestone-item p-6 bg-card/60 backdrop-blur-md border-primary/20 hover:border-primary/40 transition-all">
                <div className="flex items-center gap-6">
                  <div className="flex-shrink-0 w-20 h-20 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-2xl font-black text-background">
                    {milestone.year}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold mb-2 text-primary">
                      {milestone.title}
                    </h3>
                    <p className="text-muted-foreground">
                      {milestone.desc}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="achievements-section relative z-10 py-16 px-6">
        <div className="container max-w-5xl mx-auto">
          <h2 className="text-4xl font-black mb-12 text-center">
            {t.achievementsTitle}
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.achievements.map((achievement, index) => (
              <Card key={index} className="achievement-item p-6 bg-card/60 backdrop-blur-md border-secondary/20 hover:border-secondary/40 transition-all">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-secondary/20 flex items-center justify-center">
                    <i className="fas fa-check text-secondary"></i>
                  </div>
                  <p className="text-lg text-foreground leading-relaxed">
                    {achievement}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="relative z-10 py-16 px-6 bg-card/30">
        <div className="container max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-8">
            {t.philosophyTitle}
          </h2>
          <Card className="p-12 bg-card/60 backdrop-blur-md border-primary/20">
            <p className="text-xl text-muted-foreground leading-relaxed italic">
              "{t.philosophy}"
            </p>
          </Card>
        </div>
      </section>

      {/* CTA */}
      <section className="relative z-10 py-20 px-6">
        <div className="container max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black mb-8">
            {t.ctaTitle}
          </h2>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handleEnroll}
              className="text-lg px-10 py-6 font-black bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:shadow-primary/30"
            >
              {t.ctaButton}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleBackHome}
              className="text-lg px-10 py-6 font-bold border-primary/20 hover:border-primary"
            >
              {t.backButton}
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
