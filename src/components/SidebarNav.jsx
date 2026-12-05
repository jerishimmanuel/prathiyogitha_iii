const NAV_ITEMS = [
  { id: "home", label: "HOME" },
  { id: "event", label: "EVENT", dataPage: "event" },
  { id: "about-us", label: "ABOUT US" },
  { id: "society-members", label: "SOCIETY MEMBERS" },
];

export default function SidebarNav({
  menuOpen,
  activePage,
  onOpenMenu,
  onCloseMenu,
  onSelectPage,
}) {
  return (
    <>
      <button
        id="menu-toggle"
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={menuOpen ? "true" : "false"}
        onClick={onOpenMenu}
      >
        <span />
        <span />
        <span />
      </button>

      <nav
        id="side-menu"
        className={menuOpen ? "active" : undefined}
        aria-label="Main navigation"
      >
        <button
          id="menu-close"
          className="menu-close"
          type="button"
          aria-label="Close menu"
          onClick={onCloseMenu}
        >
          ×
        </button>

        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className={`menu-link${activePage === item.id ? " active" : ""}`}
            data-page={item.dataPage}
            onClick={(event) => {
              event.preventDefault();
              onSelectPage(item.id);
            }}
          >
            <span className="menu-icon" />
            <span>{item.label}</span>
          </a>
        ))}
      </nav>

      <div
        id="menu-backdrop"
        className={menuOpen ? "active" : undefined}
        onClick={onCloseMenu}
      />
    </>
  );
}
