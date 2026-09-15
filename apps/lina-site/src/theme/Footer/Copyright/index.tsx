import type {ReactNode} from 'react';
import FooterCopyright from '@theme-original/Footer/Copyright';
import type {Props} from '@theme/Footer/Copyright';

const ICP_NUMBER = '蜀ICP备2026020342号-1';
const ICP_HREF = 'https://beian.miit.gov.cn/';

export default function CustomFooterCopyright(props: Props): ReactNode {
  return (
    <>
      <FooterCopyright {...props} />
      <div className="beian" data-testid="site-icp">
        <a href={ICP_HREF} target="_blank" rel="noopener noreferrer">
          {ICP_NUMBER}
        </a>
      </div>
    </>
  );
}
