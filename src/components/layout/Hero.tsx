import styles from './Hero.module.css';
import { SceneArt } from './sceneArt';

export const Hero = () => (
  <section className={styles.hero}>
    <svg
      className={styles.scene}
      viewBox="0 0 800 300"
      preserveAspectRatio="xMidYMax slice"
      role="img"
      aria-label="Landschap uit de oudheid met de Akropolis, een Romeins aquaduct, de vulkaan Vesuvius en Pullus de kip met een legerhelm"
    >
      <SceneArt />
    </svg>
    <div className={styles.bub}>
      <h1>Op reis naar Athene en Rome</h1>
      Salve! Ik ben Pullus, de Romeinse kip. Reis met me mee naar de oude Grieken en de Romeinen. Lees de
      kaartjes, speel de quiz en verdien munten!
    </div>
  </section>
);
