import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <span>
          © {year} {PROFILE.name} · QA &amp; Software Testing Portfolio
        </span>
        <a href="#top" className="back-to-top">
          Back to top
          <ArrowUp size={14} />
        </a>
      </div>
    </footer>
  );
}
