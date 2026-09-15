import {test} from '../../fixtures/auth';
import {DocsPage} from '../../pages/DocsPage';
import {HomePage} from '../../pages/HomePage';
import {SiteFooter} from '../../pages/SiteFooter';

test.describe('TC-4 Footer ICP filing', () => {
  test('TC-4a: Chinese homepage shows ICP filing link', async ({page}) => {
    const homePage = new HomePage(page);
    await homePage.gotoZhHome();

    const footer = new SiteFooter(page);
    await footer.expectIcpFilingVisible();
  });

  test('TC-4b: Chinese docs page shows ICP filing link', async ({page}) => {
    const docsPage = new DocsPage(page);
    await docsPage.gotoZhQuickOverview();

    const footer = new SiteFooter(page);
    await footer.expectIcpFilingVisible();
  });
});
