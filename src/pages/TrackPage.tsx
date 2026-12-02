import { useIsAdmin } from "@/hooks/useIsAdmin";
import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useIsMobile } from "@/hooks/use-mobile";
import { supabase } from "@/integrations/supabase/client";
import { markLessonCompleteDB, getTrackProgressDB, savePartialProgressDB } from "@/lib/progressDB";
import { claimReward, evaluateBadges, COIN_REWARDS } from "@/lib/gamification";
import { triggerAchievement } from "@/components/AchievementPopup";
import AppLayout from "@/components/AppLayout";
import VideoPlayer from "@/components/VideoPlayer";
import { useVideoPrefetch } from "@/hooks/useVideoPrefetch";

import LessonSidebar from "@/components/LessonSidebar";
import { contentForModule } from "@/lib/moduleContent";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import LessonNotes from "@/components/LessonNotes";
import LessonMaterials from "@/components/LessonMaterials";
import TrackRating from "@/components/TrackRating";
import LessonForum from "@/components/LessonForum";
import ExamRunner, { ExamResult } from "@/components/exam/ExamRunner";
import ModuleExams, { useLockedModules, useCourseModuleContent, OPEN_MODULE_EXAM_EVENT } from "@/components/exam/ModuleExams";
import Certificate from "@/components/Certificate";
import LinkedInAchievementShare from "@/components/LinkedInAchievementShare";
import { openCertificatePdf } from "@/lib/certificates";
import { ArrowLeft, ClipboardCheck, BookOpen, CheckCircle2, List, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { useSurveyTrigger } from "@/hooks/useSurveyTrigger";
import SurveyModal from "@/components/SurveyModal";
import {
  Sheet, SheetContent, SheetHeader, SheetTitle,
} from "@/components/ui/sheet";

interface LessonRow {
  id: string;
  title: string;
  description: string | null;
  video_url: string | null;
  duration: number | null;
  order_index: number | null;
  module_id?: string | null;
}


const TrackPage = () => {
  const { trackId } = useParams<{ trackId: string }>();
  const { user } = useAuth();
  const navigate = useNavigate();
  const isMobile = useIsMobile();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [track, setTrack] = useState<{ id: string; title: string; description: string; category: string } | null>(null);
  const [lessons, setLessons] = useState<LessonRow[]>([]);
  const [modules, setModules] = useState<{ id: string; title: string }[]>([]);
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);
  
  const [currentLessonId, setCurrentLessonId] = useState("");
  const [showQuiz, setShowQuiz] = useState(false);
  const [progress, setProgress] = useState<Record<string, { completed: boolean; watched_seconds: number }>>({});
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizPassed, setQuizPassed] = useState(false);
  const [completedAt, setCompletedAt] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [profileName, setProfileName] = useState("Cooperado(a)");
  const [hasExam, setHasExam] = useState(false);
  const { isMaster: isMasterUser } = useIsAdmin();
  const isPreview = new URLSearchParams(window.location.search).get("preview") === "1";

  const isLessonComplete = (lesson: LessonRow) => {
    const lessonProgress = progress[lesson.id];
    if (!lessonProgress) return false;
    if (lessonProgress.completed) return true;
    const duration = lesson.duration || 0;
    return duration > 0 && lessonProgress.watched_seconds >= duration * 0.9;
  };

  const allLessonsCompletedForSurvey = lessons.length > 0 && lessons.every(isLessonComplete);
  const isFullyComplete = allLessonsCompletedForSurvey && quizPassed;
  const { pendingSurvey, showSurvey, dismissSurvey } = useSurveyTrigger(
    isFullyComplete ? "track_completion" : undefined,
    trackId
  );

  const loadData = useCallback(async () => {
    if (!trackId || !user) return;
    const access = await supabase.rpc("can_access_learning_course", { _track: trackId });
    if (access.error || !access.data) { setTrack(null); setLessons([]); setLoading(false); return; }
    const [{ data: trackData }, { data: lessonData }, { data: examData }, { data: examAttempts }, progressData, { data: profile }, { data: enrollment }, { data: moduleData }] = await Promise.all([
      supabase.from("tracks").select("id, title, description, category").eq("id", trackId).maybeSingle(),
      supabase.from("lessons").select("id, title, description, video_url, duration, order_index, module_id").eq("track_id", trackId).eq("is_published", true).order("order_index"),
      supabase.rpc("track_has_exam", { _track_id: trackId }),
      supabase.from("exam_attempts").select("percent, passed, created_at").eq("user_id", user.id).eq("track_id", trackId).is("module_id", null).order("created_at", { ascending: false }).limit(20),
      getTrackProgressDB(user.id, trackId, false),
      supabase.from("profiles").select("nome").eq("user_id", user.id).maybeSingle(),
      supabase.from("enrollments").select("status, completed_at").eq("user_id", user.id).eq("track_id", trackId).maybeSingle(),
      supabase.from("course_modules").select("id, title").eq("track_id", trackId).order("order_index"),
    ]);
    setTrack(trackData ? { ...trackData, description: trackData.description || "", category: trackData.category || "" } : null);
    setLessons(lessonData || []);
    setModules(moduleData || []);
    setSelectedModuleId(lessonData?.[0]?.module_id ?? moduleData?.[0]?.id ?? null);
    const trackHasExam = !!examData;
    setHasExam(trackHasExam);
    setProgress(progressData.lessons);
    setProfileName(profile?.nome || "Cooperado(a)");

    const approved = (examAttempts || []).find((a) => a.passed);
    const last = (examAttempts || [])[0];
    setQuizScore(approved ? Number(approved.percent) : last ? Number(last.percent) : null);
    if (trackHasExam) {
      setQuizPassed(!!approved);
      setCompletedAt(approved ? approved.created_at : null);
    } else {
      const done = enrollment?.status === "completed";
      setQuizPassed(done);
      setCompletedAt(done ? enrollment?.completed_at || new Date().toISOString() : null);
    }

    if (lessonData && lessonData.length > 0) {
      setCurrentLessonId(lessonData[0].id);
    }
    setLoading(false);
  }, [trackId, user]);

  useEffect(() => { loadData(); }, [loadData]);

  // Curso sem prova: concluir automaticamente quando todas as aulas forem concluídas
  const noExamCompletingRef = useRef(false);
  const allDoneNoExam = !isPreview && !loading && !hasExam && !quizPassed && lessons.length > 0 && lessons.every((l) => {
    const lp = progress[l.id];
    if (!lp) return false;
    if (lp.completed) return true;
    const d = l.duration || 0;
    return d > 0 && lp.watched_seconds >= d * 0.9;
  });
  useEffect(() => {
    if (!allDoneNoExam || !trackId || noExamCompletingRef.current) return;
    noExamCompletingRef.current = true;
    (async () => {
      // aguarda a gravação da última aula
      await new Promise((r) => setTimeout(r, 800));
      const { data, error } = await supabase.rpc("complete_track_without_exam", { _track_id: trackId });
      const res = data as { completed?: boolean; completed_at?: string } | null;
      if (error || !res?.completed) { noExamCompletingRef.current = false; return; }
      setQuizPassed(true);
      setQuizScore(100);
      setCompletedAt(res.completed_at || new Date().toISOString());
      evaluateBadges().catch(console.error);
      openCertificatePdf({ trackId }).catch(() => {});
      triggerAchievement({ type: "track_complete", title: "Curso concluído! 🎉", description: `${track?.title} — Parabéns!`, value: 0 });
    })();
  }, [allDoneNoExam, trackId, track?.title]);

  const currentLesson = lessons.find((l) => l.id === currentLessonId);
  const activeModuleId = currentLesson ? currentLesson.module_id ?? null : selectedModuleId;
  const activeModule = modules.find((m) => m.id === activeModuleId);
  const moduleLessons = contentForModule(lessons, activeModuleId);
  const currentIndex = lessons.findIndex((l) => l.id === currentLessonId);
  const currentIndexRef = useRef(currentIndex);
  currentIndexRef.current = currentIndex;

  const allLessonsComplete = lessons.length > 0 && lessons.every(isLessonComplete);
  const completedLessons = lessons.filter(isLessonComplete).length;

  const overallPercent = lessons.length > 0
    ? Math.round(
        lessons.reduce((acc, lesson) => {
          const lp = progress[lesson.id];
          if (!lp) return acc;
          if (isLessonComplete(lesson)) return acc + 100;
          const dur = lesson.duration || 0;
          if (dur <= 0) return acc + (lp.watched_seconds > 0 ? Math.min(lp.watched_seconds / 60 * 10, 90) : 0);
          return acc + Math.min((lp.watched_seconds / dur) * 100, 99);
        }, 0) / lessons.length
      )
    : 0;

  

  const progressRef = useRef(progress);
  progressRef.current = progress;
  const celebratedRef = useRef<Set<string>>(new Set());

  const handleLessonComplete = useCallback(async (watchedSeconds: number) => {
    if (!user || !trackId || !currentLessonId) return;
    const lessonId = currentLessonId;
    const prev = progressRef.current[lessonId];
    const lesson = lessons.find((l) => l.id === lessonId);
    const dur = lesson?.duration || 0;
    const alreadyDone =
      !!prev?.completed || (dur > 0 && (prev?.watched_seconds ?? 0) >= dur * 0.9) || celebratedRef.current.has(lessonId);
    if (alreadyDone) {
      if (!prev?.completed) markLessonCompleteDB(user.id, trackId, lessonId, watchedSeconds).catch(console.error);
      return;
    }
    // A conclusão é decidida pelo servidor (tempo real assistido); só celebra se confirmada.
    celebratedRef.current.add(lessonId);
    const saved = await markLessonCompleteDB(user.id, trackId, lessonId, watchedSeconds).catch(() => null);
    if (!saved?.completed) {
      celebratedRef.current.delete(lessonId);
      if (saved) setProgress((p) => ({ ...p, [lessonId]: { completed: false, watched_seconds: saved.watched_seconds } }));
      toast.info("Continue assistindo: a aula só é concluída após assistir ao vídeo até o final.");
      return;
    }
    setProgress((p) => ({ ...p, [lessonId]: { completed: true, watched_seconds: saved.watched_seconds } }));
    claimReward("lesson_complete", lessonId).catch(console.error);


    triggerAchievement({
      type: "coins",
      title: "Aula concluída!",
      description: `+${COIN_REWARDS.lesson_complete} Nexti Coins`,
      value: COIN_REWARDS.lesson_complete,
    });
  }, [user, trackId, currentLessonId, lessons]);


  const handleProgress = useCallback(async (watchedSeconds: number) => {
    if (!user || !trackId) return;
    await savePartialProgressDB(user.id, trackId, currentLessonId, watchedSeconds);
    setProgress((prev) => ({
      ...prev,
      [currentLessonId]: {
        completed: prev[currentLessonId]?.completed || false,
        watched_seconds: Math.max(watchedSeconds, prev[currentLessonId]?.watched_seconds || 0),
      },
    }));
  }, [user, trackId, currentLessonId]);

  const handleExamFinished = async (result: ExamResult) => {
    if (!user || !trackId) return;
    setQuizScore(result.percent);

    if (result.passed) {
      setQuizPassed(true);
      setCompletedAt(new Date().toISOString());
      claimReward(result.percent === 100 ? "exam_perfect" : "exam_pass", trackId).catch(console.error);
      claimReward("track_complete", trackId).catch(console.error);
      evaluateBadges().catch(console.error);

      triggerAchievement({
        type: "track_complete",
        title: "Trilha concluída! 🎉",
        description: `${track?.title} — Parabéns!`,
        value: COIN_REWARDS.track_complete,
      });
      toast.success("Aprovado! Certificado liberado. 🪙 Moedas adicionadas!");
      openCertificatePdf({ trackId }).catch(() => { /* gerado depois em "Meus certificados" */ });
    } else {
      setQuizPassed(false);
      setCompletedAt(null);
      if ((result as any).course_reset) {
        setProgress({});
        toast.error("Reprovado. Seu progresso foi reiniciado — refaça as aulas para nova tentativa.");
      } else {
        toast.error("Reprovado. Você ainda tem uma nova tentativa disponível.");
      }
    }
  };

  const goToLesson = useCallback((index: number) => {
    setLessons((prev) => {
      if (index >= 0 && index < prev.length) {
        setCurrentLessonId(prev[index].id);
        setShowQuiz(false);
      }
      return prev;
    });
  }, []);

  const handlePrevLesson = useCallback(() => goToLesson(currentIndexRef.current - 1), [goToLesson]);
  const handleNextLesson = useCallback(() => goToLesson(currentIndexRef.current + 1), [goToLesson]);

  // Congela a posição inicial por aula: evita reiniciar o player a cada salvamento de progresso
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const initialWatchedForLesson = useMemo(() => progressRef.current[currentLessonId]?.watched_seconds || 0, [currentLessonId, loading]);

  // Pré-carrega o vídeo da próxima aula para reduzir engasgos na troca
  const nextLessonVideoUrl = lessons[currentIndex + 1]?.video_url || null;
  useVideoPrefetch(nextLessonVideoUrl, !loading);






  // Sequência: não deixa abrir aulas de um módulo ainda bloqueado (setas, menu, seletor ou link).
  const lockedMods = useLockedModules(trackId, lessons, (id) => { const l = lessons.find((x) => x.id === id); return !!l && isLessonComplete(l); });
  useEffect(() => {
    if (isPreview || loading || !currentLessonId) return;
    const cur = lessons.find((l) => l.id === currentLessonId);
    if (!cur?.module_id || !lockedMods.has(cur.module_id)) return;
    const firstOpen = modules.find((m) => !lockedMods.has(m.id) && contentForModule(lessons, m.id).some((l) => !isLessonComplete(l)))
      || [...modules].reverse().find((m) => !lockedMods.has(m.id));
    const target = firstOpen && (contentForModule(lessons, firstOpen.id).find((l) => !isLessonComplete(l)) || contentForModule(lessons, firstOpen.id)[0]);
    toast.info("Esse módulo será liberado após a aprovação na prova do módulo anterior.");
    if (target && target.id !== currentLessonId) { setSelectedModuleId(firstOpen!.id); setCurrentLessonId(target.id); }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentLessonId, lockedMods.size, loading]);

  // "Próxima etapa": próximo vídeo do módulo → prova do módulo → primeiro vídeo do próximo módulo.
  const { data: modContent } = useCourseModuleContent(trackId);
  const handleNextStep = () => {
    const cur = lessons.find((l) => l.id === currentLessonId);
    if (!cur || !modules.length) return goToLesson(currentIndex + 1);
    const modId = cur.module_id ?? null;
    const modLessons = contentForModule(lessons, modId);
    const pos = modLessons.findIndex((l) => l.id === cur.id);
    if (pos < modLessons.length - 1) { setCurrentLessonId(modLessons[pos + 1].id); setShowQuiz(false); return; }
    const pending = modLessons.find((l) => !isLessonComplete(l));
    if (pending) { toast.info("Conclua todos os vídeos do módulo para seguir."); setCurrentLessonId(pending.id); return; }
    const modHasExam = !!modId && (modContent?.exams || []).some((e) => e.module_id === modId);
    const passed = (modContent?.atts || []).some((a) => a.module_id === modId && a.passed);
    if (modHasExam && !passed && !isPreview) { window.dispatchEvent(new CustomEvent(OPEN_MODULE_EXAM_EVENT, { detail: modId })); return; }
    const idx = modules.findIndex((m) => m.id === modId);
    const next = modules.slice(idx + 1).find((m) => contentForModule(lessons, m.id).length > 0);
    if (next) { setSelectedModuleId(next.id); setCurrentLessonId(contentForModule(lessons, next.id)[0].id); setShowQuiz(false); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    if (hasExam && !quizPassed) { setShowQuiz(true); window.scrollTo({ top: 0, behavior: "smooth" }); return; }
    toast.success("Você concluiu todas as etapas do curso!");
  };

  const lessonSidebarProps = {
    lessons: moduleLessons.map((l) => ({
      id: l.id,
      title: l.title,
      description: l.description || "",
      videoUrl: l.video_url || "",
      duration: l.duration || 0,
      order: l.order_index || 0,
    })),
    currentLessonId,
    progress: Object.fromEntries(
      Object.entries(progress).map(([k, v]) => [k, { completed: v.completed, watchedSeconds: v.watched_seconds }])
    ),
    onSelectLesson: (id: string) => { setCurrentLessonId(id); setShowQuiz(false); },
    trackTitle: activeModule?.title || (modules.length ? "Conteúdos sem módulo" : track?.title),
    exam: hasExam && !modules.length
      ? {
          unlocked: allLessonsComplete,
          passed: quizPassed,
          active: showQuiz,
          onSelect: () => {
            setShowQuiz(true);
            setSidebarOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          },
        }
      : undefined,
  };

  const sidebarContent = (
    <>
      {modules.length > 0 && (
        <div className="px-4 pt-4 pb-2 space-y-2">
          <p className="text-xs font-semibold text-muted-foreground">Módulo atual</p>
          <Select value={activeModuleId || "ungrouped"} onValueChange={(id) => {
            const moduleId = id === "ungrouped" ? null : id;
            setSelectedModuleId(moduleId);
            setCurrentLessonId(contentForModule(lessons, moduleId)[0]?.id || "");
            setShowQuiz(false);
          }}>
            <SelectTrigger aria-label="Selecionar módulo" className="h-auto min-h-10 text-left [&>span]:whitespace-normal">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {modules.map((m) => <SelectItem key={m.id} value={m.id}>{m.title}</SelectItem>)}
              {lessons.some((l) => !l.module_id) && <SelectItem value="ungrouped">Conteúdos sem módulo</SelectItem>}
            </SelectContent>
          </Select>
        </div>
      )}
      <LessonSidebar {...lessonSidebarProps} onSelectLesson={(id) => {
        setCurrentLessonId(id); setShowQuiz(false); setSidebarOpen(false);
      }} />
      {trackId && activeModuleId && <ModuleExams
        compact activeModuleId={activeModuleId} trackId={trackId} lessons={lessons}
        isComplete={(id) => { const l = lessons.find((x) => x.id === id); return !!l && isLessonComplete(l); }}
      />}
    </>
  );

  if (loading) {
    return (
      <AppLayout fullWidth>
        <div className="flex items-center justify-center py-32">
          <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
      </AppLayout>
    );
  }

  if (!track) {
    return (
      <AppLayout fullWidth>
        <div className="py-16 text-center px-4">
          <p className="text-muted-foreground">Curso indisponível ou sem acesso. Se ele faz parte de uma trilha sequencial, conclua os cursos anteriores.</p>
          <Link to="/minhas-trilhas" className="mt-4 block text-sm text-primary underline">Ver minhas trilhas</Link>
          <Link to="/dashboard" className="mt-4 inline-block text-sm text-primary underline">Voltar</Link>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout fullWidth>
      {isPreview && (
        <div className="mx-4 mt-3 rounded-lg border border-primary/30 bg-primary/10 px-4 py-2 text-sm text-foreground">
          <strong>Modo Preview do administrador:</strong> você está vendo o curso como o aluno vê. Navegue pelos módulos, aulas, materiais e provas. Nada aqui conta como progresso.
          {isMasterUser && <Link to="/admin/trilhas-gestao" className="ml-2 font-semibold text-primary underline">Editar curso, módulos e provas</Link>}
        </div>
      )}
      {/* ── Fixed progress bar at top ── */}
      <div className="sticky top-12 z-30 bg-card/90 backdrop-blur-md border-b border-border/50">
        <div className="px-4 py-2.5 flex items-center gap-3">
          <Link to="/dashboard" className="shrink-0 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Voltar</span>
          </Link>

          <div className="hidden sm:flex items-center gap-2 min-w-0">
            <Badge variant="secondary" className="text-[10px] shrink-0">{track.category}</Badge>
            <h1 className="font-display text-sm font-bold text-foreground truncate">{track.title}</h1>
          </div>

          <div className="flex-1 flex items-center gap-2 ml-2">
            <Progress value={overallPercent} className="h-1.5 flex-1" />
            <span className="text-xs font-bold text-primary tabular-nums shrink-0">{overallPercent}%</span>
            {quizPassed && <Badge className="text-[10px] shrink-0 bg-success text-success-foreground"><CheckCircle2 className="h-3 w-3 mr-1" />Concluído</Badge>}
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-[11px] text-muted-foreground hidden sm:inline">
              {completedLessons}/{lessons.length} aulas
            </span>
            {!isMobile && (
              <Button
                variant="ghost"
                size="sm"
                className="h-7 w-7 p-0 hidden lg:flex"
                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              >
                {sidebarCollapsed ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="lg:hidden h-8 gap-1.5 text-xs"
              aria-label="Conteúdo do módulo"
              onClick={() => setSidebarOpen(true)}
            >
              <List className="h-3.5 w-3.5" />
              <span className="hidden xs:inline">Aulas</span>
            </Button>
          </div>
        </div>
      </div>

      {/* ── Cinema layout ── */}
      <div className="flex flex-1">
        {/* Main content */}
        <div className={`flex-1 min-w-0 transition-all duration-300 ${!sidebarCollapsed && !isMobile ? 'lg:mr-0' : ''}`}>
          <div className="px-4 sm:px-6 py-4 sm:py-5 max-w-5xl mx-auto">
            <AnimatePresence mode="wait">
              {!showQuiz ? (
                <motion.div
                  key={currentLessonId}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-4 sm:space-y-5"
                >
                  {currentLesson && (
                    <>
                      {/* Widescreen video */}
                      <div className="rounded-xl overflow-hidden shadow-lg">
                        <VideoPlayer
                          videoUrl={currentLesson.video_url || ""}
                          onComplete={handleLessonComplete}
                          onProgress={handleProgress}
                          lessonTitle={currentLesson.title}
                          lessonDuration={currentLesson.duration || 0}
                          initialWatchedSeconds={initialWatchedForLesson}
                          onPrev={currentIndex > 0 ? handlePrevLesson : undefined}
                          onNext={handleNextStep}

                        />
                      </div>

                      {/* Lesson title + navigation */}
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h2 className="font-display text-base sm:text-lg font-bold text-foreground">
                            {currentLesson.title}
                          </h2>
                          {currentLesson.description && (
                            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{currentLesson.description}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            disabled={currentIndex <= 0}
                            onClick={() => goToLesson(currentIndex - 1)}
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </Button>
                          <span className="text-xs text-muted-foreground px-1 tabular-nums">
                            {currentIndex + 1}/{lessons.length}
                          </span>
                          <Button
                            variant="outline"
                            size="sm"
                            className="h-8 w-8 p-0"
                            onClick={handleNextStep}
                          >
                            <ChevronRight className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Tabs */}
                      <div className="card-surface overflow-hidden">
                        <Tabs defaultValue="notas" className="w-full">
                          <TabsList className="w-full justify-start rounded-none border-b border-border/50 bg-transparent px-4 h-auto py-0 gap-0">
                            <TabsTrigger value="notas" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-4 text-sm">
                              Anotações
                            </TabsTrigger>
                            <TabsTrigger value="materiais" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-4 text-sm">
                              Materiais
                            </TabsTrigger>
                            <TabsTrigger value="forum" className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent py-3 px-4 text-sm">
                              Fórum
                            </TabsTrigger>
                          </TabsList>
                          <TabsContent value="notas" className="p-4 sm:p-5 mt-0">
                            <LessonNotes lessonId={currentLessonId} currentTime={0} />
                          </TabsContent>
                          <TabsContent value="materiais" className="p-4 sm:p-5 mt-0">
                            <LessonMaterials lessonId={currentLessonId} />
                          </TabsContent>
                          <TabsContent value="forum" className="p-4 sm:p-5 mt-0">
                            {trackId && <LessonForum lessonId={currentLessonId} trackId={trackId} />}
                          </TabsContent>
                        </Tabs>
                      </div>
                    </>
                  )}

                  {hasExam && !quizPassed && (
                    <div className="space-y-2">
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
                        {[
                          ["Vídeos obrigatórios", lessons.length],
                          ["Concluídos", completedLessons],
                          ["Pendentes", lessons.length - completedLessons],
                          ["Progresso", `${overallPercent}%`],
                        ].map(([label, value]) => (
                          <div key={label as string} className="rounded-lg border border-border bg-card px-2 py-2">
                            <p className="text-sm font-bold text-foreground tabular-nums">{value}</p>
                            <p className="text-[10px] text-muted-foreground">{label}</p>
                          </div>
                        ))}
                      </div>
                      {!allLessonsComplete && (
                        <p className="text-xs text-muted-foreground text-center">
                          Para realizar a avaliação final, assista a todos os vídeos obrigatórios do curso.
                        </p>
                      )}
                      <Button
                        onClick={() => {
                          if (!allLessonsComplete) {
                            const pending = lessons.filter((l) => !isLessonComplete(l)).map((l) => l.title);
                            toast.error("Avaliação bloqueada", {
                              description: `Vídeos pendentes: ${pending.slice(0, 5).join(", ")}${pending.length > 5 ? ` e mais ${pending.length - 5}` : ""}.`,
                            });
                            return;
                          }
                          setShowQuiz(true);
                        }}
                        aria-disabled={!allLessonsComplete}
                        className={`w-full gap-2 bg-gradient-nexti text-primary-foreground hover:opacity-90 h-12 text-sm ${allLessonsComplete ? "" : "opacity-60"}`}
                      >
                        <ClipboardCheck className="h-4 w-4" />
                        {allLessonsComplete
                          ? "Prova liberada — Realizar Avaliação Final"
                          : `Avaliação bloqueada — ${completedLessons}/${lessons.length} aulas concluídas`}
                      </Button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="quiz"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                >
                  {trackId && (
                    <ExamRunner
                      trackId={trackId}
                      locked={!allLessonsComplete}
                      lockedReason={`Conclua 100% das aulas (${completedLessons}/${lessons.length}) para liberar a avaliação.`}
                      onFinished={handleExamFinished}
                    />
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {trackId && (
              <ModuleExams
                trackId={trackId}
                lessons={lessons}
                currentLessonId={currentLessonId}
                onSelectLesson={(id) => { setCurrentLessonId(id); setShowQuiz(false); }}
                isComplete={(id) => { const l = lessons.find((x) => x.id === id); return !!l && isLessonComplete(l); }}
              />
            )}

            {quizPassed && completedAt && (
              <div className="space-y-4 mt-5">
                <Certificate userName={profileName} trackTitle={track.title} completedAt={completedAt} score={quizScore || 0} />
                <Button variant="outline" className="w-full gap-2" onClick={async () => {
                  try { window.open(await openCertificatePdf({ trackId: track.id, download: true }), "_blank"); }
                  catch (e) { toast.error((e as Error).message); }
                }}>
                  <ClipboardCheck className="h-4 w-4" /> Baixar certificado oficial (PDF)
                </Button>
                <LinkedInAchievementShare trainingName={track.title} lookup={{ trackId: track.id }} />
                <TrackRating trackId={track.id} />
              </div>
            )}

            {pendingSurvey && (
              <SurveyModal
                open={showSurvey}
                onClose={dismissSurvey}
                survey={pendingSurvey}
                context={{ track_id: trackId || "", track_title: track.title }}
              />
            )}
          </div>
        </div>

        {/* ── Desktop sidebar — collapsible ── */}
        <div
          className={`hidden lg:block border-l border-border/50 bg-card/50 transition-all duration-300 overflow-hidden ${
            sidebarCollapsed ? "w-0" : "w-[320px] xl:w-[360px]"
          }`}
        >
          <div className="sticky top-[7rem] h-[calc(100dvh-7rem)] overflow-y-auto">
            {sidebarContent}
          </div>
        </div>

        {/* ── Mobile/Tablet sidebar sheet ── */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetContent side="right" className="w-[90vw] max-w-md p-0">
            <SheetHeader className="px-4 py-3 border-b border-border/50">
              <SheetTitle className="text-sm font-semibold">Conteúdo do módulo</SheetTitle>
            </SheetHeader>
            <div className="overflow-y-auto max-h-[calc(100dvh-4rem)] overscroll-contain">
              {sidebarContent}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </AppLayout>
  );
};

export default TrackPage;
