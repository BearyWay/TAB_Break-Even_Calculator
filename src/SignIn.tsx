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
      <div className="w-full max-w-[1040px] bg-white rounded-[20px] p-4 shadow-[0_8px_24px_rgba(10,21,60,0.08)] flex flex-col md:flex-row md:min-h-[620px]">
        {/* Denim Blue information panel (left on desktop, second on mobile) */}
        <div className="md:w-1/2 bg-[#002F5A] rounded-2xl text-white md:p-12 p-6 flex flex-col justify-between order-2 md:order-1">
          <div>
            <div className="flex items-center gap-3">
              <Calculator className="w-[22px] h-[22px] text-white" strokeWidth={2} />
              <span className="text-base font-semibold text-white">
                Break-Even Calculator
              </span>
            </div>

            <h1 className="text-[32px] md:text-[40px] leading-[1.1] font-bold mt-8">
              Know When Your Business Becomes Profitable.
            </h1>
            <div className="w-16 h-1.5 bg-[#F78F3F] rounded-full mt-4"></div>

            <div className="space-y-6 mt-6">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#002F5A] border border-white/25 flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <p className="text-base text-white leading-[1.5]">
                  Understand how much revenue you need to cover your costs.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#002F5A] border border-white/25 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <p className="text-base text-white leading-[1.5]">
                  Explore how changes in expenses and margins affect profitability.
                </p>
              </div>

              <div className="flex gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-[#002F5A] border border-white/25 flex items-center justify-center">
                  <Target className="w-5 h-5 text-white" strokeWidth={2} />
                </div>
                <p className="text-base text-white leading-[1.5]">
                  Set more informed revenue and profit targets.
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-white/80 mt-12">
            Part of TAB Tools.
          </p>
        </div>

        {/* White registration panel (right on desktop, first on mobile) */}
        <div className="md:w-1/2 flex items-center justify-center p-6 md:p-8 order-1 md:order-2">
          <div className="w-full max-w-[384px]">
            <div className="flex flex-col items-center text-center">
              <img
                src={`${import.meta.env.BASE_URL}tab_logo_-_2_color_-_small.jpg`}
                alt="TAB - The Alternative Board"
                className="w-[160px] h-auto"
              />
              <h2 className="text-[28px] leading-tight font-bold text-[#0A153C] mt-7">
                Get Started
              </h2>
              <p className="text-sm text-[#667085] mt-2">
                Enter your email to access your tool.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-8">
              <label
                htmlFor="email"
                className="block text-sm font-semibold text-[#0A153C] mb-2"
              >
                Email Address
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="w-full h-12 px-4 rounded-lg border border-[#D1D5DB] text-base text-[#0A153C] placeholder-[#667085] focus:border-[#0063B0] focus:outline-none focus:ring-1 focus:ring-[#0063B0]"
              />

              <label
                htmlFor="marketing-opt-in"
                className="flex items-start gap-3 text-sm text-[#0A153C] cursor-pointer mt-4"
              >
                <input
                  id="marketing-opt-in"
                  type="checkbox"
                  checked={marketingOptIn}
                  onChange={(e) => setMarketingOptIn(e.target.checked)}
                  className="mt-0.5 w-4 h-4 flex-shrink-0 accent-[#002F5A]"
                />
                <span>{MARKETING_CHECKBOX_TEXT}</span>
              </label>

              <p className="text-xs text-[#667085] leading-[1.5] mt-3 pl-7">
                Email updates are optional. You can unsubscribe at any time.
              </p>

              <button
                type="submit"
                disabled={isLoading || !email}
                className="w-full h-12 rounded-lg bg-[#0A153C] text-white text-base font-semibold hover:bg-[#002F5A] transition-colors disabled:cursor-not-allowed disabled:opacity-70 mt-6"
              >
                {isLoading ? 'Loading...' : 'Continue'}
              </button>
            </form>

            <p className="text-xs text-[#667085] leading-[1.5] text-center mt-4">
              By continuing, you agree that TAB may process your email address to provide
              access to this tool. See our{' '}
              <a
                href={PRIVACY_POLICY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0063B0] underline hover:text-[#002F5A]"
              >
                Privacy Policy
              </a>
              .
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SignIn;
