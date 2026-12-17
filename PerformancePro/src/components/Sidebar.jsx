import {
    LayoutDashboard,
    Package,
    BarChart3,
    Settings,
    Zap
} from "lucide-react";

const Sidebar = ({ activePage, setActivePage }) => {

    const menuItems = [

        {
            name: "Dashboard",
            icon: LayoutDashboard
        },

        {
            name: "Products",
            icon: Package
        },

        {
            name: "Analytics",
            icon: BarChart3
        },

        {
            name: "Settings",
            icon: Settings
        }

    ];

    return (

        <aside className="sidebar">

            <div className="brand">

                <div className="brand-icon">
                    <Zap size={23} />
                </div>

                <h2>PerformancePro</h2>

            </div>

            <p className="menu-label">
                MAIN MENU
            </p>

            <nav>

                {menuItems.map((item) => {

                    const Icon = item.icon;

                    return (

                        <button
                            key={item.name}
                            className={
                                activePage === item.name
                                    ? "menu-item active"
                                    : "menu-item"
                            }
                            onClick={() => setActivePage(item.name)}
                        >

                            <Icon size={19} />

                            {item.name}

                        </button>

                    );

                })}

            </nav>

            <div className="sidebar-bottom">

                <Zap size={20} />

                <div>
                    <h4>Performance Mode</h4>
                    <p>Optimization Enabled</p>
                </div>

            </div>

        </aside>

    );

};

export default Sidebar;