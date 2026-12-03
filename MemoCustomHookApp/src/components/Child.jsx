import React from "react";

const Child = React.memo(function Child({ name }) {

    console.log("Child Component Rendered");

    return (

        <div className="card">

            <h2>React.memo() Example</h2>

            <h3>Hello, {name}!</h3>

            <p>This component uses React.memo().</p>

        </div>

    );

});

export default Child;