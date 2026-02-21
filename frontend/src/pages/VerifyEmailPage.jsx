import { useEffect, useState } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router';
import { SparklesIcon } from 'lucide-react';

function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [status, setStatus] = useState('verifying'); // verifying, success, error
  const [message, setMessage] = useState('');
  const token = searchParams.get('token');

  useEffect(() => {
    if (!token) {
      setStatus('error');
      setMessage('Invalid verification link');
      return;
    }
    verifyEmail();
  }, [token]);

  const verifyEmail = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/auth/verify-email/${token}`);
      const data = await response.json();

      if (response.ok) {
        setStatus('success');
        setMessage(data.message);
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setStatus('error');
        setMessage(data.message);
      }
    } catch (err) {
      setStatus('error');
      setMessage('Verification failed. Please try again.');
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

            {status === 'verifying' && (
              <>
                <span className="loading loading-spinner loading-lg text-primary"></span>
                <h2 className="text-2xl font-bold mt-4">Verifying your email...</h2>
                <p className="text-base-content/60">Please wait a moment</p>
              </>
            )}

            {status === 'success' && (
              <>
                <div className="text-6xl mb-2">✅</div>
                <h2 className="text-2xl font-bold text-success">Email Verified!</h2>
                <p className="text-base-content/60">{message}</p>
                <p className="text-base-content/60">Redirecting to dashboard...</p>
                <span className="loading loading-dots loading-md text-primary mt-2"></span>
              </>
            )}

            {status === 'error' && (
              <>
                <div className="text-6xl mb-2">❌</div>
                <h2 className="text-2xl font-bold text-error">Verification Failed</h2>
                <p className="text-base-content/60">{message}</p>
                <div className="flex flex-col gap-3 mt-6 w-full">
                  <button
                    onClick={() => { setStatus('verifying'); verifyEmail(); }}
                    className="btn btn-outline btn-primary w-full"
                  >
                    Try Again
                  </button>
                  <Link to="/login" className="btn btn-primary w-full">
                    Back to Login
                  </Link>
                </div>
              </>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}

export default VerifyEmailPage;