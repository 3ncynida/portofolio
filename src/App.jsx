import "./App.css";
import { animate, stagger, splitText, createAnimatable, utils } from "animejs";
import { useEffect, useState, useRef } from "react";

function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [navbarStyle, setNavbarStyle] = useState({});

  const navLinks = ["home", "gallery", "about", "contact"];
  const mobileMenuRef = useRef(null);
  const mobileMenuBtnRef = useRef(null);
  const toggleRef = useRef(null);

  const colors = [];

splitText('h1', {
  words: false,
  lines: false,
  chars: true
})
/* Registering a callback to the split */
.addEffect(split => {
  split.chars.forEach(($el, i) => {
    $el.addEventListener('pointerenter', () => {
      animate($el, {
  // Property keyframes
  y: [
    { to: '-2.75rem', ease: 'outExpo', duration: 600 },
    { to: 0, ease: 'outBounce', duration: 800, delay: 100 }
  ],
  // Property specific parameters
  rotate: {
    from: '-1turn',
    delay: 0
  },
  delay: stagger(50),
  ease: 'inOutCirc',
  loopDelay: 1000,
  loop: false
      })
    });
  });
  return () => {
    /* Called between each split */
    split.chars.forEach((w, i) => colors[i] = utils.get(w, 'color'));
  }
});

  // Theme toggle handler
  const handleThemeToggle = (e) => {
    setIsDarkMode(e.target.checked);
  };

  // Mobile menu handler
  const handleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  // Close mobile menu
  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  // Handle link click
  const handleLinkClick = (linkName) => {
    setActiveLink(linkName);
    closeMobileMenu();
  };

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setNavbarStyle({
          padding: "0",
          boxShadow: isDarkMode
            ? "0 8px 30px rgba(255, 255, 255, 0.05)"
            : "0 8px 30px rgba(0, 0, 0, 0.1)",
        });
      } else {
        setNavbarStyle({
          padding: "0",
          boxShadow: isDarkMode
            ? "0 4px 30px rgba(255, 255, 255, 0.03)"
            : "0 4px 30px rgba(0, 0, 0, 0.05)",
        });
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Initialize scroll effect
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [isDarkMode]);

  // Update body class when dark mode changes
  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add("dark-polka");
    } else {
      document.body.classList.remove("dark-polka");
    }
  }, [isDarkMode]);

  // Update mobile menu icon
  useEffect(() => {
    const icon = mobileMenuBtnRef.current?.querySelector("i");
    if (icon) {
      if (isMobileMenuOpen) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    }
  }, [isMobileMenuOpen]);

  return (
    <div className={`polka ${isDarkMode ? "dark-polka" : ""}`}>
      {/* NAVBAR */}
      <nav className="navbar modern-navbar" style={navbarStyle}>
        <div className="nav-container">
          {/* LOGO */}
          <div className="logo-container">
            <div className="logo-icon">
              <i className="fas fa-cloud-rain"></i>
            </div>
            <div className="logo-text">
              <span className="logo-main">Portofolio</span>
              <span className="logo-sub">Tirto</span>
            </div>
          </div>

          {/* LINKS */}
          <ul className="nav-links">
            {navLinks.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  className={`nav-link ${activeLink === link ? "active" : ""}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link);
                  }}
                >
                  <i
                    className={`fas fa-${
                      link === "home"
                        ? "home"
                        : link === "gallery"
                          ? "images"
                          : link === "about"
                            ? "user-circle"
                            : "envelope"
                    }`}
                  ></i>
                  <span>{link.charAt(0).toUpperCase() + link.slice(1)}</span>
                  <div className="link-underline"></div>
                </a>
              </li>
            ))}
          </ul>

          {/* RIGHT TOOLS */}
          <div className="nav-controls">

            <div className="avatar">
              <i className="fas fa-user"></i>
            </div>

            <div className="user-menu">
              <span>Account</span>
              <i className="fas fa-chevron-down"></i>
            </div>

            <div className="toggle-wrap">
              <input
                type="checkbox"
                id="toggle"
                className="offscreen"
                ref={toggleRef}
                checked={isDarkMode}
                onChange={handleThemeToggle}
              />
              <label htmlFor="toggle" className="modern-switch">
                <div className="toggle-icon sun">
                  <i className="fas fa-sun"></i>
                </div>
                <div className="toggle-icon moon">
                  <i className="fas fa-moon"></i>
                </div>
                <div className="toggle-ball"></div>
              </label>
            </div>

            <button
              className="mobile-menu-btn"
              ref={mobileMenuBtnRef}
              onClick={handleMobileMenu}
            >
              <i className="fas fa-bars"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`mobile-menu ${isMobileMenuOpen ? "active" : ""}`}
        ref={mobileMenuRef}
      >
        <ul className="mobile-nav-links">
          {navLinks.map((link) => (
            <li key={`mobile-${link}`}>
              <a
                href="#"
                className={`mobile-nav-link ${
                  activeLink === link ? "active" : ""
                }`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link);
                }}
              >
                <i
                  className={`fas fa-${
                    link === "home"
                      ? "home"
                      : link === "gallery"
                        ? "images"
                        : link === "about"
                          ? "user-circle"
                          : "envelope"
                  }`}
                ></i>
                <span>{link.charAt(0).toUpperCase() + link.slice(1)}</span>
              </a>
            </li>
          ))}
          <li>
            <a
              href="#"
              className="mobile-nav-link"
              onClick={(e) => {
                e.preventDefault();
                closeMobileMenu();
              }}
            >
              <i className="fas fa-user"></i>
              <span>Account</span>
            </a>
          </li>
        </ul>
      </div>

      {/* CONTENT */}
      <main className="content">
        <div className="intro-wrap">
          <figure className="hover-img">
            <img src="1.png" alt="Raining Studio" />
            <figcaption>
              <h3>Raining Studio</h3>
              <p>Modern design & creative solutions</p>
            </figcaption>
          </figure>

          <section className="introduction">
            <h1 className="gerak">
              hi, Nama Saya <span>Tirto Rahardi</span>
            </h1>
          </section>
        </div>

        <section className="demo-content">
          <h2>Modern Navigation Design</h2>
          <p>This enhanced navbar features:</p>
          <ul>
            <li>Improved typography with custom fonts</li>
            <li>Interactive hover effects with animated underlines</li>
            <li>Responsive design with mobile menu</li>
            <li>Enhanced theme toggle with icons</li>
            <li>User profile section</li>
            <li>Smooth transitions and animations</li>
          </ul>
          <div className="spacer"></div>
        </section>
      </main>
    </div>
  );
}

export default App;
