export const SimpleStaggeredMenu = ({
  items = [],
  socialItems = [],
  displaySocials = true,
  locations = [],
  open = false,
  onClose
}) => {
  const close = () => onClose?.();

  const navigate = (it) => (e) => {
    if (it.link.startsWith('#')) {
      e.preventDefault();
      const targetId = it.link.substring(1);
      const targetElement = document.getElementById(targetId);

      if (targetElement) {
        close();
        // Smooth scroll to target after a short delay to allow menu to start closing
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    } else {
      close();
    }
  };

  return (
    <div className="sm-scope z-50 fixed top-0 left-0 w-screen h-screen overflow-hidden pointer-events-none">
      <div
        className="staggered-menu-wrapper relative w-full h-full"
        data-open={open || undefined}
      >
        {/* Menu Panel */}
        <aside
          id="staggered-menu-panel"
          className={`staggered-menu-panel absolute top-0 left-0 h-full w-full bg-background flex flex-col overflow-y-auto z-10 transition-transform duration-500 ease-in-out pointer-events-auto ${
            open ? 'translate-y-0' : 'translate-y-full'
          }`}
          aria-hidden={!open}
        >
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-12 px-6 pt-28 pb-10 md:px-16 md:pt-32">
            {/* Left: primary navigation */}
            <div className="flex flex-col justify-center">
              <p className="text-sm text-muted-foreground mb-6">Navigate</p>
              <ul className="list-none m-0 p-0 flex flex-col" role="list">
                {items && items.length ? (
                  items.map((it, idx) => (
                    <li
                      className="overflow-hidden leading-none"
                      key={it.label + idx}
                      style={{ transitionDelay: `${idx * 0.06}s` }}
                    >
                      <a
                        className={`relative inline-block text-foreground hover:text-primary text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight leading-[1.2] no-underline transition-all duration-300 ease-in-out ${
                          open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
                        }`}
                        href={it.link}
                        aria-label={it.ariaLabel}
                        onClick={navigate(it)}
                      >
                        {it.label}
                      </a>
                    </li>
                  ))
                ) : (
                  <li className="leading-none" aria-hidden="true">
                    <span className="text-foreground text-4xl font-normal">No items</span>
                  </li>
                )}
              </ul>
            </div>

            {/* Right: socials, then locations */}
            <div
              className={`flex flex-col justify-center gap-10 transition-all duration-500 ease-in-out ${
                open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${items.length * 0.06}s` }}
            >
              {displaySocials && socialItems && socialItems.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-3">Follow</p>
                  <div className="flex items-center gap-6 flex-wrap" aria-label="Social links">
                    {socialItems.map((s, i) => (
                      <a
                        key={s.label + i}
                        href={s.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="relative text-sm font-semibold text-foreground hover:text-primary no-underline transition-colors link-underline"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}

              {locations.length > 0 && (
                <div>
                  <p className="text-sm text-muted-foreground mb-4">Get in touch</p>
                  <div className="grid grid-cols-2 gap-8">
                    {locations.map((location) => (
                      <div key={location.city}>
                        <h3 className="font-semibold text-foreground text-lg">{location.city}</h3>
                        <p className="text-sm text-muted-foreground mt-2">
                          {(location.addressLines || []).map((line, i) => (
                            <span key={line}>
                              {i > 0 && <br />}
                              {line}
                            </span>
                          ))}
                        </p>
                        {location.phone && (
                          <p className="text-sm text-muted-foreground mt-3">{location.phone}</p>
                        )}
                        {location.email && (
                          <a
                            href={`mailto:${location.email}`}
                            className="relative inline-block text-sm font-medium text-muted-foreground hover:text-primary transition-colors link-underline mt-1"
                          >
                            E-mail
                          </a>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default SimpleStaggeredMenu;
