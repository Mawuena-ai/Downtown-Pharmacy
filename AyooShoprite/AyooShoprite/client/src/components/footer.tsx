import { FOOTER_LINKS, PAYMENT_METHODS } from '@/lib/constants';
import { Facebook, Twitter, Github } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-ayoo-secondary text-white" data-testid="main-footer">
      <div className="container mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Need Help Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-section-help">Need Help?</h3>
            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.needHelp.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-ayoo-primary transition-colors"
                    data-testid={`footer-link-help-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful Links Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-section-links">Useful Links</h3>
            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.usefulLinks.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-ayoo-primary transition-colors"
                    data-testid={`footer-link-useful-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* About Ayoo Shoprite Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-section-about">About Ayoo Shoprite</h3>
            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.aboutAyoo.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-ayoo-primary transition-colors"
                    data-testid={`footer-link-about-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Make Money Section */}
          <div>
            <h3 className="text-lg font-semibold mb-4" data-testid="footer-section-money">Make Money with Ayoo Shoprite</h3>
            <ul className="space-y-3 text-sm">
              {FOOTER_LINKS.makeMoney.map((link, index) => (
                <li key={index}>
                  <a 
                    href="#" 
                    className="hover:text-ayoo-primary transition-colors"
                    data-testid={`footer-link-money-${index}`}
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Payment Methods & Social Links */}
        <div className="border-t border-gray-600 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h4 className="text-sm font-semibold mb-2" data-testid="footer-payment-title">Payment Methods</h4>
              <div className="flex items-center space-x-4">
                {PAYMENT_METHODS.map((method, index) => (
                  <div key={index} className="bg-white rounded px-2 py-1">
                    <span className={`${method.color} font-bold text-xs`} data-testid={`payment-method-${index}`}>
                      {method.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <span className="text-sm">Follow Us:</span>
              <a 
                href="#" 
                className="text-white hover:text-ayoo-primary transition-colors"
                data-testid="social-facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-ayoo-primary transition-colors"
                data-testid="social-twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="text-white hover:text-ayoo-primary transition-colors"
                data-testid="social-github"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center pt-8 border-t border-gray-600 mt-8">
          <p className="text-sm text-gray-400" data-testid="footer-copyright">
            © 2024 Ayoo Shoprite. All rights reserved. | The Best Online Shopping Site in Ghana
          </p>
        </div>
      </div>
    </footer>
  );
}
