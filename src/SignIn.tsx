import { useState } from 'react';
import { Calculator, TrendingUp, Target, BarChart3 } from 'lucide-react';
import { submitHubSpotRegistration } from './lib/hubspot';

interface SignInProps {
  onSignIn: (email: string) => Promise<void>;
}

const MARKETING_CHECKBOX_TEXT =
  'I agree that TAB may send me information deemed relevant to me and my business.';

const PRIVACY_POLICY_URL = 'https://www.thealternativeboard.com/privacy-policy';

function SignIn({ onSignIn }: SignInProps) {
  const [email, setEmail] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedEmail = email.toLowerCase().trim();
    if (!trimmedEmail || !trimmedEmail.includes('@')) return;

    setIsLoading(true);
    // Registration must never block tool access: submit without awaiting it
    // through the sign-in path, and swallow any failure.
    submitHubSpotRegistration(trimmedEmail, marketingOptIn);
    await onSignIn(trimmedEmail);
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-[#E8EDF2]">
      <div className="w-full max-w-[1040px] bg-white rounded-xl shadow-lg overflow-hidden flex flex-col lg:flex-row">
        {/* Email access form (left on desktop, first on mobile) */}
        <div className="lg:w-1/2 flex items-center justify-center p-8 lg:p-12 bg-white order-2 lg:order-1">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <img
                src={`${import.meta.env.BASE_URL}tab_logo_-_2_color_-_small.jpg`}
                alt="TAB - The Alternative Board"
                className="h-16 w-auto mx-auto mb-8"
              />
              <h2 className="text-3xl font-bold text-slate-900 mb-3">Get Started</h2>
              <p className="text-slate-600">
                Enter your email to access your tool.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">
                  Email Address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  required
                  className="w-full px-4 py-3 border-2 border-slate-200 rounded-lg focus:border-[#002F5A] focus:outline-none text-slate-900 placeholder-slate-400"
                />
              </div>

              <label htmlFor="marketing-opt-in" className="flex items-start gap-3 text-sm text-slate-600 cursor-pointer">
                <input
                  id="marketing-opt-in"
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 w-4 h-4 flex-shrink-0 accent-[#002F5A]"
                />
                <span>{MARKETING_CHECKBOX_TEXT}</span>
              </label>

              <p className="text-xs text-slate-500">
                Email updates are optional. You can unsubscribe at any time.
              </p>

              <p className="text-xs text-slate-500">
                By continuing, you agree that TAB may process the personal data you provide in
                order to grant you access to this tool, in accordance with the{' '}
                <a
                  href={PRIVACY_POLICY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#002F5A] underline hover:text-[#0A153C]"
                >
                  TAB Privacy Policy
                </a>
                .
              </p>

              <button
                type="submit"
                disabled={isLoading || !email}
                className="w-full bg-[#0A153C] text-white py-3.5 rounded-lg font-semibold hover:bg-[#131f56] transition-colors disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isLoading ? 'Loading...' : 'Continue'}
              </button>
            </form>
          </div>
        </div>

        {/* Break-Even section (right on desktop, second on mobile) */}
        <div className="lg:w-1/2 bg-[#002F5A] text-white p-8 lg:p-12 flex flex-col justify-between order-1 lg:order-2">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-12 h-12 rounded-lg bg-[#0A153C] flex items-center justify-center">
                <Calculator className="w-7 h-7 text-white" />
              </span>
              <span className="text-lg font-semibold text-white/90">
                Break-Even Calculator
              </span>
            </div>

            <h1 className="text-3xl lg:text-[40px] leading-[1.2] font-bold mb-4">
              Know When Your Business Becomes Profitable.
            </h1>
            <div className="w-16 h-1.5 bg-[#F78F3F] rounded-full mb-10"></div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#0A153C] rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/90 leading-relaxed">
                  Understand how much revenue you need to cover your costs.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#0A153C] rounded-lg flex items-center justify-center">
                  <BarChart3 className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/90 leading-relaxed">
                  Explore how changes in expenses and margins affect profitability.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-12 h-12 bg-[#0A153C] rounded-lg flex items-center justify-center">
                  <Target className="w-6 h-6 text-white" />
                </div>
                <p className="text-white/90 leading-relaxed">
                  Set more informed revenue and profit targets.
                </p>
              </div>
            </div>
          </div>

          <p className="text-sm text-white/70 mt-12">
            Part of TAB Tools.
          </p>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
