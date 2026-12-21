import { navigation } from '../data/portfolio';

interface HeaderProps {
  activeSection: string;
}

export default function Header({ activeSection }: HeaderProps) {
  return (
    <header className="header">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
        <div className="header-logo" />
        <nav className="flex gap-4 sm:gap-8">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={`#${item.id}`}
              aria-current={activeSection === item.label ? 'location' : undefined}
              className={`nav-btn ${activeSection === item.label ? 'nav-btn--active' : ''}`}
            >
              {item.label}
              <span className={`nav-underline ${activeSection === item.label ? 'nav-underline--active' : ''}`} />
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
