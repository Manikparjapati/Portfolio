import { useEffect, useState } from "react";
import Sidebar from "./components/Sidebar/Sidebar";
import Topbar from "./components/Topbar/Topbar";
import ScrollArea from "./components/ScrollArea/ScrollArea";
import Pages from "./pages/Pages";
import "./index.css";

const pageNames = ["home", "about", "project"];

const getPageFromHash = () => {
  const page = window.location.hash.slice(1).toLowerCase();
  return pageNames.includes(page) ? page : "home";
};

function App() {
  const [currentPage, setCurrentPage] = useState(getPageFromHash);

  useEffect(() => {
    const handleHashChange = () => setCurrentPage(getPageFromHash());
    window.addEventListener("hashchange", handleHashChange);

    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  return (
    <div className="app-container">
      <div className="page-wrapper">
        <Sidebar activePage={currentPage} />
        <div className="page-content">
          <Topbar />
          <ScrollArea>
            <Pages page={currentPage} />
          </ScrollArea>
        </div>
      </div>
    </div>
  );
}

export default App;
