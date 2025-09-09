import React, { useState } from 'react';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Turnstile } from './Turnstile';
import { cn } from '@/lib/utils';

interface FormData {
  name: string;
  email: string;
  message: string;
}

export const TurnstileDemo: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
  });
  const [turnstileToken, setTurnstileToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<string | null>(null);
  const [turnstileError, setTurnstileError] = useState(false);

  // Demo site key - you should replace this with your actual site key
  const DEMO_SITE_KEY = '1x00000000000000000000AA'; // This is Cloudflare's always-passes test key

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleTurnstileVerify = (token: string) => {
    setTurnstileToken(token);
    setTurnstileError(false);
    setSubmitResult(null);
    console.log('Turnstile verified with token:', token);
  };

  const handleTurnstileError = () => {
    setTurnstileError(true);
    setTurnstileToken(null);
    console.log('Turnstile verification failed');
  };

  const handleTurnstileExpire = () => {
    setTurnstileToken(null);
    setSubmitResult(null);
    console.log('Turnstile token expired');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!turnstileToken) {
      setSubmitResult('Please complete the Turnstile verification first.');
      return;
    }

    setIsSubmitting(true);
    setSubmitResult(null);

    try {
      // Simulate form submission
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // In a real application, you would send the form data and turnstile token to your backend
      console.log('Form submitted with data:', formData, 'and token:', turnstileToken);
      
      setSubmitResult('✅ Form submitted successfully! The Turnstile verification was completed.');
      
      // Reset form
      setFormData({ name: '', email: '', message: '' });
      setTurnstileToken(null);
    } catch (error) {
      setSubmitResult('❌ An error occurred while submitting the form.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormValid = formData.name && formData.email && formData.message && turnstileToken;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold">Cloudflare Turnstile Demo</h1>
        <p className="text-muted-foreground">
          This demo showcases how to integrate Cloudflare Turnstile with a React form.
        </p>
      </div>

      <div className="bg-blue-50 dark:bg-blue-950 border border-blue-200 dark:border-blue-800 rounded-lg p-4 space-y-2">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100">About This Demo</h3>
        <p className="text-sm text-blue-800 dark:text-blue-200">
          This demo uses Cloudflare's test site key that always passes verification. 
          In production, you'll need to:
        </p>
        <ul className="text-sm text-blue-800 dark:text-blue-200 list-disc list-inside space-y-1">
          <li>Get your own site key from the Cloudflare dashboard</li>
          <li>Set up backend verification of the Turnstile token</li>
          <li>Handle token expiration and errors appropriately</li>
        </ul>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Name *</Label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleInputChange}
              required
              className={cn(
                "w-full px-3 py-2 border rounded-md shadow-sm transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                "dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
              )}
              placeholder="Enter your full name"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              className={cn(
                "w-full px-3 py-2 border rounded-md shadow-sm transition-colors",
                "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                "dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
              )}
              placeholder="Enter your email address"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message">Message *</Label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              required
              rows={4}
              className={cn(
                "w-full px-3 py-2 border rounded-md shadow-sm transition-colors resize-vertical",
                "focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent",
                "dark:bg-gray-800 dark:border-gray-600 dark:text-gray-100"
              )}
              placeholder="Enter your message here..."
            />
          </div>
        </div>

        <div className="space-y-3">
          <Label>Human Verification *</Label>
          <div className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-900">
            <Turnstile
              siteKey={DEMO_SITE_KEY}
              onVerify={handleTurnstileVerify}
              onError={handleTurnstileError}
              onExpire={handleTurnstileExpire}
              theme="auto"
              size="normal"
            />
            {turnstileError && (
              <p className="text-sm text-red-600 dark:text-red-400 mt-2">
                Verification failed. Please try again.
              </p>
            )}
            {turnstileToken && (
              <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                ✅ Verification completed successfully!
              </p>
            )}
          </div>
        </div>

        <Button 
          type="submit" 
          disabled={!isFormValid || isSubmitting}
          className="w-full"
        >
          {isSubmitting ? 'Submitting...' : 'Submit Form'}
        </Button>

        {submitResult && (
          <div className={cn(
            "p-4 rounded-lg text-sm",
            submitResult.includes('✅') 
              ? "bg-green-50 text-green-800 border border-green-200 dark:bg-green-950 dark:text-green-200 dark:border-green-800"
              : "bg-red-50 text-red-800 border border-red-200 dark:bg-red-950 dark:text-red-200 dark:border-red-800"
          )}>
            {submitResult}
          </div>
        )}
      </form>

      <div className="space-y-4 text-sm text-muted-foreground">
        <h3 className="font-semibold text-foreground">Current State:</h3>
        <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4 space-y-2">
          <p>• Form fields filled: {formData.name && formData.email && formData.message ? '✅' : '❌'}</p>
          <p>• Turnstile verified: {turnstileToken ? '✅' : '❌'}</p>
          <p>• Form can be submitted: {isFormValid ? '✅' : '❌'}</p>
          {turnstileToken && (
            <p className="font-mono text-xs break-all">
              Token: {turnstileToken.substring(0, 20)}...
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default TurnstileDemo;
