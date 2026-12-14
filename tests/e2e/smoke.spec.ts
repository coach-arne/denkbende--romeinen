import { expect, test } from '@playwright/test';

const TRANSPARENT = 'rgba(0, 0, 0, 0)';

test.describe('opmaak (Safari-regressie)', () => {
  test('toont de kaart met echte kleuren in lichte modus', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1, name: 'Op reis naar Athene en Rome' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Kies een les' })).toBeVisible();

    // Als light-dark() of CSS-variabelen niet werken, vallen deze kleuren terug op transparant.
    const colors = await page.evaluate(() => {
      const bg = (el: Element | null) => (el ? getComputedStyle(el).backgroundColor : 'ontbreekt');
      return {
        body: bg(document.body),
        header: bg(document.querySelector('header')),
        hill: getComputedStyle(document.querySelector('svg path[style*="--hill)"]') as Element).fill,
        tile: bg(document.querySelector('main a[href^="/les/"]')),
      };
    });
    expect(colors.header).toBe('rgb(160, 44, 37)');
    expect(colors.body).toBe('rgb(255, 255, 255)');
    expect(colors.hill).toBe('rgb(168, 181, 110)');
    expect(colors.tile).not.toBe(TRANSPARENT);
    expect(errors).toEqual([]);
  });

  test('schakelt mee met de donkere modus van het toestel', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    const colors = await page.evaluate(() => ({
      body: getComputedStyle(document.body).backgroundColor,
      header: getComputedStyle(document.querySelector('header') as Element).backgroundColor,
      hill: getComputedStyle(document.querySelector('svg path[style*="--hill)"]') as Element).fill,
    }));
    expect(colors).toEqual({ body: 'rgb(26, 19, 18)', header: 'rgb(184, 57, 47)', hill: 'rgb(58, 70, 48)' });
  });

  test('toont alle lessen en toetsen op de kaart', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('main a[href^="/les/"]')).toHaveCount(19);
    await expect(page.locator('main a[href^="/toets/"]')).toHaveCount(3);
  });

  test('past zich aan op smalle schermen zonder horizontaal scrollen', async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto('/');
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe('routing', () => {
  test('een directe link naar een les werkt na verversen', async ({ page }) => {
    await page.goto('/les/l18');
    await expect(page.getByRole('heading', { level: 2, name: 'Rechten en plichten' })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { level: 2, name: 'Rechten en plichten' })).toBeVisible();
  });

  test('een onbekende pagina toont een nette melding', async ({ page }) => {
    await page.goto('/les/bestaat-niet');
    await expect(page.getByRole('heading', { name: 'Hier is niets te vinden' })).toBeVisible();
    await page.getByRole('link', { name: 'Terug naar de kaart' }).click();
    await expect(page).toHaveURL('/');
  });

  test('de terugknop van de browser werkt', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Leven in een stadstaat/ }).click();
    await expect(page).toHaveURL(/\/les\/g3$/);
    await page.goBack();
    await expect(page).toHaveURL('/');
  });
});
