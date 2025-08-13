
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <Link to={createPageUrl('Home')} className="flex items-center gap-3">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute w-5 h-5 bg-gray-300 rounded-md top-1 left-1"></div>
              <div className="absolute w-5 h-5 bg-black rounded-md bottom-1 right-1"></div>
            </div>
            <span className="text-xl font-bold text-gray-900">Workshop</span>
          </Link>
          <Link to={createPageUrl('Home')} className="text-sm font-medium text-gray-600 hover:text-black flex items-center gap-2">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-6 py-12 md:py-20">
        <div className="prose prose-lg lg:prose-xl max-w-none">
          <h1>Privacy Policy</h1>
          <p className="text-gray-500">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          
          <p>Welcome to Workshop. We are committed to protecting your personal information and your right to privacy. If you have any questions or concerns about our policy, or our practices with regards to your personal information, please contact us.</p>
          
          <h2>1. Information We Collect</h2>
          <p>We collect personal information that you voluntarily provide to us when you register on the Workshop, express an interest in obtaining information about us or our products and services, when you participate in activities on the Workshop or otherwise when you contact us.</p>
          <p>The personal information that we collect depends on the context of your interactions with us and the Workshop, the choices you make and the products and features you use. The personal information we collect may include the following: name, email address, and any content you create or upload.</p>
          
          <h2>2. How We Use Your Information</h2>
          <p>We use personal information collected via our Workshop for a variety of business purposes described below. We process your personal information for these purposes in reliance on our legitimate business interests, in order to enter into or perform a contract with you, with your consent, and/or for compliance with our legal obligations.</p>
          
          <h2>3. Sharing Your Information</h2>
          <p>We only share information with your consent, to comply with laws, to provide you with services, to protect your rights, or to fulfill business obligations. We do not sell your data to third parties.</p>
          
          <h2>4. Data Security</h2>
          <p>We have implemented appropriate technical and organizational security measures designed to protect the security of any personal information we process. However, despite our safeguards and efforts to secure your information, no electronic transmission over the Internet or information storage technology can be guaranteed to be 100% secure.</p>

          <h2>5. Changes to This Policy</h2>
          <p>We may update this privacy policy from time to time. The updated version will be indicated by an updated "Last updated" date and the updated version will be effective as soon as it is accessible.</p>
        </div>
      </main>

      <footer className="bg-white border-t">
        <div className="max-w-5xl mx-auto px-6 py-8 text-center text-gray-500">
            &copy; {new Date().getFullYear()} Workshop. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
