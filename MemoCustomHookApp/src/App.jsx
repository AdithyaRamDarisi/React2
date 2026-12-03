import { useState, useMemo, useCallback } from "react";

import Counter from "./components/Counter";
import Child from "./components/Child";

import "./App.css";

function App() {

    const [number, setNumber] = useState(5);

    const [username, setUsername] = useState("Adithya");

    const [theme, setTheme] = useState(false);

    const square = useMemo(() => {

        console.log("Calculating Square...");

        return number * number;

    }, [number]);

    const handleClick = useCallback(() => {

        console.log("Button Clicked!");

    }, []);

    return (

        <div className="container">

            <header>

                <h1>React Performance Practice</h1>

                <p>React.memo() | Custom Hooks | useMemo() | useCallback()</p>

            </header>

            <main>

                {/* Custom Hook */}

                <Counter />

                {/* React.memo */}

                <Child name={username} />

                {/* useMemo */}

                <div className="card">

                    <h2>useMemo() Example</h2>

                    <h3>Number: {number}</h3>

                    <h3>Square: {square}</h3>

                    <button onClick={() => setNumber(number + 1)}>
                        Increase Number
                    </button>

                </div>

                {/* useCallback */}

                <div className="card">

                    <h2>useCallback() Example</h2>

                    <button onClick={handleClick}>
                        Execute Function
                    </button>

                </div>

                {/* Parent Re-render */}

                <div className="card">

                    <h2>Parent Component</h2>

                    <button onClick={() => setTheme(!theme)}>
                        Change Theme
                    </button>

                    <p>Theme: {theme ? "Dark" : "Light"}</p>

                </div>

            </main>

        </div>

    );

}

export default App;