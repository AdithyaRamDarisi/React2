import {
    TrendingUp,
    Users,
    ShoppingCart,
    DollarSign
} from "lucide-react";

const icons = {
    revenue: DollarSign,
    users: Users,
    orders: ShoppingCart,
    growth: TrendingUp
};

const StatCard = ({ title, value, change, type }) => {

    const Icon = icons[type];

    return (

        <div className="stat-card">

            <div className="stat-top">

                <span>{title}</span>

                <div className="stat-icon">
                    <Icon size={22} />
                </div>

            </div>

            <h2>{value}</h2>

            <p className="stat-change">
                {change}
            </p>

        </div>

    );
};

export default StatCard;