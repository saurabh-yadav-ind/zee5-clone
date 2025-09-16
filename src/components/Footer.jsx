import React from 'react';
import { footerLinks } from '../data/content';

const Footer = () => {
  return (
    <footer className="bg-zee5-dark text-white mt-16">
      {/* App Download Section */}
      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-6 mb-4 md:mb-0">
            <span className="text-zee5-light-gray text-sm">Download App</span>
            <a 
              href="https://play.google.com/store/apps/details?id=com.zee5.app" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity bg-zee5-purple text-white px-4 py-2 rounded-md font-semibold"
            >
              <i className="fab fa-google-play mr-2"></i>
              Play Store
            </a>
            <a 
              href="https://apps.apple.com/in/app/zee5/id743907886" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hover:opacity-80 transition-opacity bg-zee5-purple text-white px-4 py-2 rounded-md font-semibold"
            >
              <i className="fab fa-apple mr-2"></i>
              App Store
            </a>
          </div>
          
          <div className="flex items-center space-x-6">
            <span className="text-zee5-light-gray text-sm">Contact Us</span>
            <a 
              href="https://www.facebook.com/ZEE5" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zee5-light-gray hover:text-white transition-colors"
            >
              <i className="fab fa-facebook text-2xl"></i>
            </a>
            <a 
              href="https://www.instagram.com/zee5/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zee5-light-gray hover:text-white transition-colors"
            >
              <i className="fab fa-instagram text-2xl"></i>
            </a>
            <a 
              href="https://twitter.com/ZEE5" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zee5-light-gray hover:text-white transition-colors"
            >
              <i className="fab fa-twitter text-2xl"></i>
            </a>
            <a 
              href="https://www.youtube.com/c/ZEE5" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-zee5-light-gray hover:text-white transition-colors"
            >
              <i className="fab fa-youtube text-2xl"></i>
            </a>
          </div>
        </div>
      </div>

      {/* Links Section */}
      <div className="px-4 py-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center space-x-4 text-sm">
            <a href="#" className="text-zee5-text hover:text-white transition-colors">
              About Us
            </a>
            <span className="text-zee5-text">|</span>
            <a href="#" className="text-zee5-text hover:text-white transition-colors">
              Help Center
            </a>
            <span className="text-zee5-text">|</span>
            <a href="#" className="text-zee5-text hover:text-white transition-colors">
              Privacy Policy
            </a>
            <span className="text-zee5-text">|</span>
            <a href="#" className="text-zee5-text hover:text-white transition-colors">
              Terms of Use
            </a>
          </div>
        </div>
      </div>

      {/* Footer Links Table */}
      <div className="px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category} className="space-y-2">
                <h3 className="text-white font-semibold text-sm mb-3">
                  {category}
                </h3>
                <ul className="space-y-1">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a 
                        href="#" 
                        className="text-zee5-light-gray text-xs hover:text-white transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="px-4 py-4 border-t border-zee5-gray">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-zee5-text text-xs">
            © 2024 ZEE Entertainment Enterprises Limited. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
