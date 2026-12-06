import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";
import ScrollArea from "./components/ScrollArea/ScrollArea";
import Pages from "./pages/Pages";
import "./index.css";

const pageNames = ["home", "about", "project"];

const getPageFromPath = () => {
  const path = window.location.pathname.replace(/\/+$/, "").toLowerCase();
  const page = path.split("/").pop();
  return pageNames.includes(page) ? page : "home";
};

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromPath);

  useEffect(() => {
    const handlePopState = () => setCurrentPage(getPageFromPath());
    window.addEventListener("popstate", handlePopState);

    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigateToPage = (page) => {
    const path = `/${page}`;

    if (window.location.pathname !== path) {
      window.history.pushState({ page }, "", path);
    }

    setCurrentPage(page);
  };

  return (
    <div className="app-container">
      <div className="page-wrapper">
        <Sidebar activePage={currentPage} onNavigate={navigateToPage} />
        <div className="page-content">
          <ScrollArea>
            <div className="top-scroll-hide"></div>
            <Topbar />
            <Pages page={currentPage} />
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

export default App;
