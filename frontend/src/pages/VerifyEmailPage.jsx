import { useEffect, useRef, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircleIcon, XCircleIcon, LoaderIcon, SparklesIcon } from 'lucide-react';

function VerifyEmailPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { verifyEmail } = useAuth();
  const token = searchParams.get('token');
  const [status, setStatus] = useState(token ? 'verifying' : 'error'); // verifying | success | error
  const [message, setMessage] = useState(token ? '' : 'Invalid verification link. The token is missing.');
  const attemptedToken = useRef(undefined);
  const alreadyVerified = /already verified/i.test(message);

  useEffect(() => {
    if (attemptedToken.current === token) return;
    attemptedToken.current = token;

    if (!token) {
      return;
    }

    let redirectTimer;
    const verify = async () => {
      const result = await verifyEmail(token);
      
      if (result.success) {
        setStatus('success');
        setMessage(result.message || 'Email verified successfully!');
        
        // Redirect to dashboard after 2 seconds
        redirectTimer = setTimeout(() => {
          navigate('/dashboard');
        }, 2000);
      } else {
        setStatus('error');
        const reason = result.error || 'Verification failed.';
        setMessage(/already verified/i.test(reason)
          ? 'Your email is already verified. You can log in to your account.'
          : /expired/i.test(reason) && !/invalid/i.test(reason)
            ? 'This verification link has expired. Log in to request a new one.'
            : 'This verification link is invalid. Log in to request a new one.');
      }
    };

    verify();
    return () => clearTimeout(redirectTimer);
  }, [token, verifyEmail, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-base-100 via-base-200 to-base-300 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div className="text-center">
          <Link to="/" className="inline-flex items-center gap-3 hover:scale-105 transition-transform duration-200">
            <div className="size-12 rounded-xl bg-gradient-to-br from-primary via-secondary to-accent flex items-center justify-center shadow-lg">
              <SparklesIcon className="size-7 text-white" />
            </div>
            <div className="flex flex-col items-start">
              <span className="font-black text-2xl bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent font-mono tracking-wider">
                Talent IQ
              </span>
              <span className="text-xs text-base-content/60 font-medium -mt-1">Code Together</span>
            </div>
          </Link>
        </div>

        <div className="card bg-base-100 shadow-2xl">
          <div className="card-body text-center">
            {/* Verifying State */}
            {status === 'verifying' && (
              <>
                <div className="mx-auto mb-4">
                  <LoaderIcon className="size-16 text-primary animate-spin" />
                </div>
                <h2 className="text-2xl font-bold text-base-content mb-2">
                  Verifying Your Email...
                </h2>
                <p className="text-base-content/60">
                  Please wait while we verify your email address.
                </p>
              </>
            )}

            {/* Success State */}
            {status === 'success' && (
              <>
                <div className="mx-auto mb-4">
                  <div className="size-20 rounded-full bg-success/10 flex items-center justify-center">
                    <CheckCircleIcon className="size-12 text-success" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-base-content mb-2">
                  Email Verified! 🎉
                </h2>
                <p className="text-base-content/80 mb-4">
                  {message}
                </p>
                <div className="alert alert-success">
                  <span className="text-sm">
                    Redirecting to your dashboard...
                  </span>
                </div>
                <div className="mt-4">
                  <Link to="/dashboard" className="btn btn-primary">
                    Go to Dashboard
                  </Link>
                </div>
              </>
            )}

            {/* Error State */}
            {status === 'error' && (
              <>
                <div className="mx-auto mb-4">
                  <div className="size-20 rounded-full bg-error/10 flex items-center justify-center">
                    <XCircleIcon className="size-12 text-error" />
                  </div>
                </div>
                <h2 className="text-3xl font-bold text-base-content mb-2">
                  {alreadyVerified ? 'Already Verified' : 'Verification Failed'}
                </h2>
                <p className="text-base-content/80 mb-4">
                  {message}
                </p>
                {!alreadyVerified && (
                  <div className="alert alert-error mb-4">
                    <span className="text-sm">
                      We could not verify your email with this link.
                    </span>
                  </div>
                )}
                <div className="space-y-2">
                  <Link to="/login" className="btn btn-primary w-full">
                    Go to Login
                  </Link>
                  <Link to="/register" className="btn btn-ghost w-full">
                    Create New Account
                  </Link>
                </div>
                <div className="mt-6 p-4 bg-base-200 rounded-lg">
                  <p className="text-xs text-base-content/60">
                    <strong>Need help?</strong>
                    <br />
                    Try registering again or contact support if the problem persists.
                  </p>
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
