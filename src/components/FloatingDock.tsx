import { ThemeSwitch } from "./ThemeSwitch";
import { socialLinks } from "./SocialLinks";
import styles from "./FloatingDock.module.css";

export function FloatingDock() {
  return (
    <nav aria-label="Social links and shortcuts" className={styles.dock}>
      {socialLinks.map(({ label, href, Icon, color }) => (
        <a key={href} href={href} aria-label={label} className={styles.link}
          target={href.startsWith("https:") ? "_blank" : undefined}
          rel="noopener noreferrer">
          <span className={styles[color]}><Icon size={23} aria-hidden="true" /></span>
        </a>
      ))}
      <ThemeSwitch dockClass={styles.link} />
    </nav>
  );
}
