import Link from '@docusaurus/Link';
import styles from './index.module.css';

export type ReaderPath = {
  title: string;
  description: string;
  steps: string[];
  link: string;
  label: string;
};

const paths: ReaderPath[] = [
  {
    title: 'Evaluating the platform',
    description:
      'Understand the architecture, trust boundaries, and threat model before you deploy.',
    steps: [
      'Read the architecture and data flows',
      'Review the threat model',
      'Map your environment and compliance scope',
    ],
    link: '/docs/architecture/data-flows/',
    label: 'Read the architecture',
  },
  {
    title: 'Operating the distribution',
    description:
      'Deploy and run the stack in your environment, including disconnected and FIPS setups.',
    steps: [
      'Run the local demo',
      'Plan the air-gap bundle',
      'Review the FIPS deployment guide',
    ],
    link: '/docs/operations/air-gap-deployment/',
    label: 'Open the air-gap runbook',
  },
  {
    title: 'Preparing evidence',
    description:
      'Produce OSCAL/OSCAL-compatible evidence and FIPS readiness artifacts for audit.',
    steps: [
      'Generate OSCAL evidence',
      'Run the FIPS readiness check',
      'Review the audit and operations guides',
    ],
    link: '/docs/architecture/oscal-evidence-generation/',
    label: 'See the evidence flow',
  },
];

export default function ReaderPaths(): JSX.Element {
  return (
    <div className={styles.paths}>
      {paths.map((path) => (
        <article key={path.title} className={styles.card}>
          <h3 className={styles.title}>{path.title}</h3>
          <p className={styles.description}>{path.description}</p>
          <ol className={styles.steps}>
            {path.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <Link className={styles.link} to={path.link}>
            {path.label} →
          </Link>
        </article>
      ))}
    </div>
  );
}