// pages/_error.js
import Link from "next/link";

function Error({ statusCode }) {
  return (
    <div className="text-center py-24">
      <h1 className="text-4xl font-bold mb-4">Something went wrong</h1>
      <p className="text-gray-600 mb-6">
        {statusCode ? `An error ${statusCode} occurred on server` : "An error occurred on client"}
      </p>
      <div className="space-x-3">
        <button onClick={() => window.location.reload()} className="bg-blue-600 text-white px-4 py-2 rounded">
          Retry
        </button>
        <Link href="/" className="bg-gray-200 px-4 py-2 rounded">
          Go Home
        </Link>
      </div>
    </div>
  );
}

Error.getInitialProps = ({ res, err }) => {
  const statusCode = res ? res.statusCode : err ? err.statusCode : 404;
  return { statusCode };
};

export default Error;
