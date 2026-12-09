import { useState, useEffect, lazy, Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { STORE_URL, type Sentiment, type SitePage } from "@/lib/site";

const Header = lazy(() => import("./components/Header"));
const AboutPage = lazy(() => import("./components/AboutPage"));
const ModWheel = lazy(() => import("./components/ModWheel"));
const FeedbackForm = lazy(() => import("./components/FeedbackForm"));
const ProjectsPage = lazy(() => import("./components/ProjectsPage"));
const PagesModal = lazy(() => import("./components/PagesModal"));

const LoadingSpinner = () => (
  <div className="min-h-screen bg-obsidian-900 flex items-center justify-center">
    <div className="font-pixel text-crown-gold text-xl">Loading...</div>
  </div>
);

const getPageFromPath = (path: string): SitePage => {
  if (path === "/wheel") return "wheel";
  if (path === "/feedback") return "feedback";
  if (path === "/yellow-skipper-games") return "projects";
  return "about";
};

const getSentimentFromLocation = (): Sentiment | undefined => {
  if (window.location.pathname !== "/feedback") return undefined;
  const sentiment = new URLSearchParams(window.location.search).get(
    "sentiment"
  );
  return sentiment === "positive" || sentiment === "negative"
    ? sentiment
    : undefined;
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<SitePage>(() =>
    getPageFromPath(window.location.pathname)
  );
  const [feedbackSentiment, setFeedbackSentiment] = useState<
    Sentiment | undefined
  >(getSentimentFromLocation);
  const [pagesOpen, setPagesOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "/") {
        e.preventDefault();
        setPagesOpen((open) => !open);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const syncFromLocation = () => {
      setCurrentPage(getPageFromPath(window.location.pathname));
      setFeedbackSentiment(getSentimentFromLocation());
    };

    window.addEventListener("popstate", syncFromLocation);
    return () => window.removeEventListener("popstate", syncFromLocation);
  }, []);

  const navigateToPage = (page: SitePage, sentiment?: Sentiment) => {
    let url = "/";
    if (page === "wheel") {
      url = "/wheel";
    } else if (page === "feedback") {
      url = sentiment ? `/feedback?sentiment=${sentiment}` : "/feedback";
    } else if (page === "projects") {
      url = "/yellow-skipper-games";
    }

    window.history.pushState({}, "", url);
    setCurrentPage(page);
    setFeedbackSentiment(sentiment);
    window.scrollTo(0, 0);
  };

  const openStore = () => {
    window.open(STORE_URL, "_blank", "noopener,noreferrer");
  };

  const goHome = () => navigateToPage("about");
  const closePages = () => setPagesOpen(false);

  const pagesModal = (
    <AnimatePresence>
      {pagesOpen && (
        <Suspense fallback={null}>
          <PagesModal
            currentPage={currentPage}
            onClose={closePages}
            onNavigate={(page) => navigateToPage(page)}
          />
        </Suspense>
      )}
    </AnimatePresence>
  );

  if (currentPage === "feedback") {
    return (
      <div className="min-h-screen bg-obsidian-900 block-pattern overflow-x-hidden">
        <Suspense fallback={<LoadingSpinner />}>
          <FeedbackForm sentiment={feedbackSentiment} onBack={goHome} />
        </Suspense>
        {pagesModal}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-obsidian-900 block-pattern overflow-x-hidden">
      <Suspense fallback={<LoadingSpinner />}>
        <Header onLogoClick={goHome} onPagesOpen={() => setPagesOpen(true)} />
        {currentPage === "wheel" && <ModWheel onBack={goHome} />}
        {currentPage === "projects" && <ProjectsPage onBack={goHome} />}
        {currentPage === "about" && (
          <AboutPage
            onOpenWheel={() => navigateToPage("wheel")}
            onOpenStore={openStore}
            onOpenProjects={() => navigateToPage("projects")}
          />
        )}
      </Suspense>
      {pagesModal}
    </div>
  );
}
