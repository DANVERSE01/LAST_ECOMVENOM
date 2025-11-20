import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useLocation } from "wouter";

const translations = {
  ar: {
    title: "انضم إلى ECOMVENOM",
    subtitle: "ابدأ رحلتك نحو الإتقان - مجاناً 100%",
    nameLabel: "الاسم الكامل",
    namePlaceholder: "أدخل اسمك الكامل",
    emailLabel: "البريد الإلكتروني",
    emailPlaceholder: "example@email.com",
    phoneLabel: "رقم الهاتف (اختياري)",
    phonePlaceholder: "+20 123 456 7890",
    submitButton: "ابدأ التعلم الآن",
    successTitle: "مرحباً بك في ECOMVENOM! 🎉",
    successMessage: "تم تسجيلك بنجاح. يمكنك الآن الوصول إلى المحتوى الكامل للكورس.",
    accessButton: "الوصول إلى المنهج",
    backButton: "العودة للصفحة الرئيسية",
    errorName: "الرجاء إدخال اسمك الكامل",
    errorEmail: "الرجاء إدخال بريد إلكتروني صحيح",
    benefits: [
      "وصول مجاني كامل لجميع الوحدات الـ 6",
      "دعم مباشر من فريق متخصص",
      "مجتمع خاص للطلاب النشطين",
      "تحديثات مستمرة للمحتوى",
    ],
  },
  en: {
    title: "Join ECOMVENOM",
    subtitle: "Start Your Mastery Journey - 100% Free",
    nameLabel: "Full Name",
    namePlaceholder: "Enter your full name",
    emailLabel: "Email Address",
    emailPlaceholder: "example@email.com",
    phoneLabel: "Phone Number (Optional)",
    phonePlaceholder: "+20 123 456 7890",
    submitButton: "Start Learning Now",
    successTitle: "Welcome to ECOMVENOM! 🎉",
    successMessage: "You've successfully enrolled. You can now access the full course content.",
    accessButton: "Access Curriculum",
    backButton: "Back to Homepage",
    errorName: "Please enter your full name",
    errorEmail: "Please enter a valid email address",
    benefits: [
      "Full free access to all 6 modules",
      "Direct support from specialized team",
      "Private community for active students",
      "Continuous content updates",
    ],
  },
};

export default function Enroll() {
  const [, navigate] = useLocation();
  const urlParams = new URLSearchParams(window.location.search);
  const langParam = urlParams.get("lang") as "ar" | "en" | null;
  const [lang, setLang] = useState<"ar" | "en">(langParam || "ar");
  const t = translations[lang];

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
  }, [lang]);

  // GSAP Animations
  useEffect(() => {
    if (typeof window === "undefined" || !(window as any).gsap) return;

    const gsap = (window as any).gsap;

    gsap.from(".animate-slide-up", {
      opacity: 0,
      y: 40,
      duration: 0.8,
      stagger: 0.15,
      ease: "power2.out",
    });
  }, []);

  const validateEmail = (email: string) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Reset errors
    setErrors({ name: "", email: "" });

    // Validation
    let hasError = false;

    if (!formData.name.trim() || formData.name.trim().length < 3) {
      setErrors((prev) => ({ ...prev, name: t.errorName }));
      hasError = true;
    }

    if (!validateEmail(formData.email)) {
      setErrors((prev) => ({ ...prev, email: t.errorEmail }));
      hasError = true;
    }

    if (hasError) return;

    // Submit
    setIsLoading(true);

    // Simulate API call
    setTimeout(() => {
      // Store enrollment data
      localStorage.setItem(
        "ecomvenom_enrollment",
        JSON.stringify({
          ...formData,
          enrolledAt: new Date().toISOString(),
        })
      );

      setIsLoading(false);
      setIsSubmitted(true);

      // Animate success state
      if (typeof window !== "undefined" && (window as any).gsap) {
        const gsap = (window as any).gsap;
        gsap.from(".success-card", {
          scale: 0.8,
          opacity: 0,
          duration: 0.6,
          ease: "back.out(1.7)",
        });
      }
    }, 1500);
  };

  const handleAccessCourse = () => {
    navigate("/course");
  };

  const handleBackHome = () => {
    navigate("/");
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6" dir={lang === "ar" ? "rtl" : "ltr"}>
        <Card className="success-card max-w-2xl w-full p-12 bg-card/60 backdrop-blur-md border-primary/30 text-center">
          <div className="text-7xl mb-6">🎉</div>
          <h1 className="text-4xl font-black mb-4 text-primary">{t.successTitle}</h1>
          <p className="text-xl text-muted-foreground mb-8">{t.successMessage}</p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              onClick={handleAccessCourse}
              className="text-lg px-8 py-6 font-bold bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:shadow-primary/30"
            >
              {t.accessButton}
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={handleBackHome}
              className="text-lg px-8 py-6 font-bold border-primary/20 hover:border-primary"
            >
              {t.backButton}
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-hidden" dir={lang === "ar" ? "rtl" : "ltr"}>
      {/* Background Pattern */}
      <div 
        className="fixed inset-0 pointer-events-none z-0 opacity-5"
        style={{
          backgroundImage: "url(/pattern-premium.png)",
          backgroundSize: "400px 400px",
          backgroundRepeat: "repeat",
        }}
      />

      <div className="relative z-10 container max-w-6xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <img src="/premium-logo.png" alt="ECOMVENOM" className="h-16 mx-auto mb-6" />
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-4">
            {t.title}
          </h1>
          <p className="text-xl text-muted-foreground">
            {t.subtitle}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {/* Form */}
          <Card className="p-8 bg-card/60 backdrop-blur-md border-primary/20 animate-slide-up">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="block text-sm font-bold mb-2 text-foreground">
                  {t.nameLabel}
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.namePlaceholder}
                  className={`w-full px-4 py-3 rounded-xl bg-background/50 border ${
                    errors.name ? "border-destructive" : "border-border"
                  } focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                />
                {errors.name && (
                  <p className="text-destructive text-sm mt-2">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-bold mb-2 text-foreground">
                  {t.emailLabel}
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder={t.emailPlaceholder}
                  className={`w-full px-4 py-3 rounded-xl bg-background/50 border ${
                    errors.email ? "border-destructive" : "border-border"
                  } focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all`}
                />
                {errors.email && (
                  <p className="text-destructive text-sm mt-2">{errors.email}</p>
                )}
              </div>

              {/* Phone */}
              <div>
                <label className="block text-sm font-bold mb-2 text-foreground">
                  {t.phoneLabel}
                </label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder={t.phonePlaceholder}
                  className="w-full px-4 py-3 rounded-xl bg-background/50 border border-border focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                disabled={isLoading}
                className="w-full text-lg py-6 font-black bg-gradient-to-r from-primary to-secondary hover:shadow-xl hover:shadow-primary/30 transition-all"
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <i className="fas fa-spinner fa-spin"></i>
                    جاري التسجيل...
                  </span>
                ) : (
                  t.submitButton
                )}
              </Button>
            </form>
          </Card>

          {/* Benefits */}
          <div className="space-y-6 animate-slide-up">
            <Card className="p-8 bg-card/60 backdrop-blur-md border-secondary/20">
              <h3 className="text-2xl font-black mb-6 text-secondary">
                ما ستحصل عليه:
              </h3>
              <ul className="space-y-4">
                {t.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                      <i className="fas fa-check text-primary text-xs"></i>
                    </div>
                    <span className="text-muted-foreground leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>

            <Card className="p-8 bg-card/60 backdrop-blur-md border-border/50 text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">التزامنا:</strong> محتوى عملي مُختبر، دعم مستمر، ومجتمع نشط. بدون تكاليف خفية، بدون التزامات.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
