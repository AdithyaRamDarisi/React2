import {
    BarChart3,
    TrendingUp
} from "lucide-react";

const Analytics = () => {

    return (

        <div className="page-content">

            <div className="page-heading">

                <div>
                    <h1>Analytics</h1>

                    <p>
                        Analyze your business performance.
                    </p>
                </div>

            </div>

            <div className="analytics-grid">

                <div className="overview-card">

                    <BarChart3 size={30} />

                    <h2>Traffic Analytics</h2>

                    <p>
                        Total website visitors: 84,290
                    </p>

                    <h2 className="analytics-number">
                        +32.5%
                    </h2>

                    <span>Traffic growth</span>

                </div>

                <div className="overview-card">

                    <TrendingUp size={30} />

                    <h2>Conversion Rate</h2>

                    <p>
                        Your current conversion performance.
                    </p>

                    <h2 className="analytics-number">
                        8.45%
                    </h2>

                    <span>Conversion growth</span>

                </div>

            </div>

        </div>

    );

};

export default Analytics;