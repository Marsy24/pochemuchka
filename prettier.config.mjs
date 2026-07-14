/** @type {import('prettier').Config} */
const config = {
  // Два пробела вместо табов.
  tabWidth: 2,
  useTabs: false,

  // Точки с запятой.
  semi: true,

  // Одинарные кавычки в JS/TS.
  singleQuote: true,

  // Двойные кавычки в JSX.
  jsxSingleQuote: false,

  // Запятые в многострочных конструкциях.
  trailingComma: 'all',

  // Комфортная длина строки.
  printWidth: 100,

  // Пробелы внутри объектов: { name: 'Marsy' }.
  bracketSpacing: true,

  // Закрывающая скобка JSX на отдельной строке.
  bracketSameLine: false,

  // Всегда скобки у аргумента стрелочной функции.
  arrowParens: 'always',

  // Linux-переносы строк, удобно для WSL и Git.
  endOfLine: 'lf',

  // Не разбивать обычный Markdown-текст без необходимости.
  proseWrap: 'preserve',
};

export default config;