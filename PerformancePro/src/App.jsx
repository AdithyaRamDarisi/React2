import React, {
    useState,
    lazy,
    Suspense
} from "react";

import Sidebar from "./components/Sidebar";

import Navbar from "./components/Navbar";

import {
    LoaderCircle
} from "lucide-react";

// Lazy Loading

const Dashboard = lazy(() =>
    import("./pages/Dashboard")
);

const Products = lazy(() =>
    import("./pages/Products")
);

const Analytics = lazy(() =>
    import("./pages/Analytics")
);

const Settings = lazy(() =>
    import("./pages/Settings")
);

const App = () => {

    const [activePage, setActivePage] = useState("Dashboard");

    const renderPage = () => {

        switch (activePage) {

            case "Dashboard":
                return <Dashboard />;

            case "Products":
                return <Products />;

            case "Analytics":
                return <Analytics />;

            case "Settings":
                return <Settings />;

            default:
                return <Dashboard />;

        }

    };

    return (

        <div className="app-layout">

            <Sidebar
                activePage={activePage}
                setActivePage={setActivePage}
            />

            <main className="main-area">

                <Navbar />

                <Suspense
                    fallback={

                        <div className="loading-screen">

                            <LoaderCircle className="loader" />

                            <p>Loading Page...</p>

                        </div>

                    }
                >

                    {renderPage()}

                </Suspense>

            </main>

        </div>

    );

};

export default App;