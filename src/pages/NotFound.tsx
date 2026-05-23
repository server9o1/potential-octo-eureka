import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground font-sans">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground font-mono">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-mono font-medium text-primary-foreground transition-colors hover:opacity-90"
          >
            ./go_home →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
