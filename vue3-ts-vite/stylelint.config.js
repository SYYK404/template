export default {
  extends: ['stylelint-config-standard-scss', 'stylelint-config-prettier', 'stylelint-config-recommended-vue'],
  rules: {
    'selector-class-pattern': null,
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'local', 'deep', 'export', 'v-deep', 'v-global', 'v-slotted'],
      },
    ],
    'selector-pseudo-element-no-unknown': [
      true,
      {
        ignorePseudoElements: ['v-deep', 'v-global', 'v-slotted', 'v-deep', 'v-global', 'v-slotted'],
      },
    ],
    'at-rule-no-unknown': [
      true,
      {
        ignoreAtRules: ['tailwind', 'apply', 'layer', 'responsive', 'variants', 'screen'],
      },
    ],
    'vue/multi-word-component-names': 'off',
  },
}
