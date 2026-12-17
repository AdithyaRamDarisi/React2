import {
    Settings as SettingsIcon,
    ShieldCheck,
    Bell
} from "lucide-react";

const Settings = () => {

    return (

        <div className="page-content">

            <div className="page-heading">

                <div>
                    <h1>Settings</h1>

                    <p>
                        Manage your application preferences.
                    </p>
                </div>

            </div>

            <div className="settings-list">

                <div className="setting-item">

                    <SettingsIcon size={24} />

                    <div>
                        <h3>General Settings</h3>
                        <p>Manage your application preferences.</p>
                    </div>

                </div>

                <div className="setting-item">

                    <ShieldCheck size={24} />

                    <div>
                        <h3>Security</h3>
                        <p>Manage security and account protection.</p>
                    </div>

                </div>

                <div className="setting-item">

                    <Bell size={24} />

                    <div>
                        <h3>Notifications</h3>
                        <p>Manage your notification preferences.</p>
                    </div>

                </div>

            </div>

        </div>

    );

};

export default Settings;