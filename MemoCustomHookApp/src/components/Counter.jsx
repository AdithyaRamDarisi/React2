import useCounter from "../hooks/useCounter";

function Counter() {

    const { count, increment, decrement, reset } = useCounter();

    return (

        <div className="card">

            <h2>Custom Hook Counter</h2>

            <h1>{count}</h1>

            <button onClick={increment}>Increment</button>

            <button onClick={decrement}>Decrement</button>

            <button onClick={reset}>Reset</button>

        </div>

    );
}

export default Counter;