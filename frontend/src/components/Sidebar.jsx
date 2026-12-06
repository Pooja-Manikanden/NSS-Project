
import {
  LayoutDashboard,
  FileText,
  Upload,
  Users,
  CalendarDays,
  Settings,
  LogOut,
  GraduationCap
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Documents", icon: FileText },
  { name: "Upload Documents", icon: Upload },
  { name: "Volunteers", icon: Users },
  { name: "Activities", icon: CalendarDays },
];

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon">
          <GraduationCap size={25} />
        </div>
        <div>
          <h2>NSS Portal</h2>
          <span>Document Management</span>
        </div>
      </div>

      <div className="sidebar-menu">
        <p className="menu-heading">MAIN MENU</p>

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <a
              href={`#${item.name.toLowerCase().replaceAll(" ", "-")}`}
              key={item.name}
              className={`sidebar-link ${index === 0 ? "active" : ""}`}
            >
              <Icon size={19} />
              <span>{item.name}</span>
            </a>
          );
        })}
      </div>

      <div className="sidebar-bottom">
        <a href="#settings" className="sidebar-link">
          <Settings size={19} />
          <span>Settings</span>
        </a>

        <a href="#logout" className="sidebar-link logout-link">
          <LogOut size={19} />
          <span>Sign Out</span>
        </a>
      </div>

      <div className="sidebar-footer">
        <p>National Service Scheme</p>
        <span>Thiagarajar College of Engineering</span>
      </div>
    </aside>
  );
}

export default Sidebar;
