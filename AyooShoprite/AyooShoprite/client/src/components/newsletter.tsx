import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { apiRequest } from '@/lib/queryClient';

export function Newsletter() {
  const [email, setEmail] = useState('');
  const [acceptedPolicy, setAcceptedPolicy] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const subscribeMutation = useMutation({
    mutationFn: async (data: { email: string }) => {
      return apiRequest('POST', '/api/newsletter/subscribe', data);
    },
    onSuccess: () => {
      toast({
        title: "Successfully subscribed!",
        description: "Thank you for subscribing to our newsletter. You'll receive our latest deals and updates.",
      });
      setEmail('');
      setAcceptedPolicy(false);
    },
    onError: (error: any) => {
      toast({
        title: "Subscription failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email.trim()) {
      toast({
        title: "Email required",
        description: "Please enter your email address.",
        variant: "destructive",
      });
      return;
    }

    if (!acceptedPolicy) {
      toast({
        title: "Privacy policy required",
        description: "Please accept the Privacy & Cookie Policy to continue.",
        variant: "destructive",
      });
      return;
    }

    subscribeMutation.mutate({ email });
  };

  return (
    <section className="bg-gray-100 py-12" data-testid="newsletter-section">
      <div className="container mx-auto max-w-7xl px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4" data-testid="newsletter-title">
            Stay Updated with Our Latest Deals
          </h2>
          <p className="text-gray-600 mb-8" data-testid="newsletter-description">
            Subscribe to our newsletter and never miss out on exclusive offers, new arrivals, and flash sales.
          </p>
          
          <div className="bg-white rounded-lg shadow-md p-6">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex flex-col md:flex-row gap-4">
                <Input
                  type="email"
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-ayoo-primary focus:border-transparent"
                  data-testid="input-newsletter-email"
                />
                <Button
                  type="submit"
                  disabled={subscribeMutation.isPending}
                  className="bg-ayoo-primary hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold whitespace-nowrap disabled:opacity-50"
                  data-testid="button-newsletter-subscribe"
                >
                  {subscribeMutation.isPending ? 'Subscribing...' : 'Subscribe Now'}
                </Button>
              </div>
              
              <div className="flex items-start space-x-2">
                <Checkbox
                  id="newsletter-privacy"
                  checked={acceptedPolicy}
                  onCheckedChange={(checked) => setAcceptedPolicy(checked === true)}
                  data-testid="checkbox-newsletter-privacy"
                />
                <Label htmlFor="newsletter-privacy" className="text-sm text-gray-600 cursor-pointer">
                  I accept the{' '}
                  <a href="#" className="text-ayoo-primary hover:underline" data-testid="link-privacy-policy">
                    Privacy & Cookie Policy
                  </a>
                </Label>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
