import {
    Activity,
    ArrowUpRight
} from "lucide-react";

import StatCard from "../components/StatCard";

const Dashboard = () => {

    return (

        <div className="page-content">

            <div className="page-heading">

                <div>
                    <h1>Dashboard Overview</h1>

                    <p>
                        Welcome back! Here's your business overview.
                    </p>
                </div>

                <button className="primary-button">
                    <Activity size={17} />
                    View Reports
                </button>

            </div>

            <div className="stats-grid">

                <StatCard
                    title="Total Revenue"
                    value="$48,294"
                    change="+12.8% this month"
                    type="revenue"
                />

                <StatCard
                    title="Total Users"
                    value="12,840"
                    change="+8.4% this month"
                    type="users"
                />

                <StatCard
                    title="Total Orders"
                    value="3,492"
                    change="+15.2% this month"
                    type="orders"
                />

                <StatCard
                    title="Growth Rate"
                    value="24.8%"
                    change="+4.6% this month"
                    type="growth"
                />

            </div>

            <div className="overview-card">

                <div className="overview-header">

                    <div>
                        <h2>Performance Overview</h2>
                        <p>Your business is performing well.</p>
                    </div>

                    <ArrowUpRight size={22} />

                </div>

                <div className="chart-placeholder">

                    {[45, 70, 55, 85, 65, 95, 75, 100, 80, 90, 65, 88]
                        .map((height, index) => (

                            <div
                                key={index}
                                className="chart-bar"
                                style={{ height: `${height}%` }}
                            />

                        ))}

                </div>

            </div>

        </div>

    );
};

export default Dashboard;