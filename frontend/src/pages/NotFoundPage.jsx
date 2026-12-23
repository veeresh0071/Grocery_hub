import { Link } from 'react-router-dom';
import { Home } from 'lucide-react';

export default function NotFoundPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6 text-center py-12">
      <div className="text-6xl">404</div>
      <h1 className="text-4xl font-bold text-gray-900">Page Not Found</h1>
      <p className="text-gray-600 max-w-md">
        Sorry, the page you're looking for doesn't exist. Let's get you back on track.
      </p>
      <Link to="/" className="btn-primary flex items-center space-x-2">
        <Home className="w-5 h-5" />
        <span>Go to Home</span>
      </Link>
    </div>
  );
}
