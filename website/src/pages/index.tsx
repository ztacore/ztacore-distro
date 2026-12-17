import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';
import ReaderPaths from '../components/ReaderPaths/ReaderPaths';
import TrustFlow from '../components/TrustFlow/TrustFlow';
import styles from './index.module.css';

const components = [
  {
    title: 'Workload Identity',
    description:
      'SPIFFE/SPIRE issues cryptographic workload identities and distributes trust bundles across the cluster.',
    link: '/docs/architecture/spire-trust-domain-federation',
    label: 'SPIRE architecture',
  },
  {
    title: 'Microsegmentation',
    description:
      'Cilium enforces eBPF-based network policy and service-to-service segmentation with observable defaults.',
    link: '/docs/architecture/use-cilium-over-istio',
    label: 'Why Cilium',
  },
  {
    title: 'Policy Enforcement',
    description:
      'OPA Gatekeeper validates admission-time controls; Cedar evaluates runtime ABAC decisions.',
    link: '/docs/architecture/cedar-for-runtime-abac',
    label: 'Policy model',
  },
  {
    title: 'Compliance Evidence',
    description:
      'OSCAL/NIST 800-53 mappings, STIG scan helpers, and evidence generation support audit-ready workflows.',
    link: '/docs/architecture/oscal-evidence-generation',
    label: 'Evidence flow',
  },
  {
    title: 'Air-Gap Delivery',
    description:
      'Bundle, validate, pull, and deploy in disconnected environments with a version-pinned air-gap workflow.',
    link: '/docs/operations/air-gap-deployment',
    label: 'Air-gap runbook',
  },
  {
    title: 'FIPS Build Path',
    description:
      'GOFIPS140 build targets, FIPS deployment overlays, and readiness/evidence scripts for controlled environments.',
    link: '/docs/development/fips-progress',
    label: 'FIPS status',
  },
];

const quickStart = `git clone https://github.com/ztacore/ztacore-distro.git
cd ztacore-distro
make demo`;

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero', styles.heroBanner)}>
      <div className="container">
        <p className={styles.eyebrow}>Open-source Zero Trust distribution</p>
        <Heading as="h1" className={styles.heroTitle}>
          {siteConfig.title}
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to="/docs">
            Start by path
          </Link>
          <Link className="button button--secondary button--lg" to="/docs">
            Read the docs
          </Link>
          <Link
            className={clsx(
              'button button--outline button--lg',
              styles.githubButton,
            )}
            href="https://github.com/ztacore/ztacore-distro"
          >
            GitHub
          </Link>
        </div>
        <div className={styles.heroMeta}>
          <span>Apache 2.0</span>
          <span className={styles.dot} aria-hidden="true">
            •
          </span>
          <span>Built for Kubernetes</span>
          <span className={styles.dot} aria-hidden="true">
            •
          </span>
          <span>IL4/IL5-oriented controls</span>
        </div>
      </div>
    </header>
  );
}

function StackCard({
  title,
  description,
  link,
  label,
}: {
  title: string;
  description: string;
  link: string;
  label: string;
}) {
  return (
    <div className={styles.stackCard}>
      <Heading as="h3">{title}</Heading>
      <p>{description}</p>
      <Link to={link}>
        {label} →
      </Link>
    </div>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title="Zero Trust for DoD IL4/IL5"
      description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2">Start by path</Heading>
              <p className={styles.sectionLead}>
                Pick the entry point that matches your situation, then go deeper
                from there.
              </p>
            </div>
            <ReaderPaths />
          </div>
        </section>

        <section className={clsx(styles.section, styles.sectionAlt)}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2">One stack, four checkpoints</Heading>
              <p className={styles.sectionLead}>
                Identity, microsegmentation, policy, and evidence work as one
                version-pinned flow rather than separate tools stitched together
                per environment.
              </p>
            </div>
            <TrustFlow />
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <div className={styles.sectionHeader}>
              <Heading as="h2">What's in the stack</Heading>
              <p className={styles.sectionLead}>
                The components, version-pinned and built for controlled
                environments.
              </p>
            </div>
            <div className={styles.stackGrid}>
              {components.map((component) => (
                <StackCard
                  key={component.title}
                  title={component.title}
                  description={component.description}
                  link={component.link}
                  label={component.label}
                />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className="container">
            <div className="row">
              <div className="col col--6">
                <Heading as="h2">Run the local demo</Heading>
                <p className={styles.sectionLead}>
                  The demo creates a kind cluster, installs the ZTA Core chart,
                  deploys sample workloads, and runs verification checks.
                </p>
                <ul className={styles.checkList}>
                  <li>A kind cluster with the ZTA Core chart installed.</li>
                  <li>
                    Sample workloads that exercise identity, policy, and evidence
                    paths.
                  </li>
                  <li>
                    Verification checks that fail the demo if the stack is
                    unhealthy.
                  </li>
                </ul>
                <CodeBlock language="bash">{quickStart}</CodeBlock>
                <p className={styles.note}>
                  For production and disconnected environments, see the{' '}
                  <Link to="/docs/operations/fips-deployment-guide">
                    FIPS deployment guide
                  </Link>{' '}
                  and{' '}
                  <Link to="/docs/operations/air-gap-deployment">
                    air-gap runbook
                  </Link>
                  .
                </p>
              </div>
              <div className="col col--6">
                <div className={styles.callout}>
                  <Heading as="h3" className={styles.calloutTitle}>
                    Built for controlled environments
                  </Heading>
                  <ul className={styles.checkList}>
                    <li>
                      <strong>Identity-first:</strong> SPIFFE IDs for workloads,
                      not network location.
                    </li>
                    <li>
                      <strong>Default-deny posture:</strong> Cilium policies and
                      Gatekeeper admission controls.
                    </li>
                    <li>
                      <strong>Auditable decisions:</strong> Cedar ABAC evaluation
                      with explicit policy inputs.
                    </li>
                    <li>
                      <strong>Evidence artifacts:</strong> OSCAL mappings and scan
                      outputs in the repo.
                    </li>
                    <li>
                      <strong>Disconnected delivery:</strong> air-gap bundle
                      validate/pull/deploy workflow.
                    </li>
                  </ul>
                  <div className={styles.calloutLinks}>
                    <Link to="/docs/architecture/threat-model">Threat model</Link>
                    <Link to="/docs/architecture/data-flows">Data flows</Link>
                    <Link to="/docs/development/fips-production-checklist">
                      FIPS checklist
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className={clsx(styles.section, styles.sectionAlt)}>
          <div className="container">
            <div className={styles.ctaBox}>
              <div>
                <Heading as="h2" className={styles.ctaTitle}>
                  Ready to evaluate?
                </Heading>
                <p className={styles.ctaBody}>
                  Start with the architecture, then follow the operations
                  runbooks for your environment.
                </p>
              </div>
              <div className={styles.ctaActions}>
                <Link className="button button--primary button--lg" to="/docs">
                  Get started
                </Link>
                <Link
                  className="button button--outline button--lg"
                  href="https://github.com/ztacore/ztacore-distro/releases"
                >
                  View releases
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}