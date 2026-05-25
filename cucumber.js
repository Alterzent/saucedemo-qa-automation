const common = {
  require: [
    'src/support/**/*.ts',
    'src/step-definitions/**/*.ts'
  ],
  requireModule: ['ts-node/register'],
  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
    'rerun:reports/@rerun.txt'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  paths: ['src/features/**/*.feature'],
  publishQuiet: true
};

module.exports = {
  default: {
    ...common,
    tags: 'not @skip and not @wip'
  },
  smoke: {
    ...common,
    tags: '@smoke and not @skip'
  },
  regression: {
    ...common,
    tags: '@regression and not @skip'
  },
  sprint1: {
    ...common,
    tags: '@sprint-1 and not @skip'
  },
  rerun: {
    ...common,
    paths: ['reports/@rerun.txt']
  }
};

