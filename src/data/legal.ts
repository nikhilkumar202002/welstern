/**
 * LEGAL COPY: Privacy Policy and Terms & Conditions.
 *
 * Written as a general, plain-language draft for a private dental clinic.
 * It is NOT legal advice. Before launch, the clinic should have it reviewed by
 * a qualified lawyer for its jurisdiction, and fill in the registered company
 * name, address and governing law where marked in the text.
 */

export type LegalBlock = string | { list: string[] }
export type LegalSection = { id: string; heading: string; body: LegalBlock[] }
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] }

export const LEGAL_UPDATED = '7 December 2026'

export const privacyPolicy: LegalDoc = {
  title: 'Privacy Policy',
  updated: LEGAL_UPDATED,
  intro:
    'Your privacy matters to us as much as your smile. This policy explains what personal information Weltstern Dental collects, why we collect it, how we look after it and the choices you have.',
  sections: [
    {
      id: 'who-we-are',
      heading: 'Who we are',
      body: [
        'Weltstern Dental ("we", "us", "our") is the dental division of the Weltstern group. We are responsible for the personal information you share with us through this website, by phone, by email or at the clinic.',
        'If you have any questions about this policy or how we handle your information, please get in touch using the details on our Contact page.',
      ],
    },
    {
      id: 'information-we-collect',
      heading: 'Information we collect',
      body: [
        'We only collect information that we need to respond to you and to provide safe, appropriate dental care. Depending on how you interact with us, this may include:',
        {
          list: [
            'Contact details: your name, phone number, email address and postal address.',
            'Appointment details: the treatment you are interested in, your preferred dates and times, and any message you send us.',
            'Health information: your medical and dental history, medications, allergies, examination notes, X-rays, scans, photographs and treatment records.',
            'Payment details: information needed to process fees, insurance or payment plans. Card details are handled by our payment provider and are not stored on this website.',
            'Website information: basic technical data such as your browser type, device and the pages you visit, collected to keep the website secure and working well.',
          ],
        },
      ],
    },
    {
      id: 'how-we-use-it',
      heading: 'How we use your information',
      body: [
        'We use your information to:',
        {
          list: [
            'respond to enquiries and consultation requests;',
            'arrange, confirm and remind you about appointments;',
            'assess your oral health and plan, provide and follow up on treatment;',
            'keep accurate clinical records, as required of all dental professionals;',
            'process payments and, with your agreement, insurance claims;',
            'improve our services and the experience of our patients;',
            'meet our legal, regulatory and professional obligations.',
          ],
        },
        'We will only send you news or offers if you have asked to receive them, and you can opt out at any time.',
      ],
    },
    {
      id: 'legal-basis',
      heading: 'Our legal basis',
      body: [
        'We process your information because it is necessary to provide the care you have asked for, to meet our legal and professional obligations, for our legitimate interest in running a safe and effective clinic, or because you have given us your consent. Where we rely on consent, you can withdraw it at any time.',
      ],
    },
    {
      id: 'health-information',
      heading: 'Your health information',
      body: [
        'Health information is particularly sensitive, and we treat it with the greatest care. It is used only for your dental care and related administration, is accessed only by members of our team who need it, and is never used for marketing.',
        'Please do not include detailed medical information in the website consultation form. We will ask for your full history in person, where it can be recorded securely.',
      ],
    },
    {
      id: 'sharing',
      heading: 'Who we share it with',
      body: [
        'We never sell your personal information. We share it only when necessary, and only with:',
        {
          list: [
            'dental laboratories and specialists involved in your treatment;',
            'your doctor or other healthcare professionals, where this is needed for your care;',
            'insurers or payment providers, when you ask us to;',
            'trusted service providers who support our clinic, such as IT, booking and secure storage providers, under strict confidentiality terms;',
            'authorities or regulators, where the law requires us to.',
          ],
        },
      ],
    },
    {
      id: 'international-transfers',
      heading: 'International transfers',
      body: [
        'Some of our service providers may store or process information in other countries. Where this happens, we take steps to ensure your information receives an equivalent level of protection, for example through appropriate contractual safeguards.',
      ],
    },
    {
      id: 'retention',
      heading: 'How long we keep it',
      body: [
        'We keep enquiry information only for as long as needed to respond to you. Clinical records are kept for the period required by the professional and legal rules that apply to dental practices, after which they are securely deleted or destroyed.',
      ],
    },
    {
      id: 'security',
      heading: 'Keeping your information safe',
      body: [
        'We use appropriate technical and organisational measures to protect your information, including secure systems, access controls and staff confidentiality obligations. No method of transmission over the internet is completely secure, but we work continuously to protect the information you trust us with.',
      ],
    },
    {
      id: 'your-rights',
      heading: 'Your rights',
      body: [
        'Depending on where you live, you may have the right to:',
        {
          list: [
            'ask for a copy of the information we hold about you;',
            'ask us to correct information that is inaccurate or incomplete;',
            'ask us to delete your information, where we are not required to keep it;',
            'ask us to limit or object to certain uses of your information;',
            'ask for your information to be transferred to another provider;',
            'withdraw your consent at any time, where we rely on it.',
          ],
        },
        'To make a request, please contact us. We may need to confirm your identity first. If you are unhappy with how we have handled your information, you also have the right to complain to your local data protection authority.',
      ],
    },
    {
      id: 'cookies',
      heading: 'Cookies and third-party content',
      body: [
        'This website uses only the cookies and similar technologies needed for it to work properly. We do not use advertising cookies. If we introduce analytics or other optional cookies in future, we will ask for your consent first and update this policy.',
        'Some images on this website are loaded from third-party image services. When your browser loads them, those services may receive basic technical information such as your IP address.',
      ],
    },
    {
      id: 'children',
      heading: 'Children',
      body: [
        'We welcome younger patients. Appointments and information for children are arranged with, and shared with, a parent or legal guardian.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to this policy',
      body: [
        'We may update this policy from time to time. The latest version will always be available on this page, with the date it was last updated shown at the top.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      body: [
        'If you have any questions about this policy, or would like to exercise any of your rights, please contact us using the details on our Contact page. We will respond as promptly as we can.',
      ],
    },
  ],
}

export const termsAndConditions: LegalDoc = {
  title: 'Terms & Conditions',
  updated: LEGAL_UPDATED,
  intro:
    'These terms explain how you may use the Weltstern Dental website and how consultation requests and appointments work. Please read them carefully. By using this website, you agree to them.',
  sections: [
    {
      id: 'about',
      heading: 'About these terms',
      body: [
        'This website is operated by Weltstern Dental, the dental division of the Weltstern group ("we", "us", "our"). These terms apply to your use of the website. Your dental treatment itself is also covered by the consent forms and treatment plans you agree with your dentist at the clinic.',
      ],
    },
    {
      id: 'website-use',
      heading: 'Using this website',
      body: [
        'You may use this website for personal, non-commercial purposes. You agree not to:',
        {
          list: [
            'use the website in any way that is unlawful or harmful;',
            'attempt to gain unauthorised access to the website or its systems;',
            'submit false information or requests on behalf of another person without their permission;',
            'copy or reuse our content other than as allowed in these terms.',
          ],
        },
      ],
    },
    {
      id: 'not-medical-advice',
      heading: 'Information, not medical advice',
      body: [
        'The information on this website is general and is provided to help you learn about our services. It is not a diagnosis and is not a substitute for an examination and personal advice from a qualified dentist. Suitable treatment can only be recommended after a clinical assessment.',
        'If you have a dental emergency, severe pain, swelling or bleeding, please contact the clinic directly or seek urgent medical care.',
      ],
    },
    {
      id: 'appointments',
      heading: 'Consultation requests and appointments',
      body: [
        'Submitting a request through this website does not confirm an appointment. A member of our team will contact you to arrange a suitable time, and your appointment is confirmed only once we have confirmed it with you directly.',
        'Please arrive a few minutes early for your appointment and let us know about any changes to your health or medication.',
      ],
    },
    {
      id: 'cancellations',
      heading: 'Cancellations and missed appointments',
      body: [
        'If you need to cancel or rearrange, please let us know as early as possible so that we can offer the time to another patient. Any cancellation or missed-appointment policy will be explained to you when you book.',
      ],
    },
    {
      id: 'fees',
      heading: 'Fees and payment',
      body: [
        'Any prices shown on this website are a general guide only. Your dentist will explain the recommended treatment, alternatives and the associated costs before any treatment begins, and you will receive a written estimate where appropriate. Treatment plans can change if new clinical information arises, and we will always discuss this with you first.',
      ],
    },
    {
      id: 'outcomes',
      heading: 'Treatment outcomes',
      body: [
        'Every patient is different. While we take great care in planning and delivering treatment, results vary from person to person and cannot be guaranteed. Images on this website are for illustration only, and any patient images are shared with that patient’s explicit consent.',
      ],
    },
    {
      id: 'intellectual-property',
      heading: 'Intellectual property',
      body: [
        'The content, design, text, logos and images on this website belong to Weltstern or are used with permission. You may view and print pages for personal use, but you may not copy, reproduce or distribute them without our written permission.',
      ],
    },
    {
      id: 'third-party-links',
      heading: 'Links to other websites',
      body: [
        'This website may contain links to other websites. We provide them for convenience only, have no control over their content and are not responsible for them.',
      ],
    },
    {
      id: 'liability',
      heading: 'Limitation of liability',
      body: [
        'We work to keep this website accurate and available, but we do not guarantee that it will always be complete, up to date or free of interruption. To the extent permitted by law, we are not liable for any loss arising from your use of, or reliance on, the website.',
        'Nothing in these terms limits any liability that cannot be limited by law, or affects your statutory rights.',
      ],
    },
    {
      id: 'privacy',
      heading: 'Your privacy',
      body: [
        'We handle any personal information you share with us in line with our Privacy Policy, which explains what we collect, why and how we protect it.',
      ],
    },
    {
      id: 'changes',
      heading: 'Changes to these terms',
      body: [
        'We may update these terms from time to time. The latest version will always be available on this page, with the date it was last updated shown at the top.',
      ],
    },
    {
      id: 'governing-law',
      heading: 'Governing law',
      body: [
        'These terms are governed by the laws of the country in which Weltstern Dental is registered, and any disputes will be subject to the courts of that country.',
      ],
    },
    {
      id: 'contact',
      heading: 'Contact us',
      body: [
        'If you have any questions about these terms, please contact us using the details on our Contact page.',
      ],
    },
  ],
}
