import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { MailIcon, ArrowRightIcon, SparklesIcon } from 'lucide-react';

function CheckEmailPage() {
  const location = useLocation();
  const email = location.state?.email || '';
  const sendFailed = location.state?.emailSent === false;
  const [message, setMessage] = useState('');
  const [error, setError] = useState(sendFailed ? location.state.message : '');
  const [loading, setLoading] = useState(false);
  
  const { resendVerification } = useAuth();

  const handleResend = async () => {
    if (!email) {
      setError('Email address is missing. Please try logging in again.');
      return;
    }

    setLoading(true);
    setMessage('');
    setError('');

    try {
      const result = await resendVerification(email);
      
      if (result.success) {
        setMessage(result.message || '✅ Verification email sent! Check your inbox.');
      } else {
        setError(result.error || 'Failed to resend email.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
            {/* Email Icon */}
            <div className="mx-auto mb-4">
              <div className="size-20 rounded-full bg-primary/10 flex items-center justify-center">
                <MailIcon className="size-10 text-primary" />
              </div>
            </div>

            {/* Title */}
            <h2 className="text-3xl font-bold text-base-content mb-2">
              Check Your Email
            </h2>

            {/* Description */}
            <div className="space-y-3 mb-6">
              <p className="text-base-content/80">
                {sendFailed ? 'Your account was created for:' : "We've sent a verification link to:"}
              </p>
              <p className="font-semibold text-lg text-primary break-all">
                {email || 'your email address'}
              </p>
              <p className="text-sm text-base-content/60">
                Click the link in the email to verify your account and complete registration.
              </p>
            </div>

            {/* Messages */}
            {message && (
              <div className="alert alert-success mb-4">
                <span className="text-sm">{message}</span>
              </div>
            )}

            {error && (
              <div className="alert alert-error mb-4">
                <span className="text-sm">{error}</span>
              </div>
            )}

            {/* Resend Button */}
            <div className="space-y-3">
              <button
                onClick={handleResend}
                disabled={loading || !email}
                className="btn btn-outline btn-primary w-full"
              >
                {loading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Sending...
                  </>
                ) : (
                  'Resend Verification Email'
                )}
              </button>

              <Link to="/login" className="btn btn-ghost w-full">
                Back to Login
              </Link>
            </div>

            {/* Help Text */}
            <div className="mt-6 p-4 bg-base-200 rounded-lg">
              <p className="text-xs text-base-content/60">
                <strong>Didn't receive the email?</strong>
                <br />
                Check your spam folder or click the resend button above.
                <br />
                The verification link expires in 24 hours.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <Link 
            to="/" 
            className="text-sm text-base-content/60 hover:text-base-content transition-colors inline-flex items-center gap-1"
          >
            <ArrowRightIcon className="size-4 rotate-180" />
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CheckEmailPage;