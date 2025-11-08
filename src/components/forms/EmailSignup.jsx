import React, { useState } from 'react';
import Button from '../common/Button';

const EmailSignup = ({ inline = false }) => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim()) {
      setError('Email is required');
      return;
    }

    if (!validateEmail(email)) {
      setError('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);

    try {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 800));
      console.log('Email signup:', email);
      setSuccess(true);
      setEmail('');
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="bg-success-bg border border-success text-success p-4 rounded-lg animate-fade-in" role="alert">
        <p className="font-medium">Successfully subscribed!</p>
        <p className="text-sm mt-1">Check your email for confirmation.</p>
      </div>
    );
  }

  if (inline) {
    return (
      <form onSubmit={handleSubmit} className="flex gap-2" noValidate>
        <div className="flex-1">
          <label htmlFor="email-inline" className="sr-only">
            Email address
          </label>
          <input
            type="email"
            id="email-inline"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
              error ? 'border-error' : 'border-gray-300'
            }`}
            aria-required="true"
            aria-invalid={!!error}
            aria-describedby={error ? 'email-inline-error' : undefined}
          />
          {error && (
            <p className="text-error text-sm mt-1" id="email-inline-error" role="alert">
              {error}
            </p>
          )}
        </div>
        <Button type="submit" variant="primary" disabled={isSubmitting}>
          {isSubmitting ? 'Subscribing...' : 'Subscribe'}
        </Button>
      </form>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
          Email address <span className="text-error" aria-label="required">*</span>
        </label>
        <input
          type="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary ${
            error ? 'border-error' : 'border-gray-300'
          }`}
          aria-required="true"
          aria-invalid={!!error}
          aria-describedby={error ? 'email-error' : undefined}
        />
        {error && (
          <p className="text-error text-sm mt-1" id="email-error" role="alert">
            {error}
          </p>
        )}
      </div>
      <Button type="submit" variant="primary" size="lg" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? 'Subscribing...' : 'Subscribe'}
      </Button>
      <p className="text-xs text-gray-500">
        We respect your privacy. Unsubscribe at any time.
      </p>
    </form>
  );
};

export default EmailSignup;
