
import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowLeft } from 'lucide-react';

export default function TermsOfService() {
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
            <h1>Terms of Service</h1>
            <p className="text-gray-500">Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <h2>1. Acceptance of Terms</h2>
            <p>By accessing and using Workshop (the "Service"), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
            
            <h2>2. User Content</h2>
            <p>You are solely responsible for the content, including but not limited to text, images, and other materials that you create, upload, post, or display on the Service ("User Content"). You retain all ownership rights to your User Content. By submitting User Content, you grant Workshop a worldwide, non-exclusive, royalty-free license to use, reproduce, and display such User Content solely for the purpose of operating and providing the Service.</p>
            
            <h2>3. User Conduct</h2>
            <p>You agree not to use the Service to post or transmit any material which is threatening, defamatory, obscene, indecent, or otherwise unlawful. You agree not to misuse the Service or help anyone else to do so.</p>

            <h2>4. Intellectual Property</h2>
            <p>The Service and its original content (excluding User Content), features, and functionality are and will remain the exclusive property of Workshop and its licensors. The Service is protected by copyright, trademark, and other laws of both the United States and foreign countries.</p>
            
            <h2>5. Termination</h2>
            <p>We may terminate or suspend your access to our Service immediately, without prior notice or liability, for any reason whatsoever, including, without limitation, if you breach the Terms.</p>
            
            <h2>6. Limitation of Liability</h2>
            <p>In no event shall Workshop, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>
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
