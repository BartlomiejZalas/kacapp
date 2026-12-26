import type { Category } from '../types';

export const categories: Category[] = [
  {
    id: 'foundations',
    name: 'Podstawy',
    lessons: [
      {
        id: '1',
        name: 'W restauracji',
        icon: 'Utensils',
        dialog: `- Здравствуйте! Можно меню, пожалуйста?|Dzień dobry! Czy można prosić menu?
- Да, конечно. Вот ваше меню.|Tak, oczywiście. Oto państwa menu.
- Что вы рекомендуете сегодня?|Co pan poleca dzisiaj?
- У нас очень вкусный борщ и свежие фрукты.|Mamy bardzo smaczny barszcz i świeże owoce.
- Хорошо, я возьму борщ.|Dobrze, wezmę barszcz.
- Что вы будете пить?|Co będzie pan pił?
- Я хочу чай с лимоном, пожалуйста.|Chcę herbatę z cytryną, proszę.
- Сахар нужен?|Czy potrzebny jest cukier?
- Нет, спасибо, я пью чай без сахара.|Nie, dziękuję, piję herbatę bez cukru.
- Желаете что-нибудь ещё?|Czy życzy pan sobie coś jeszcze?
- Да, принесите, пожалуйста, хлеб и воду.|Tak, proszę przynieść chleb i wodę.
- Один момент, скоро всё будет готово.|Chwileczkę, zaraz wszystko będzie gotowe.
- Спасибо большое.|Dziękuję bardzo.
- Вот ваш заказ. Приятного аппетита!|Oto pańskie zamówienie. Smacznego!
- Благодарю, всё выглядит очень вкусно.|Dziękuję, wszystko wygląda bardzo smacznie.`,
        words: [
          { pl: 'owoce', ru: 'фрукты', image: 'https://images.unsplash.com/photo-1519996529931-28324d5a630e?w=400' },
          { pl: 'warzywa', ru: 'овощи', image: 'https://images.unsplash.com/photo-1566385101042-1a0aa0c1268c?w=400' },
          { pl: 'herbata', ru: 'чай' },
          { pl: 'zupa', ru: 'суп', image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400' },
          { pl: 'chleb', ru: 'хлеб', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400' },
          { pl: 'woda', ru: 'вода' },
          { pl: 'cukier', ru: 'сахар', image: 'https://images.unsplash.com/photo-1581441363689-1f3c3c414635?w=400' },
          { pl: 'sól', ru: 'соль', image: 'https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=400' },
          { pl: 'kawa', ru: 'кофе' },
          { pl: 'mleko', ru: 'молоко' },
        ],
        conjugations: [
          {
            title: 'Czasownik "есть" (jeść)',
            rows: [
              { pronoun: 'я', verb: 'ем' },
              { pronoun: 'ты', verb: 'ешь' },
              { pronoun: 'он/она', verb: 'ест' },
              { pronoun: 'мы', verb: 'едим' },
              { pronoun: 'вы', verb: 'едите' },
              { pronoun: 'они', verb: 'едят' },
            ],
          },
          {
            title: 'Czasownik "пить" (pić)',
            rows: [
              { pronoun: 'я', verb: 'пью' },
              { pronoun: 'ты', verb: 'пьёшь' },
              { pronoun: 'он/она', verb: 'пьёт' },
              { pronoun: 'мы', verb: 'пьём' },
              { pronoun: 'вы', verb: 'пьёте' },
              { pronoun: 'они', verb: 'пьют' },
            ],
          },
          {
            title: 'Rzeczownik "вода" (woda)',
            rows: [
              { pronoun: 'mianownik', verb: 'вода' },
              { pronoun: 'dopełniacz', verb: 'воды' },
              { pronoun: 'celownik', verb: 'воде' },
              { pronoun: 'biernik', verb: 'воду' },
              { pronoun: 'narzędnik', verb: 'водой' },
              { pronoun: 'miejscownik', verb: 'воде' },
            ],
          },
          {
            title: 'Czasownik "хотеть" (chcieć)',
            rows: [
              { pronoun: 'я', verb: 'хочу' },
              { pronoun: 'ты', verb: 'хочешь' },
              { pronoun: 'он/она', verb: 'хочет' },
              { pronoun: 'мы', verb: 'хотим' },
              { pronoun: 'вы', verb: 'хотите' },
              { pronoun: 'они', verb: 'хотят' },
            ],
          },
          {
            title: 'Czasownik "заказывать" (zamawiać)',
            rows: [
              { pronoun: 'я', verb: 'заказываю' },
              { pronoun: 'ты', verb: 'заказываешь' },
              { pronoun: 'он/она', verb: 'заказывает' },
              { pronoun: 'мы', verb: 'заказываем' },
              { pronoun: 'вы', verb: 'заказываете' },
              { pronoun: 'они', verb: 'заказывают' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Z cukrem / bez cukru',
            ru: 'С сахаром / без сахара',
            explanation: 'Używamy narzędnika po "с" i dopełniacza po "без".',
            examples: [
              { pl: 'Herbata z cukrem', ru: 'Чай с сахаром' },
              { pl: 'Kawa bez cukru', ru: 'Кофе без сахара' },
              { pl: 'Woda z cytryną', ru: 'Вода с лимоном' },
              { pl: 'Zupa bez soli', ru: 'Суп без соли' },
              { pl: 'Chcę zupę z chlebem', ru: 'Я хочу суп с хлебом' },
            ]
          },
        ],
        sentences: [
          { pl: 'Co pan zamawia?', ru: 'Что вы заказываете?' },
          { pl: 'Chcę barszcz i herbatę.', ru: 'Я хочу борщ и чай.' },
          { pl: 'Proszę przynieść menu.', ru: 'Принесите меню, пожалуйста.' },
          { pl: 'Ile to kosztuje?', ru: 'Сколько это стоит?' },
          { pl: 'Rachunek, poproszę.', ru: 'Счёт, пожалуйста.' },
        ],
        enumeratives: [
          { pl: '1 - jeden', ru: 'один' },
          { pl: '2 - dwa', ru: 'два' },
          { pl: '3 - trzy', ru: 'три' },
          { pl: '4 - cztery', ru: 'четыре' },
          { pl: '5 - pięć', ru: 'пять' },
          { pl: '6 - sześć', ru: 'шесть' },
          { pl: '7 - siedem', ru: 'семь' },
          { pl: '8 - osiem', ru: 'восемь' },
          { pl: '9 - dziewięć', ru: 'девять' },
          { pl: '10 - dziesięć', ru: 'десять' },
        ],
        hardWords: [
          { pl: 'polecać', ru: 'рекомендовать', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400' },
          { pl: 'smacznego', ru: 'приятного аппетита', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400' },
          { pl: 'śniadanie', ru: 'завтрак', image: 'https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400' },
          { pl: 'obiad', ru: 'обед', image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400' },
          { pl: 'kolacja', ru: 'ужин', image: 'https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400' },
          { pl: 'restauracja', ru: 'ресторан', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400' },
          { pl: 'kelner', ru: 'официант', image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400' },
          { pl: 'rachunek', ru: 'счёт', image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400' },
          { pl: 'napój', ru: 'напиток', image: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=400' },
          { pl: 'sok', ru: 'сок' },
        ],
      },
      {
        id: '2',
        name: 'W domu',
        icon: 'Home',
        dialog: `- Привет! Ты уже дома?|Cześć! Jesteś już w domu?
- Да, я пришёл полчаса назад.|Tak, przyszedłem pół godziny temu.
- Чем ты занимаешься?|Czym się zajmujesz?
- Я сижу в гостиной и смотрю телевизор.|Siedzę w salonie i oglądam telewizję.
- Ты уже ужинал?|Jadłeś już kolację?
- Нет ещё, я жду тебя.|Jeszcze nie, czekam na ciebie.
- Я буду дома через двадцать минут.|Będę w domu za dwadzieścia minut.
- Отлично, тогда я начну готовить.|Świetnie, wtedy zacznę gotować.
- Что у нас на ужин?|Co mamy na kolację?
- Думаю сделать салат и запечь рыбу.|Myślę o zrobieniu sałatki i upieczeniu ryby.
- Звучит вкусно. Нужно что-нибудь купить?|Brzmi smacznie. Trzeba coś kupić?
- Зайди в магазин, купи хлеб и молоко.|Wstąp do sklepu, kup chleb i mleko.
- Хорошо, я скоро буду.|Dobrze, wkrótce będę.
- Не забудь ключи, я могу не услышать звонок.|Nie zapomnij kluczy, mogę nie usłyszeć dzwonka.
- Окей, до встречи!|Okej, do zobaczenia!`,
        words: [
          { pl: 'dom', ru: 'дом', image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=400' },
          { pl: 'okno', ru: 'окно', image: 'https://images.unsplash.com/photo-1503708928676-1cb796a0891e?w=400' },
          { pl: 'drzwi', ru: 'дверь' },
          { pl: 'stół', ru: 'стол', image: 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=400' },
          { pl: 'krzesło', ru: 'стул', image: 'https://images.unsplash.com/photo-1503602642458-232111445657?w=400' },
          { pl: 'kuchnia', ru: 'кухня' },
          { pl: 'łóżko', ru: 'кровать' },
          { pl: 'lustro', ru: 'зеркало', image: 'https://images.unsplash.com/photo-1618220179428-22790b461013?w=400' },
          { pl: 'szafa', ru: 'шкаф', image: 'https://images.unsplash.com/photo-1595428774223-ef52624120d2?w=400' },
          { pl: 'ściana', ru: 'стена', image: 'https://images.unsplash.com/photo-1516542076529-1ea3854896f2?w=400' },
        ],
        conjugations: [
          {
            title: 'Czasownik "жить" (żyć/mieszkać)',
            rows: [
              { pronoun: 'я', verb: 'живу' },
              { pronoun: 'ты', verb: 'живёшь' },
              { pronoun: 'он/она', verb: 'живёт' },
              { pronoun: 'мы', verb: 'живём' },
              { pronoun: 'вы', verb: 'живёте' },
              { pronoun: 'они', verb: 'живут' },
            ],
          },
          {
            title: 'Czasownik "смотреть" (oglądać/patrzeć)',
            rows: [
              { pronoun: 'я', verb: 'смотрю' },
              { pronoun: 'ты', verb: 'смотришь' },
              { pronoun: 'он/она', verb: 'смотрит' },
              { pronoun: 'мы', verb: 'смотрим' },
              { pronoun: 'вы', verb: 'смотрите' },
              { pronoun: 'они', verb: 'смотрят' },
            ],
          },
          {
            title: 'Czasownik "сидеть" (siedzieć)',
            rows: [
              { pronoun: 'я', verb: 'сижу' },
              { pronoun: 'ты', verb: 'сидишь' },
              { pronoun: 'он/она', verb: 'сидит' },
              { pronoun: 'мы', verb: 'сидим' },
              { pronoun: 'вы', verb: 'сидите' },
              { pronoun: 'они', verb: 'сидят' },
            ],
          },
          {
            title: 'Przymiotnik "большой" (duży)',
            rows: [
              { pronoun: 'męski', verb: 'большой' },
              { pronoun: 'żeński', verb: 'большая' },
              { pronoun: 'nijaki', verb: 'большое' },
              { pronoun: 'mnoga', verb: 'большие' },
            ],
          },
          {
            title: 'Czasownik "делать" (robić)',
            rows: [
              { pronoun: 'я', verb: 'делаю' },
              { pronoun: 'ты', verb: 'делаешь' },
              { pronoun: 'он/она', verb: 'делает' },
              { pronoun: 'мы', verb: 'делаем' },
              { pronoun: 'вы', verb: 'делаете' },
              { pronoun: 'они', verb: 'делают' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Dom (budynek) / w domu',
            ru: 'Дом / дома',
            explanation: '"Дом" to rzeczownik oznaczający budynek. "Дома" to przysłówek oznaczający miejsce pobytu.',
            examples: [
              { pl: 'To jest mój dom.', ru: 'Это мой дом' },
              { pl: 'Jestem teraz w domu.', ru: 'Я сейчас дома' },
              { pl: 'Gdzie jest twój dom?', ru: 'Где твой дом?' },
              { pl: 'Ona jest w domu.', ru: 'Она дома' },
              { pl: 'Mój dom jest duży.', ru: 'Мой дом большой' },
            ]
          },
          {
            pl: 'Na ulicy',
            ru: 'На улице',
            explanation: 'W języku rosyjskim używamy "на" zamiast "w" mówiąc o ulicy.',
            examples: [
              { pl: 'Jestem na ulicy.', ru: 'Я на улице' },
              { pl: 'Oni są na dworze.', ru: 'Они на улице' },
              { pl: 'Dzieci są na ulicy.', ru: 'Дети на улице' },
              { pl: 'Na ulicy jest zimno.', ru: 'На улице холодно' },
              { pl: 'Wyjdź na dwór.', ru: 'Выйди на улицу' },
            ]
          },
        ],
        sentences: [
          { pl: 'Gdzie jesteś?', ru: 'Где ты?' },
          { pl: 'Jestem w domu.', ru: 'Я дома.' },
          { pl: 'Oglądam telewizję.', ru: 'Я смотрю телевизор.' },
          { pl: 'Co na kolację?', ru: 'Что на ужин?' },
          { pl: 'Wkrótce będę.', ru: 'Я скоро буду.' },
        ],
        enumeratives: [
          { pl: 'wiosna', ru: 'весна' },
          { pl: 'lato', ru: 'лето' },
          { pl: 'jesień', ru: 'осень' },
          { pl: 'zima', ru: 'зима' },
          { pl: 'styczeń', ru: 'январь' },
          { pl: 'luty', ru: 'февраль' },
          { pl: 'marzec', ru: 'март' },
          { pl: 'kwiecień', ru: 'апрель' },
          { pl: 'maj', ru: 'май' },
          { pl: 'czerwiec', ru: 'июнь' },
          { pl: 'lipiec', ru: 'июль' },
          { pl: 'sierpień', ru: 'август' },
          { pl: 'wrzesień', ru: 'сентябрь' },
          { pl: 'październik', ru: 'октябрь' },
          { pl: 'listopad', ru: 'ноябрь' },
          { pl: 'grudzień', ru: 'декабрь' },
        ],
        hardWords: [
          { pl: 'mieszkanie', ru: 'квартира', image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400' },
          { pl: 'sypialnia', ru: 'спальня', image: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=400' },
          { pl: 'łazienka', ru: 'ванная', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400' },
          { pl: 'budynek', ru: 'здание', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400' },
          { pl: 'piętro', ru: 'этаж', image: 'https://images.unsplash.com/photo-1515263487990-61b07816b324?w=400' },
          { pl: 'klucze', ru: 'ключи', image: 'https://images.unsplash.com/photo-1582139329536-e7284fece509?w=400' },
          { pl: 'lodówka', ru: 'холодильник', image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400' },
          { pl: 'telewizor', ru: 'телевизор' },
          { pl: 'salon', ru: 'гостиная' },
          { pl: 'podłoga', ru: 'пол' },
        ],
      },
      {
        id: '3',
        name: 'Moja rodzina',
        icon: 'Users',
        dialog: `- Кто это на фотографии?|Kto to jest na zdjęciu?
- Это моя большая семья.|To jest moja duża rodzina.
- Расскажи, кто есть кто.|Opowiedz, kto jest kim.
- Вот это мой папа, а это моя мама.|Oto mój tata, a to moja mama.
- Твои родители очень красиво выглядят.|Twoi rodzice bardzo ładnie wyglądają.
- Спасибо, они сейчас на пенсии.|Dziękuję, oni są teraz na emeryturze.
- А это твои брат и сестра?|A to twój brat i siostra?
- Да, это мой старший брат и младшая сестра.|Tak, to mój starszy brat i młodsza siostra.
- Где они живут?|Gdzie oni mieszkają?
- Брат живёт в Москве, а сестра учится в Питере.|Brat mieszka w Moskwie, a siostra uczy się w Pitrze (Petersburgu).
- У тебя есть дети?|Masz dzieci?
- Да, у меня есть сын и дочь.|Tak, mam syna i córkę.
- Как их зовут?|Jak oni się nazywają?
- Сына зовут Антон, а дочь — Мария.|Syn nazywa się Anton, a córka — Maria.
- Какая замечательная семья!|Jaka wspaniała rodzina!`,
        words: [
          { pl: 'mama', ru: 'мама', image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400' },
          { pl: 'tata', ru: 'папа', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
          { pl: 'brat', ru: 'брат', image: 'https://images.unsplash.com/photo-1581952976147-5a2d15560349?w=400' },
          { pl: 'siostra', ru: 'сестра', image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?w=400' },
          { pl: 'syn', ru: 'сын' },
          { pl: 'córka', ru: 'дочь', image: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400' },
          { pl: 'babcia', ru: 'бабушка', image: 'https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?w=400' },
          { pl: 'dziadek', ru: 'дедушка' },
          { pl: 'dziecko', ru: 'ребёнок' },
          { pl: 'żona', ru: 'жена', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400' },
        ],
        conjugations: [
          {
            title: 'Zaimki dzierżawcze (mój/moja)',
            rows: [
              { pronoun: 'rodzaj męski', verb: 'мой' },
              { pronoun: 'rodzaj żeński', verb: 'моя' },
              { pronoun: 'rodzaj nijaki', verb: 'моё' },
              { pronoun: 'liczba mnoga', verb: 'мои' },
            ],
          },
          {
            title: 'Zaimki osobowe',
            rows: [
              { pronoun: 'ja', verb: 'я' },
              { pronoun: 'ty', verb: 'ты' },
              { pronoun: 'on/ona/ono', verb: 'он/она/оно' },
              { pronoun: 'my', verb: 'мы' },
              { pronoun: 'wy', verb: 'вы' },
              { pronoun: 'oni/one', verb: 'они' },
            ],
          },
          {
            title: 'Czasownik "любить" (kochać/lubić)',
            rows: [
              { pronoun: 'я', verb: 'люблю' },
              { pronoun: 'ты', verb: 'любишь' },
              { pronoun: 'он/она', verb: 'любит' },
              { pronoun: 'мы', verb: 'любим' },
              { pronoun: 'вы', verb: 'любите' },
              { pronoun: 'они', verb: 'любят' },
            ],
          },
          {
            title: 'Czasownik "знать" (wiedzieć/znać)',
            rows: [
              { pronoun: 'я', verb: 'знаю' },
              { pronoun: 'ты', verb: 'знаешь' },
              { pronoun: 'он/она', verb: 'знает' },
              { pronoun: 'мы', verb: 'знаем' },
              { pronoun: 'вы', verb: 'знаете' },
              { pronoun: 'они', verb: 'знают' },
            ],
          },
          {
            title: 'Przymiotnik "молодой" (młody)',
            rows: [
              { pronoun: 'męski', verb: 'молодой' },
              { pronoun: 'żeński', verb: 'молодая' },
              { pronoun: 'nijaki', verb: 'молодое' },
              { pronoun: 'mnoga', verb: 'молодые' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Nazywam się... (Odmiana)',
            ru: 'Меня зовут...',
            explanation: 'W języku rosyjskim używamy biernika zaimka + "зовут" (wołają).',
            examples: [
              { pl: 'Ty masz na imię (Ciebie wołają)', ru: 'Тебя зовут' },
              { pl: 'On ma na imię (Jego wołają)', ru: 'Его зовут' },
              { pl: 'Ona ma na imię (Ją wołają)', ru: 'Её зовут' },
              { pl: 'Jak oni mają na imię?', ru: 'Как их зовут?' },
            ]
          },
          {
            pl: 'U mnie jest... (Mam...)',
            ru: 'У меня есть...',
            explanation: 'W języku rosyjskim "posiadanie" wyrażamy konstrukcją "u kogo jest co".',
            examples: [
              { pl: 'Ty masz (U ciebie jest)', ru: 'У тебя есть' },
              { pl: 'On ma (U niego jest)', ru: 'У него есть' },
              { pl: 'Ona ma (U niej jest)', ru: 'У неё есть' },
              { pl: 'My mamy (U nas jest)', ru: 'У нас есть' },
            ]
          },
        ],
        sentences: [
          { pl: 'Kto to jest?', ru: 'Кто это?' },
          { pl: 'To jest mój tata.', ru: 'Это мой папа.' },
          { pl: 'Jak ma na imię twoja siostra?', ru: 'Как зовут твою сестру?' },
          { pl: 'Mam brata.', ru: 'У меня есть брат.' },
          { pl: 'Gdzie oni mieszkają?', ru: 'Где они живут?' },
        ],
        enumeratives: [
          { pl: '11', ru: 'одиннадцать' },
          { pl: '12', ru: 'двенадцать' },
          { pl: '13', ru: 'тринадцать' },
          { pl: '14', ru: 'четырнадцать' },
          { pl: '15', ru: 'пятнадцать' },
          { pl: '16', ru: 'шестнадцать' },
          { pl: '17', ru: 'семнадцать' },
          { pl: '18', ru: 'восемнадцать' },
          { pl: '19', ru: 'девятнадцать' },
          { pl: '20', ru: 'двадцать' },
        ],
        hardWords: [
          { pl: 'rodzina', ru: 'семья', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400' },
          { pl: 'rodzice', ru: 'родители', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
          { pl: 'starszy', ru: 'старший', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400' },
          { pl: 'młodszy', ru: 'младший', image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?w=400' },
          { pl: 'dzieci', ru: 'дети', image: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400' },
          { pl: 'wnuk', ru: 'внук' },
          { pl: 'wnuczka', ru: 'внучка', image: 'https://images.unsplash.com/photo-1496440737103-cd596325d314?w=400' },
          { pl: 'krewni', ru: 'родственники', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400' },
          { pl: 'człowiek', ru: 'человек', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
          { pl: 'ludzie', ru: 'люди', image: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400' },
        ],
      },
      {
        id: '4',
        name: 'Kraje i zawody',
        icon: 'Globe',
        dialog: `- Здравствуйте! Давайте познакомимся.|Dzień dobry! Zapoznajmy się.
- Меня зовут Анна. А вас?|Nazywam się Anna. A pan/pani?
- Меня зовут Иван. Очень приятно.|Nazywam się Iwan. Bardzo mi miło.
- Взаимно. Иван, где вы живёте?|Wzajemnie. Iwanie, gdzie pan mieszka?
- Я живу в Москве. А вы?|Mieszkam w Moskwie. A pani?
- А я живу в Варшаве.|A ja mieszkam w Warszawie.
- Вы говорите по-русски?|Czy mówi pan po rosyjsku?
- Да, немного. Я ещё учусь.|Tak, trochę. Jeszcze się uczę.
- Кто вы по профессии?|Kim pan jest z zawodu?
- Я инженер. А вы?|Jestem inżynierem. A pani?
- Я учительница, работаю в школе.|Jestem nauczycielką, pracuję w szkole.`,
        words: [
          { pl: 'Polska', ru: 'Польша' },
          { pl: 'Rosja', ru: 'Россия', image: 'https://images.unsplash.com/photo-1513326738677-b964603b136d?w=400' },
          { pl: 'Niemcy', ru: 'Германия', image: 'https://images.unsplash.com/photo-1467269204594-9661b134dd2b?w=400' },
          { pl: 'Francja', ru: 'Франция', image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400' },
          { pl: 'Anglia', ru: 'Англия', image: 'https://images.unsplash.com/photo-1486299267070-83823f5448dd?w=400' },
          { pl: 'Ameryka', ru: 'Америка', image: 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400' },
          { pl: 'Chiny', ru: 'Китай', image: 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400' },
          { pl: 'nauczyciel', ru: 'учитель', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400' },
          { pl: 'lekarz', ru: 'врач', image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=400' },
          { pl: 'student', ru: 'студент' },
        ],
        conjugations: [
          {
            title: 'Czasownik "жить" (mieszkać)',
            rows: [
              { pronoun: 'я', verb: 'живу' },
              { pronoun: 'ты', verb: 'живёшь' },
              { pronoun: 'он/она', verb: 'живёт' },
              { pronoun: 'мы', verb: 'живём' },
              { pronoun: 'вы', verb: 'живёте' },
              { pronoun: 'они', verb: 'живут' },
            ],
          },
          {
            title: 'Czasownik "говорить" (mówić)',
            rows: [
              { pronoun: 'я', verb: 'говорю' },
              { pronoun: 'ты', verb: 'говоришь' },
              { pronoun: 'он/она', verb: 'говорит' },
              { pronoun: 'мы', verb: 'говорим' },
              { pronoun: 'вы', verb: 'говорите' },
              { pronoun: 'они', verb: 'говорят' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Skąd jesteś? (Pochodzenie)',
            ru: 'Я из...',
            explanation: 'Używamy "из" + dopełniacz (Genitive).',
            examples: [
              { pl: 'Jestem z Polski', ru: 'Я из Польши' },
              { pl: 'Jestem z Rosji', ru: 'Я из России' },
              { pl: 'On jest z Niemiec', ru: 'Он из Германии' },
              { pl: 'Ona jest z Ameryki', ru: 'Она из Америки' },
              { pl: 'My jesteśmy z Anglii', ru: 'Мы из Англии' },
            ]
          },
          {
            pl: 'Mówić w języku...',
            ru: 'Говорить по-...',
            explanation: 'Używamy konstrukcji "по-" + przymiotnik zakończony na "-и".',
            examples: [
              { pl: 'Mówię po rosyjsku', ru: 'Я говорю по-русски' },
              { pl: 'Mówisz po polsku?', ru: 'Ты говоришь по-польски?' },
              { pl: 'Mówimy po angielsku', ru: 'Мы говорим по-английски' },
              { pl: 'On mówi po niemiecku', ru: 'Он говорит по-немецки' },
              { pl: 'Ona mówi po francusku', ru: 'Она говорит по-французски' },
            ]
          },
        ],
        sentences: [
          { pl: 'Gdzie pan/pani mieszka?', ru: 'Где вы живёте?' },
          { pl: 'Mówię trochę po rosyjsku.', ru: 'Я немного говорю по-русски.' },
          { pl: 'Kim jesteś z zawodu?', ru: 'Кто ты по профессии?' },
          { pl: 'Pracuję w biurze.', ru: 'Я работаю в офисе.' },
          { pl: 'Bardzo mi miło.', ru: 'Очень приятно.' },
        ],
        enumeratives: [
          { pl: 'polski', ru: 'польский' },
          { pl: 'rosyjski', ru: 'русский' },
          { pl: 'angielski', ru: 'английский' },
          { pl: 'niemiecki', ru: 'немецкий' },
          { pl: 'francuski', ru: 'французский' },
          { pl: 'chiński', ru: 'китайский' },
          { pl: 'hiszpański', ru: 'испанский' },
          { pl: 'włoski', ru: 'итальянский' },
        ],
        hardWords: [
          { pl: 'inżynier', ru: 'инженер', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400' },
          { pl: 'kucharz', ru: 'повар', image: 'https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?w=400' },
          { pl: 'nauczycielka', ru: 'учительница', image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=400' },
          { pl: 'szkoła', ru: 'школа', image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=400' },
          { pl: 'szpital', ru: 'больница' },
          { pl: 'biuro', ru: 'офис', image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400' },
          { pl: 'zawód', ru: 'профессия', image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400' },
          { pl: 'miło cię poznać', ru: 'приятно познакомиться' },
          { pl: 'narodowość', ru: 'национальность', image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400' },
          { pl: 'kraj', ru: 'страна', image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400' },
        ],
      },
      {
        id: '5',
        name: 'Na granicy',
        icon: 'Plane',
        dialog: `- Здравствуйте! Ваш паспорт и виза, пожалуйста.|Dzień dobry! Pański paszport i wiza, poproszę.
- Вот, пожалуйста. И мой паспорт, и паспорт моей жены.|Oto one. Zarówno mój paszport, jak i paszport mojej żony.
- Какова цель вашего визита?|Jaki jest cel pańskiej wizyty?
- Мы едем в отпуск к друзьям.|Jedziemy na urlop do przyjaciół.
- У вас есть вещи для декларирования?|Czy ma pan rzeczy do oclenia?
- Нет, только личные вещи в чемоданах.|Nie, tylko rzeczy osobiste w walizkach.
- Откройте этот большой чемодан, пожалуйста.|Proszę otworzyć tę dużą walizkę.
- Конечно. Здесь одежда, книги и один подарок.|Oczywiście. Tutaj są ubrania, książki i jeden prezent.
- Что это за конверт?|Co to za koperta?
- Это письмо для моего друга.|To jest list dla mojego przyjaciela.
- Хорошо. Всё в порядке. Счастливого пути!|Dobrze. Wszystko w porządku. Szczęśliwej drogi!
- Спасибо большое. До свидания!|Dziękuję bardzo. Do widzenia!`,
        words: [
          { pl: 'paszport', ru: 'паспорт', image: 'https://images.unsplash.com/photo-1544027993-37dbfe43562a?w=400' },
          { pl: 'wiza', ru: 'виза', image: 'https://images.unsplash.com/photo-1554774853-aae0a22c8aa4?w=400' },
          { pl: 'granica', ru: 'граница', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400' },
          { pl: 'walizka', ru: 'чемодан', image: 'https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=400' },
          { pl: 'bagaż', ru: 'багаж' },
          { pl: 'cło', ru: 'таможня', image: 'https://images.unsplash.com/photo-1520699049698-acd2fccb8cc8?w=400' },
          { pl: 'podpis', ru: 'подпись' },
          { pl: 'list', ru: 'письмо', image: 'https://images.unsplash.com/photo-1553413077-190dd305871c?w=400' },
          { pl: 'prezent', ru: 'подарок', image: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400' },
          { pl: 'mąż', ru: 'муж', image: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400' },
        ],
        conjugations: [
          {
            title: 'Rzeczownik "муж" (mąż)',
            rows: [
              { pronoun: 'mianownik', verb: 'муж' },
              { pronoun: 'dopełniacz', verb: 'мужа' },
              { pronoun: 'celownik', verb: 'мужу' },
              { pronoun: 'biernik', verb: 'мужа' },
              { pronoun: 'narzędnik', verb: 'мужем' },
              { pronoun: 'miejscownik', verb: 'муже' },
            ],
          },
          {
            title: 'Rzeczownik "чемодан" (walizka)',
            rows: [
              { pronoun: 'mianownik', verb: 'чемодан' },
              { pronoun: 'dopełniacz', verb: 'чемодана' },
              { pronoun: 'celownik', verb: 'чемодану' },
              { pronoun: 'biernik', verb: 'чемодан' },
              { pronoun: 'narzędnik', verb: 'чемоданом' },
              { pronoun: 'miejscownik', verb: 'чемодане' },
            ],
          },
          {
            title: 'Rzeczownik "письмо" (list)',
            rows: [
              { pronoun: 'mianownik', verb: 'письмо' },
              { pronoun: 'dopełniacz', verb: 'письма' },
              { pronoun: 'celownik', verb: 'письму' },
              { pronoun: 'biernik', verb: 'письмо' },
              { pronoun: 'narzędnik', verb: 'письмом' },
              { pronoun: 'miejscownik', verb: 'письме' },
            ],
          },
          {
            title: 'Czasownik "ехать" (jechać)',
            rows: [
              { pronoun: 'я', verb: 'еду' },
              { pronoun: 'ты', verb: 'едешь' },
              { pronoun: 'он/она', verb: 'едет' },
              { pronoun: 'мы', verb: 'едем' },
              { pronoun: 'вы', verb: 'едете' },
              { pronoun: 'они', verb: 'едут' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Cel wizyty',
            ru: 'Цель визита',
            explanation: 'Standardowe pytanie na granicy o powód przyjazdu.',
            examples: [
              { pl: 'Jaki jest cel wizyty?', ru: 'Какова цель визита?' },
              { pl: 'Mój cel to turystyka.', ru: 'Моя цель — туризм.' },
              { pl: 'Jadę do pracy.', ru: 'Я еду по работе.' },
            ]
          },
          {
            pl: 'Szczęśliwej drogi!',
            ru: 'Счастливого пути!',
            explanation: 'Tradycyjne życzenie dobrej podróży.',
          },
        ],
        sentences: [
          { pl: 'Poproszę pański paszport.', ru: 'Ваш паспорт, пожалуйста.' },
          { pl: 'Nie mam nic do oclenia.', ru: 'У меня нет вещей для декларирования.' },
          { pl: 'To jest mój bagaż.', ru: 'Это мой багаж.' },
          { pl: 'Gdzie jest granica?', ru: 'Где граница?' },
          { pl: 'Jadę do przyjaciół.', ru: 'Я еду к друзьям.' },
        ],
        enumeratives: [
          { pl: 'samolot', ru: 'самолёт' },
          { pl: 'pociąg', ru: 'поезд' },
          { pl: 'samochód', ru: 'машина' },
          { pl: 'autobus', ru: 'автобус' },
          { pl: 'statek', ru: 'корабль' },
          { pl: 'bilet', ru: 'билет' },
          { pl: 'miejsce', ru: 'место' },
          { pl: 'peron', ru: 'платформа' },
        ],
        hardWords: [
          { pl: 'deklaracja', ru: 'декларация', image: 'https://images.unsplash.com/photo-1554224155-1696413565d3?w=400' },
          { pl: 'kontrola', ru: 'контроль' },
          { pl: 'przepis', ru: 'правило', image: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400' },
          { pl: 'zakaz', ru: 'запрет' },
          { pl: 'pozwolenie', ru: 'разрешение' },
          { pl: 'obywatelstwo', ru: 'гражданство', image: 'https://images.unsplash.com/photo-1521295121783-8a321d551ad2?w=400' },
          { pl: 'celnik', ru: 'таможенник', image: 'https://images.unsplash.com/photo-1604328698692-f76ea9498e76?w=400' },
          { pl: 'przegląd', ru: 'осмотр' },
        ],
      },
      {
        id: '6',
        name: 'Na dworcu w Moskwie',
        icon: 'Train',
        dialog: `- Мамочка, Агата - твоя подружка?|Mamusiu, czy Agata jest twoją koleżanką?
- Да, дочка.|Tak, córeczko.
- Какая она?|Jaka ona jest?
- Красивая. У неё голубые глаза и светлые волосы...|Ładna. Ma niebieskie oczy, jasne włosy...
- Это она! Агата! Агата!|To ona! To ona!
- Маша, отпусти тётю. Слышишь меня? Это не Агата.|Masza! Puść panią! To nie jest Agata.
- Вы не Агата?|Nie jest pani Agata?
- Мне очень жаль, но я не Агата. Меня зовут Ева.|Przykro mi, ale nie. Mam na imię Ewa.
- Извините нас, пожалуйста, мы встречаем мою подругу и дочка очень волнуется.|Proszę nam wybaczyć! Czekamy na przyjazd mojej koleżanki i córka jest bardzo przejęta.
- Ничего страшного.|Nic złego się nie stało.
- Маша, веди себя прилично!|Masza, zachowuj się przyzwoicie!
- Мамочка, а ты давно не виделась с Агатой?|Mamusiu, jak długo nie widziałaś Agaty?
- Сто лет...|Sto lat...
- Ну, тогда ты её не узнаешь!|W takim razie ty jej nie poznasz!
- Почему?|Dlaczego?
- Она уже старая!|Ona już jest stara!
- И вовсе она не старая.|Wcale nie jest stara.
- А я говорю - старая!|Mówię ci, że jest!
- Она совсем не изменилась.|Ona w ogóle się nie zmieniła.
- Откуда ты знаешь?|Skąd wiesz?
- Она стоит за тобой и ждёт, когда ты с ней поздороваешься. Привет Агатка! Рада тебя видеть!|Ona stoi za tobą i czeka, aż się z nią przywitasz. Cześć Agatka! Cieszę się, że cię widzę!
- Лена! Как я по тебе соскучилась! А это твоя дочка?|Lena! Ależ stęskniłam się za tobą! A to twoja córka?
- Да, это мой сорванец.|Tak, to mój urwis.
- Как дела, Машенька?|Jak się masz, Maszeńka?
- Привет! Ты так долго ехала... Я устала тебя встречать!|Cześć! Tak długo jechałaś... Zmęczyłam się czekaniem na ciebie!
- Едем домой. Моя машина стоит недалеко от вокзала. Агата, дай мне твою сумку.|Jedziemy do domu. Mój samochód stoi niedaleko dworca. Agata, daj mi twoją torbę.`,
        words: [
          { pl: 'dworzec', ru: 'вокзал' },
          { pl: 'pasażer', ru: 'пассажир' },
          { pl: 'dziewczyna', ru: 'девушка', image: 'https://images.unsplash.com/photo-1517365830460-955ce3ccd263?w=400' },
          { pl: 'kobieta', ru: 'женщина', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400' },
          { pl: 'mężczyzna', ru: 'мужчина', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400' },
          { pl: 'oczy', ru: 'глаза' },
          { pl: 'włosy', ru: 'волосы', image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400' },
          { pl: 'przyjaciółka', ru: 'подруга', image: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=400' },
        ],
        conjugations: [
          {
            title: 'Czasownik "идти" (iść)',
            rows: [
              { pronoun: 'я', verb: 'иду' },
              { pronoun: 'ты', verb: 'идёшь' },
              { pronoun: 'он/она', verb: 'идёт' },
              { pronoun: 'мы', verb: 'идём' },
              { pronoun: 'вы', verb: 'идёте' },
              { pronoun: 'они', verb: 'идут' },
            ],
          },
          {
            title: 'Czasownik "нести" (nieść)',
            rows: [
              { pronoun: 'я', verb: 'несу' },
              { pronoun: 'ты', verb: 'несёшь' },
              { pronoun: 'он/она', verb: 'несёт' },
              { pronoun: 'мы', verb: 'несём' },
              { pronoun: 'вы', verb: 'несёте' },
              { pronoun: 'они', verb: 'несут' },
            ],
          },
          {
            title: 'Czasownik "везти" (wieźć)',
            rows: [
              { pronoun: 'я', verb: 'везу' },
              { pronoun: 'ты', verb: 'везёшь' },
              { pronoun: 'он/она', verb: 'везёт' },
              { pronoun: 'мы', verb: 'везём' },
              { pronoun: 'вы', verb: 'везёте' },
              { pronoun: 'они', verb: 'везут' },
            ],
          },
          {
            title: 'Czasownik "ждать" (czekać)',
            rows: [
              { pronoun: 'я', verb: 'жду' },
              { pronoun: 'ты', verb: 'ждёшь' },
              { pronoun: 'он/она', verb: 'ждёт' },
              { pronoun: 'мы', verb: 'ждём' },
              { pronoun: 'вы', verb: 'ждёте' },
              { pronoun: 'они', verb: 'ждут' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Zwroty grzecznościowe i codzienne',
            ru: 'Вежливые и повседневные фразы',
            explanation: 'Przydatne zwroty podczas spotkań i w codziennych sytuacjach.',
            examples: [
              { pl: 'Nic złego się nie stało', ru: 'Ничего страшного' },
              { pl: 'Bardzo mi przykro', ru: 'Мне очень жаль' },
              { pl: 'Zachowuj się przyzwoicie!', ru: 'Веди себя прилично!' },
              { pl: 'Cieszę się, że cię widzę!', ru: 'Рада тебя видеть!' },
            ]
          },
        ],
        sentences: [
          { pl: 'Jak się masz?', ru: 'Как дела?' },
          { pl: 'Skąd wiesz?', ru: 'Откуда ты знаешь?' },
          { pl: 'Ależ stęskniłam się za tobą!', ru: 'Как я по тебе соскучилась!' },
          { pl: 'Jaka ona jest?', ru: 'Какая она?' },
        ],
        enumeratives: [
          { pl: 'północ', ru: 'север' },
          { pl: 'południe', ru: 'юг' },
          { pl: 'wschód', ru: 'восток' },
          { pl: 'zachód', ru: 'запад' },
          { pl: 'północny wschód', ru: 'северо-восток' },
          { pl: 'południowy wschód', ru: 'юго-восток' },
          { pl: 'południowy zachód', ru: 'юго-запад' },
          { pl: 'północny zachód', ru: 'северо-запад' },
        ],
        hardWords: [
          { pl: 'przejmować się', ru: 'волноваться' },
          { pl: 'zmienić się', ru: 'измениться' },
          { pl: 'przywitać się', ru: 'поздороваться' },
          { pl: 'przeczytać', ru: 'прочитать' },
          { pl: 'pomóc', ru: 'помочь' },
          { pl: 'nieść', ru: 'нести' },
          { pl: 'wieźć', ru: 'везти' },
          { pl: 'czekać', ru: 'ждать' },
        ],
      },
      {
        id: '7',
        name: 'W klasie',
        icon: 'BookOpen',
        dialog: `- Доброе утро! Садитесь, пожалуйста.|Dzień dobry! Proszę usiąść.
- Где твоя тетрадь и домашнее задание?|Gdzie jest twój zeszyt i zadanie domowe?
- Извините, я забыл тетрадь дома.|Przepraszam, zapomniałem zeszytu w domu.
- Возьми ручку и напиши на листке бумаги сто раз: "Я не забуду домашнее задание".|Weź długopis i napisz na kartce sto razy: "Nie zapomnę zadania domowego"
- Хорошо, я напишу. Можно мне подойти к доске?|Dobrze, napiszę. Czy mogę podejść do tablicy?
- Да, подойди к доске и напиши мелом это слово.|Tak, podejdź do tablicy i napisz kredą to słowo.
- Какое слово мне написать?|Jakie słowo mam napisać?
- Напиши слово "школа".|Napisz słowo "szkoła".
- Готово. Я могу сесть на место?|Gotowe. Czy mogę usiąść na miejsce?
- Да, садись. Молодец.|Tak, siadaj. Zuch.`,
        words: [
          { pl: 'plecak', ru: 'рюкзак', image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400' },
          { pl: 'klasa', ru: 'класс', image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=400' },
          { pl: 'tablica', ru: 'доска', image: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400' },
          { pl: 'kreda', ru: 'мел' },
          { pl: 'zeszyt', ru: 'тетрадь' },
          { pl: 'długopis', ru: 'ручка' },
          { pl: 'ołówek', ru: 'карандаш' },
          { pl: 'zadanie domowe', ru: 'домашнее задание', image: 'https://images.unsplash.com/photo-1456406644174-8ddd4cd52a06?w=400' },
          { pl: 'kartka papieru', ru: 'листок бумаги', image: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400' },
          { pl: 'książka', ru: 'книга', image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400' },
        ],
        conjugations: [
          {
            title: 'Czasownik "писать" (pisać)',
            rows: [
              { pronoun: 'я', verb: 'пишу' },
              { pronoun: 'ты', verb: 'пишешь' },
              { pronoun: 'он/она', verb: 'пишет' },
              { pronoun: 'мы', verb: 'пишем' },
              { pronoun: 'вы', verb: 'пишете' },
              { pronoun: 'они', verb: 'пишут' },
            ],
          },
          {
            title: 'Czasownik "забыть" (zapomnieć)',
            rows: [
              { pronoun: 'я', verb: 'забуду' },
              { pronoun: 'ты', verb: 'забудешь' },
              { pronoun: 'он/она', verb: 'забудет' },
              { pronoun: 'мы', verb: 'забудем' },
              { pronoun: 'вы', verb: 'забудете' },
              { pronoun: 'они', verb: 'забудут' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Podejść do tablicy',
            ru: 'Подойти к доске',
            explanation: 'W języku rosyjskim używamy przyimka "к" z celownikiem, gdy mówimy o zbliżaniu się do kogoś lub czegoś.',
            examples: [
              { pl: 'Podejdź do tablicy!', ru: 'Подойди к доске!' },
              { pl: 'Idę do nauczyciela.', ru: 'Я иду к учителю.' },
            ]
          },
        ],
        sentences: [
          { pl: 'Proszę usiąść.', ru: 'Садитесь, пожалуйста.' },
          { pl: 'Gdzie jest twoje zadanie domowe?', ru: 'Где твоё домашнее задание?' },
          { pl: 'Piszę kredą na tablicy.', ru: 'Я пишу мелом на доске.' },
          { pl: 'Zapomniałem zeszytu.', ru: 'Я забыл тетрадь.' },
        ],
        enumeratives: [
          { pl: 'matematyka', ru: 'математика' },
          { pl: 'fizyka', ru: 'физика' },
          { pl: 'chemia', ru: 'химия' },
          { pl: 'biologia', ru: 'биология' },
          { pl: 'historia', ru: 'история' },
          { pl: 'geografia', ru: 'география' },
          { pl: 'język polski', ru: 'польский язык' },
          { pl: 'język angielski', ru: 'английский язык' },
          { pl: 'wychowanie fizyczne (WF)', ru: 'физкультура' },
          { pl: 'informatyka', ru: 'информатика' },
        ],
        hardWords: [
          { pl: 'uczyć się', ru: 'учиться' },
          { pl: 'uczeń', ru: 'ученик' },
          { pl: 'uczennica', ru: 'ученица' },
          { pl: 'pisać', ru: 'писать' },
          { pl: 'czytać', ru: 'читать' },
          { pl: 'pamiętać', ru: 'помнить' },
          { pl: 'zapomnieć', ru: 'забыть' },
          { pl: 'wiedzieć', ru: 'знать' },
        ],
      },
      {
        id: '8',
        name: 'W bani',
        icon: 'Flame',
        dialog: `- Привет! Пойдём завтра в баню?|Cześć! Pójdziemy jutro do bani?
- С удовольствием! Я давно не парился.|Z przyjemnością! Dawno się nie parzyłem.
- Не забудь шапку и полотенце.|Nie zapomnij czapki i ręcznika.
- А зачем в бане шапка?|A po co w bani czapka?
- Она защищает голову от жара.|Chroni głowę przed żarem.
- Понятно. А веник ты возьмёшь?|Jasne. A wiecheć weźmiesz?
- Конечно, берёзовый. Без веника баня не баня.|Oczywiście, brzozowy. Bez wiechcia bania to nie bania.
- Сколько времени сидят в парилке?|Ile czasu siedzi się w parzelni?
- Обычно десять минут, потом холодный душ.|Zwykle dziesięć minut, potem zimny prysznic.
- А что делают после бани?|A co się robi po bani?
- После бани мы пьём чай или квас.|Po bani pijemy herbatę albo kwas.
- Отлично! Тогда до завтра.|Świetnie! W takim razie do jutra.
- До завтра! С лёгким паром!|Do jutra! Lekkiej pary!`,
        words: [
          { pl: 'bania (łaźnia)', ru: 'баня' },
          { pl: 'wiecheć (witka brzozowa)', ru: 'веник' },
          { pl: 'para', ru: 'пар' },
          { pl: 'ręcznik', ru: 'полотенце' },
          { pl: 'czapka (banna)', ru: 'шапка' },
          { pl: 'mydło', ru: 'мыло' },
          { pl: 'piec', ru: 'печь' },
          { pl: 'kwas chlebowy', ru: 'квас' },
          { pl: 'samowar', ru: 'самовар' },
          { pl: 'klapki', ru: 'тапочки' },
        ],
        conjugations: [
          {
            title: 'Czasownik "париться" (parzyć się w bani)',
            rows: [
              { pronoun: 'я', verb: 'парюсь' },
              { pronoun: 'ты', verb: 'паришься' },
              { pronoun: 'он/она', verb: 'парится' },
              { pronoun: 'мы', verb: 'паримся' },
              { pronoun: 'вы', verb: 'паритесь' },
              { pronoun: 'они', verb: 'парятся' },
            ],
          },
          {
            title: 'Czasownik "пить" (pić)',
            rows: [
              { pronoun: 'я', verb: 'пью' },
              { pronoun: 'ты', verb: 'пьёшь' },
              { pronoun: 'он/она', verb: 'пьёт' },
              { pronoun: 'мы', verb: 'пьём' },
              { pronoun: 'вы', verb: 'пьёте' },
              { pronoun: 'они', verb: 'пьют' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Lekkiej pary! (powitanie po kąpieli)',
            ru: 'С лёгким паром',
            explanation:
              'Dosłownie "z lekką parą". Zwrot, którym wita się kogoś świeżo po bani lub po kąpieli - polski odpowiednik nie istnieje, po prostu się go zapamiętuje.',
            examples: [
              { pl: 'Lekkiej pary, sąsiedzie!', ru: 'С лёгким паром, сосед' },
              { pl: 'Dziękuję! Bania była świetna.', ru: 'Спасибо Баня была отличная' },
            ],
          },
          {
            pl: 'Iść do bani / być w bani',
            ru: 'Идти в баню',
            explanation:
              'Ten sam przyimek "в", ale dwa przypadki: kierunek (dokąd?) to biernik - "в баню", a miejsce (gdzie?) to miejscownik - "в бане".',
            examples: [
              { pl: 'Idę do bani.', ru: 'Я иду в баню' },
              { pl: 'Jestem w bani.', ru: 'Я в бане' },
              { pl: 'Oni siedzą w parzelni.', ru: 'Они сидят в парилке' },
            ],
          },
        ],
        sentences: [
          { pl: 'Bez wiechcia bania to nie bania.', ru: 'Без веника баня не баня.' },
          { pl: 'Nie zapomnij ręcznika.', ru: 'Не забудь полотенце.' },
          { pl: 'Po bani pijemy herbatę.', ru: 'После бани мы пьём чай.' },
          { pl: 'W parzelni jest bardzo gorąco.', ru: 'В парилке очень жарко.' },
          { pl: 'Czapka chroni głowę przed żarem.', ru: 'Шапка защищает голову от жара.' },
        ],
        enumeratives: [
          { pl: 'wiecheć brzozowy', ru: 'берёзовый веник' },
          { pl: 'wiecheć dębowy', ru: 'дубовый веник' },
          { pl: 'wiecheć eukaliptusowy', ru: 'эвкалиптовый веник' },
          { pl: 'parzelnia', ru: 'парилка' },
          { pl: 'przedbannik (szatnia)', ru: 'предбанник' },
          { pl: 'kamienie', ru: 'камни' },
          { pl: 'chochla', ru: 'ковш' },
          { pl: 'balia', ru: 'кадка' },
          { pl: 'przerębel', ru: 'прорубь' },
          { pl: 'zimny prysznic', ru: 'холодный душ' },
        ],
        hardWords: [
          { pl: 'parzyć się (w bani)', ru: 'париться' },
          { pl: 'grzać się', ru: 'греться' },
          { pl: 'pocić się', ru: 'потеть' },
          { pl: 'myć się', ru: 'мыться' },
          { pl: 'wycierać się', ru: 'вытираться' },
          { pl: 'ostygnąć', ru: 'остыть' },
          { pl: 'zanurzyć się', ru: 'окунуться' },
          { pl: 'odpoczywać', ru: 'отдыхать' },
          { pl: 'zapraszać', ru: 'приглашать' },
          { pl: 'gorąco', ru: 'жарко' },
        ],
      },
      {
        id: '9',
        name: 'Na randce',
        icon: 'Heart',
        dialog: `- Привет! Ты сегодня прекрасно выглядишь.|Cześć! Świetnie dziś wyglądasz.
- Спасибо, ты тоже. Давно ждёшь?|Dzięki, ty też. Długo czekasz?
- Нет, только пришёл. Пойдём в кафе?|Nie, dopiero przyszedłem. Pójdziemy do kawiarni?
- Пойдём. Я знаю уютное место недалеко.|Chodźmy. Znam przytulne miejsce niedaleko.
- Что ты будешь пить?|Co będziesz pić?
- Кофе, пожалуйста. А ты?|Poproszę kawę. A ty?
- Я возьму чай и десерт.|Ja wezmę herbatę i deser.
- Расскажи, чем ты занимаешься в свободное время.|Opowiedz, co robisz w wolnym czasie.
- Я люблю музыку и хожу в кино.|Lubię muzykę i chodzę do kina.
- Здорово! Мне тоже нравится кино.|Super! Mnie też podoba się kino.
- Может, сходим вместе в субботу?|Może pójdziemy razem w sobotę?
- С удовольствием. Ты мне очень нравишься.|Z przyjemnością. Bardzo mi się podobasz.
- Ты мне тоже. Можно тебя проводить?|Ty mnie też. Mogę cię odprowadzić?
- Конечно. Я хорошо провела вечер.|Jasne. Miło spędziłam wieczór.
- Я позвоню тебе завтра.|Zadzwonię do ciebie jutro.
- Буду ждать. Спокойной ночи!|Będę czekać. Dobranoc!`,
        words: [
          { pl: 'randka', ru: 'свидание' },
          { pl: 'miłość', ru: 'любовь' },
          { pl: 'kawiarnia', ru: 'кафе' },
          { pl: 'kwiaty', ru: 'цветы' },
          { pl: 'komplement', ru: 'комплимент' },
          { pl: 'kino', ru: 'кино' },
          { pl: 'spacer', ru: 'прогулка' },
          { pl: 'deser', ru: 'десерт' },
          { pl: 'wieczór', ru: 'вечер' },
          { pl: 'uśmiech', ru: 'улыбка' },
        ],
        conjugations: [
          {
            title: 'Czasownik "нравиться" (podobać się)',
            rows: [
              { pronoun: 'я', verb: 'нравлюсь' },
              { pronoun: 'ты', verb: 'нравишься' },
              { pronoun: 'он/она', verb: 'нравится' },
              { pronoun: 'мы', verb: 'нравимся' },
              { pronoun: 'вы', verb: 'нравитесь' },
              { pronoun: 'они', verb: 'нравятся' },
            ],
          },
          {
            title: 'Czasownik "любить" (kochać, lubić)',
            rows: [
              { pronoun: 'я', verb: 'люблю' },
              { pronoun: 'ты', verb: 'любишь' },
              { pronoun: 'он/она', verb: 'любит' },
              { pronoun: 'мы', verb: 'любим' },
              { pronoun: 'вы', verb: 'любите' },
              { pronoun: 'они', verb: 'любят' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Podobasz mi się (dosł. "ty mnie podobasz się")',
            ru: 'Ты мне нравишься',
            explanation:
              'Po rosyjsku to osoba, która się podoba, jest podmiotem, a ten, komu się podoba, stoi w celowniku: мне, тебе, ему. Dlatego czasownik zmienia się razem z osobą, która się podoba - "ты нравишься", ale "они нравятся".',
            examples: [
              { pl: 'On mi się podoba.', ru: 'Он мне нравится' },
              { pl: 'Podobam ci się?', ru: 'Я тебе нравлюсь' },
              { pl: 'Podoba mi się to miejsce.', ru: 'Мне нравится это место' },
            ],
          },
          {
            pl: 'Umówić się (dosł. "zgodzić się")',
            ru: 'Договориться о встрече',
            explanation:
              'Na spotkanie umawiamy się przez "договориться о" + miejscownik. Samo "свидание" to randka, ale "встреча" to każde spotkanie - i to drugie jest bezpieczniejsze, dopóki nie wiadomo, czy to randka.',
            examples: [
              { pl: 'Umówmy się na sobotę.', ru: 'Давай договоримся на субботу' },
              { pl: 'O której się spotkamy?', ru: 'Во сколько мы встретимся' },
              { pl: 'Zapraszam cię na randkę.', ru: 'Я приглашаю тебя на свидание' },
            ],
          },
        ],
        sentences: [
          { pl: 'Świetnie dziś wyglądasz.', ru: 'Ты сегодня прекрасно выглядишь.' },
          { pl: 'Bardzo mi się podobasz.', ru: 'Ты мне очень нравишься.' },
          { pl: 'Może pójdziemy do kina?', ru: 'Может, сходим в кино?' },
          { pl: 'Mogę cię odprowadzić?', ru: 'Можно тебя проводить?' },
          { pl: 'Miło spędziłam wieczór.', ru: 'Я хорошо провела вечер.' },
          { pl: 'Zadzwonię do ciebie jutro.', ru: 'Я позвоню тебе завтра.' },
        ],
        enumeratives: [
          { pl: 'róże', ru: 'розы' },
          { pl: 'czekolada', ru: 'шоколад' },
          { pl: 'muzeum', ru: 'музей' },
          { pl: 'teatr', ru: 'театр' },
          { pl: 'park', ru: 'парк' },
          { pl: 'nabrzeże', ru: 'набережная' },
          { pl: 'wystawa', ru: 'выставка' },
          { pl: 'koncert', ru: 'концерт' },
          { pl: 'lody', ru: 'мороженое' },
          { pl: 'taksówka', ru: 'такси' },
        ],
        hardWords: [
          { pl: 'tęsknić', ru: 'скучать' },
          { pl: 'spotykać się', ru: 'встречаться' },
          { pl: 'zakochać się', ru: 'влюбиться' },
          { pl: 'całować', ru: 'целовать' },
          { pl: 'przytulać', ru: 'обнимать' },
          { pl: 'odprowadzić', ru: 'проводить' },
          { pl: 'zadzwonić', ru: 'позвонить' },
          { pl: 'spóźniać się', ru: 'опаздывать' },
          { pl: 'uśmiechać się', ru: 'улыбаться' },
          { pl: 'nieśmiały', ru: 'застенчивый' },
        ],
      },
      {
        id: '10',
        name: 'Sport',
        icon: 'Dumbbell',
        dialog: `- Ты занимаешься спортом?|Uprawiasz sport?
- Да, я хожу в спортзал три раза в неделю.|Tak, chodzę na siłownię trzy razy w tygodniu.
- А я больше люблю бегать в парке.|A ja bardziej lubię biegać w parku.
- Как далеко ты бегаешь?|Jak daleko biegasz?
- Обычно пять километров.|Zwykle pięć kilometrów.
- А в футбол играешь?|A grasz w piłkę nożną?
- Играю по субботам с друзьями.|Gram w soboty z kolegami.
- За какую команду ты болеешь?|Jakiej drużynie kibicujesz?
- За местную. Вчера они выиграли матч.|Miejscowej. Wczoraj wygrali mecz.
- С каким счётом?|Jakim wynikiem?
- Два ноль.|Dwa zero.
- Поздравляю! А я вчера проиграл в теннис.|Gratuluję! A ja wczoraj przegrałem w tenisa.
- Ничего, в следующий раз повезёт.|Nic to, następnym razem się poszczęści.
- Пойдём завтра на тренировку вместе?|Pójdziemy jutro razem na trening?
- Давай! Только не забудь кроссовки.|Chodźmy! Tylko nie zapomnij butów sportowych.`,
        words: [
          { pl: 'sport', ru: 'спорт' },
          { pl: 'siłownia', ru: 'спортзал' },
          { pl: 'trening', ru: 'тренировка' },
          { pl: 'mecz', ru: 'матч' },
          { pl: 'drużyna', ru: 'команда' },
          { pl: 'zwycięstwo', ru: 'победа' },
          { pl: 'piłka', ru: 'мяч' },
          { pl: 'stadion', ru: 'стадион' },
          { pl: 'zawodnik', ru: 'игрок' },
          { pl: 'zawody', ru: 'соревнования' },
        ],
        conjugations: [
          {
            title: 'Czasownik "заниматься" (zajmować się, uprawiać)',
            rows: [
              { pronoun: 'я', verb: 'занимаюсь' },
              { pronoun: 'ты', verb: 'занимаешься' },
              { pronoun: 'он/она', verb: 'занимается' },
              { pronoun: 'мы', verb: 'занимаемся' },
              { pronoun: 'вы', verb: 'занимаетесь' },
              { pronoun: 'они', verb: 'занимаются' },
            ],
          },
          {
            title: 'Czasownik "играть" (grać)',
            rows: [
              { pronoun: 'я', verb: 'играю' },
              { pronoun: 'ты', verb: 'играешь' },
              { pronoun: 'он/она', verb: 'играет' },
              { pronoun: 'мы', verb: 'играем' },
              { pronoun: 'вы', verb: 'играете' },
              { pronoun: 'они', verb: 'играют' },
            ],
          },
          {
            title: 'Czasownik "бегать" (biegać)',
            rows: [
              { pronoun: 'я', verb: 'бегаю' },
              { pronoun: 'ты', verb: 'бегаешь' },
              { pronoun: 'он/она', verb: 'бегает' },
              { pronoun: 'мы', verb: 'бегаем' },
              { pronoun: 'вы', verb: 'бегаете' },
              { pronoun: 'они', verb: 'бегают' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Uprawiać sport (dosł. "zajmować się sportem")',
            ru: 'Заниматься спортом',
            explanation:
              'Po "заниматься" dyscyplina stoi w narzędniku (творительный), bez żadnego przyimka: спортом, плаванием, боксом. Polskie "uprawiać sport" ma biernik, więc łatwo tu machinalnie wstawić "спорт" - i to jest właśnie ten błąd.',
            examples: [
              { pl: 'Uprawiam sport.', ru: 'Я занимаюсь спортом' },
              { pl: 'Ona pływa (uprawia pływanie).', ru: 'Она занимается плаванием' },
              { pl: 'Jak długo trenujesz boks?', ru: 'Как давно ты занимаешься боксом' },
            ],
          },
          {
            pl: 'Kibicować (dosł. "chorować za kogoś")',
            ru: 'Болеть за',
            explanation:
              'Ten sam czasownik znaczy "chorować", ale z przyimkiem "за" i biernikiem znaczy "kibicować". "Я болею" to jestem chory, a "Я болею за Спартак" to kibicuję Spartakowi - o różnicy decyduje samo "за".',
            examples: [
              { pl: 'Komu kibicujesz?', ru: 'За кого ты болеешь' },
              { pl: 'Kibicuję miejscowej drużynie.', ru: 'Я болею за местную команду' },
              { pl: 'Cały stadion kibicował im.', ru: 'Весь стадион болел за них' },
            ],
          },
          {
            pl: 'Grać w piłkę nożną (dosł. "grać w futbol")',
            ru: 'Играть в футбол',
            explanation:
              'Gry i sporty biorą "играть в" + biernik (в футбол, в теннис, в шахматы), ale instrumenty muzyczne "играть на" + miejscownik (на гитаре). Jeden czasownik, dwa przyimki - zależnie od tego, w co albo na czym się gra.',
            examples: [
              { pl: 'Gramy w piłkę w sobotę.', ru: 'Мы играем в футбол в субботу' },
              { pl: 'Grasz w tenisa?', ru: 'Ты играешь в теннис' },
              { pl: 'On gra na gitarze.', ru: 'Он играет на гитаре' },
            ],
          },
        ],
        sentences: [
          { pl: 'Uprawiasz sport?', ru: 'Ты занимаешься спортом?' },
          { pl: 'Chodzę na siłownię trzy razy w tygodniu.', ru: 'Я хожу в спортзал три раза в неделю.' },
          { pl: 'Lubię biegać w parku.', ru: 'Я люблю бегать в парке.' },
          { pl: 'Wczoraj nasza drużyna wygrała mecz.', ru: 'Вчера наша команда выиграла матч.' },
          { pl: 'Jakiej drużynie kibicujesz?', ru: 'За какую команду ты болеешь?' },
          { pl: 'Jutro mam trening.', ru: 'Завтра у меня тренировка.' },
        ],
        enumeratives: [
          { pl: 'piłka nożna', ru: 'футбол' },
          { pl: 'koszykówka', ru: 'баскетбол' },
          { pl: 'siatkówka', ru: 'волейбол' },
          { pl: 'hokej', ru: 'хоккей' },
          { pl: 'pływanie', ru: 'плавание' },
          { pl: 'narty', ru: 'лыжи' },
          { pl: 'tenis', ru: 'теннис' },
          { pl: 'boks', ru: 'бокс' },
          { pl: 'kolarstwo', ru: 'велоспорт' },
          { pl: 'lekkoatletyka', ru: 'лёгкая атлетика' },
        ],
        hardWords: [
          { pl: 'wygrać', ru: 'выиграть' },
          { pl: 'przegrać', ru: 'проиграть' },
          { pl: 'trenować', ru: 'тренироваться' },
          { pl: 'pływać', ru: 'плавать' },
          { pl: 'skakać', ru: 'прыгать' },
          { pl: 'rzucać', ru: 'бросать' },
          { pl: 'sędzia', ru: 'судья' },
          { pl: 'bramka', ru: 'ворота' },
          { pl: 'buty sportowe', ru: 'кроссовки' },
          { pl: 'rozgrzewka', ru: 'разминка' },
        ],
      },
      {
        id: '11',
        name: 'Zakupy',
        icon: 'ShoppingCart',
        dialog: `- Здравствуйте! Чем могу помочь?|Dzień dobry! W czym mogę pomóc?
- Здравствуйте. Я ищу тёплую куртку.|Dzień dobry. Szukam ciepłej kurtki.
- Какой у вас размер?|Jaki ma pan rozmiar?
- Кажется, пятидесятый.|Chyba pięćdziesiąty.
- Вот эта. Хотите примерить?|Proszę, ta. Chce pan przymierzyć?
- Да. Где примерочная?|Tak. Gdzie jest przymierzalnia?
- Направо, за кассой.|Na prawo, za kasą.
- Немного велика. Есть размер поменьше?|Trochę za duża. Jest mniejszy rozmiar?
- Сейчас посмотрю. Да, есть.|Zaraz sprawdzę. Tak, jest.
- Отлично. Сколько она стоит?|Świetnie. Ile kosztuje?
- Три тысячи рублей, сейчас скидка.|Trzy tysiące rubli, teraz jest przecena.
- Беру. Можно заплатить картой?|Biorę. Mogę zapłacić kartą?
- Конечно. Вот чек.|Oczywiście. Oto paragon.
- Спасибо большое!|Dziękuję bardzo!
- Приходите ещё!|Zapraszamy ponownie!`,
        words: [
          { pl: 'sklep', ru: 'магазин' },
          { pl: 'cena', ru: 'цена' },
          { pl: 'kasa', ru: 'касса' },
          { pl: 'rozmiar', ru: 'размер' },
          { pl: 'kurtka', ru: 'куртка' },
          { pl: 'przecena', ru: 'скидка' },
          { pl: 'paragon', ru: 'чек' },
          { pl: 'karta', ru: 'карта' },
          { pl: 'pieniądze', ru: 'деньги' },
          { pl: 'klient', ru: 'покупатель' },
        ],
        conjugations: [
          {
            title: 'Czasownik "покупать" (kupować)',
            rows: [
              { pronoun: 'я', verb: 'покупаю' },
              { pronoun: 'ты', verb: 'покупаешь' },
              { pronoun: 'он/она', verb: 'покупает' },
              { pronoun: 'мы', verb: 'покупаем' },
              { pronoun: 'вы', verb: 'покупаете' },
              { pronoun: 'они', verb: 'покупают' },
            ],
          },
          {
            title: 'Czasownik "платить" (płacić)',
            rows: [
              { pronoun: 'я', verb: 'плачу' },
              { pronoun: 'ты', verb: 'платишь' },
              { pronoun: 'он/она', verb: 'платит' },
              { pronoun: 'мы', verb: 'платим' },
              { pronoun: 'вы', verb: 'платите' },
              { pronoun: 'они', verb: 'платят' },
            ],
          },
          {
            title: 'Czasownik "брать" (brać)',
            rows: [
              { pronoun: 'я', verb: 'беру' },
              { pronoun: 'ты', verb: 'берёшь' },
              { pronoun: 'он/она', verb: 'берёт' },
              { pronoun: 'мы', verb: 'берём' },
              { pronoun: 'вы', verb: 'берёте' },
              { pronoun: 'они', verb: 'берут' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Ile to kosztuje?',
            ru: 'Сколько это стоит',
            explanation:
              'Czasownik dopasowuje się do towaru, nie do ceny: jedna rzecz - "стоит", kilka - "стоят". Nie ma czegoś takiego jak "сколько стоит цена" - cena już siedzi w samym czasowniku.',
            examples: [
              { pl: 'Ile kosztuje ta kurtka?', ru: 'Сколько стоит эта куртка' },
              { pl: 'Ile kosztują te buty?', ru: 'Сколько стоят эти туфли' },
              { pl: 'To kosztuje tysiąc rubli.', ru: 'Это стоит тысячу рублей' },
            ],
          },
          {
            pl: 'Poproszę (dosł. "proszę dać")',
            ru: 'Дайте, пожалуйста',
            explanation:
              'Polskie "poproszę" nie ma odpowiednika jeden do jednego. W sklepie mówi się "Дайте, пожалуйста" albo krótko "Мне, пожалуйста" plus towar w bierniku. Samo "Я прошу" brzmi jak oficjalna prośba i w sklepie zgrzyta.',
            examples: [
              { pl: 'Poproszę chleb.', ru: 'Дайте, пожалуйста, хлеб' },
              { pl: 'Poproszę dwa kilo jabłek.', ru: 'Мне, пожалуйста, два килограмма яблок' },
              { pl: 'Wezmę tę koszulę.', ru: 'Я возьму эту рубашку' },
            ],
          },
          {
            pl: 'Płacić kartą',
            ru: 'Платить картой',
            explanation:
              'Sposób zapłaty stoi w narzędniku, bez przyimka: картой, наличными. Ta sama konstrukcja co "заниматься спортом" - polskie "kartą" ma tu wyjątkowo ten sam narzędnik, więc raz zapamiętane działa.',
            examples: [
              { pl: 'Mogę zapłacić kartą?', ru: 'Можно заплатить картой' },
              { pl: 'Płacę gotówką.', ru: 'Я плачу наличными' },
              { pl: 'Przyjmujecie karty?', ru: 'Вы принимаете карты' },
            ],
          },
        ],
        sentences: [
          { pl: 'Szukam ciepłej kurtki.', ru: 'Я ищу тёплую куртку.' },
          { pl: 'Gdzie jest przymierzalnia?', ru: 'Где примерочная?' },
          { pl: 'Jest mniejszy rozmiar?', ru: 'Есть размер поменьше?' },
          { pl: 'Mam tylko gotówkę.', ru: 'У меня только наличные.' },
          { pl: 'Chcę to zwrócić.', ru: 'Я хочу это вернуть.' },
          { pl: 'To za drogo.', ru: 'Это слишком дорого.' },
        ],
        enumeratives: [
          { pl: 'piekarnia', ru: 'булочная' },
          { pl: 'apteka', ru: 'аптека' },
          { pl: 'targ', ru: 'рынок' },
          { pl: 'centrum handlowe', ru: 'торговый центр' },
          { pl: 'koszula', ru: 'рубашка' },
          { pl: 'spodnie', ru: 'брюки' },
          { pl: 'sukienka', ru: 'платье' },
          { pl: 'buty', ru: 'туфли' },
          { pl: 'torba', ru: 'сумка' },
          { pl: 'portfel', ru: 'кошелёк' },
        ],
        hardWords: [
          { pl: 'sprzedawać', ru: 'продавать' },
          { pl: 'zwrot towaru', ru: 'возврат' },
          { pl: 'przymierzyć', ru: 'примерить' },
          { pl: 'wybierać', ru: 'выбирать' },
          { pl: 'kosztować', ru: 'стоить' },
          { pl: 'drogi', ru: 'дорогой' },
          { pl: 'tani', ru: 'дешёвый' },
          { pl: 'reszta', ru: 'сдача' },
          { pl: 'gotówka', ru: 'наличные' },
          { pl: 'sprzedawca', ru: 'продавец' },
        ],
      },
      {
        id: '12',
        name: 'U lekarza',
        icon: 'Stethoscope',
        dialog: `- Здравствуйте, доктор! Можно войти?|Dzień dobry, panie doktorze! Można wejść?
- Да, проходите, садитесь. На что жалуетесь?|Tak, proszę wejść i usiąść. Co panu dolega?
- У меня болят горло и голова.|Bolą mnie gardło i głowa.
- Давно это началось?|Dawno się to zaczęło?
- Два дня назад. Вчера вечером поднялась температура.|Dwa dni temu. Wczoraj wieczorem podniosła się temperatura.
- Какая у вас температура?|Jaką ma pan temperaturę?
- Тридцать восемь и пять.|Trzydzieści osiem i pięć.
- Кашель или насморк есть?|Jest kaszel albo katar?
- Кашля нет, но есть сильный насморк.|Kaszlu nie ma, ale jest silny katar.
- Откройте рот и скажите «а». Горло красное.|Proszę otworzyć usta i powiedzieć „a”. Gardło jest czerwone.
- Это серьёзно, доктор?|Czy to poważne, panie doktorze?
- Нет, у вас обычная простуда. Я выпишу вам рецепт.|Nie, ma pan zwykłe przeziębienie. Wypiszę panu receptę.
- Как принимать лекарство?|Jak przyjmować lekarstwo?
- По одной таблетке три раза в день после еды. И пейте много тёплого чая.|Po jednej tabletce trzy razy dziennie po jedzeniu. I proszę pić dużo ciepłej herbaty.
- Спасибо, доктор. До свидания!|Dziękuję, panie doktorze. Do widzenia!
- Выздоравливайте! Приходите в пятницу на осмотр.|Zdrowia życzę! Proszę przyjść w piątek na kontrolę.`,
        words: [
          { pl: 'głowa', ru: 'голова' },
          { pl: 'gardło', ru: 'горло' },
          { pl: 'brzuch', ru: 'живот' },
          { pl: 'plecy', ru: 'спина' },
          { pl: 'ręka', ru: 'рука' },
          { pl: 'noga', ru: 'нога' },
          { pl: 'ząb', ru: 'зуб' },
          { pl: 'temperatura (gorączka)', ru: 'температура' },
          { pl: 'lekarstwo', ru: 'лекарство' },
          { pl: 'recepta', ru: 'рецепт' },
        ],
        conjugations: [
          {
            title: 'Czasownik "болеть" (chorować)',
            rows: [
              { pronoun: 'я', verb: 'болею' },
              { pronoun: 'ты', verb: 'болеешь' },
              { pronoun: 'он/она', verb: 'болеет' },
              { pronoun: 'мы', verb: 'болеем' },
              { pronoun: 'вы', verb: 'болеете' },
              { pronoun: 'они', verb: 'болеют' },
            ],
          },
          {
            title: 'Czasownik "чувствовать" (czuć)',
            rows: [
              { pronoun: 'я', verb: 'чувствую' },
              { pronoun: 'ты', verb: 'чувствуешь' },
              { pronoun: 'он/она', verb: 'чувствует' },
              { pronoun: 'мы', verb: 'чувствуем' },
              { pronoun: 'вы', verb: 'чувствуете' },
              { pronoun: 'они', verb: 'чувствуют' },
            ],
          },
          {
            title: 'Czasownik "принимать" (przyjmować, zażywać)',
            rows: [
              { pronoun: 'я', verb: 'принимаю' },
              { pronoun: 'ты', verb: 'принимаешь' },
              { pronoun: 'он/она', verb: 'принимает' },
              { pronoun: 'мы', verb: 'принимаем' },
              { pronoun: 'вы', verb: 'принимаете' },
              { pronoun: 'они', verb: 'принимают' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Boli mnie... (dosł. "u mnie boli")',
            ru: 'У меня болит',
            explanation:
              'Po rosyjsku ból "jest u kogoś": у меня, у тебя, у него. To, co boli, stoi w mianowniku i rządzi czasownikiem: jedna rzecz - "болит", kilka - "болят". Nie tłumacz dosłownie "меня болит" - to częsty błąd Polaków.',
            examples: [
              { pl: 'Boli mnie głowa.', ru: 'У меня болит голова' },
              { pl: 'Bolą mnie nogi.', ru: 'У меня болят ноги' },
              { pl: 'Boli cię brzuch?', ru: 'У тебя болит живот' },
              { pl: 'Dziecko boli ząb.', ru: 'У ребёнка болит зуб' },
            ],
          },
          {
            pl: 'Jak się czujesz?',
            ru: 'Как ты себя чувствуешь',
            explanation:
              'Polskie "czuć się" to po rosyjsku "чувствовать себя" - z osobnym słowem "себя", a nie z końcówką -ся. "Себя" nie zmienia się przez osoby: я чувствую себя, ты чувствуешь себя, они чувствуют себя.',
            examples: [
              { pl: 'Czuję się źle.', ru: 'Я чувствую себя плохо' },
              { pl: 'Czuję się już lepiej.', ru: 'Я чувствую себя уже лучше' },
              { pl: 'Jak się pan czuje?', ru: 'Как вы себя чувствуете' },
            ],
          },
          {
            pl: 'Chorować na grypę',
            ru: 'Болеть гриппом',
            explanation:
              'Chorować "na coś" to "болеть" plus narzędnik, bez żadnego przyimka: болеть гриппом, болеть ангиной. Nie myl z "болеть за" (kibicować) ani z "болит" (boli) - to trzy różne konstrukcje jednego czasownika.',
            examples: [
              { pl: 'On choruje na grypę.', ru: 'Он болеет гриппом' },
              { pl: 'Rzadko choruję.', ru: 'Я редко болею' },
              { pl: 'Dzieci często chorują zimą.', ru: 'Дети часто болеют зимой' },
            ],
          },
        ],
        sentences: [
          { pl: 'Co panu dolega?', ru: 'На что вы жалуетесь?' },
          { pl: 'Mam gorączkę.', ru: 'У меня температура.' },
          { pl: 'Muszę iść do lekarza.', ru: 'Мне нужно идти к врачу.' },
          { pl: 'Proszę otworzyć usta.', ru: 'Откройте рот, пожалуйста.' },
          { pl: 'Przyjmuję lekarstwo trzy razy dziennie.', ru: 'Я принимаю лекарство три раза в день.' },
          { pl: 'Wracaj do zdrowia!', ru: 'Выздоравливай!' },
        ],
        enumeratives: [
          { pl: 'poniedziałek', ru: 'понедельник' },
          { pl: 'wtorek', ru: 'вторник' },
          { pl: 'środa', ru: 'среда' },
          { pl: 'czwartek', ru: 'четверг' },
          { pl: 'piątek', ru: 'пятница' },
          { pl: 'sobota', ru: 'суббота' },
          { pl: 'niedziela', ru: 'воскресенье' },
          { pl: 'wczoraj', ru: 'вчера' },
          { pl: 'dzisiaj', ru: 'сегодня' },
          { pl: 'jutro', ru: 'завтра' },
        ],
        hardWords: [
          { pl: 'przeziębienie', ru: 'простуда' },
          { pl: 'kaszel', ru: 'кашель' },
          { pl: 'katar', ru: 'насморк' },
          { pl: 'tabletka', ru: 'таблетка' },
          { pl: 'zastrzyk', ru: 'укол' },
          { pl: 'ciśnienie', ru: 'давление' },
          { pl: 'pielęgniarka', ru: 'медсестра' },
          { pl: 'przychodnia', ru: 'поликлиника' },
          { pl: 'pogotowie ratunkowe', ru: 'скорая помощь' },
          { pl: 'wyzdrowieć', ru: 'выздороветь' },
        ],
      },
    ],
  },
  {
    id: 'stanag1',
    name: 'STANAG 1',
    lessons: [
      {
        id: 'stanag-1-lesson',
        name: 'STANAG 1 - Podstawy Wojskowe',
        icon: 'Shield',
        dialog: `- Привет, сержант! Как прошла сегодня тренировка?|Cześć, sierżancie! Jak poszedł dzisiejszy trening?
- Отлично, рядовой. Мы отрабатывали наземную операцию.|Świetnie, szeregowy. Ćwiczyliśmy operację lądową.
- Я слышал, что скоро будут военные учения.|Słyszałem, że wkrótce będą ćwiczenia wojskowe.
- Да, на военном полигоне. Мы должны быть готовы к защите Родины.|Tak, na poligonie wojskowym. Musimy być gotowi do obrony Ojczyzny.
- Я служу в армии уже три года. Это моя обязанность.|Służę w armii już trzy lata. To mój obowiązek.
- Хорошо, рядовой. Армия требует дисциплины и отваги. Сейчас время для рапорта.|Dobrze, szeregowy. Armia wymaga dyscypliny i odwagi. Teraz czas na raport.
- Разрешите доложить! Все системы вооружения в порядке.|Pozwólcie zameldować! Wszystkie systemy uzbrojenia są w porządku.
- Отлично. Мы должны быть готовы ко всему, даже к вооруженному нападению.|Doskonale. Musimy być gotowi na wszystko, nawet na napaść zbrojną.
- Так точно!|Tak jest!`,
        words: [
          { pl: 'wojna', ru: 'война' },
          { pl: 'operacja lądowa', ru: 'наземная операция' },
          { pl: 'ja służę w armii', ru: 'Я служу в армии' },
          { pl: 'armia', ru: 'Армия' },
          { pl: 'siły zbrojne', ru: 'Вооруженные силы' },
          { pl: 'ćwiczenia wojskowe', ru: 'военные учения' },
          { pl: 'poligon wojskowy', ru: 'военный полигон' },
          { pl: 'uzbrojenie', ru: 'вооружение' },
          { pl: 'desant', ru: 'десант' },
          { pl: 'militaryzacja', ru: 'милитаризация' },
          { pl: 'linia ognia', ru: 'линия огня' },
          { pl: 'napaść zbrojna', ru: 'вооруженное нападение' },
          { pl: 'obrona ojczyzny', ru: 'защита Родины' },
          { pl: 'obrona państwa', ru: 'государственная оборона' },
          { pl: 'dowodzić', ru: 'командовать' },
          { pl: 'dowodzenie', ru: 'командование' },
          { pl: 'konflikt zbrojny', ru: 'вооруженный конфликт' },
          { pl: 'przeciwnik', ru: 'противник' },
          { pl: 'plan pokojowy', ru: 'мирный план' },
          { pl: 'sojusznik', ru: 'союзник' },
          { pl: 'raport', ru: 'отчет' },
          { pl: 'przysięga wojskowa', ru: 'военная присяга' },
        ],
        conjugations: [
          {
            title: 'Czasownik "служить" (służyć)',
            rows: [
              { pronoun: 'я', verb: 'служу' },
              { pronoun: 'ты', verb: 'служишь' },
              { pronoun: 'он/она', verb: 'служит' },
              { pronoun: 'мы', verb: 'служим' },
              { pronoun: 'вы', verb: 'служите' },
              { pronoun: 'они', verb: 'служат' },
            ],
          },
          {
            title: 'Czasownik "командовать" (dowodzić)',
            rows: [
              { pronoun: 'я', verb: 'командую' },
              { pronoun: 'ты', verb: 'командуешь' },
              { pronoun: 'он/она', verb: 'командует' },
              { pronoun: 'мы', verb: 'командуем' },
              { pronoun: 'вы', verb: 'командуете' },
              { pronoun: 'они', verb: 'командуют' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Służyć w armii',
            ru: 'Служить в армии',
            explanation: 'Używamy przyimka "в" (w) z miejscownikiem (prepositional case) dla instytucji takich jak armia.',
            examples: [
              { pl: 'On służy w marynarce wojennej.', ru: 'Он служит на флоте.' },
              { pl: 'Mój brat służy w wojsku.', ru: 'Мой брат служит в армии.' },
            ]
          },
          {
            pl: 'Obrona Ojczyzny',
            ru: 'Защита Родины',
            explanation: 'Wyrażenie "ochrona Ojczyzny" często występuje w języku rosyjskim jako stałe połączenie.',
          },
        ],
        sentences: [
          { pl: 'Rozpoczynają się ćwiczenia wojskowe.', ru: 'Начинаются военные учения.' },
          { pl: 'Dowodzę operacją lądową.', ru: 'Я командую наземной операцией.' },
          { pl: 'Obrona państwa to nasz obowiązek.', ru: 'Оборона государства - наша обязанность.' },
          { pl: 'Mamy nowego sojusznika.', ru: 'У нас новый союзник.' },
          { pl: 'Przygotowujemy raport.', ru: 'Мы готовим отчет.' },
        ],
        enumeratives: [
          { pl: 'Szeregowy', ru: 'Рядовой' },
          { pl: 'Starszy szeregowy', ru: 'Ефрейтор' },
          { pl: 'Sierżant', ru: 'Сержант' },
          { pl: 'Starszy sierżant', ru: 'Старший сержант' },
          { pl: 'Chorąży', ru: 'Прапорщик' },
          { pl: 'Porucznik', ru: 'Лейтенант' },
          { pl: 'Kapitan', ru: 'Капитан' },
          { pl: 'Major', ru: 'Майор' },
          { pl: 'Pułkownik', ru: 'Полковник' },
          { pl: 'Generał', ru: 'Генерал' },
        ],
        hardWords: [
          { pl: 'pokój', ru: 'мир' },
          { pl: 'konflikt', ru: 'конфликт' },
          { pl: 'dyplomacja', ru: 'дипломатия' },
          { pl: 'stolica', ru: 'столица' },
          { pl: 'dowódca', ru: 'командир' },
          { pl: 'żołnierz', ru: 'солдат' },
          { pl: 'atak', ru: 'атака' },
          { pl: 'obrona', ru: 'оборона' },
          { pl: 'rozejm', ru: 'перемирие' },
          { pl: 'negocjacje', ru: 'переговоры' },
        ],
      },
    ],
  },
  {
    id: 'stanag2',
    name: 'STANAG 2',
    lessons: [
      {
        id: 'stanag-2-lesson',
        name: 'STANAG 2 - Służba i meldunki',
        icon: 'Radio',
        dialog: `- Товарищ майор, разрешите доложить!|Panie majorze, proszę o pozwolenie na złożenie meldunku!
- Докладывайте, капитан. Какая обстановка в районе?|Meldujcie, kapitanie. Jaka jest sytuacja w rejonie?
- Обстановка спокойная. Ночью наш взвод патрулировал дорогу к мосту.|Sytuacja jest spokojna. W nocy nasz pluton patrolował drogę do mostu.
- Были какие-нибудь происшествия?|Czy były jakieś zdarzenia?
- В четыре утра разведка обнаружила неизвестную машину у блокпоста.|O czwartej rano rozpoznanie wykryło nieznany samochód przy posterunku kontrolnym.
- Какие меры вы приняли?|Jakie działania podjęliście?
- Мы остановили машину и проверили документы. Это были местные жители.|Zatrzymaliśmy samochód i sprawdziliśmy dokumenty. To byli miejscowi mieszkańcy.
- Потери есть?|Są straty?
- Потерь нет. Техника в порядке, связь работает.|Strat nie ma. Sprzęt jest sprawny, łączność działa.
- Хорошо. Как дела со снабжением?|Dobrze. Jak wygląda zaopatrzenie?
- Боеприпасов достаточно, но нам нужны топливо и вода.|Amunicji jest dość, ale potrzebujemy paliwa i wody.
- Понял. Завтра в шесть утра прибудет колонна с гуманитарной помощью.|Zrozumiałem. Jutro o szóstej rano przybędzie kolumna z pomocą humanitarną.
- Какая у нас задача?|Jakie mamy zadanie?
- Ваша рота будет охранять колонну и обеспечивать безопасность гражданского населения.|Wasza kompania będzie ochraniać kolumnę i zapewniać bezpieczeństwo ludności cywilnej.
- Есть! Разрешите идти?|Tak jest! Czy mogę odejść?
- Идите. Доклад жду в восемнадцать ноль-ноль.|Idźcie. Na meldunek czekam o osiemnastej zero zero.`,
        words: [
          { pl: 'jednostka wojskowa', ru: 'воинская часть' },
          { pl: 'pododdział', ru: 'подразделение' },
          { pl: 'sztab', ru: 'штаб' },
          { pl: 'wojska lądowe', ru: 'сухопутные войска' },
          { pl: 'siły powietrzne', ru: 'военно-воздушные силы' },
          { pl: 'marynarka wojenna', ru: 'военно-морской флот' },
          { pl: 'misja pokojowa', ru: 'миротворческая миссия' },
          { pl: 'rozkaz', ru: 'приказ' },
          { pl: 'zadanie', ru: 'задача' },
          { pl: 'meldunek', ru: 'доклад' },
          { pl: 'sytuacja (położenie)', ru: 'обстановка' },
          { pl: 'rozpoznanie', ru: 'разведка' },
          { pl: 'łączność', ru: 'связь' },
          { pl: 'zaopatrzenie', ru: 'снабжение' },
          { pl: 'amunicja', ru: 'боеприпасы' },
          { pl: 'sprzęt wojskowy', ru: 'военная техника' },
          { pl: 'straty', ru: 'потери' },
          { pl: 'bezpieczeństwo', ru: 'безопасность' },
          { pl: 'zagrożenie', ru: 'угроза' },
          { pl: 'ludność cywilna', ru: 'гражданское население' },
          { pl: 'pomoc humanitarna', ru: 'гуманитарная помощь' },
          { pl: 'posterunek kontrolny', ru: 'блокпост' },
        ],
        conjugations: [
          {
            title: 'Czasownik "докладывать" (meldować)',
            rows: [
              { pronoun: 'я', verb: 'докладываю' },
              { pronoun: 'ты', verb: 'докладываешь' },
              { pronoun: 'он/она', verb: 'докладывает' },
              { pronoun: 'мы', verb: 'докладываем' },
              { pronoun: 'вы', verb: 'докладываете' },
              { pronoun: 'они', verb: 'докладывают' },
            ],
          },
          {
            title: 'Czasownik "участвовать" (uczestniczyć)',
            rows: [
              { pronoun: 'я', verb: 'участвую' },
              { pronoun: 'ты', verb: 'участвуешь' },
              { pronoun: 'он/она', verb: 'участвует' },
              { pronoun: 'мы', verb: 'участвуем' },
              { pronoun: 'вы', verb: 'участвуете' },
              { pronoun: 'они', verb: 'участвуют' },
            ],
          },
          {
            title: 'Czas przeszły: "выполнить" (wykonać)',
            rows: [
              { pronoun: 'он', verb: 'выполнил' },
              { pronoun: 'она', verb: 'выполнила' },
              { pronoun: 'оно', verb: 'выполнило' },
              { pronoun: 'мы / вы / они', verb: 'выполнили' },
            ],
          },
          {
            title: 'Czas przyszły: "выполнить" (wykonać)',
            rows: [
              { pronoun: 'я', verb: 'выполню' },
              { pronoun: 'ты', verb: 'выполнишь' },
              { pronoun: 'он/она', verb: 'выполнит' },
              { pronoun: 'мы', verb: 'выполним' },
              { pronoun: 'вы', verb: 'выполните' },
              { pronoun: 'они', verb: 'выполнят' },
            ],
          },
        ],
        unusualPhrases: [
          {
            pl: 'Uczestniczyć w ćwiczeniach',
            ru: 'Участвовать в учениях',
            explanation:
              'Участвовать в + miejscownik, jak polskie "w czymś". Bardziej oficjalny odpowiednik to "принимать участие в..." (brać udział w...) - w meldunkach i komunikatach prasowych spotkasz obie formy.',
            examples: [
              { pl: 'Nasza kompania uczestniczy w ćwiczeniach.', ru: 'Наша рота участвует в учениях.' },
              { pl: 'Braliśmy udział w misji pokojowej.', ru: 'Мы принимали участие в миротворческой миссии.' },
              { pl: 'On uczestniczył w operacji.', ru: 'Он участвовал в операции.' },
            ],
          },
          {
            pl: 'Dowodzić batalionem',
            ru: 'Командовать батальоном',
            explanation:
              'Командовать łączy się z narzędnikiem (kim? czym?), tak jak polskie "dowodzić". Ale rzeczownik "командир" wymaga dopełniacza: командир батальона - dowódca batalionu.',
            examples: [
              { pl: 'Major dowodzi batalionem.', ru: 'Майор командует батальоном.' },
              { pl: 'On jest dowódcą kompanii.', ru: 'Он командир роты.' },
              { pl: 'Kto dowodzi tą jednostką?', ru: 'Кто командует этой частью?' },
            ],
          },
          {
            pl: 'Zgodnie z rozkazem',
            ru: 'Согласно приказу',
            explanation:
              'Согласно wymaga celownika, nie dopełniacza: согласно приказу, согласно плану. Polskie "na rozkaz" to "по приказу" - też z celownikiem.',
            examples: [
              { pl: 'Działamy zgodnie z rozkazem.', ru: 'Мы действуем согласно приказу.' },
              { pl: 'Zgodnie z planem ćwiczenia zaczną się w poniedziałek.', ru: 'Согласно плану, учения начнутся в понедельник.' },
              { pl: 'Na rozkaz dowódcy wróciliśmy do bazy.', ru: 'По приказу командира мы вернулись на базу.' },
            ],
          },
          {
            pl: 'Zameldować o sytuacji',
            ru: 'Доложить об обстановке',
            explanation:
              'Доложить о + miejscownik (przed samogłoską "об"). Komu meldujemy - w celowniku: доложить командиру. Meldunek otwiera formuła "Разрешите доложить!", a zamyka go zwykle "Доклад окончен".',
            examples: [
              { pl: 'Zameldowałem dowódcy o sytuacji.', ru: 'Я доложил командиру об обстановке.' },
              { pl: 'Proszę zameldować o stratach.', ru: 'Доложите о потерях.' },
              { pl: 'Zadanie wykonane.', ru: 'Задача выполнена.' },
            ],
          },
        ],
        sentences: [
          { pl: 'Wczoraj nasz pododdział wykonał zadanie.', ru: 'Вчера наше подразделение выполнило задачу.' },
          { pl: 'W zeszłym roku służyłem na misji pokojowej.', ru: 'В прошлом году я служил в миротворческой миссии.' },
          { pl: 'Jutro o szóstej rano zaczynamy patrol.', ru: 'Завтра в шесть утра мы начинаем патрулирование.' },
          { pl: 'Sytuacja w rejonie jest spokojna.', ru: 'Обстановка в районе спокойная.' },
          { pl: 'Strat nie ma, wszyscy wrócili do bazy.', ru: 'Потерь нет, все вернулись на базу.' },
          { pl: 'Potrzebujemy posiłków i amunicji.', ru: 'Нам нужны подкрепление и боеприпасы.' },
          { pl: 'Dowódca wydał rozkaz ewakuować ludność cywilną.', ru: 'Командир отдал приказ эвакуировать гражданское население.' },
        ],
        enumeratives: [
          { pl: 'drużyna', ru: 'отделение' },
          { pl: 'pluton', ru: 'взвод' },
          { pl: 'kompania', ru: 'рота' },
          { pl: 'batalion', ru: 'батальон' },
          { pl: 'pułk', ru: 'полк' },
          { pl: 'brygada', ru: 'бригада' },
          { pl: 'dywizja', ru: 'дивизия' },
          { pl: 'korpus', ru: 'корпус' },
        ],
        hardWords: [
          { pl: 'zameldować', ru: 'доложить' },
          { pl: 'wykonać zadanie', ru: 'выполнить задачу' },
          { pl: 'wydać rozkaz', ru: 'отдать приказ' },
          { pl: 'patrolować', ru: 'патрулировать' },
          { pl: 'ochraniać', ru: 'охранять' },
          { pl: 'zapewniać', ru: 'обеспечивать' },
          { pl: 'wykryć', ru: 'обнаружить' },
          { pl: 'ewakuować', ru: 'эвакуировать' },
          { pl: 'natarcie', ru: 'наступление' },
          { pl: 'odwrót', ru: 'отступление' },
          { pl: 'posiłki (wsparcie)', ru: 'подкрепление' },
          { pl: 'gotowość bojowa', ru: 'боевая готовность' },
        ],
      },
    ],
  },
];
