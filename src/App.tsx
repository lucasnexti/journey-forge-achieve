import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AchievementPopup } from "@/components/AchievementPopup";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";
import AdminRoute from "@/components/AdminRoute";
import ResearchRoute from "@/components/ResearchRoute";
import AccessRequestRoute from "@/components/access-requests/AccessRequestRoute";
const AccessRequestPage = lazy(() => import("./pages/AccessRequestPage"));
const FirstAccessPage = lazy(() => import("./pages/FirstAccessPage"));
const AdminAccessRequests = lazy(() => import("./pages/admin/AdminAccessRequests"));

// Eagerly loaded (critical path)
import LandingPage from "./pages/LandingPage";
const AuthPage = lazy(() => import("./pages/AuthPage"));
const Dashboard = lazy(() => import("./pages/Dashboard"));


// Lazy loaded
const TrackPage = lazy(() => import("./pages/TrackPage"));
const LearningPathsPage = lazy(() => import("./pages/LearningPathsPage"));
const AdminLearningPaths = lazy(() => import("./pages/admin/AdminLearningPaths"));
const ReportPage = lazy(() => import("./pages/ReportPage"));
const ProfilePage = lazy(() => import("./pages/ProfilePage"));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const QuizHistoryPage = lazy(() => import("./pages/QuizHistoryPage"));
const KnowledgeBasePage = lazy(() => import("./pages/KnowledgeBasePage"));
const NextiNaPraticaPage = lazy(() => import("./pages/NextiNaPraticaPage"));
const QuizNextiPage = lazy(() => import("./pages/QuizNextiPage"));
const AdminColaboradores = lazy(() => import("./pages/admin/AdminColaboradores"));
const AdminAmbientes = lazy(() => import("./pages/admin/AdminAmbientes"));
const ResetPasswordPage = lazy(() => import("./pages/ResetPasswordPage"));
import VerifyCertificatePage from "./pages/VerifyCertificatePage";
const RewardsStorePage = lazy(() => import("./pages/RewardsStorePage"));
const BadgesPage = lazy(() => import("./pages/BadgesPage"));
const TrainingPage = lazy(() => import("./pages/TrainingPage"));
const NotFound = lazy(() => import("./pages/NotFound"));

// Admin pages — all lazy
const AdminDashboard = lazy(() => import("./pages/admin/AdminDashboard"));
const AdminTrilhas = lazy(() => import("./pages/admin/AdminTrilhas"));
const AdminAnotacoes = lazy(() => import("./pages/admin/AdminAnotacoes"));
const AdminForuns = lazy(() => import("./pages/admin/AdminForuns"));
const AdminCursosEad = lazy(() => import("./pages/admin/AdminCursosEad"));
const AdminAvaliacoes = lazy(() => import("./pages/admin/AdminAvaliacoes"));
const AdminMatriculas = lazy(() => import("./pages/admin/AdminMatriculas"));
const AdminTreinamentos = lazy(() => import("./pages/admin/AdminTreinamentoPresencial"));
const AdminTrilhasGestao = lazy(() => import("./pages/admin/AdminTrilhasGestao"));
const AdminRelatorios = lazy(() => import("./pages/admin/AdminRelatorios"));
const AdminUsuarios = lazy(() => import("./pages/admin/AdminUsuarios"));
const AdminLogs = lazy(() => import("./pages/admin/AdminLogs"));
const AdminQuizzes = lazy(() => import("./pages/admin/AdminQuizzes"));
const AdminCertificados = lazy(() => import("./pages/admin/AdminCertificados"));
const AdminGamificacao = lazy(() => import("./pages/admin/AdminGamificacao"));
const AdminNotificacoes = lazy(() => import("./pages/admin/AdminNotificacoes"));
const AdminForumGestao = lazy(() => import("./pages/admin/AdminForumGestao"));
const AdminPersonalizacao = lazy(() => import("./pages/admin/AdminPersonalizacao"));
const AdminQuizNexti = lazy(() => import("./pages/admin/AdminQuizNexti"));
const AdminRewards = lazy(() => import("./pages/admin/AdminRewards"));
const AdminMonitoramento = lazy(() => import("./pages/admin/AdminMonitoramento"));
const AdminAssistenteIA = lazy(() => import("./pages/admin/AdminAssistenteIA"));
const AdminProvas = lazy(() => import("./pages/admin/AdminProvas"));
const AdminPesquisas = lazy(() => import("./pages/admin/AdminPesquisas"));
const SurveyResponsePage = lazy(() => import("./pages/SurveyResponsePage"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,      // 5 min — dados considerados frescos
      gcTime: 30 * 60 * 1000,         // 30 min — mantém cache em memória
      refetchOnWindowFocus: false,     // não refaz ao voltar para aba
      retry: 2,
    },
  },
});

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-background">
    <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AchievementPopup />
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<PageLoader />}>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/auth" element={<AuthPage />} />
              <Route path="/primeiroacesso" element={<FirstAccessPage />} />
              <Route path="/solicitar-acesso" element={<AccessRequestPage />} />
              <Route path="/admin/solicitacoes-acesso" element={<AccessRequestRoute><AdminAccessRequests /></AccessRequestRoute>} />
              <Route path="/reset-password" element={<ResetPasswordPage />} />
              <Route path="/verificar/:code?" element={<VerifyCertificatePage />} />
              <Route path="/validar-certificado/:code?" element={<VerifyCertificatePage />} />
              <Route path="/pesquisa/:token" element={<SurveyResponsePage />} />
              <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
              <Route path="/minhas-trilhas" element={<ProtectedRoute><LearningPathsPage /></ProtectedRoute>} />
              <Route path="/minhas-trilhas/:pathId" element={<ProtectedRoute><LearningPathsPage /></ProtectedRoute>} />
              <Route path="/trilha/:trackId" element={<ProtectedRoute><TrackPage /></ProtectedRoute>} />
              <Route path="/relatorios" element={<AdminRoute><ReportPage /></AdminRoute>} />
              <Route path="/perfil" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
              <Route path="/ranking" element={<ProtectedRoute><LeaderboardPage /></ProtectedRoute>} />
              <Route path="/historico-avaliacoes" element={<ProtectedRoute><QuizHistoryPage /></ProtectedRoute>} />
              <Route path="/base-conhecimento" element={<ProtectedRoute><KnowledgeBasePage /></ProtectedRoute>} />
              <Route path="/nexti-na-pratica/*" element={<ProtectedRoute><NextiNaPraticaPage /></ProtectedRoute>} />
              <Route path="/quiz-nexti" element={<ProtectedRoute><QuizNextiPage /></ProtectedRoute>} />
              <Route path="/loja" element={<ProtectedRoute><RewardsStorePage /></ProtectedRoute>} />
              <Route path="/insignias" element={<ProtectedRoute><BadgesPage /></ProtectedRoute>} />
              <Route path="/treinamento-presencial" element={<AdminRoute><TrainingPage /></AdminRoute>} />

              {/* Admin routes */}
              <Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
              <Route path="/admin/trilhas" element={<AdminRoute><AdminLearningPaths /></AdminRoute>} />
              <Route path="/admin/anotacoes" element={<AdminRoute><AdminAnotacoes /></AdminRoute>} />
              <Route path="/admin/foruns" element={<AdminRoute><AdminForuns /></AdminRoute>} />
              <Route path="/admin/cursos-ead" element={<AdminRoute><AdminCursosEad /></AdminRoute>} />
              <Route path="/admin/avaliacoes" element={<AdminRoute><AdminAvaliacoes /></AdminRoute>} />
              <Route path="/admin/matriculas" element={<AdminRoute><AdminMatriculas /></AdminRoute>} />
              <Route path="/admin/treinamentos" element={<AdminRoute><AdminTreinamentos /></AdminRoute>} />
              <Route path="/admin/trilhas-gestao" element={<AdminRoute><AdminTrilhasGestao /></AdminRoute>} />
              <Route path="/admin/quizzes" element={<AdminRoute><AdminQuizzes /></AdminRoute>} />
              <Route path="/admin/provas" element={<AdminRoute><AdminProvas /></AdminRoute>} />
              <Route path="/admin/certificados" element={<AdminRoute><AdminCertificados /></AdminRoute>} />
              <Route path="/admin/gamificacao" element={<AdminRoute><AdminGamificacao /></AdminRoute>} />
              <Route path="/admin/notificacoes" element={<AdminRoute><AdminNotificacoes /></AdminRoute>} />
              <Route path="/admin/forum-gestao" element={<AdminRoute><AdminForumGestao /></AdminRoute>} />
              <Route path="/admin/relatorios" element={<AdminRoute><AdminRelatorios /></AdminRoute>} />
              <Route path="/admin/relatorio-progresso" element={<AdminRoute><Navigate to="/admin/relatorios?tipo=progress" replace /></AdminRoute>} />
              <Route path="/admin/relatorios-td" element={<AdminRoute><Navigate to="/admin/relatorios?tipo=td" replace /></AdminRoute>} />
              <Route path="/admin/colaboradores" element={<AdminRoute><AdminColaboradores /></AdminRoute>} />
              <Route path="/admin/ambientes" element={<AdminRoute masterOnly><AdminAmbientes /></AdminRoute>} />
              <Route path="/admin/usuarios" element={<AdminRoute><AdminUsuarios /></AdminRoute>} />
              <Route path="/admin/personalizacao" element={<AdminRoute><AdminPersonalizacao /></AdminRoute>} />
              <Route path="/admin/logs" element={<AdminRoute><AdminLogs /></AdminRoute>} />
              <Route path="/admin/quiz-nexti" element={<AdminRoute><AdminQuizNexti /></AdminRoute>} />
              <Route path="/admin/premios" element={<AdminRoute><AdminRewards /></AdminRoute>} />
              <Route path="/admin/monitoramento" element={<AdminRoute><AdminMonitoramento /></AdminRoute>} />
              <Route path="/admin/assistente-ia" element={<AdminRoute><AdminAssistenteIA /></AdminRoute>} />
              <Route path="/admin/pesquisas" element={<ResearchRoute><AdminPesquisas /></ResearchRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
