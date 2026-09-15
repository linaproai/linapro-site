import {expect, type Locator, type Page} from '@playwright/test';

const ICP_NUMBER = '蜀ICP备2026020342号-1';
const ICP_HREF = 'https://beian.miit.gov.cn/';

export class SiteFooter {
  readonly page: Page;
  readonly icpLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.icpLink = page
      .getByTestId('site-icp')
      .getByRole('link', {name: ICP_NUMBER});
  }

  async expectIcpFilingVisible(): Promise<void> {
    await expect(this.icpLink).toBeVisible();
    await expect(this.icpLink).toHaveAttribute('href', ICP_HREF);
    await expect(this.icpLink).toHaveAttribute('target', '_blank');
  }
}
