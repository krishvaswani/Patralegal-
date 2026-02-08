import React from 'react';
import { CheckCircle } from 'lucide-react';

const ThankYou: React.FC = () => {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="max-w-md w-full bg-white shadow-xl border border-gray-100 rounded-sm p-10 text-center">
        
        {/* Icon */}
        <div className="flex justify-center mb-6">
          <CheckCircle className="h-14 w-14 text-gold-600" />
        </div>

        {/* Heading */}
        <h1 className="text-2xl font-serif font-bold text-navy-900 mb-3">
          Thank You
        </h1>

        {/* Message */}
        <p className="text-gray-600 text-sm leading-relaxed mb-6">
          Your consultation request has been successfully submitted.
          <br />
          A legal associate from <span className="font-medium">Patra Legal LLP</span> will contact you shortly.
        </p>

        {/* Divider */}
        <div className="w-16 h-[2px] bg-gold-500 mx-auto mb-6"></div>

        {/* CTA */}
        <a
          href="/"
          className="
            inline-flex items-center justify-center
            px-6 py-3
            text-sm font-semibold uppercase tracking-widest
            bg-gold-600 text-white
            hover:bg-gold-700 transition-colors
            rounded-sm
          "
        >
          Back to Home
        </a>

        {/* Disclaimer */}
        <p className="mt-6 text-[11px] text-gray-400">
          Disclaimer: Submission of this form does not create an attorney-client relationship.
        </p>
      </div>
    </main>
  );
};

export default ThankYou;
