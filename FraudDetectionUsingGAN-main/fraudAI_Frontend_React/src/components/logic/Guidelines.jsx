import React from "react";
import { Link } from "react-router-dom";

export default function Guidelines() {
  return (
    <div className="min-h-screen bg-[#0b1220] text-white px-6 py-10">
      <h1 className="text-3xl font-bold text-blue-400 mb-6">
        🛡️ Guidelines to Avoid UPI Fraud & Phishing
      </h1>

      <ul className="list-disc pl-6 space-y-3 text-white/80">
        <li>Never share your <span className="text-blue-300">UPI PIN</span> or OTP with anyone.</li>
        <li>Always verify the <span className="text-blue-300">receiver’s UPI ID</span> before sending money.</li>
        <li>Reject <span className="text-blue-300">collect requests</span> from unknown people.</li>
        <li>Don’t click on suspicious links or messages related to UPI or banks.</li>
        <li>Use official apps and avoid third-party payment apps from unknown sources.</li>
        <li>Keep your banking apps updated to the latest version.</li>
        <li>Report suspected fraud at <a href="https://cybercrime.gov.in" className="text-blue-400 underline">cybercrime.gov.in</a>.</li>
      </ul>

      <div className="mt-8">
        <Link
          to="/help"
          className="inline-block bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-md text-white"
        >
          ← Back to Help & Support
        </Link>
      </div>
    </div>
  );
}
