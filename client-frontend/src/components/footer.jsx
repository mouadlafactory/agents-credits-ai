import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">
              TrustPay AI
            </h3>
            <p className="text-gray-300 text-sm">
              Making technology accessible to everyone through smart financing
              solutions.
            </p>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Contact</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>Email: contact@trustpay.ai</li>
              <li>Phone: +212 500-000000</li>
              <li>Address: Casablanca, Morocco</li>
            </ul>
          </div>
          <div>
            <h3 className="text-white text-lg font-semibold mb-4">Legal</h3>
            <ul className="text-gray-300 text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-white">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-8">
          <p className="text-center text-gray-300 text-sm">
            © {new Date().getFullYear()} TrustPay AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
