import "./galaxyBackground.css";

const GalaxyBackground = () => (
  <div className="galaxy-scene" aria-hidden="true">
    <div className="galaxy-stars" />
    <div className="galaxy-band" />
    <div className="galaxy-core" />
    <div className="galaxy-color-overlay galaxy-color-overlay--orange" />
    <div className="galaxy-color-overlay galaxy-color-overlay--blue" />
  </div>
);

export default GalaxyBackground;
