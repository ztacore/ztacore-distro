import React, {type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import {PageMetadata} from '@docusaurus/theme-common';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

export default function Index(): ReactNode {
  return (
    <>
      <PageMetadata title="Page Not Found" />
      <Layout>
        <main className="container margin-vert--xl">
          <div className="row">
            <div className="col col--8 col--offset-2">
              <Heading as="h1" className="hero__title">
                Page Not Found
              </Heading>
              <p>That page may have moved. Here are a few places to start.</p>
              <p>
                <Link className="button button--primary button--lg" to="/">
                  Go home
                </Link>{' '}
                <Link className="button button--secondary button--lg" to="/docs/">
                  Read the docs
                </Link>
              </p>
              <h2>Popular starting points</h2>
              <ul>
                <li>
                  <Link to="/docs/architecture/data-flows">Architecture and data flows</Link>
                </li>
                <li>
                  <Link to="/docs/operations/air-gap-deployment">Air-gap deployment</Link>
                </li>
                <li>
                  <Link to="/docs/development/fips-progress">FIPS status</Link>
                </li>
              </ul>
            </div>
          </div>
        </main>
      </Layout>
    </>
  );
}