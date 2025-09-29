import { Component } from "react";
import { AlertTriangle, RefreshCw, Home } from "lucide-react";
import { Link } from "react-router-dom";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-neutral-light">
          <div className="text-center max-w-md mx-auto p-8">
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertTriangle className="text-red-500" size={40} />
            </div>

            <h1 className="text-2xl font-bold text-neutral-dark mb-4">
              ¡Oops! Algo salió mal
            </h1>

            <p className="text-gray-600 mb-8">
              Lo sentimos, ha ocurrido un error inesperado. Por favor, intenta
              recargar la página o regresa al inicio.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => window.location.reload()}
                className="btn-primary flex items-center justify-center space-x-2"
              >
                <RefreshCw size={20} />
                <span>Recargar página</span>
              </button>

              <Link
                to="/"
                className="btn-outline flex items-center justify-center space-x-2"
              >
                <Home size={20} />
                <span>Ir al inicio</span>
              </Link>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
