import { useState } from 'react';
import { useLocation, Link } from 'react-router';
import { SparklesIcon } from 'lucide-react';

function CheckEmailPage() {
  const location = useLocation();
  const email = location.state?.email;
  const [resending, setResending] = useState(false);
  const [message, setMessage] = useState('');

  const resendEmail = async () => {
    setResending(true);
    setMessage('');

    try {
      const response = await fetch('http://localhost:3000/api/auth/resend-verification', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });

      const data = await response.json();
      setMessage(data.message);
    } catch (err) {
      setMessage('Failed to resend email. Please try again.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <Link to="/" className="flex items-center justify-center gap-3 mb-8 hover:scale-105 transition-transform">
          <div className="size-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
            <SparklesIcon className="size-7 text-white" />
          </div>
          <span className="font-black text-2xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-mono">
            Talent IQ
          </span>
        </Link>

        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body items-center text-center">
            <div className="text-6xl mb-4">📧</div>
            <h2 className="card-title text-3xl font-bold justify-center">Check Your Email</h2>
            <p className="text-base-content/60 mt-2">
              We've sent a verification link to
            </p>
            <p className="font-bold text-primary">{email}</p>
            <p className="text-base-content/60 mt-2">
              Click the link in the email to verify your account and complete registration.
            </p>

            {message && (
              <div className="alert alert-info mt-4 w-full">
                <span className="text-sm">{message}</span>
              </div>
            )}

            <div className="flex flex-col gap-3 w-full mt-6">
              <button
                onClick={resendEmail}
                disabled={resending}
                className="btn btn-outline btn-primary w-full"
              >
                {resending ? (
                  <><span className="loading loading-spinner"></span> Sending...</>
                ) : (
                  'Resend Email'
                )}
              </button>
              <Link to="/login" className="btn btn-ghost w-full">
                Back to Login
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckEmailPage;
