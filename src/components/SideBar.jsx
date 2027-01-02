import sideBar from "../data/sideBar";

function SideBar({ open, active, onNavigate }) {
  const renderLinks = (links) =>
    links.map((link) => (
      <button
        key={link.title}
        className={`navigation_links${active === link.title ? " active" : ""}`}
        onClick={() => onNavigate(link)}
      >
        <link.logo className="link_logo" />
        <span className="link_title">{link.title}</span>
      </button>
    ));

  return (
    <aside className={`sideBar${open ? " open" : ""}`}>
      <div className="navbar">
        <p className="sideBar_title_general">General</p>
        <div className="navbar_general">{renderLinks(sideBar.general)}</div>

        <p>Tools</p>
        <div className="navbar_tools">{renderLinks(sideBar.tools)}</div>
      </div>
    </aside>
  );
}
export default SideBar;
