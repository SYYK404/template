export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-prettier'],
  rules: {
    'selector-class-pattern': null,
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'layer', 'responsive', 'variants', 'screen'],
      },
    ],
  },
}
