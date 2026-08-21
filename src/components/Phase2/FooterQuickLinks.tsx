import React from 'react';

const FooterQuickLinks = () => {
  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold text-surface-900">Quick Links</h3>
      <ul className="space-y-2">
        <li>
          <a href="/gallery" className="text-surface-600 hover:text-brand-600 transition-colors">Gallery & Achievements</a>
        </li>
        <li>
          <a href="/schedule#holiday-calendar" className="text-surface-600 hover:text-brand-600 transition-colors">Holiday Calendar</a>
        </li>
        <li>
          <a href="/contact" className="text-surface-600 hover:text-brand-600 transition-colors">Social Media & Contact</a>
        </li>
        <li>
          <a href="/student/fee-history" className="text-surface-600 hover:text-brand-600 transition-colors">Student Portals</a>
        </li>
      </ul>
    </div>
  );
};

export default FooterQuickLinks;
