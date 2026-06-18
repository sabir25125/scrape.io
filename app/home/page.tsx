'use client';

import React, { useState } from 'react';

export default function HomePage() {
  // Email Finder State
  const [finderInput, setFinderInput] = useState({ firstName: '', lastName: '', domain: '' });
  const [finderResult, setFinderResult] = useState<any>(null);
  const [loadingFinder, setLoadingFinder] = useState(false);

  // Email Verifier State
  const [verifyEmail, setVerifyEmail] = useState('');
  const [verifierResult, setVerifierResult] = useState<any>(null);
  const [loadingVerifier, setLoadingVerifier] = useState(false);

  // Handle Email Finder Submission
  const handleFindEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingFinder(true);
    setFinderResult(null);

    try {
      // In production, fetch your own Next.js API route to protect your secret key:
      // const res = await fetch('/api/skrapp/find', { method: 'POST', body: JSON.stringify(finderInput) });
      
      // Mocking the successful Skrapp API response for demonstration
      setTimeout(() => {
        setFinderResult({
          email: `${finderInput.firstName.toLowerCase()}.${finderInput.lastName.toLowerCase()}@${finderInput.domain || 'company.com'}`,
          pattern: '{first}.{last}@{domain}',
          quality: { status: 'valid', status_message: 'Email address is valid and active.' }
        });
        setLoadingFinder(false);
      }, 1000);
    } catch (error) {
      console.error(error);
      setLoadingFinder(false);
    }
  };

  // Handle Email Verification Submission
  const handleVerifyEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingVerifier(true);
    setVerifierResult(null);

    try {
      // Mocking the successful Skrapp API response
      setTimeout(() => {
        setVerifierResult({
          email: verifyEmail,
          domain: verifyEmail.split('@')[1] || 'unknown.com',
          email_status: 'catch-all',
          message: "Email is reachable, but it's a catch-all address.",
          format: 'valid',
          mailbox_type: 'professional',
          mailbox_exchange: 'aspmx.l.google.com.'
        });
        setLoadingVerifier(false);
      }, 1000);
    } catch (error) {
      console.error(error);
      setLoadingVerifier(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6 sm:p-12">
      <div className="max-w-6xl mx-auto">
        
        {/* Header section */}
        <header className="mb-8 border-b border-gray-200 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-indigo-600">LeadGen Ops Dashboard</h1>
            <p className="text-gray-500 mt-1">Interface for Skrapp.io API integrations</p>
          </div>
          {/* Mock Account Credit Widget */}
          <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex gap-6">
            <div>
              <p className="text-xs text-gray-400 uppercase font-semibold">Total Quota</p>
              <p className="text-xl font-bold text-gray-700">10,000</p>
            </div>
            <div className="border-l border-gray-200 pl-6">
              <p className="text-xs text-gray-400 uppercase font-semibold">Credits Used</p>
              <p className="text-xl font-bold text-indigo-600">4,991</p>
            </div>
          </div>
        </header>

        {/* Main Workspace Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* Tool 1: Email Finder */}
          <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                🔍 Email Finder
              </h2>
              <p className="text-sm text-gray-500 mb-6">Discover professional email addresses using names and corporate domains.</p>
              
              <form onSubmit={handleFindEmail} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">First Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={finderInput.firstName}
                      onChange={(e) => setFinderInput({...finderInput, firstName: e.target.value})}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">Last Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="Doe" 
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      value={finderInput.lastName}
                      onChange={(e) => setFinderInput({...finderInput, lastName: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Company Domain</label>
                  <input 
                    type="text" 
                    required
                    placeholder="stripe.com" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={finderInput.domain}
                    onChange={(e) => setFinderInput({...finderInput, domain: e.target.value})}
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loadingFinder}
                  className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition disabled:opacity-50"
                >
                  {loadingFinder ? 'Searching Data Trails...' : 'Find Email Address'}
                </button>
              </form>
            </div>

            {/* Finder Result Display */}
            <div className="mt-6 pt-6 border-t border-gray-100 min-h-[140px] flex flex-col justify-center bg-gray-50 rounded-lg p-4">
              {finderResult ? (
                <div className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400">Result</span>
                    <span className="px-2 py-0.5 text-xs font-semibold rounded bg-green-100 text-green-800 uppercase">
                      {finderResult.quality.status}
                    </span>
                  </div>
                  <p className="text-lg font-bold text-gray-800 break-all">{finderResult.email}</p>
                  <p className="text-xs text-gray-500"><strong>Pattern:</strong> {finderResult.pattern}</p>
                  <p className="text-xs text-gray-600 bg-white p-2 rounded border border-gray-200 mt-1">{finderResult.quality.status_message}</p>
                </div>
              ) : (
                <p className="text-sm text-gray-400 text-center italic">Submit the form above to look up a lead.</p>
              )}
            </div>
          </section>

          {/* Tool 2: Email Verifier */}
          <section className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between">
            <div>
              <h2 className="text-xl font-semibold mb-2 flex items-center gap-2">
                🛡️ Email Verifier
              </h2>
              <p className="text-sm text-gray-500 mb-6">Clean your database lists by checking server deliverability configuration.</p>
              
              <form onSubmit={handleVerifyEmail} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 mb-1">Target Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="verify-me@targetcompany.com" 
                    className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    value={verifyEmail}
                    onChange={(e) => setVerifyEmail(e.target.value)}
                  />
                </div>
                <button 
                  type="submit" 
                  disabled={loadingVerifier}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition disabled:opacity-50"
                >
                  {loadingVerifier ? 'Pinging Mail Exchange Servers...' : 'Verify Status'}
                </button>
              </form>
            </div>

            {/* Verifier Result Display */}
            <div className="mt-6 pt-6 border-t border-gray-100 min-h-[140px] flex flex-col justify-center bg-gray-50 rounded-lg p-4">
              {verifierResult ? (
                <div className="grid grid-cols-2 gap-y-2 text-xs">
                  <div className="col-span-2 mb-1 flex justify-between items-center">
                    <span className="font-bold text-gray-700 break-all">{verifierResult.email}</span>
                    <span className="px-2 py-0.5 font-semibold rounded bg-amber-100 text-amber-800 uppercase text-[10px]">
                      {verifierResult.email_status}
                    </span>
                  </div>
                  <div className="col-span-2 text-gray-600 bg-white p-2 rounded border border-gray-200 mb-2">
                    {verifierResult.message}
                  </div>
                  <div><span className="text-gray-400">Format:</span> <strong className="text-gray-700 uppercase">{verifierResult.format}</strong></div>
                  <div><span className="text-gray-400">Mailbox Type:</span> <strong className="text-gray-700 uppercase">{verifierResult.mailbox_type}</strong></div>
                  <div className="col-span-2"><span className="text-gray-400">MX Server:</span> <code className="bg-gray-200 px-1 py-0.5 rounded text-[11px] text-gray-800">{verifierResult.mailbox_exchange}</code></div>
                </div>
              ) : (
                <p className="text-sm text-gray-400 text-center italic">Submit an email target to verify safety metrics.</p>
              )}
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}