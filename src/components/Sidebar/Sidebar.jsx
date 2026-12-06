import "./sidebar.css";
import logo from "./../../../public/Logo.svg";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      
        <a href="" className="brand-logo">
          <img src={logo} alt="" className="logo-img" />
        </a>

        <div className="sidebar-menu-list">
            <div className="sidebar-menu">
               <p className="sidebar-menu-label font-family-heading"> Navigations</p>
               <a href="" className="sidebar-menu-link">Home</a>
               <a href="" className="sidebar-menu-link">About</a>
               <a href="" className="sidebar-menu-link">Project</a>

            </div>
        </div>
    </aside>
  );
};

export default Sidebar;
