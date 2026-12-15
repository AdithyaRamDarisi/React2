function ErrorMessage({ message, onRetry }) {

  return (

    <div className="error-container">

      <h3>Something Went Wrong!</h3>

      <p>{message}</p>

      <button onClick={onRetry}>
        Try Again
      </button>

    </div>

  );

}

export default ErrorMessage;