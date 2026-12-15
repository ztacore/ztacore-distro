import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">{siteConfig.title}</Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--secondary button--lg" to="/docs">
            Get Started
          </Link>
          <Link className="button button--outline button--lg" style={{marginLeft: '1rem'}} to="https://github.com/ztacore/ztacore-distro">
            GitHub
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): JSX.Element {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description="Zero Trust distribution for DoD IL4/IL5 — identity, microsegmentation, policy, and evidence.">
      <HomepageHeader />
      <main>
        <section className={styles.features}>
          <div className="container">
            <div className="row">
              <div className={clsx('col col--4')}>
                <h3>Identity & Segmentation</h3>
                <p>SPIFFE/SPIRE workload identity and Cilium eBPF microsegmentation/mTLS foundations.</p>
              </div>
              <div className={clsx('col col--4')}>
                <h3>Policy Enforcement</h3>
                <p>OPA Gatekeeper admission controls and Cedar runtime ABAC evaluation, shipped as policy.</p>
              </div>
              <div className={clsx('col col--4')}>
                <h3>Compliance Evidence</h3>
                <p>OSCAL/NIST 800-53 mappings, STIG/scan helpers, and evidence generation tooling.</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
