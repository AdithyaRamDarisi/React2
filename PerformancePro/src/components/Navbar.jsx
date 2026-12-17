import {
    Bell,
    Search
} from "lucide-react";

const Navbar = () => {

    return (

        <header className="navbar">

            <div className="navbar-search">

                <Search size={18} />

                <input
                    type="text"
                    placeholder="Search anything..."
                />

            </div>

            <div className="navbar-profile">

                <button className="notification-button">
                    <Bell size={20} />
                </button>

                <div className="profile-avatar">
                    AR
                </div>

                <div>
                    <h4>Admin User</h4>
                    <span>Administrator</span>
                </div>

            </div>

        </header>

    );

};

export default Navbar;