export const Loader = () => <p className="status" role="status">Loading...</p>

export const ErrorMessage = ({ message }) => (
  <div className="status error" role="alert">
    <p>Something went wrong: {message}</p>
    <button className="btn" onClick={() => window.location.reload()}>Try again</button>
  </div>
)
