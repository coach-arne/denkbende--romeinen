import { expect, test } from '@playwright/test';
import { answerCurrentQuestion, playQuiz, readProgress } from './helpers';

test.describe('les en quiz', () => {
  test('kaartjes doorlopen en een perfecte quiz levert 3 sterren en munten op', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Leven in een stadstaat/ }).click();

    await expect(page.getByText('Kaartje 1 van 6')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Vorige' })).toHaveCount(0);
    for (let i = 2; i <= 6; i++) {
      await page.getByRole('button', { name: 'Volgende', exact: true }).click();
      await expect(page.getByText(`Kaartje ${i} van 6`)).toBeVisible();
    }
    await page.getByRole('button', { name: 'Vorige' }).click();
    await expect(page.getByText('Kaartje 5 van 6')).toBeVisible();
    await page.getByRole('button', { name: 'Volgende', exact: true }).click();
    await page.getByRole('button', { name: 'Start de quiz!' }).click();

    await expect(page).toHaveURL(/\/les\/g3\/quiz$/);
    await playQuiz(page, 10, 10, 'g3');

    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    await expect(page.getByText('Je had er 10 van de 10 juist.')).toBeVisible();
    await expect(page.getByTestId('coins')).toHaveText('10');
    await expect(page.getByTestId('stars')).toHaveText('3 / 39');

    expect(await readProgress(page)).toEqual({ s: { g3: 3 }, d: 10, snd: 1 });

    await page.getByRole('link', { name: 'Terug naar de kaart' }).click();
    await expect(page.getByRole('link', { name: /Leven in een stadstaat/ }).getByRole('img')).toHaveAttribute(
      'aria-label',
      '3 van 3 sterren',
    );

    // Voortgang blijft na verversen bewaard.
    await page.reload();
    await expect(page.getByTestId('coins')).toHaveText('10');
  });

  test('foute antwoorden geven uitleg en een herhaalronde voor de foutjes', async ({ page }) => {
    await page.goto('/les/g3/quiz');
    await playQuiz(page, 10, 4, 'g3');

    await expect(page.getByRole('heading', { name: /Goed bezig!/ })).toBeVisible();
    await expect(page.getByText('Je had er 4 van de 10 juist.')).toBeVisible();
    await page.getByRole('button', { name: 'Oefen je foutjes (6)' }).click();
    await expect(page.getByText('Je foutjes oefenen')).toBeVisible();
    await expect(page.getByText('Vraag 1 van 6')).toBeVisible();
    await playQuiz(page, 6, 6, 'g3');

    // Een herhaling geeft munten, maar verandert de sterren van de les niet.
    expect(await readProgress(page)).toEqual({ s: { g3: 1 }, d: 10, snd: 1 });
  });

  test('een fout antwoord toont uitleg en kleurt de knoppen', async ({ page }) => {
    await page.goto('/les/l15/quiz');
    const question = await answerCurrentQuestion(page, false, 'l15', { advance: false });
    if (!question) throw new Error('verwachtte een vraag uit de leerstof');

    await expect(page.getByText(question.explanation)).toBeVisible();
    await expect(page.getByText(/^(Oei, net niet\.|Bijna!|Niet helemaal\.)$/)).toBeVisible();
    if (question.type === 'mc') {
      const background = (name: string) =>
        page
          .getByRole('button', { name, exact: true })
          .evaluate((el) => getComputedStyle(el).backgroundColor);
      expect(await background(question.answers[0] as string)).toBe('rgb(228, 244, 226)');
      expect(await background(question.answers[1] as string)).toBe('rgb(253, 227, 223)');
    }
  });

  test('voorlezen en geluid gooien geen fouten', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/les/g3');
    const speak = page.getByRole('button', { name: 'Lees voor' });
    if (await speak.count()) await speak.click();
    await page.goto('/les/g3/quiz');
    await answerCurrentQuestion(page, true, 'g3', { advance: false });
    await page.getByRole('button', { name: 'Lees voor' }).last().click();
    expect(errors).toEqual([]);
  });

  test('het Romeinse-cijferspel genereert vragen die je kunt beantwoorden', async ({ page }) => {
    await page.goto('/les/num/quiz');
    await playQuiz(page, 10, 10);
    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    expect((await readProgress(page)).s.num).toBe(3);
  });
});

test.describe('grote toets', () => {
  test('toont na afloop een overzicht per les', async ({ page }) => {
    await page.goto('/toets/toets-g');
    await playQuiz(page, 12, 9);
    await expect(page.getByRole('heading', { name: 'Zo deed je het per les' })).toBeVisible();
    await expect(page.getByText('Les 3', { exact: false }).first()).toBeVisible();
    expect((await readProgress(page)).s['toets-g']).toBe(2);
  });
});

test.describe('instellingen', () => {
  test('geluid kan uit en blijft bewaard', async ({ page }) => {
    await page.goto('/');
    const toggle = page.getByRole('button', { name: 'Geluid aan of uit' });
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    expect((await readProgress(page)).snd).toBe(0);
    await page.reload();
    await expect(page.getByRole('button', { name: 'Geluid aan of uit' })).toHaveAttribute(
      'aria-pressed',
      'false',
    );
  });

  test('voortgang wissen vraagt eerst om bevestiging', async ({ page }) => {
    await page.addInitScript(() => {
      if (!localStorage.getItem('romeinen-oefenen-v1')) {
        localStorage.setItem('romeinen-oefenen-v1', JSON.stringify({ s: { g3: 2 }, d: 25, snd: 1 }));
      }
    });
    await page.goto('/');
    await expect(page.getByTestId('coins')).toHaveText('25');
    await page.getByText('Voor ouders').click();
    await page.getByRole('button', { name: 'Voortgang wissen' }).click();
    await expect(page.getByTestId('coins')).toHaveText('25');
    await page.getByRole('button', { name: 'Zeker? Tik nog eens' }).click();
    await expect(page.getByTestId('coins')).toHaveText('0');
    await expect(page.getByRole('button', { name: 'Voortgang gewist' })).toBeVisible();
  });

  test('bestaande voortgang uit de oude app wordt overgenomen', async ({ page }) => {
    await page.addInitScript(() => {
      localStorage.setItem('romeinen-oefenen-v1', JSON.stringify({ s: { g3: 3, l15: 2 }, d: 77, snd: 1 }));
    });
    await page.goto('/');
    await expect(page.getByTestId('coins')).toHaveText('77');
    await expect(page.getByTestId('stars')).toHaveText('5 / 39');
  });
});
