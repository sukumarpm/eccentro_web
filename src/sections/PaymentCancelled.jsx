import { AlertCircle, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PaymentCancelled() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-6">
            <div className="max-w-md w-full text-center space-y-8">
                <XCircle className="w-24 h-24 text-red-500 mx-auto" />
                <div className="space-y-3">
                    <h1 className="text-4xl font-bold text-white">Payment Cancelled</h1>
                    <p className="text-white/60">The payment process was interrupted. No charges were made to your account.</p>
                </div>
                <div className="flex flex-col gap-4">
                    <button onClick={() => window.history.back()} className="bg-white/10 text-white border border-white/20 px-8 py-4 rounded-2xl font-bold hover:bg-white/20 transition-all">
                        Try Again
                    </button>
                    <Link to="/" className="text-white/40 hover:text-white transition-colors flex items-center justify-center gap-2">
                        <AlertCircle className="w-4 h-4" /> Go to Support
                    </Link>
                </div>
            </div>
        </div>
    );
}