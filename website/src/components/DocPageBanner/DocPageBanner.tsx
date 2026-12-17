import {useDoc} from '@docusaurus/plugin-content-docs/client';
import styles from './index.module.css';

type BannerItem = {label: string; value: string};

export default function DocPageBanner(): JSX.Element | null {
  const {frontMatter} = useDoc();
  const fields = frontMatter as Record<string, unknown>;

  const read = (key: string): string | undefined => {
    const value = fields[key];
    return typeof value === 'string' && value.trim() !== ''
      ? value.trim()
      : undefined;
  };

  const items: BannerItem[] = [
    {label: 'Audience', value: read('audience')},
    {label: 'Scope', value: read('scope')},
    {label: 'Outcome', value: read('outcome')},
  ].filter((item): item is BannerItem => item.value !== undefined);

  if (items.length === 0) {
    return null;
  }

  return (
    <aside className={styles.banner} aria-label="Page guide">
      <p className={styles.label}>Page guide</p>
      <ul className={styles.list}>
        {items.map((item) => (
          <li key={item.label} className={styles.item}>
            <span className={styles.key}>{item.label}</span>
            <span className={styles.value}>{item.value}</span>
          </li>
        ))}
      </ul>
    </aside>
  );
}