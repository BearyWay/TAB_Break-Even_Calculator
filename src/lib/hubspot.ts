const SUBMISSION_ENDPOINT =
  'https://api.hsforms.com/submissions/v3/integration/submit/285855/59822490-c61b-4838-8b11-7ebdc2a67bd9';

const PROCESSING_NOTICE_TEXT =
  'TAB processes your email address to grant you access to this tool. See our privacy policy for details.';

const MARKETING_CHECKBOX_TEXT =
  'I agree that TAB may send me information deemed relevant to me and my business.';

// Session-level guard so re-renders, StrictMode remounts, and double form
// submissions cannot register the same contact twice.
let registrationSubmitted = false;

interface HubSpotField {
  name: string;
  value: string;
}

export function submitHubSpotRegistration(
  email: string,
  marketingOptIn: boolean
): void {
  if (registrationSubmitted || !email) return;
  registrationSubmitted = true;

  const fields: HubSpotField[] = [
    { name: 'email', value: email },
    { name: 'tab_tools_user', value: 'true' },
    { name: 'last_business_suite_tool_used', value: 'break_even_calculator' },
  ];

  if (marketingOptIn) {
    fields.push({
      name: 'linkedin_consent_checkbox_i_agree_that_tab_can_email_me_information_which_is_deemed_relevant_to_me_',
      value: 'true',
    });
  }

  const legalConsentOptions = {
    consent: {
      consentToProcess: {
        text: PROCESSING_NOTICE_TEXT,
        value: true,
      },
      communicationsConsent: marketingOptIn
        ? [
            {
              text: MARKETING_CHECKBOX_TEXT,
              value: true,
              subscriptionTypeId: 4465498,
            },
          ]
        : [],
    },
  };

  const payload = {
    submittedAt: Date.now().toString(),
    fields,
    legalConsentOptions,
  };

  fetch(SUBMISSION_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  }).catch(() => {
    // Registration must never block tool access; failures are silent and are
    // never logged with personal information or consent values.
  });
}
