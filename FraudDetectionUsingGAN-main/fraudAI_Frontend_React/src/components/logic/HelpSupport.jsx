import React, { useMemo, useState } from 'react';
import Header from './Header';
import SidebarContent from './SidebarContent';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { db } from './firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

const faqs = [
  {
    q: 'How do I report a suspicious UPI transaction?',
    a: 'Go to the Report an Issue section below, choose "Fraudulent Transaction", and provide the transaction ID with details. For immediate risk, contact your bank and report on the National Cyber Crime Portal.'
  },
  {
    q: 'What should I do if my account was flagged as fraudulent?',
    a: 'Submit a ticket via Report an Issue with proof of legitimate transactions. Our team will review and respond within support hours.'
  },
  {
    q: 'How does the AI detect fraud or phishing?',
    a: 'Our models evaluate behavioral patterns, device signals, anomalies, and known fraud indicators. High-risk patterns trigger additional verification and alerts.'
  },
  {
    q: 'Is my data safe?',
    a: 'Yes. We use encryption in transit and at rest. Sensitive credentials like UPI PINs are never collected or stored.'
  },
  {
    q: 'How do I reset my password or recover access?',
    a: 'Use the account recovery flow from the sign-in screen. If you are locked out, open a Report with "Login Issue" and provide your registered email.'
  }
];

function FAQItem({ item }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-white/10 rounded-lg mb-3 overflow-hidden">
      <button className="w-full text-left px-4 py-3 bg-white/5 hover:bg-white/10 transition" onClick={() => setOpen(!open)}>
        <span className="font-medium">{item.q}</span>
      </button>
      {open && (
        <div className="px-4 py-3 text-sm text-white/80 bg-white/5 border-t border-white/10">
          {item.a}
        </div>
      )}
    </div>
  );
}

export default function HelpSupport() {
  const [issueType, setIssueType] = useState('Fraud');
  const [issueTitle, setIssueTitle] = useState('');
  const [issueDetails, setIssueDetails] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [screenshotUrl, setScreenshotUrl] = useState('');
  const [submittingIssue, setSubmittingIssue] = useState(false);

  const [rating, setRating] = useState(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [submittingFeedback, setSubmittingFeedback] = useState(false);

  const disabledIssue = useMemo(() => !issueTitle || !issueDetails, [issueTitle, issueDetails]);
  const disabledFeedback = useMemo(() => rating === 0 && !feedbackText, [rating, feedbackText]);

  async function submitIssue(e) {
    e.preventDefault();
    if (disabledIssue) return;
    setSubmittingIssue(true);
    try {
      await addDoc(collection(db, 'support_issues'), {
        issueType,
        issueTitle,
        issueDetails,
        transactionId: transactionId || null,
        screenshotUrl: screenshotUrl || null,
        createdAt: serverTimestamp(),
      });
      setIssueTitle('');
      setIssueDetails('');
      setTransactionId('');
      setScreenshotUrl('');
      alert('Issue submitted. Our team will contact you shortly.');
    } catch (err) {
      console.error(err);
      alert('Failed to submit issue. Please try again.');
    } finally {
      setSubmittingIssue(false);
    }
  }

  async function submitFeedback(e) {
    e.preventDefault();
    if (disabledFeedback) return;
    setSubmittingFeedback(true);
    try {
      await addDoc(collection(db, 'support_feedback'), {
        rating: rating || null,
        feedbackText: feedbackText || null,
        createdAt: serverTimestamp(),
      });
      setRating(0);
      setFeedbackText('');
      alert('Thank you for your feedback!');
    } catch (err) {
      console.error(err);
      alert('Failed to submit feedback. Please try again.');
    } finally {
      setSubmittingFeedback(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">
      <div className="flex">
        <aside className="hidden md:block w-72 h-screen sticky top-0 bg-[#0f172a] border-r border-white/10">
          <SidebarContent />
        </aside>
        <main className="flex-1">
          <Header />
          <div className="max-w-5xl mx-auto px-6 py-8 space-y-8">
            <div className="mb-4">
              <h1 className="text-2xl font-bold">Help & Support</h1>
              <p className="text-white/70">Find answers, report issues, and get assistance.</p>
            </div>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Quick Help / FAQ</CardTitle>
                <CardDescription>Click a question to reveal the answer.</CardDescription>
              </CardHeader>
              <CardContent>
                {faqs.map((item, i) => (
                  <FAQItem key={i} item={item} />
                ))}
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Report an Issue / Raise a Complaint</CardTitle>
                <CardDescription>Report fraud, phishing, login issues, or other problems.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitIssue} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-1 text-sm">Issue Type</label>
                      <Select value={issueType} onValueChange={setIssueType}>
                        <SelectTrigger className="bg-transparent ">
                          <SelectValue placeholder="Select issue type" />
                        </SelectTrigger>
                        <SelectContent
                        className="bg-gray-800 text-gray-100 border border-gray-700 rounded-md shadow-lg z-[100]"
                        position="popper"
                        sideOffset={4}
                        >
                          <SelectItem value="Fraud">Fraud</SelectItem>
                          <SelectItem value="Phishing">Phishing</SelectItem>
                          <SelectItem value="Login Issue">Login Issue</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <label className="block mb-1 text-sm">Transaction ID (optional)</label>
                      <Input value={transactionId} onChange={e => setTransactionId(e.target.value)} placeholder="e.g., UPI12345..." />
                    </div>
                  </div>

                  <div>
                    <label className="block mb-1 text-sm">Title</label>
                    <Input value={issueTitle} onChange={e => setIssueTitle(e.target.value)} placeholder="Brief summary" />
                  </div>

                  <div>
                    <label className="block mb-1 text-sm">Details</label>
                    <textarea className="w-full rounded-md border border-input bg-transparent p-3 text-sm min-h-[120px]" value={issueDetails} onChange={e => setIssueDetails(e.target.value)} placeholder="Describe what happened, when, amounts, and any links or messages received." />
                  </div>

                  <div>
                    <label className="block mb-1 text-sm">Screenshot URL (optional)</label>
                    <Input value={screenshotUrl} onChange={e => setScreenshotUrl(e.target.value)} placeholder="Paste image link (placeholder for upload)" />
                  </div>

                  <div className="flex gap-3">
                    <Button type="submit" disabled={submittingIssue || disabledIssue}>
                      {submittingIssue ? 'Submitting...' : 'Report a Fraudulent Transaction'}
                    </Button>
                    <Button type="button" variant="secondary" onClick={() => setIssueType('Phishing')}>
                      Report a Phishing Link or Message
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">User Support Channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-white/80">
                <div>📧 Email: support@safepayai.in</div>
                <div>☎️ Helpline (simulated): 1800-000-1234</div>
                <div>💬 Live Chat: Coming soon</div>
                <div>⏱️ Support hours: Mon–Sat, 9 AM – 6 PM</div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Guides & Tutorials</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-white/80">
                <ul className="list-disc pl-5 space-y-1">
                  <li>How to identify phishing messages</li>
                  <li>Steps to secure your UPI account</li>
                  <li>Understanding AI-based fraud detection</li>
                  <li>Safe digital payments (infographics/videos coming soon)</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Feedback & Suggestions</CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={submitFeedback} className="space-y-4">
                  <div>
                    <label className="block mb-1 text-sm">Rate your experience</label>
                    <div className="flex gap-2">
                      {[1,2,3,4,5].map(n => (
                        <button key={n} type="button" className={`h-9 w-9 rounded-full border ${rating >= n ? 'bg-yellow-400 text-black' : 'bg-transparent'}`} onClick={() => setRating(n)}>
                          {n}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block mb-1 text-sm">Your suggestions</label>
                    <textarea className="w-full rounded-md border border-input bg-transparent p-3 text-sm min-h-[100px]" value={feedbackText} onChange={e => setFeedbackText(e.target.value)} placeholder="Tell us what to improve" />
                  </div>
                  <Button type="submit" disabled={submittingFeedback || disabledFeedback}>
                    {submittingFeedback ? 'Submitting...' : 'Submit Feedback'}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Legal & Privacy</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-white/80">
                <p>We prioritize user privacy with anonymization and encryption. We do not store sensitive UPI PINs or personal financial data.</p>
                <div className="flex flex-wrap gap-3 text-blue-300">
                  <a href="#" onClick={(e)=>e.preventDefault()}>Privacy Policy</a>
                  <a href="#" onClick={(e)=>e.preventDefault()}>Terms of Use</a>
                  <a href="#" onClick={(e)=>e.preventDefault()}>Security Practices</a>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10">
              <CardHeader>
                <CardTitle className="text-lg">Emergency Contacts / External Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-white/80">
                <div>
                  National Cyber Crime Reporting Portal: <a className="text-blue-300 underline" href="https://cybercrime.gov.in" target="_blank" rel="noreferrer">cybercrime.gov.in</a>
                </div>
                <div>
                  NPCI Helpdesk: <a className="text-blue-300 underline" href="https://www.npci.org.in/" target="_blank" rel="noreferrer">npci.org.in</a>
                </div>
                <div>
                  RBI Customer Support: <a className="text-blue-300 underline" href="https://rbi.org.in" target="_blank" rel="noreferrer">rbi.org.in</a>
                </div>
              </CardContent>
            </Card>

          </div>
        </main>
      </div>
    </div>
  );
}


