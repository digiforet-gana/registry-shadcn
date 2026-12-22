import sortImports from '@trivago/prettier-plugin-sort-imports';

export default {
  printWidth: 120,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: true,
  bracketSpacing: true,
  trailingComma: 'all',

  plugins: [
    /* VS Code Prettier 확장에서 prettier-plugin-tailwindcss가 sort-imports 플러그인을 인식하도록 이름을 지정한 객체로 전달 */
    { ...sortImports, name: '@trivago/prettier-plugin-sort-imports' },
    'prettier-plugin-tailwindcss',
  ],
  tailwindStylesheet: './src/styles/tailwind.css',

  importOrder: ['^react$', '^react', '<THIRD_PARTY_MODULES>', '^@/', '^[./]'],
  importOrderSeparation: false,
  importOrderSortSpecifiers: true,
};
