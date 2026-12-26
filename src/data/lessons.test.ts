import { test } from 'node:test';
import assert from 'node:assert/strict';
import { categories } from './lessons.ts';
import { normalizeRussian } from '../utils/normalize.ts';

const lessons = categories.flatMap((c) => c.lessons);

/** Wszystko, co lekcja wprowadza jako słówko do zapamiętania. */
const vocabulary = (lesson: (typeof lessons)[number]) => [
  ...lesson.words.map((w) => ({ ...w, section: 'słówka' })),
  ...lesson.hardWords.map((w) => ({ ...w, section: 'trudne słówka' })),
  ...lesson.enumeratives.map((w) => ({ ...w, section: 'enumeratywne' })),
];

test('identyfikatory lekcji i kategorii są unikalne', () => {
  const lessonIds = lessons.map((l) => l.id);
  assert.equal(new Set(lessonIds).size, lessonIds.length);
  const categoryIds = categories.map((c) => c.id);
  assert.equal(new Set(categoryIds).size, categoryIds.length);
});

test('lekcje z zapisanym postępem zachowują identyfikatory', () => {
  // Postęp i odznaki w localStorage (kacapp_sub_progress, kacapp_badges) są kluczowane
  // identyfikatorem lekcji. Zmiana albo usunięcie id z tej listy kasuje komuś postęp -
  // nowe lekcje dopisujemy z nowym id, starych nie przenumerowujemy.
  const shipped = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', 'stanag-1-lesson'];
  shipped.forEach((id) => assert.ok(lessons.some((l) => l.id === id), `brak lekcji o id "${id}"`));
});

test('żadne słówko nie jest wprowadzane więcej niż raz (w lekcji ani między lekcjami)', () => {
  // Karty powtórek są kluczowane rosyjskim słowem - dubel w drugiej lekcji i tak
  // nie tworzy nowej karty, więc tylko zabiera miejsce nowemu materiałowi.
  const seen = new Map<string, string>();
  const duplicates: string[] = [];
  lessons.forEach((lesson) => {
    vocabulary(lesson).forEach((item) => {
      const key = normalizeRussian(item.ru);
      const where = `${lesson.name} (${item.section})`;
      const first = seen.get(key);
      if (first) duplicates.push(`"${item.ru}": ${first} oraz ${where}`);
      else seen.set(key, where);
    });
  });
  assert.deepEqual(duplicates, []);
});

test('każda linijka dialogu ma postać "- rosyjski|polski"', () => {
  lessons.forEach((lesson) => {
    lesson.dialog
      .split('\n')
      .filter((line) => line.trim() !== '')
      .forEach((line) => assert.match(line, /^- [^|]+\|[^|]+$/, `${lesson.name}: ${line}`));
  });
});

test('pytania w obrębie jednego ćwiczenia mają unikalne odpowiedzi', () => {
  // Ćwiczenia identyfikują pytanie po rosyjskiej odpowiedzi - dwa takie same
  // wpisy zlałyby się w jedno w statystykach i na liście „do powtórki”.
  const unique = (values: string[], label: string) => {
    const keys = values.map(normalizeRussian);
    const repeated = keys.filter((k, i) => keys.indexOf(k) !== i);
    assert.deepEqual(repeated, [], label);
  };
  lessons.forEach((lesson) => {
    // Zdania i związki słów razem: test końcowy losuje z obu naraz.
    unique(
      [
        ...lesson.sentences.map((s) => s.ru),
        ...lesson.unusualPhrases.flatMap((p) => [p.ru, ...(p.examples ?? []).map((e) => e.ru)]),
      ],
      `${lesson.name}: zdania i związki słów`
    );
    lesson.conjugations.forEach((c) => {
      const pronouns = c.rows.map((r) => r.pronoun);
      assert.equal(new Set(pronouns).size, pronouns.length, `${lesson.name}: ${c.title}`);
    });
    const titles = lesson.conjugations.map((c) => c.title);
    assert.equal(new Set(titles).size, titles.length, `${lesson.name}: tytuły odmian`);
  });
});

test('odpowiedzi da się wpisać cyrylicą (bez łacińskich wstawek)', () => {
  lessons.forEach((lesson) => {
    const answers = [
      ...vocabulary(lesson).map((v) => v.ru),
      ...lesson.sentences.map((s) => s.ru),
      ...lesson.conjugations.flatMap((c) => c.rows.map((r) => r.verb)),
      ...lesson.unusualPhrases.flatMap((p) => [p.ru, ...(p.examples ?? []).map((e) => e.ru)]),
    ];
    answers.forEach((answer) => assert.doesNotMatch(answer, /[a-zA-Z]/, `${lesson.name}: ${answer}`));
  });
});
