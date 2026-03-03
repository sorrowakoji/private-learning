'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Check } from 'lucide-react';
import { useAuth } from '@/lib/auth-context';

const plans = [
  {
    name: 'Starter',
    price: 29,
    description: 'Perfect for beginners',
    features: [
      'Access to 50+ courses',
      'Certificate of completion',
      'Community forum access',
      'Basic progress tracking',
      'Email support',
    ],
  },
  {
    name: 'Professional',
    price: 79,
    description: 'Most popular choice',
    popular: true,
    features: [
      'Access to 200+ courses',
      'Certificate of completion',
      'Priority community support',
      'Advanced progress tracking',
      'Downloadable resources',
      'Priority email support',
      'Monthly live sessions',
      'Personalized learning path',
    ],
  },
  {
    name: 'Enterprise',
    price: 199,
    description: 'For serious learners',
    features: [
      'Unlimited course access',
      'Certificate of completion',
      '1-on-1 mentoring sessions',
      'Advanced analytics',
      'All downloadable resources',
      '24/7 priority support',
      'Weekly live sessions',
      'Custom learning paths',
      'Job placement assistance',
    ],
  },
];

export default function PricingPage() {
  const { user } = useAuth();

  return (
    <main className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-card to-background">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-balance text-foreground mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-muted-foreground text-balance max-w-2xl mx-auto">
            Choose the plan that best fits your learning goals. All plans include a 7-day free trial.
          </p>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative bg-card border rounded-lg transition-all ${
                  plan.popular
                    ? 'border-primary shadow-lg scale-105 md:scale-100'
                    : 'border-border hover:border-primary/50'
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-primary-foreground px-4 py-1 rounded-bl-lg text-sm font-semibold">
                    Most Popular
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-foreground mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>

                  <div className="mb-6">
                    <span className="text-5xl font-bold text-foreground">${plan.price}</span>
                    <span className="text-muted-foreground ml-2">/month</span>
                  </div>

                  <Link href={user ? '/courses' : '/auth/signup'} className="w-full block">
                    <Button
                      className="w-full"
                      variant={plan.popular ? 'default' : 'outline'}
                    >
                      {user ? 'Get Started' : 'Start Free Trial'}
                    </Button>
                  </Link>

                  <div className="mt-8 space-y-4">
                    {plan.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-foreground text-sm">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-foreground mb-12 text-center">Frequently Asked Questions</h2>

          <div className="space-y-8">
            {[
              {
                q: 'Can I change my plan anytime?',
                a: 'Yes! You can upgrade or downgrade your plan at any time. Changes take effect at the start of your next billing cycle.',
              },
              {
                q: 'Is there a refund policy?',
                a: 'We offer a 30-day money-back guarantee if you\'re not satisfied with your subscription.',
              },
              {
                q: 'Do you offer yearly subscriptions?',
                a: 'Yes! Annual plans are available at a 20% discount compared to monthly billing.',
              },
              {
                q: 'What payment methods do you accept?',
                a: 'We accept all major credit cards, PayPal, and bank transfers for enterprise customers.',
              },
            ].map((faq, i) => (
              <div key={i}>
                <h3 className="text-lg font-semibold text-foreground mb-2">{faq.q}</h3>
                <p className="text-muted-foreground">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
