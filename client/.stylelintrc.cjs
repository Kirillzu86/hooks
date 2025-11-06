module.exports = {
  extends: [
    "stylelint-config-recommended"
  ],
  rules: {
    // Allow Tailwind at-rules so stylelint doesn't report them as unknown
    "at-rule-no-unknown": [true, {
      ignoreAtRules: [
        "tailwind",
        "apply",
        "variants",
        "responsive",
        "screen",
        "layer",
        "components",
        "utilities",
        "base"
      ]
    }]
  }
}
