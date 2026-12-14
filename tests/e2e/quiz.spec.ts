import { expect, test } from '@playwright/test';
import { answerCurrentQuestion, playQuiz, readProgress } from './helpers';

test.describe('les en quiz', () => {
  test('kaartjes doorlopen en een perfecte quiz levert 3 sterren en munten op', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /Romeinse cijfers/ }).click();

    await expect(page.getByText('Kaartje 1 van 4')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Vorige' })).toHaveCount(0);
    for (let i = 2; i <= 4; i++) {
      await page.getByRole('button', { name: 'Volgende', exact: true }).click();
      await expect(page.getByText(`Kaartje ${i} van 4`)).toBeVisible();
    }
    await page.getByRole('button', { name: 'Vorige' }).click();
    await expect(page.getByText('Kaartje 3 van 4')).toBeVisible();
    await page.getByRole('button', { name: 'Volgende', exact: true }).click();
    await page.getByRole('button', { name: 'Start de quiz!' }).click();

    await expect(page).toHaveURL(/\/les\/num\/quiz$/);
    await playQuiz(page, 10, 10);

    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    await expect(page.getByText('Je had er 10 van de 10 juist.')).toBeVisible();
    await expect(page.getByTestId('coins')).toHaveText('10');
    await expect(page.getByTestId('stars')).toHaveText('3 / 66');

    expect(await readProgress(page)).toEqual({ s: { num: 3 }, d: 10, snd: 1 });

    await page.getByRole('link', { name: 'Terug naar de kaart' }).click();
    await expect(page.getByRole('link', { name: /Romeinse cijfers/ }).getByRole('img')).toHaveAttribute(
      'aria-label',
      '3 van 3 sterren',
    );

    // Voortgang blijft na verversen bewaard.
    await page.reload();
    await expect(page.getByTestId('coins')).toHaveText('10');
  });

  test('foute antwoorden geven een herhaalronde voor de foutjes', async ({ page }) => {
    await page.goto('/les/num/quiz');
    await playQuiz(page, 10, 4);

    await expect(page.getByRole('heading', { name: /Goed bezig!/ })).toBeVisible();
    await expect(page.getByText('Je had er 4 van de 10 juist.')).toBeVisible();
    await page.getByRole('button', { name: 'Oefen je foutjes (6)' }).click();
    await expect(page.getByText('Je foutjes oefenen')).toBeVisible();
    await expect(page.getByText('Vraag 1 van 6')).toBeVisible();
    await playQuiz(page, 6, 6);

    // Een herhaling geeft munten, maar verandert de sterren van de les niet.
    expect(await readProgress(page)).toEqual({ s: { num: 1 }, d: 10, snd: 1 });
  });

  test('een fout antwoord toont uitleg met de samenstelling van het getal', async ({ page }) => {
    await page.goto('/les/num/quiz');
    await answerCurrentQuestion(page, false, undefined, { advance: false });
    await expect(page.getByText(/^[IVXLCDM]+ = .*\d+$/)).toBeVisible();
    await expect(page.getByText(/^(Oei, net niet\.|Bijna!|Niet helemaal\.)$/)).toBeVisible();
  });

  test('voorlezen en geluid gooien geen fouten', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/les/num');
    const speak = page.getByRole('button', { name: 'Lees voor' });
    if (await speak.count()) await speak.click();
    await page.goto('/les/num/quiz');
    await answerCurrentQuestion(page, true, undefined, { advance: false });
    await page.getByRole('button', { name: 'Lees voor' }).last().click();
    expect(errors).toEqual([]);
  });

  test('het Romeinse-cijferspel genereert vragen die je kunt beantwoorden', async ({ page }) => {
    await page.goto('/les/num/quiz');
    await playQuiz(page, 10, 10);
    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    expect((await readProgress(page)).s.num).toBe(3);
  });

  test('het niveau van het cijferspel wordt bewaard en gebruikt', async ({ page }) => {
    await page.goto('/les/num');
    await page.getByRole('button', { name: /Niveau 3/ }).click();
    expect((await readProgress(page)).nl).toBe(3);
    await page.getByRole('link', { name: 'Terug naar de kaart' }).click();
    await page.goto('/les/num/quiz');
    await playQuiz(page, 10, 10);
    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    await page.reload();
    await page.goto('/les/num');
    await expect(page.getByRole('button', { name: /Niveau 3/ })).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('grote toets', () => {
  test('start met 13 vragen over de Grieken', async ({ page }) => {
    await page.goto('/toets/toets-g');
    await expect(page.getByText('Vraag 1 van 13')).toBeVisible();
  });
});

test.describe('Kan ik het uitleggen?', () => {
  test('toont de vraag, het modelantwoord en laat zelf nakijken', async ({ page }) => {
    await page.goto('/les/g3/uitleggen');
    await expect(page.getByText(/^Vraag 1 van \d+$/)).toBeVisible();
    await page.getByLabel('Mijn antwoord (mag leeg blijven)').fill('Het volk beslist');
    await page.getByRole('button', { name: /Ik heb het hardop gezegd/ }).click();
    await expect(page.getByText('Zo kan het:')).toBeVisible();
    await expect(page.getByRole('group', { name: 'Zat dit in jouw antwoord?' })).toBeVisible();
    await page.getByRole('button', { name: 'Ik wist het' }).click();
    await expect(page.getByText(/^Vraag 2 van \d+$/)).toBeVisible();
  });
});

test.describe('woordenboek', () => {
  test('draait een kaartje om en filtert op soort', async ({ page }) => {
    await page.goto('/woordenboek');
    const first = page.locator('ul li').first().getByRole('button').first();
    await first.click();
    await expect(first).toHaveAttribute('aria-pressed', 'true');
    await page.getByRole('textbox', { name: 'Zoek een woord' }).fill('agora');
    await expect(page.getByText('1 woord', { exact: true })).toBeVisible();
  });

  test('oefent 10 woorden', async ({ page }) => {
    await page.goto('/woordenboek/oefenen');
    await playQuiz(page, 10, 10);
    await expect(page.getByRole('heading', { name: /Perfect!/ })).toBeVisible();
    // Woordenoefening geeft munten maar geen sterren.
    expect((await readProgress(page)).s).toEqual({});
    await expect(page.getByRole('link', { name: 'Terug naar het woordenboek' })).toBeVisible();
  });
});

test.describe('Ken of kan ik het?', () => {
  test('bewaart je keuze per doel en toont de teller', async ({ page }) => {
    await page.goto('/ken-ik-het');
    await expect(page.getByText('Je kent al 0 van 30 doelen.')).toBeVisible();
    await page.locator('[data-goal="G3.2"]').getByRole('button', { name: /Ja!/ }).click();
    await expect(page.getByText('Je kent al 1 van 30 doelen.')).toBeVisible();
    expect((await readProgress(page)).kk).toEqual({ 'G3.2': 2 });
    await expect(page.getByText('Maak nu je oefentoets op Kabas.')).toBeVisible();
  });

  test('"Leer het" opent het juiste kaartje', async ({ page }) => {
    await page.goto('/ken-ik-het');
    await page.locator('[data-goal="G3.3"]').getByRole('link', { name: 'Leer het' }).click();
    await expect(page).toHaveURL(/\/les\/g3\?kaart=\d+$/);
  });
});

test.describe('Jouw jaar', () => {
  test('schrijft een jaartal in Romeinse cijfers', async ({ page }) => {
    await page.goto('/cijfers/jaar');
    await page.getByLabel(/Typ een jaartal/).fill('1769');
    await expect(page.getByText('MDCCLXIX', { exact: true })).toBeVisible();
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
    await expect(page.getByTestId('stars')).toHaveText('5 / 66');
  });
});
