import type { PythonChallenge } from "./types";

export {};

const $ = (id: string): any => document.getElementById(id);

const challengeSets: Record<string, PythonChallenge[]> = {
  "8В": [
    {
      title: "Знайдіть суму",
      summary: "Додайте два числа за допомогою Python і виведіть результат.",
      task: "Знайдіть суму змінних a = 8 і b = 9 та виведіть результат. Перевірка також запустить програму з іншими числами.",
      starter:
        "# Додайте два числа та виведіть суму\na = 8\nb = 9\nprint(a + b)",
      expected: "17",
      variants: [
        { inputs: { a: 2, b: 7 }, expected: "9" },
        { inputs: { a: 13, b: 4 }, expected: "17" },
      ],
    },
    {
      title: "Привітаймо Python",
      summary: "Навчіться виводити текст на екран.",
      task: "Виведіть фразу: Привіт, Python!",
      starter: "# Виведіть привітання\n",
      expected: "Привіт, Python!",
    },
    {
      title: "Помножте числа",
      summary: "Використайте оператор множення.",
      task: "Створіть змінні a = 6 і b = 7, перемножте їх та виведіть результат. Перевірка змінить числа.",
      starter: "# Помножте значення змінних a і b\na = 6\nb = 7\n",
      expected: "42",
      variants: [
        { inputs: { a: 3, b: 9 }, expected: "27" },
        { inputs: { a: 4, b: 8 }, expected: "32" },
      ],
    },
    {
      title: "Площа прямокутника",
      summary: "Обчисліть площу за довжиною та шириною.",
      task: "Обчисліть площу прямокутника: довжина length = 5, ширина width = 3. Використайте ці змінні у формулі. Перевірка підставить інші розміри.",
      starter: "# Обчисліть площу: довжина × ширина\nlength = 5\nwidth = 3\n",
      expected: "15",
      variants: [
        { inputs: { length: 2, width: 7 }, expected: "14" },
        { inputs: { length: 9, width: 4 }, expected: "36" },
      ],
    },
    {
      title: "Подвойте число",
      summary: "Збережіть значення у змінній і змініть його.",
      task: "Створіть змінну number зі значенням 14. Виведіть число, помножене на 2. Перевірка підставить інше число.",
      starter: "# Створіть змінну та подвойте її значення\nnumber = 14\n",
      expected: "28",
      variants: [
        { inputs: { number: 3 }, expected: "6" },
        { inputs: { number: 21 }, expected: "42" },
      ],
    },
    {
      title: "Сума списку",
      summary: "Порахуйте числа, що зберігаються у списку.",
      task: "Знайдіть суму чисел у списку numbers = [3, 4, 5] і виведіть її. Перевірка підставить інші списки.",
      starter: "# Знайдіть суму елементів списку\nnumbers = [3, 4, 5]\n",
      expected: "12",
      variants: [
        { inputs: { numbers: [6, 2] }, expected: "8" },
        { inputs: { numbers: [-2, 3, 5] }, expected: "6" },
      ],
    },
    {
      title: "Парне чи непарне?",
      summary: "Скористайтеся умовою if та оператором остачі.",
      task: "Перевірте число number = 14. Якщо воно парне, виведіть «Парне», інакше — «Непарне». Перевірка підставить інші числа.",
      starter: "# Перевірте, чи число парне\nnumber = 14\n",
      expected: "Парне",
      variants: [
        { inputs: { number: 9 }, expected: "Непарне" },
        { inputs: { number: 22 }, expected: "Парне" },
      ],
    },
    {
      title: "Лічба циклом",
      summary: "Повторіть дію кілька разів за допомогою циклу for.",
      task: "Створіть змінну limit = 3 і виведіть числа від 1 до limit, кожне з нового рядка. Перевірка змінить limit.",
      starter: "# Виведіть числа від 1 до limit\nlimit = 3\n",
      expected: "1\n2\n3",
      variants: [
        { inputs: { limit: 5 }, expected: "1\n2\n3\n4\n5" },
        { inputs: { limit: 2 }, expected: "1\n2" },
      ],
    },
    {
      title: "Знайдіть найбільше",
      summary: "Знайдіть найбільше значення у списку.",
      task: "Для списку numbers = [2, 9, 4] виведіть найбільше число. Перевірка підставить інші списки.",
      starter: "# Знайдіть найбільше число у списку\nnumbers = [2, 9, 4]\n",
      expected: "9",
      variants: [
        { inputs: { numbers: [12, 5, 8] }, expected: "12" },
        { inputs: { numbers: [-4, -1, -9] }, expected: "-1" },
      ],
    },
    {
      title: "Зворотний відлік",
      summary: "Задайте порядок виконання циклу.",
      task: "Створіть змінну start = 3 і виведіть числа від start до 1, кожне з нового рядка. Перевірка змінить start.",
      starter: "# Відрахуйте від start до 1\nstart = 3\n",
      expected: "3\n2\n1",
      variants: [
        { inputs: { start: 5 }, expected: "5\n4\n3\n2\n1" },
        { inputs: { start: 2 }, expected: "2\n1" },
      ],
    },
  ],
  "9А": [
    {
      title: "Обчисліть решту",
      summary: "Попрактикуйте віднімання зі змінними.",
      task: "Покупка коштує price = 37 гривень. Ви дали payment = 100 гривень. Обчисліть решту. Перевірка підставить інші суми.",
      starter: "# Обчисліть решту після покупки\nprice = 37\npayment = 100\n",
      expected: "63",
      variants: [
        { inputs: { price: 25, payment: 60 }, expected: "35" },
        { inputs: { price: 41, payment: 100 }, expected: "59" },
      ],
    },
    {
      title: "Середнє трьох чисел",
      summary: "Знайдіть середнє арифметичне.",
      task: "Обчисліть середнє значення a = 14, b = 18 і c = 16. Перевірка підставить інші числа.",
      starter: "# Знайдіть середнє трьох чисел\na = 14\nb = 18\nc = 16\n",
      expected: "16.0",
      variants: [
        { inputs: { a: 2, b: 4, c: 6 }, expected: "4.0" },
        { inputs: { a: 10, b: 10, c: 13 }, expected: "11.0" },
      ],
    },
    {
      title: "Яке число більше?",
      summary: "Порівняйте числа за допомогою умови if.",
      task: "Порівняйте a = 12 і b = 19 та виведіть більше. Перевірка змінить порядок чисел.",
      starter: "# Порівняйте два числа\na = 12\nb = 19\n",
      expected: "19",
      variants: [
        { inputs: { a: 20, b: 7 }, expected: "20" },
        { inputs: { a: 4, b: 15 }, expected: "15" },
      ],
    },
    {
      title: "Парне чи непарне?",
      summary: "Перевірте число за допомогою остачі від ділення.",
      task: "Перевірте number = 27. Виведіть «Парне» або «Непарне». Перевірка підставить інші числа.",
      starter: "# Перевірте, чи число парне\nnumber = 27\n",
      expected: "Непарне",
      variants: [
        { inputs: { number: 12 }, expected: "Парне" },
        { inputs: { number: 5 }, expected: "Непарне" },
      ],
    },
    {
      title: "Довжина слова",
      summary: "Дізнайтеся кількість символів у рядку.",
      task: "Знайдіть і виведіть кількість літер у змінній word = «програмування». Перевірка підставить інші слова.",
      starter: '# Порахуйте символи у слові\nword = "програмування"\n',
      expected: "13",
      variants: [
        { inputs: { word: "кіт" }, expected: "3" },
        { inputs: { word: "навчання" }, expected: "8" },
      ],
    },
    {
      title: "Ім’я та прізвище",
      summary: "Об’єднайте рядки в одне повідомлення.",
      task: "З’єднайте змінні first_name = «Олена» та last_name = «Коваль» через пробіл. Перевірка підставить інші імена.",
      starter:
        '# Об’єднайте ім’я та прізвище\nfirst_name = "Олена"\nlast_name = "Коваль"\n',
      expected: "Олена Коваль",
      variants: [
        {
          inputs: { first_name: "Іван", last_name: "Мельник" },
          expected: "Іван Мельник",
        },
        {
          inputs: { first_name: "Марія", last_name: "Шевченко" },
          expected: "Марія Шевченко",
        },
      ],
    },
    {
      title: "Сума від 1 до 10",
      summary: "Використайте цикл, щоб додавати числа.",
      task: "Створіть змінну limit = 10 і за допомогою циклу знайдіть суму чисел від 1 до limit включно. Перевірка змінить limit.",
      starter: "# Додайте числа від 1 до limit у циклі\nlimit = 10\n",
      expected: "55",
      variants: [
        { inputs: { limit: 5 }, expected: "15" },
        { inputs: { limit: 3 }, expected: "6" },
      ],
    },
    {
      title: "Квадрати чисел",
      summary: "Створіть список результатів у циклі.",
      task: "Для чисел зі списку numbers = [1, 2, 3, 4, 5] створіть список квадратів. Перевірка підставить інший список.",
      starter: "# Створіть список квадратів чисел\nnumbers = [1, 2, 3, 4, 5]\n",
      expected: "[1, 4, 9, 16, 25]",
      variants: [
        { inputs: { numbers: [2, 4] }, expected: "[4, 16]" },
        { inputs: { numbers: [3, 1] }, expected: "[9, 1]" },
      ],
    },
    {
      title: "Знайдіть оцінки від 6",
      summary: "Відберіть потрібні значення зі списку.",
      task: "Із оцінок grades = [5, 10, 7, 3, 9] створіть список оцінок не нижче 6. Перевірка підставить інші оцінки.",
      starter: "# Відберіть оцінки не нижче 6\ngrades = [5, 10, 7, 3, 9]\n",
      expected: "[10, 7, 9]",
      variants: [
        { inputs: { grades: [4, 6, 8] }, expected: "[6, 8]" },
        { inputs: { grades: [12, 2, 5] }, expected: "[12]" },
      ],
    },
    {
      title: "Таблиця множення",
      summary: "Поєднайте цикл і множення.",
      task: "Створіть змінну number = 7 і виведіть результати множення на 1, 2, 3, 4 і 5 — кожен з нового рядка. Перевірка змінить число.",
      starter: "# Виведіть таблицю множення на number\nnumber = 7\n",
      expected: "7\n14\n21\n28\n35",
      variants: [
        { inputs: { number: 3 }, expected: "3\n6\n9\n12\n15" },
        { inputs: { number: 4 }, expected: "4\n8\n12\n16\n20" },
      ],
    },
  ],
};
challengeSets["8В"] = [
  {
    title: "Знайди тип числа",
    summary: "Познайомся з цілими числами та функцією type().",
    task: "Для value = 42 виведи тип даних за допомогою print(type(value)). У результаті Python покаже тип int у кутових дужках — це позначення цілого числа.",
    starter:
      "# Початкове значення\nvalue = 42\n\n# Нижче виведи тип value через type() і print()\n",
    expected: "<class 'int'>",
    variants: [
      { inputs: { value: 7 }, expected: "<class 'int'>" },
      { inputs: { value: -15 }, expected: "<class 'int'>" },
    ],
  },
  {
    title: "Знайди тип дробового числа",
    summary: "Перевір, як Python позначає числа з дробовою частиною.",
    task: "Для temperature = 18.5 виведи тип даних за допомогою print(type(temperature)). Результат із назвою float у кутових дужках означає «дробове число».",
    starter:
      "# Початкове значення\ntemperature = 18.5\n\n# Нижче виведи тип temperature через type() і print()\n",
    expected: "<class 'float'>",
    variants: [
      { inputs: { temperature: 2.75 }, expected: "<class 'float'>" },
      { inputs: { temperature: -3.5 }, expected: "<class 'float'>" },
    ],
  },
  {
    title: "Додай числа",
    summary: "Виконай просту дію зі змінними.",
    task: "Знайди суму a = 12 і b = 8 та виведи результат. Перевірка підставить інші числа.",
    starter:
      "# Початкові значення\na = 12\nb = 8\n\n# Нижче виведи їхню суму\n",
    expected: "20",
    variants: [
      { inputs: { a: 3, b: 9 }, expected: "12" },
      { inputs: { a: 14, b: 6 }, expected: "20" },
    ],
  },
  {
    title: "Знайди різницю",
    summary: "Відніми одне число від іншого.",
    task: "Обчисли a - b для a = 18 і b = 7 та виведи результат. Перевірка підставить інші числа.",
    starter:
      "# Початкові значення\na = 18\nb = 7\n\n# Нижче виведи a мінус b\n",
    expected: "11",
    variants: [
      { inputs: { a: 20, b: 5 }, expected: "15" },
      { inputs: { a: 13, b: 8 }, expected: "5" },
    ],
  },
  {
    title: "Помнож числа",
    summary: "Скористайся оператором множення.",
    task: "Перемнож a = 6 і b = 4 та виведи результат. Перевірка підставить інші числа.",
    starter:
      "# Початкові значення\na = 6\nb = 4\n\n# Нижче виведи добуток a і b\n",
    expected: "24",
    variants: [
      { inputs: { a: 3, b: 7 }, expected: "21" },
      { inputs: { a: 5, b: 5 }, expected: "25" },
    ],
  },
  {
    title: "Поділи числа",
    summary: "Поділи одне число на інше.",
    task: "Обчисли a / b для a = 15 і b = 3 та виведи результат. Перевірка підставить інші числа.",
    starter:
      "# Початкові значення\na = 15\nb = 3\n\n# Нижче виведи a поділити на b\n",
    expected: "5.0",
    variants: [
      { inputs: { a: 12, b: 4 }, expected: "3.0" },
      { inputs: { a: 21, b: 7 }, expected: "3.0" },
    ],
  },
  {
    title: "Знайди остачу",
    summary: "Ознайомся з оператором остачі від ділення %.",
    task: "Знайди остачу від ділення number = 17 на divisor = 5 та виведи її. Перевірка підставить інші числа.",
    starter:
      "# Початкові значення\nnumber = 17\ndivisor = 5\n\n# Нижче виведи остачу від ділення\n",
    expected: "2",
    variants: [
      { inputs: { number: 14, divisor: 4 }, expected: "2" },
      { inputs: { number: 25, divisor: 6 }, expected: "1" },
    ],
  },
  {
    title: "Текст у числа",
    summary: "Перетвори текстові числа на цілі числа.",
    task: 'Змінні a_text = "12" і b_text = "8" містять числа як текст. Перетвори їх на int, додай і виведи суму. Перевірка підставить інші значення.',
    starter:
      '# Числа збережені як текст\na_text = "12"\nb_text = "8"\n\n# Нижче перетвори їх на int, додай і виведи результат\n',
    expected: "20",
    variants: [
      { inputs: { a_text: "3", b_text: "7" }, expected: "10" },
      { inputs: { a_text: "15", b_text: "4" }, expected: "19" },
    ],
  },
  {
    title: "З’єднай слова",
    summary: "Об’єднай текстові значення оператором +.",
    task: 'З’єднай first_name = "Оля" і last_name = "Коваль" через пробіл та виведи повне ім’я. Перевірка підставить інші імена.',
    starter:
      '# Початкові слова\nfirst_name = "Оля"\nlast_name = "Коваль"\n\n# Нижче з’єднай їх через пробіл і виведи результат\n',
    expected: "Оля Коваль",
    variants: [
      {
        inputs: { first_name: "Іван", last_name: "Мельник" },
        expected: "Іван Мельник",
      },
      {
        inputs: { first_name: "Марта", last_name: "Шевченко" },
        expected: "Марта Шевченко",
      },
    ],
  },
  {
    title: "Повтори слово",
    summary: "Помнож рядок на ціле число.",
    task: 'Виведи слово word = "ха", повторене times = 3 рази. Перевірка підставить інше слово й кількість.',
    starter:
      '# Початкові значення\nword = "ха"\ntimes = 3\n\n# Нижче виведи слово word, повторене times разів\n',
    expected: "хахаха",
    variants: [
      { inputs: { word: "go", times: 2 }, expected: "gogo" },
      { inputs: { word: "ла", times: 4 }, expected: "лалалала" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Рамка для слова",
    summary: "Поєднай повторення рядка та склеювання тексту.",
    task: 'Створи напис: обгорни word = "Python" символами mark = "*" по 4 з кожного боку. Повтори mark за допомогою множення рядка на число, а частини з’єднай оператором +.',
    starter:
      '# Початкові значення\nword = "Python"\nmark = "*"\ncount = 4\n\n# Створи напис із повторених символів і слова\n# Виведи результат\n',
    expected: "****Python****",
    variants: [
      { inputs: { word: "SQL", mark: "-", count: 2 }, expected: "--SQL--" },
      { inputs: { word: "код", mark: "+", count: 3 }, expected: "+++код+++" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Вартість замовлення",
    summary: "Обчисли ціну кількох товарів і додай доставку.",
    task: "Один товар коштує price = 35 гривень. Купили quantity = 4 товари, доставка коштує shipping = 20 гривень. Виведи загальну суму.",
    starter:
      "# Початкові значення\nprice = 35\nquantity = 4\nshipping = 20\n\n# Нижче обчисли ціну товарів разом із доставкою\n",
    expected: "160",
    variants: [
      { inputs: { price: 12, quantity: 3, shipping: 15 }, expected: "51" },
      { inputs: { price: 50, quantity: 2, shipping: 0 }, expected: "100" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Години та хвилини",
    summary: "Використай цілочисельне ділення та остачу.",
    task: "У змінній total_minutes збережено 135 хвилин. Виведи спочатку кількість повних годин, а з нового рядка — хвилини, що залишилися. Скористайся операторами // і %.",
    starter:
      "# Загальна кількість хвилин\ntotal_minutes = 135\n\n# Виведи повні години, а потім хвилини, що залишилися\n",
    expected: "2\n15",
    variants: [
      { inputs: { total_minutes: 75 }, expected: "1\n15" },
      { inputs: { total_minutes: 200 }, expected: "3\n20" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Сума цифр числа",
    summary: "Знайди цифри двоцифрового числа та додай їх.",
    task: "Для number = 47 знайди десятки цілочисельним діленням на 10, а одиниці — остачею від ділення на 10. Додай отримані цифри й виведи суму. Перевірка підставить інші двоцифрові числа.",
    starter:
      "# Початкове двоцифрове число\nnumber = 47\n\n# Знайди цифру десятків і цифру одиниць\n# Додай їх і виведи суму\n",
    expected: "11",
    variants: [
      { inputs: { number: 28 }, expected: "10" },
      { inputs: { number: 93 }, expected: "12" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Склади речення",
    summary: "З’єднай кілька текстових значень оператором +.",
    task: 'Склади речення з name = "Оля" і subject = "Python", щоб отримати «Оля вивчає Python!». З’єднай частини речення оператором + і виведи результат. Перевірка підставить інші значення.',
    starter:
      '# Початкові значення\nname = "Оля"\nsubject = "Python"\n\n# З’єднай ім’я, слова «вивчає» та предмет у речення\n# Не забудь про пробіли й знак оклику\n',
    expected: "Оля вивчає Python!",
    variants: [
      {
        inputs: { name: "Іван", subject: "математику" },
        expected: "Іван вивчає математику!",
      },
      {
        inputs: { name: "Марта", subject: "SQL" },
        expected: "Марта вивчає SQL!",
      },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Повтори й доповни слово",
    summary: "Повтори рядок задану кількість разів і додай до нього знак.",
    task: 'Створи message: повтори word = "ха" times = 3 рази, а потім додай ending = "!". Використай множення рядка на число та оператор +. Виведи message.',
    starter:
      '# Початкові значення\nword = "ха"\ntimes = 3\nending = "!"\n\n# Повтори word, додай ending і збережи результат у message\n# Виведи message\n',
    expected: "хахаха!",
    variants: [
      { inputs: { word: "go", times: 2, ending: "!" }, expected: "gogo!" },
      { inputs: { word: "ла", times: 4, ending: "?" }, expected: "лалалала?" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Обчисли суму текстових чисел",
    summary: "Перетвори текст на числа та додай ще одне значення.",
    task: 'a_text = "12" і b_text = "8" — це числа, збережені як текст. Перетвори їх на цілі числа за допомогою int(), додай bonus = 5 і виведи загальну суму. Перевірка підставить інші значення.',
    starter:
      '# Початкові значення\na_text = "12"\nb_text = "8"\nbonus = 5\n\n# Перетвори a_text і b_text на числа, додай bonus та виведи суму\n',
    expected: "25",
    variants: [
      { inputs: { a_text: "3", b_text: "7", bonus: 2 }, expected: "12" },
      { inputs: { a_text: "15", b_text: "4", bonus: 10 }, expected: "29" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Ціна зі знижкою",
    summary: "Обчисли нову ціну за відсотком знижки.",
    task: "Товар коштує price = 250 гривень. Знижка discount_percent = 20 відсотків. Обчисли ціну після знижки та виведи її. Перевірка змінить значення.",
    starter:
      "# Початкові значення\nprice = 250\ndiscount_percent = 20\n\n# Нижче обчисли ціну зі знижкою й виведи її\n",
    expected: "200.0",
    variants: [
      { inputs: { price: 100, discount_percent: 10 }, expected: "90.0" },
      { inputs: { price: 450, discount_percent: 20 }, expected: "360.0" },
    ],
  },
  {
    group: "Додаткові задачі",
    title: "Корені квадратного рівняння",
    summary: "Обчисли дискримінант і два корені за формулами.",
    task: "Розв’яжи рівняння ax² + bx + c = 0 для a = 1, b = -5, c = 6. Обчисли дискримінант і два корені за формулами нижче. У Python квадратний корінь можна записати як D ** 0.5. Виведи спочатку x₁, а з нового рядка — x₂. Для наведених перевірок дискримінант невід’ємний.",
    taskHtml:
      "<p>Розв’яжи рівняння \\(ax^2 + bx + c = 0\\) для \\(a=1\\), \\(b=-5\\), \\(c=6\\). Обчисли дискримінант і два корені за формулами нижче.</p><p>Дискримінант:</p><p>\\[D=b^2-4ac\\]</p><p>Корені:</p><p>\\[x_1=\\frac{-b+\\sqrt{D}}{2a}, \\qquad x_2=\\frac{-b-\\sqrt{D}}{2a}\\]</p><p>У Python квадратний корінь можна записати як <code>D ** 0.5</code>. Виведи спочатку \\(x_1\\), а з нового рядка — \\(x_2\\). Для наведених перевірок дискримінант невід’ємний.</p>",
    starter:
      "# Коефіцієнти рівняння ax² + bx + c = 0\na = 1\nb = -5\nc = 6\n\n# Обчисли дискримінант і два корені за формулами з умови\n# Виведи x1, а потім x2\n",
    expected: "3.0\n2.0",
    variants: [
      { inputs: { a: 1, b: -7, c: 12 }, expected: "4.0\n3.0" },
      { inputs: { a: 1, b: 0, c: -9 }, expected: "3.0\n-3.0" },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Знайди час у дорозі",
    summary: "Обчисли час у годинах і хвилинах за відстанню та швидкістю.",
    task: "Автомобіль проїхав distance = 180 км зі швидкістю speed = 60 км/год. Спочатку знайди час у годинах за формулою відстань / швидкість. Переведи його в хвилини, а потім знайди повні години й хвилини, що залишилися, використовуючи // та %. Виведи години, а з нового рядка — хвилини.",
    starter:
      "# Відстань у кілометрах і швидкість у км/год\ndistance = 180\nspeed = 60\n\n# Знайди час у годинах\n# Переведи його в хвилини\n# Обчисли повні години й залишок хвилин\n# Виведи години та хвилини з нового рядка\n",
    expected: "3.0\n0.0",
    variants: [
      { inputs: { distance: 240, speed: 80 }, expected: "3.0\n0.0" },
      { inputs: { distance: 90, speed: 40 }, expected: "2.0\n15.0" },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Середня швидкість за дві ділянки",
    summary: "Знайди час кожної ділянки, а потім загальну середню швидкість.",
    task: "На першій ділянці проїхали distance1 = 100 км зі швидкістю speed1 = 50 км/год, на другій — distance2 = 180 км зі швидкістю speed2 = 60 км/год. Обчисли час кожної ділянки, склади відстані й час та поділи загальну відстань на загальний час. Виведи середню швидкість у км/год.",
    starter:
      "# Відстані у кілометрах і швидкості у км/год\ndistance1 = 100\nspeed1 = 50\ndistance2 = 180\nspeed2 = 60\n\n# Обчисли час для обох ділянок\n# Знайди загальну відстань і загальний час\n# Поділи загальну відстань на загальний час\n# Виведи середню швидкість\n",
    expected: "56.0",
    variants: [
      {
        inputs: { distance1: 60, speed1: 30, distance2: 120, speed2: 60 },
        expected: "45.0",
      },
      {
        inputs: { distance1: 80, speed1: 40, distance2: 150, speed2: 50 },
        expected: "46.0",
      },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Вартість пального",
    summary: "Знайди витрату пального й вартість поїздки.",
    task: "Автомобіль проїхав distance = 300 км. На 100 км він витрачає consumption = 8 літрів, а один літр коштує price = 60 грн. Спочатку обчисли, скільки літрів витрачено, потім помнож на ціну. Виведи вартість поїздки у гривнях.",
    starter:
      "# Початкові дані\ndistance = 300\nconsumption = 8\nprice = 60\n\n# Обчисли витрату пального для distance кілометрів\n# Помнож витрату на ціну одного літра\n# Виведи вартість поїздки\n",
    expected: "1440.0",
    variants: [
      {
        inputs: { distance: 150, consumption: 10, price: 50 },
        expected: "750.0",
      },
      {
        inputs: { distance: 250, consumption: 6, price: 40 },
        expected: "600.0",
      },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Оплата за робочий тиждень",
    summary: "Обчисли години роботи, оплату та додай премію.",
    task: "Працівник працює days = 5 днів по hours_per_day = 6 годин. За годину він отримує pay_per_hour = 120 грн і має bonus = 300 грн премії. Обчисли загальну кількість годин, оплату за години, а потім додай премію. Виведи суму у гривнях.",
    starter:
      "# Початкові дані\ndays = 5\nhours_per_day = 6\npay_per_hour = 120\nbonus = 300\n\n# Обчисли загальну кількість годин\n# Знайди оплату за всі години\n# Додай премію та виведи суму\n",
    expected: "3900",
    variants: [
      {
        inputs: { days: 4, hours_per_day: 5, pay_per_hour: 100, bonus: 200 },
        expected: "2200",
      },
      {
        inputs: { days: 6, hours_per_day: 7, pay_per_hour: 80, bonus: 150 },
        expected: "3510",
      },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Підготуй тісто на кілька порцій",
    summary: "Обчисли кількість інгредієнтів і загальну масу.",
    task: "Для однієї порції потрібно flour_per_serving = 75 г борошна та sugar_per_serving = 20 г цукру. Приготуй servings = 4 порції: обчисли потрібну кількість кожного інгредієнта, а потім їхню загальну масу. Виведи з нового рядка борошно, цукор і загальну масу в грамах.",
    starter:
      "# Кількість на одну порцію та число порцій\nflour_per_serving = 75\nsugar_per_serving = 20\nservings = 4\n\n# Обчисли борошно для всіх порцій\n# Обчисли цукор для всіх порцій\n# Знайди загальну масу та виведи всі три значення\n",
    expected: "300\n80\n380",
    variants: [
      {
        inputs: { flour_per_serving: 60, sugar_per_serving: 15, servings: 3 },
        expected: "180\n45\n225",
      },
      {
        inputs: { flour_per_serving: 90, sugar_per_serving: 25, servings: 2 },
        expected: "180\n50\n230",
      },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Обчисли тривалість перегляду",
    summary:
      "Порахуй загальний час серій і перерв та подай його годинами й хвилинами.",
    task: "Ти переглядаєш episodes = 3 серії, кожна триває episode_minutes = 42 хвилини. Між серіями є breaks = 2 перерви по break_minutes = 10 хвилин. Обчисли час усіх серій, додай час перерв, переведи загальну кількість хвилин у повні години й залишок хвилин. Використай // і %. Виведи години, а з нового рядка — хвилини.",
    starter:
      "# Початкові дані\nepisodes = 3\nepisode_minutes = 42\nbreaks = 2\nbreak_minutes = 10\n\n# Обчисли хвилини серій і хвилини перерв\n# Знайди загальну кількість хвилин\n# Обчисли повні години та хвилини, що залишилися\n# Виведи години й залишок хвилин з нового рядка\n",
    expected: "2\n26",
    variants: [
      {
        inputs: {
          episodes: 2,
          episode_minutes: 50,
          breaks: 1,
          break_minutes: 15,
        },
        expected: "1\n55",
      },
      {
        inputs: {
          episodes: 4,
          episode_minutes: 30,
          breaks: 3,
          break_minutes: 5,
        },
        expected: "2\n15",
      },
    ],
  },
  {
    group: "Мініалгоритми",
    title: "Порахуй суму замовлення зі знижкою",
    summary: "Знайди вартість товарів, застосуй знижку та додай доставку.",
    task: "У замовленні books = 2 книжки по book_price = 250 грн і pens = 3 ручки по pen_price = 40 грн. На всю суму товарів діє discount_percent = 10% знижки. Доставка коштує delivery = 50 грн. Послідовно обчисли вартість книжок, вартість ручок, суму товарів, суму знижки, суму після знижки й додай доставку. Виведи фінальну суму. Це завдання складається з кількох кроків: не підставляй готову відповідь замість обчислень.",
    starter:
      "# Кількість товарів та їхні ціни\nbooks = 2\nbook_price = 250\npens = 3\npen_price = 40\ndiscount_percent = 10\ndelivery = 50\n\n# Обчисли вартість книжок і ручок окремо\n# Знайди суму товарів\n# Обчисли розмір знижки та відніми її\n# Додай доставку й виведи фінальну суму\n",
    expected: "608.0",
    variants: [
      {
        inputs: {
          books: 1,
          book_price: 300,
          pens: 2,
          pen_price: 50,
          discount_percent: 10,
          delivery: 40,
        },
        expected: "400.0",
      },
      {
        inputs: {
          books: 3,
          book_price: 200,
          pens: 1,
          pen_price: 80,
          discount_percent: 20,
          delivery: 30,
        },
        expected: "574.0",
      },
    ],
  },
];
challengeSets["9Г"] = [
  ...challengeSets["9А"],
  {
    group: "Списки",
    title: "Перший елемент",
    summary: "Зверніться до елемента списку за його індексом.",
    task: 'У списку items = ["олівець", "зошит", "лінійка"] виведіть перший елемент. Пам’ятайте: індексація списку в Python починається з нуля.',
    starter:
      '# Виведіть перший елемент списку\nitems = ["олівець", "зошит", "лінійка"]\n',
    expected: "олівець",
    variants: [
      { inputs: { items: ["книга", "ручка"] }, expected: "книга" },
      { inputs: { items: ["м’яч", "гра", "команда"] }, expected: "м’яч" },
    ],
  },
  {
    group: "Списки",
    title: "Кількість елементів",
    summary: "Дізнайтеся, скільки значень зберігає список.",
    task: 'За допомогою len() знайдіть кількість елементів у списку names = ["Оля", "Іван", "Софія", "Максим"] і виведіть число. Перевірка підставить інші списки.',
    starter:
      '# Виведіть кількість імен у списку\nnames = ["Оля", "Іван", "Софія", "Максим"]\n',
    expected: "4",
    variants: [
      { inputs: { names: ["Аня", "Богдан"] }, expected: "2" },
      { inputs: { names: ["Лев", "Марта", "Назар"] }, expected: "3" },
    ],
  },
  {
    group: "Списки",
    title: "Додай елемент",
    summary: "Змініть список за допомогою append().",
    task: 'Додайте слово «сир» у кінець списку foods = ["хліб", "молоко"] за допомогою append() і виведіть увесь список.',
    starter: '# Додайте «сир» у кінець списку\nfoods = ["хліб", "молоко"]\n',
    expected: "['хліб', 'молоко', 'сир']",
    variants: [
      { inputs: { foods: ["яблуко"] }, expected: "['яблуко', 'сир']" },
      {
        inputs: { foods: ["рис", "квасоля"] },
        expected: "['рис', 'квасоля', 'сир']",
      },
    ],
  },
  {
    group: "Списки",
    title: "Сума чисел",
    summary: "Знайдіть суму значень у списку.",
    task: "За допомогою sum() порахуйте загальну кількість хвилин у списку minutes = [15, 20, 10] і виведіть результат. Перевірка підставить інші значення.",
    starter: "# Порахуйте суму хвилин\nminutes = [15, 20, 10]\n",
    expected: "45",
    variants: [
      { inputs: { minutes: [5, 12] }, expected: "17" },
      { inputs: { minutes: [30, 25, 10] }, expected: "65" },
    ],
  },
  {
    group: "Списки",
    title: "Відбери теплі дні",
    summary: "Створіть новий список за допомогою циклу та умови.",
    task: "Із temperatures = [18, 22, 16, 25, 21] створіть список лише з температур не нижче 20. Виведіть новий список. Перевірка підставить інші значення.",
    starter:
      "# Залиште у списку температури від 20 градусів\ntemperatures = [18, 22, 16, 25, 21]\nwarm = []\n",
    expected: "[22, 25, 21]",
    variants: [
      { inputs: { temperatures: [19, 20, 24] }, expected: "[20, 24]" },
      { inputs: { temperatures: [12, 28, 17, 30] }, expected: "[28, 30]" },
    ],
  },
  {
    group: "Списки",
    title: "Подвой числа",
    summary: "Переберіть список і створіть список нових значень.",
    task: "Створіть список doubled із чисел зі списку numbers = [1, 3, 5], помножених на 2. Використайте цикл for і append(), потім виведіть doubled. Перевірка підставить інші числа.",
    starter:
      "# Створіть список чисел, помножених на 2\nnumbers = [1, 3, 5]\ndoubled = []\n",
    expected: "[2, 6, 10]",
    variants: [
      { inputs: { numbers: [2, 4] }, expected: "[4, 8]" },
      { inputs: { numbers: [0, 7, -3] }, expected: "[0, 14, -6]" },
    ],
  },
];
challengeSets["9А"] = [
  ...challengeSets["9А"],
  ...challengeSets["9Г"].slice(10),
];
const stringChallenges = [
  {
    group: "Рядки",
    title: "Порахуй довжину слова",
    summary: "Знайди кількість символів у рядку.",
    task: 'За допомогою len() виведи кількість символів у word = "програмування". Перевірка підставить інше слово.',
    starter: '# Порахуй символи у слові\nword = "програмування"\n',
    expected: "13",
    variants: [
      { inputs: { word: "кіт" }, expected: "3" },
      { inputs: { word: "навчання" }, expected: "8" },
    ],
  },
  {
    group: "Рядки",
    title: "Перший символ",
    summary: "Отримай один символ за його індексом.",
    task: 'Виведи перший символ рядка name = "Олена". Перевірка підставить інші імена.',
    starter: '# Виведи перший символ імені\nname = "Олена"\n',
    expected: "О",
    variants: [
      { inputs: { name: "Іван" }, expected: "І" },
      { inputs: { name: "Марта" }, expected: "М" },
    ],
  },
  {
    group: "Рядки",
    title: "Малі літери",
    summary: "Зміни регістр літер у рядку.",
    task: 'Перетвори text = "Доброго Дня" на малі літери за допомогою lower() і виведи результат.',
    starter: '# Перетвори текст на малі літери\ntext = "Доброго Дня"\n',
    expected: "доброго дня",
    variants: [
      { inputs: { text: "ПРИВІТ" }, expected: "привіт" },
      { inputs: { text: "Гарного ранку" }, expected: "гарного ранку" },
    ],
  },
  {
    group: "Рядки",
    title: "Заміни слово",
    summary: "Заміни частину тексту методом replace().",
    task: 'У рядку message = "Я вивчаю Python" заміни слово Python на SQL і виведи новий рядок.',
    starter: '# Заміни Python на SQL\nmessage = "Я вивчаю Python"\n',
    expected: "Я вивчаю SQL",
    variants: [
      {
        inputs: { message: "Python — це цікаво" },
        expected: "SQL — це цікаво",
      },
      {
        inputs: { message: "Я вивчаю Python щодня" },
        expected: "Я вивчаю SQL щодня",
      },
    ],
  },
  {
    group: "Рядки",
    title: "Порахуй символ",
    summary: "Порахуй, скільки разів символ зустрічається в тексті.",
    task: 'За допомогою count() знайди, скільки разів letter = "а" зустрічається у text = "банан", і виведи кількість. Перевірка підставить інший текст і символ.',
    starter:
      '# Порахуй входження символу в рядок\ntext = "банан"\nletter = "а"\n',
    expected: "2",
    variants: [
      { inputs: { text: "ананас", letter: "а" }, expected: "3" },
      { inputs: { text: "програмування", letter: "р" }, expected: "2" },
    ],
  },
];
challengeSets["9А"].push(...stringChallenges);
challengeSets["9Г"].push(...stringChallenges);
const advancedStringChallenges = [
  {
    group: "Рядки",
    title: "Склади ініціали",
    summary: "Дістань перші літери імені та прізвища й склади напис.",
    task: 'Для first_name = "Марія" і last_name = "Коваль" створи ініціали у форматі М.К. Скористайся доступом до символів за індексом і з’єднай частини рядка оператором +.',
    starter:
      '# Початкові дані\nfirst_name = "Марія"\nlast_name = "Коваль"\n\n# Склади ініціали у форматі М.К.\n# Виведи результат\n',
    expected: "М.К.",
    variants: [
      {
        inputs: { first_name: "Іван", last_name: "Мельник" },
        expected: "І.М.",
      },
      {
        inputs: { first_name: "Софія", last_name: "Бондар" },
        expected: "С.Б.",
      },
    ],
  },
  {
    group: "Рядки",
    title: "Знайди паліндром",
    summary:
      "Перевір, чи слово читається однаково зліва направо й справа наліво.",
    task: 'Перевір слово word = "level". У Python запис word[::-1] створює рядок у зворотному порядку. Якщо слово однакове у двох напрямках, виведи «Паліндром», інакше — «Не паліндром».',
    starter:
      '# Початкове слово\nword = "level"\n\n# Порівняй слово зі словом у зворотному порядку\n# Виведи один із двох написів з умови\n',
    expected: "Паліндром",
    variants: [
      { inputs: { word: "radar" }, expected: "Паліндром" },
      { inputs: { word: "python" }, expected: "Не паліндром" },
    ],
  },
  {
    group: "Рядки",
    title: "Замаскуй номер",
    summary: "Залиш видимими лише перші три та останні дві цифри.",
    task: 'Для phone = "0671234567" створи рядок, у якому перші три й останні дві цифри залишаються видимими, а всі цифри між ними замінені на *. Кількість зірочок має залежати від довжини номера.',
    starter:
      '# Початковий номер телефону\nphone = "0671234567"\n\n# Склади маскований номер зі зрізів і повторення символу *\n# Виведи результат\n',
    expected: "067*****67",
    variants: [
      { inputs: { phone: "05012345" }, expected: "050***45" },
      { inputs: { phone: "0939876543" }, expected: "093*****43" },
    ],
  },
  {
    group: "Рядки",
    title: "Порахуй голосні",
    summary: "Перебери текст і порахуй голосні літери.",
    task: 'Порахуй голосні у text = "програмування". Голосні української мови збережені у рядку vowels. Перебери символи text циклом і збільшуй лічильник, якщо символ є серед vowels.',
    starter:
      '# Початковий текст і голосні\ntext = "програмування"\nvowels = "аеєиіїоуюя"\ncount = 0\n\n# Перебери літери text і порахуй голосні\n# Виведи count\n',
    expected: "5",
    variants: [
      { inputs: { text: "молоко" }, expected: "3" },
      { inputs: { text: "сонце" }, expected: "2" },
    ],
  },
  {
    group: "Рядки й масиви",
    title: "Створи хештеги зі списку",
    summary: "Перетвори слова зі списку на один рядок із хештегами.",
    task: "У списку topics збережено слова. Циклом for пройди по списку, перетвори кожне слово на великі літери, додай перед ним # і з’єднай хештеги пробілами. Виведи готовий рядок.",
    starter:
      '# Список тем\ntopics = ["python", "рядки", "списки"]\nresult = ""\n\n# Пройди циклом по topics і склади хештеги в result\n# Виведи result\n',
    expected: "#PYTHON #РЯДКИ #СПИСКИ",
    variants: [
      { inputs: { topics: ["код", "ігри"] }, expected: "#КОД #ІГРИ" },
      {
        inputs: { topics: ["математика", "python", "sql"] },
        expected: "#МАТЕМАТИКА #PYTHON #SQL",
      },
    ],
  },
];
challengeSets["9А"].push(...advancedStringChallenges);
challengeSets["9Г"].push(...advancedStringChallenges);
const initialUrl = new URL(window.location.href);
const requestedClass = initialUrl.searchParams.get("class");
if (requestedClass === "10Д") window.location.replace("/sql");
const hasSelectedClass = Boolean(challengeSets[requestedClass]);
let activeClass = hasSelectedClass ? requestedClass : "8В";
let challenges = challengeSets[activeClass];
const requestedTask = Number.parseInt(
  initialUrl.searchParams.get("task") || "",
  10,
);
let activeChallenge =
  Number.isInteger(requestedTask) &&
  requestedTask >= 1 &&
  requestedTask <= challenges.length
    ? requestedTask - 1
    : 0;
let authUser = null;
let pyodide = null,
  running = false;
function updateTaskUrl() {
  const url = new URL(window.location.href);
  url.searchParams.set("class", activeClass);
  url.searchParams.set("task", String(activeChallenge + 1));
  window.history.replaceState(null, "", url);
  $("leaderboardPageLink").href =
    "/leaderboard?class=" + encodeURIComponent(activeClass);
  $("fullLeaderboardLink").href =
    "/leaderboard?class=" + encodeURIComponent(activeClass);
}
function getStorageKey() {
  return (
    "codequest-classroom-v2-" +
    activeClass +
    "-" +
    (authUser?.username || "guest")
  );
}
function getDraftStorageKey() {
  const namespace =
    activeClass === "8В"
      ? "codequest-code-v2-8В"
      : "codequest-code-v1-" + activeClass;
  return namespace + "-" + (authUser?.username || "guest");
}
function loadDraft() {
  try {
    const key = getDraftStorageKey(),
      drafts = JSON.parse(localStorage.getItem(key) || "{}");
    if (
      activeClass === "8В" &&
      localStorage.getItem(key + "-template-cleanup-v2") !== "done"
    ) {
      [10, 13, 14, 15, 16, 17, 18, 19].forEach((id) => delete drafts[id]);
      localStorage.setItem(key, JSON.stringify(drafts));
      localStorage.setItem(key + "-template-cleanup-v2", "done");
    }
    return drafts;
  } catch {
    return {};
  }
}
function saveDraft() {
  try {
    const drafts = loadDraft();
    drafts[activeChallenge] = $("code").value;
    localStorage.setItem(getDraftStorageKey(), JSON.stringify(drafts));
  } catch {}
}
function loadState() {
  let saved = { name: authUser?.username || "", score: 0, completedIds: [] };
  if (authUser) {
    try {
      saved = {
        ...saved,
        ...JSON.parse(localStorage.getItem(getStorageKey()) || "{}"),
        name: authUser.username,
      };
    } catch {}
  }
  if (!Array.isArray(saved.completedIds)) saved.completedIds = [];
  return saved;
}
let state = loadState();
function save() {
  if (authUser) {
    state.name = authUser.username;
    localStorage.setItem(getStorageKey(), JSON.stringify(state));
  }
}
function render() {
  const done = state.completedIds.length;
  $("classSelect").value = activeClass;
  $("v2CurrentClass").textContent = activeClass + " клас";
  $("leaderTitle").textContent = "🏆   Таблиця лідерів " + activeClass;
  $("classEyebrow").textContent = "ВАШ КЛАС " + activeClass + " · ТИЖДЕНЬ 3";
  $("levelName").textContent = ["9А", "9Г"].includes(activeClass)
    ? "СЕРЕДНІЙ РІВЕНЬ"
    : "ПОЧАТКОВИЙ РІВЕНЬ";
  $("studentName").textContent = authUser?.username || "Гість";
  $("avatar").textContent = authUser ? "🙂" : "🧑🏻‍💻";
  $("logoutBtn").hidden = !authUser;
  $("score").textContent = state.score;
  $("scoreCaption").textContent =
    done === challenges.length
      ? "Усі завдання виконано — неймовірно!"
      : done
        ? `Виконано завдань: ${done} з ${challenges.length}`
        : "Увійдіть, щоб зберігати бали";
  $("completedCount").textContent = done + " з " + challenges.length;
  $("progressPct").textContent =
    Math.round((done / challenges.length) * 100) + "%";
  $("progressFill").style.width = (done / challenges.length) * 100 + "%";
  $("streakText").textContent = done
    ? "Серія: " +
      done +
      " " +
      (done === 1 ? "завдання" : "завдань") +
      " — так тримати!"
    : "Почніть серію сьогодні";
  renderLeaders();
  if (!authUser) $("modal").classList.add("show");
  else $("modal").classList.remove("show");
}
async function syncProgress() {
  if (!authUser) return;
  try {
    const url = "/api/progress?class_name=" + encodeURIComponent(activeClass);
    const response = await fetch(url);
    if (!response.ok) return;
    const data = await response.json();
    const ids = [
      ...new Set([
        ...(Array.isArray(data.completed_ids) ? data.completed_ids : []),
        ...state.completedIds,
      ]),
    ].filter((id) => Number.isInteger(id) && id >= 0 && id < challenges.length);
    state.completedIds = ids;
    save();
    await fetch("/api/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ class_name: activeClass, completed_ids: ids }),
    });
    render();
  } catch {}
}
async function checkSession() {
  try {
    const r = await fetch("/api/me");
    if (r.ok) {
      authUser = await r.json();
      state = loadState();
      await syncProgress();
    }
  } catch {}
  renderChallenge();
  render();
}
async function authenticate(mode) {
  const username = $("userNameInput").value.trim(),
    password = $("passwordInput").value;
  const button = mode === "login" ? "loginButton" : "registerButton";
  $("authError").textContent = "";
  $(button).disabled = true;
  try {
    const response = await fetch("/api/" + mode, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    const data = await response.json();
    if (!response.ok) throw Error(data.error || "Не вдалося виконати запит.");
    authUser = data;
    state = loadState();
    $("passwordInput").value = "";
    await syncProgress();
    renderChallenge();
    render();
  } catch (error) {
    $("authError").textContent =
      error.message || "Сервер профілів недоступний. Спробуйте пізніше.";
  } finally {
    $(button).disabled = false;
  }
}
async function logout() {
  try {
    await fetch("/api/logout", { method: "POST" });
  } catch {}
  authUser = null;
  state = { name: "", score: 0, completedIds: [] };
  renderChallenge();
  render();
}
function renderChallenge() {
  const c = challenges[activeChallenge],
    draft = loadDraft()[activeChallenge];
  $("challengeLabel").textContent =
    "ЗАВДАННЯ " + String(activeChallenge + 1).padStart(2, "0");
  $("challengeTitle").textContent = c.title;
  $("challengeSummary").textContent = c.summary;
  const taskDescription = $("challengeTask");
  taskDescription.innerHTML = c.taskHtml || escapeHtml(c.task);
  if (c.taskHtml && window.MathJax?.typesetPromise) {
    window.MathJax.typesetClear?.([taskDescription]);
    window.MathJax.typesetPromise([taskDescription]).catch(() => {});
  }
  $("code").value = typeof draft === "string" ? draft : c.starter;
  $("output").className = "output";
  $("output").textContent = state.completedIds.includes(activeChallenge)
    ? "✓ Ви вже виконали це завдання. Можете спробувати інші!"
    : "Тут з’явиться результат виконання…";
  $("numbers").textContent = Array.from(
    { length: Math.max(5, $("code").value.split("\n").length) },
    (_, i) => i + 1,
  ).join("\n");
}
function drawLeaders(entries) {
  entries.sort((a, b) => b.score - a.score);
  const initials = (n) => n.slice(0, 1).toUpperCase();
  const colors = ["#f8dfbd", "#d9e8f6", "#eadcf1", "#dcefd9", "#f5d8d5"];
  let previousScore = null,
    place = 0;
  $("leaders").innerHTML = entries.length
    ? entries
        .slice(0, 5)
        .map((x, i) => {
          if (i === 0 || x.score !== previousScore) place = i + 1;
          previousScore = x.score;
          return `<div class="leader"><span class="rank">${String(place).padStart(2, "0")}</span><span class="miniavatar" style="background:${colors[i % colors.length]}">${initials(x.name)}</span><span class="person"><strong>${escapeHtml(x.name)}${x.name === state.name ? " (ви)" : ""}</strong><small>${x.score ? "Програміст Python" : "Щойно приєднався"}</small></span><span class="pts">${x.score} <small>балів</small></span></div>`;
        })
        .join("")
    : '<div class="empty">Тут з’явиться таблиця лідерів вашого класу.</div>';
}
async function renderLeaders() {
  let entries = [];
  try {
    const response = await fetch(
      "/api/leaderboard?class_name=" + encodeURIComponent(activeClass),
    );
    if (!response.ok) throw Error();
    entries = await response.json();
  } catch {
    try {
      entries = JSON.parse(
        localStorage.getItem("codequest-leaderboard-v1-" + activeClass) || "[]",
      );
    } catch {}
    if (authUser && !entries.some((x) => x.name === authUser.username))
      entries.push({ name: authUser.username, score: state.score });
    else
      entries = entries.map((x) =>
        x.name === authUser?.username ? { ...x, score: state.score } : x,
      );
    localStorage.setItem(
      "codequest-leaderboard-v1-" + activeClass,
      JSON.stringify(entries),
    );
  }
  drawLeaders(entries);
}
function escapeHtml(s) {
  return s.replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}
function renderTaskNav() {
  const root = $("v2TaskList");
  root.replaceChildren();
  let activeGroup = null,
    groupRoot = null;
  challenges.forEach((challenge, index) => {
    const group = challenge.group || "Основні задачі";
    if (group !== activeGroup) {
      activeGroup = group;
      groupRoot = document.createElement("section");
      groupRoot.className = "tasknav-group";
      const heading = document.createElement("h3");
      heading.textContent = group;
      groupRoot.append(heading);
      root.append(groupRoot);
    }
    const button = document.createElement("button");
    button.type = "button";
    button.className =
      "tasknav-item" +
      (index === activeChallenge ? " active" : "") +
      (state.completedIds.includes(index) ? " done" : "");
    button.innerHTML = `<span class="tasknav-number">${String(index + 1).padStart(2, "0")}</span><span>${challenge.title}</span>${state.completedIds.includes(index) ? '<span class="tasknav-check">✓</span>' : ""}`;
    button.onclick = () => {
      saveDraft();
      activeChallenge = index;
      updateTaskUrl();
      populateChallenges();
      renderChallenge();
    };
    groupRoot.append(button);
  });
}
function populateChallenges() {
  const select = $("challengeSelect");
  select.innerHTML = challenges
    .map(
      (challenge, index) =>
        `<option value="${index}">${String(index + 1).padStart(2, "0")} · ${challenge.title}</option>`,
    )
    .join("");
  select.value = String(activeChallenge);
  renderTaskNav();
}
$("challengeSelect").addEventListener("change", (e) => {
  saveDraft();
  activeChallenge = Number(e.target.value);
  updateTaskUrl();
  populateChallenges();
  renderChallenge();
});
populateChallenges();
if (hasSelectedClass) {
  $("classSelect").value = activeClass;
  updateTaskUrl();
}
$("classSelect").addEventListener("change", (e) => {
  if (e.target.value === "10Д") {
    window.location.href = "/sql";
    return;
  }
  saveDraft();
  activeClass = e.target.value;
  localStorage.setItem("codequest-active-class", activeClass);
  challenges = challengeSets[activeClass];
  activeChallenge = 0;
  updateTaskUrl();
  state = loadState();
  populateChallenges();
  renderChallenge();
  render();
  syncProgress();
});
$("authForm").addEventListener("submit", (e) => {
  e.preventDefault();
  authenticate("login");
});
$("registerButton").addEventListener("click", () => authenticate("register"));
$("logoutBtn").addEventListener("click", logout);
$("code").addEventListener("input", () => {
  saveDraft();
  $("numbers").textContent = Array.from(
    { length: Math.max(5, $("code").value.split("\n").length) },
    (_, i) => i + 1,
  ).join("\n");
});
window.addEventListener("pagehide", saveDraft);
window.addEventListener("beforeunload", saveDraft);
$("code").addEventListener("keydown", (e) => {
  if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
    e.preventDefault();
    runCode();
  }
  if (e.key === "Tab") {
    e.preventDefault();
    const t = e.target,
      a = t.selectionStart,
      b = t.selectionEnd;
    t.value = t.value.substring(0, a) + "    " + t.value.substring(b);
    t.selectionStart = t.selectionEnd = a + 4;
    t.dispatchEvent(new Event("input"));
  }
});
$("run").onclick = runCode;
async function runCode() {
  if (running) return;
  running = true;
  const btn = $("run"),
    out = $("output"),
    challenge = challenges[activeChallenge],
    source = $("code").value;
  let captured = "",
    stderr = "",
    correct = false;
  btn.disabled = true;
  btn.textContent = "Виконується…";
  out.className = "output";
  out.textContent = "Запускаємо Python…";
  try {
    if (!pyodide) {
      if (!window.loadPyodide)
        throw Error(
          "Не вдалося завантажити Python. Перевірте інтернет-з’єднання й спробуйте ще раз.",
        );
      pyodide = await loadPyodide();
    }
    pyodide.setStdout({
      batched: (s) => {
        captured += s + "\n";
        out.textContent = captured;
      },
    });
    pyodide.setStderr({
      batched: (s) => {
        stderr += s;
        out.textContent = stderr;
        out.classList.add("bad");
      },
    });
    out.textContent = "";
    await pyodide.runPythonAsync(source);
    const result = captured.trim();
    const variantsOk =
      result === challenge.expected
        ? await validateVariants(source, challenge)
        : false;
    if (stderr) {
      out.textContent = stderr;
      out.classList.add("bad");
    } else if (result === challenge.expected && !variantsOk) {
      out.textContent =
        "Результат збігається лише для початкових чисел. Використайте змінні та формулу з умови — програма перевіряється також на інших значеннях.";
      out.classList.add("bad");
    } else if (result === challenge.expected) {
      correct = true;
      out.textContent = "✓  " + result + "\n\nЧудово! Відповідь правильна.";
      out.classList.add("ok");
      if (!authUser) {
        out.textContent += "\n\nУвійдіть у свій профіль, щоб отримати бали.";
      } else if (!state.completedIds.includes(activeChallenge)) {
        state.completedIds.push(activeChallenge);
        state.score += 50;
        save();
        render();
        submitScore();
        syncProgress();
        toast("Завдання виконано! Ви заробили 50 балів 🎉");
      }
    } else {
      out.textContent =
        (result || "Програму завершено без результату.") +
        "\n\nЩе не зовсім — перевірте відповідь і спробуйте ще раз.";
      out.classList.add("bad");
    }
  } catch (err) {
    out.textContent = "Помилка: " + (err.message || String(err));
    out.classList.add("bad");
  } finally {
    await saveSubmission(source, out.textContent, correct);
    running = false;
    btn.disabled = false;
    btn.innerHTML = "▶ &nbsp; Запустити код";
  }
}
function makeVariantCode(source, inputs) {
  let variant = source;
  for (const [name, value] of Object.entries(inputs)) {
    const pattern = new RegExp("^(\\s*" + name + "\\s*=\\s*)[^\\n#]+", "m");
    if (!pattern.test(variant)) return null;
    variant = variant.replace(
      pattern,
      (_, prefix) => prefix + JSON.stringify(value),
    );
  }
  return variant;
}
async function validateVariants(source, challenge) {
  if (!challenge.variants?.length) return true;
  for (const test of challenge.variants) {
    const code = makeVariantCode(source, test.inputs);
    if (code === null) return false;
    let output = "",
      error = "";
    pyodide.setStdout({ batched: (s) => (output += s + "\n") });
    pyodide.setStderr({ batched: (s) => (error += s) });
    try {
      await pyodide.runPythonAsync(code);
    } catch {
      return false;
    }
    if (error || output.trim() !== test.expected) return false;
  }
  return true;
}
async function saveSubmission(code, output, isCorrect) {
  if (!authUser) return;
  try {
    const response = await fetch("/api/submissions", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        class_name: activeClass,
        challenge_id: activeChallenge,
        code,
        output,
        is_correct: isCorrect,
      }),
    });
    if (!response.ok) throw Error();
  } catch {
    $("output").textContent +=
      "\n\nНе вдалося зберегти роботу для вчителя. Перевірте з’єднання та запустіть код ще раз.";
  }
}
async function submitScore() {
  try {
    const response = await fetch("/api/score", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: state.name,
        score: state.score,
        class_name: activeClass,
      }),
    });
    if (response.ok) {
      await renderLeaders();
      return;
    }
  } catch {}
  renderLeaders();
}
function toast(text) {
  const el = $("toast");
  el.textContent = text;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2800);
}
$("changeClassBtn").addEventListener("click", () => {
  window.location.href = "/v2";
});
$("classPicker").hidden = hasSelectedClass;
$("workspace").hidden = !hasSelectedClass;
if (hasSelectedClass) {
  populateChallenges();
  renderChallenge();
  render();
  checkSession();
}
