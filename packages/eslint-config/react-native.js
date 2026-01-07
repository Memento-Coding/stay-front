import base from './base.js'

export default [
  ...base,
  {
    ignores: [
      'node_modules',
      'dist',
      '.expo',
      'android',
      'ios',
      'metro.config.js',
      'babel.config.js',
      'eslint.config.js',
    ],
  },
]
