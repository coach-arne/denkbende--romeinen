import { ButtonLink } from '@/components/ui/Button';
import styles from './Breadcrumb.module.css';

export const Breadcrumb = ({ label }: { label: string }) => (
  <div className={styles.crumb}>
    <ButtonLink to="/" variant="ghost" className={styles.back}>
      ← Naar de kaart
    </ButtonLink>
    <span>{label}</span>
  </div>
);
