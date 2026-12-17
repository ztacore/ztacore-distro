import type {ReactNode} from 'react';
import DocItemLayout from '@theme-original/DocItem/Layout';
import DocPageBanner from '../../../components/DocPageBanner/DocPageBanner';

export default function DocItemLayoutWrapper({
  children,
}: {
  children?: ReactNode;
}): JSX.Element {
  return (
    <>
      <DocPageBanner />
      <DocItemLayout>{children}</DocItemLayout>
    </>
  );
}