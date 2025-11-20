import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

interface Lesson {
  id: string;
  title: string;
  duration: string;
  videoUrl: string;
}

interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}

const courseData: Module[] = [
  {
    id: "module-1",
    title: "الأساسيات والبنية التحتية",
    lessons: [
      { id: "1-1", title: "مقدمة: ما هو الدروبشيبينغ عالي القيمة؟", duration: "12:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "1-2", title: "اختيار النيتش المربح", duration: "18:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "1-3", title: "إنشاء متجر Shopify احترافي", duration: "25:10", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "1-4", title: "تصميم صفحة المنتج عالية التحويل", duration: "22:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "1-5", title: "إعداد بوابات الدفع والشحن", duration: "15:20", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
  {
    id: "module-2",
    title: "منهجية صيد المنتجات",
    lessons: [
      { id: "2-1", title: "معايير المنتج الفائز", duration: "20:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "2-2", title: "أدوات البحث والتحليل", duration: "17:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "2-3", title: "تحليل المنافسين", duration: "19:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "2-4", title: "التحقق من الطلب قبل الإطلاق", duration: "16:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
  {
    id: "module-3",
    title: "إتقان الإعلانات المدفوعة",
    lessons: [
      { id: "3-1", title: "أساسيات Facebook Ads Manager", duration: "24:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "3-2", title: "استراتيجية الاستهداف المتقدم", duration: "21:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "3-3", title: "كتابة الإعلانات الجاذبة", duration: "18:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "3-4", title: "TikTok Ads: الفرصة الذهبية", duration: "23:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "3-5", title: "تحليل البيانات وتحسين الحملات", duration: "26:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
  {
    id: "module-4",
    title: "تحسين معدل التحويل",
    lessons: [
      { id: "4-1", title: "علم نفس المستهلك", duration: "19:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "4-2", title: "تحسين صفحة الهبوط", duration: "22:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "4-3", title: "استراتيجيات Upsell و Cross-sell", duration: "17:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "4-4", title: "تقليل معدل التخلي عن السلة", duration: "20:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
  {
    id: "module-5",
    title: "بناء شبكة الموردين",
    lessons: [
      { id: "5-1", title: "العثور على موردين موثوقين", duration: "18:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "5-2", title: "التفاوض على الأسعار والشروط", duration: "21:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "5-3", title: "ضمان الجودة والشحن السريع", duration: "16:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "5-4", title: "إدارة المخزون والطلبات", duration: "19:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
  {
    id: "module-6",
    title: "التوسع والأتمتة",
    lessons: [
      { id: "6-1", title: "متى وكيف تتوسع؟", duration: "20:00", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "6-2", title: "بناء فريق عمل", duration: "22:30", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "6-3", title: "أتمتة العمليات", duration: "24:15", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
      { id: "6-4", title: "استراتيجيات النمو طويل المدى", duration: "26:45", videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" },
    ],
  },
];

export default function Course() {
  const [, navigate] = useLocation();
  const [expandedModules, setExpandedModules] = useState<string[]>(["module-1"]);
  const [currentLesson, setCurrentLesson] = useState<Lesson>(courseData[0].lessons[0]);
  const [completedLessons, setCompletedLessons] = useState<string[]>([]);
  const [lang] = useState<"ar" | "en">("ar");

  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", "rtl");

    // Load progress from localStorage
    const saved = localStorage.getItem("ecomvenom_progress");
    if (saved) {
      setCompletedLessons(JSON.parse(saved));
    }

    // Check enrollment
    const enrollment = localStorage.getItem("ecomvenom_enrollment");
    if (!enrollment) {
      navigate("/enroll");
    }
  }, [navigate, lang]);

  const toggleModule = (moduleId: string) => {
    setExpandedModules((prev) =>
      prev.includes(moduleId)
        ? prev.filter((id) => id !== moduleId)
        : [...prev, moduleId]
    );
  };

  const selectLesson = (lesson: Lesson) => {
    setCurrentLesson(lesson);
  };

  const markAsCompleted = () => {
    if (!completedLessons.includes(currentLesson.id)) {
      const updated = [...completedLessons, currentLesson.id];
      setCompletedLessons(updated);
      localStorage.setItem("ecomvenom_progress", JSON.stringify(updated));
    }
  };

  const getTotalLessons = () => {
    return courseData.reduce((acc, module) => acc + module.lessons.length, 0);
  };

  const getProgressPercentage = () => {
    return Math.round((completedLessons.length / getTotalLessons()) * 100);
  };

  const getNextLesson = () => {
    let found = false;
    for (const module of courseData) {
      for (const lesson of module.lessons) {
        if (found && !completedLessons.includes(lesson.id)) {
          return lesson;
        }
        if (lesson.id === currentLesson.id) {
          found = true;
        }
      }
    }
    return null;
  };

  const handleNext = () => {
    markAsCompleted();
    const next = getNextLesson();
    if (next) {
      setCurrentLesson(next);
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex" dir="rtl">
      {/* Sidebar */}
      <aside className="w-80 bg-card/60 backdrop-blur-md border-l border-border overflow-y-auto">
        <div className="p-6 border-b border-border">
          <img src="/premium-logo.png" alt="ECOMVENOM" className="h-12 mb-4" />
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">التقدم الكلي</span>
              <span className="font-bold text-primary">{getProgressPercentage()}%</span>
            </div>
            <div className="w-full h-2 bg-background rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                style={{ width: `${getProgressPercentage()}%` }}
              />
            </div>
            <p className="text-xs text-muted-foreground">
              {completedLessons.length} من {getTotalLessons()} درس مكتمل
            </p>
          </div>
        </div>

        <div className="p-4">
          {courseData.map((module, moduleIndex) => (
            <div key={module.id} className="mb-2">
              <button
                onClick={() => toggleModule(module.id)}
                className="w-full flex items-center justify-between p-4 bg-background/50 hover:bg-background rounded-lg transition-all"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-sm font-bold text-primary">
                    {moduleIndex + 1}
                  </div>
                  <span className="font-bold text-sm text-start">{module.title}</span>
                </div>
                <i className={`fas fa-chevron-${expandedModules.includes(module.id) ? "down" : "left"} text-muted-foreground text-xs`}></i>
              </button>

              {expandedModules.includes(module.id) && (
                <div className="mt-2 mr-4 space-y-1">
                  {module.lessons.map((lesson) => {
                    const isCompleted = completedLessons.includes(lesson.id);
                    const isCurrent = currentLesson.id === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        onClick={() => selectLesson(lesson)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all ${
                          isCurrent
                            ? "bg-primary/20 border border-primary/40"
                            : "hover:bg-background/50"
                        }`}
                      >
                        <div className={`flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                          isCompleted
                            ? "bg-secondary border-secondary"
                            : "border-border"
                        }`}>
                          {isCompleted && (
                            <i className="fas fa-check text-background text-xs"></i>
                          )}
                        </div>
                        <div className="flex-1 text-start">
                          <p className={`text-sm ${isCurrent ? "font-bold text-primary" : "text-foreground"}`}>
                            {lesson.title}
                          </p>
                          <p className="text-xs text-muted-foreground">{lesson.duration}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="p-6 border-t border-border">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate("/")}
            className="w-full"
          >
            <i className="fas fa-home ml-2"></i>
            العودة للصفحة الرئيسية
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-5xl mx-auto p-8">
          {/* Video Player */}
          <Card className="mb-8 overflow-hidden bg-card/60 backdrop-blur-md border-primary/20">
            <div className="aspect-video bg-black">
              <iframe
                src={currentLesson.videoUrl}
                title={currentLesson.title}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
            <div className="p-6">
              <h1 className="text-3xl font-black mb-2">{currentLesson.title}</h1>
              <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2">
                  <i className="fas fa-clock"></i>
                  {currentLesson.duration}
                </span>
                {completedLessons.includes(currentLesson.id) && (
                  <span className="flex items-center gap-2 text-secondary">
                    <i className="fas fa-check-circle"></i>
                    مكتمل
                  </span>
                )}
              </div>

              <div className="flex gap-4">
                <Button
                  onClick={markAsCompleted}
                  disabled={completedLessons.includes(currentLesson.id)}
                  variant="outline"
                  className="flex-1"
                >
                  <i className="fas fa-check ml-2"></i>
                  {completedLessons.includes(currentLesson.id) ? "مكتمل" : "وضع علامة كمكتمل"}
                </Button>
                <Button
                  onClick={handleNext}
                  disabled={!getNextLesson()}
                  className="flex-1 bg-gradient-to-r from-primary to-secondary"
                >
                  الدرس التالي
                  <i className="fas fa-arrow-left mr-2"></i>
                </Button>
              </div>
            </div>
          </Card>

          {/* Lesson Description */}
          <Card className="p-8 bg-card/60 backdrop-blur-md border-border/50">
            <h2 className="text-2xl font-bold mb-4">عن هذا الدرس</h2>
            <p className="text-muted-foreground leading-relaxed mb-6">
              في هذا الدرس، ستتعلم المفاهيم الأساسية والاستراتيجيات العملية التي ستساعدك على إتقان هذا الجانب من الدروبشيبينغ عالي القيمة. تأكد من تطبيق ما تتعلمه فوراً لتحقيق أفضل النتائج.
            </p>

            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-background/50 rounded-lg">
                <i className="fas fa-lightbulb text-primary text-2xl mb-2"></i>
                <h3 className="font-bold mb-1">نصيحة</h3>
                <p className="text-sm text-muted-foreground">دوّن الملاحظات أثناء المشاهدة</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <i className="fas fa-tasks text-secondary text-2xl mb-2"></i>
                <h3 className="font-bold mb-1">تطبيق عملي</h3>
                <p className="text-sm text-muted-foreground">طبّق ما تعلمته فوراً</p>
              </div>
              <div className="p-4 bg-background/50 rounded-lg">
                <i className="fas fa-comments text-primary text-2xl mb-2"></i>
                <h3 className="font-bold mb-1">دعم</h3>
                <p className="text-sm text-muted-foreground">اطرح أسئلتك في المجتمع</p>
              </div>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
}
