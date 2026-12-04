import { Component, ErrorInfo, ReactNode } from 'react';
import { safeReload, forceCleanNavigate } from '../utils/reload';

interface Props {
    children: ReactNode;
}

interface State {
    hasError: boolean;
    errorType: string | null;
}

function isChunkLoadError(error: Error): boolean {
    const msg = (error.message || '').toLowerCase();
    return (
        error.name === 'ChunkLoadError' ||
        msg.includes('loading chunk') ||
        msg.includes('failed to fetch dynamically imported module') ||
        msg.includes('importing a module script failed') ||
        msg.includes('error loading dynamically imported module') ||
        msg.includes('unable to preload css')
    );
}

export default class ErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false,
        errorType: null,
    };

    public static getDerivedStateFromError(error: Error): State {
        // If it's a chunk load error (Webpack or Vite dynamic import), handle it specifically
        if (isChunkLoadError(error)) {
            return { hasError: true, errorType: 'chunk' };
        }
        return { hasError: true, errorType: 'general' };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error:', error, errorInfo);

        // Auto-refresh on chunk errors – fixes stale asset hashes after a new deployment
        if (isChunkLoadError(error)) {
            console.warn('ChunkLoadError detected. Attempting to refresh page via safeReload...');
            const reloaded = safeReload(`ChunkLoadError: ${error.message}`);
            if (!reloaded) {
                // If safeReload decided not to reload (limit reached), show fallback UI with clean reload button
                this.setState({ hasError: true, errorType: 'general' });
            }
        }
    }

    public render() {
        if (this.state.hasError) {
            if (this.state.errorType === 'chunk') {
                return (
                    <div className="min-h-screen bg-[#FBF7F0] flex items-center justify-center p-6 text-center">
                        <div>
                            <div className="text-6xl mb-4">🔄</div>
                            <h1 className="text-2xl font-black mb-2">
                                Actualizando la aplicación...
                            </h1>
                            <p className="text-gray-500">
                                Estamos cargando la última versión para ti.
                            </p>
                        </div>
                    </div>
                );
            }

            return (
                <div className="min-h-screen bg-[#FBF7F0] flex items-center justify-center p-6 text-center">
                    <div className="max-w-md bg-white p-10 rounded-2xl shadow-2xl border border-gray-100">
                        <div className="text-6xl mb-6">🍣</div>
                        <h1 className="text-3xl font-black mb-4">¡Ups! Algo salió mal</h1>
                        <p className="text-gray-500 mb-8 leading-relaxed">
                            Parece que hubo un pequeño error al cargar la página. No te preocupes,
                            tus sushis están a salvo.
                        </p>
                        <button
                            onClick={() => forceCleanNavigate('/')}
                            className="w-full py-4 bg-orange-600 text-white rounded-2xl font-black text-sm hover:bg-orange-700 transition-all shadow-xl shadow-orange-100"
                        >
                            Volver al inicio
                        </button>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
