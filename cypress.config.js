const { defineConfig } = require('cypress');
const path = require('path');
const os = require('os');
const artifactRoot = path.join(os.tmpdir(), 'greenshield-cypress-artifacts');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'https://www.saucedemo.com',
    screenshotsFolder: path.join(artifactRoot, 'screenshots'),
    videosFolder: path.join(artifactRoot, 'videos'),
    blockHosts: [
      'fonts.googleapis.com',
      'fonts.gstatic.com',
      'www.google-analytics.com',
      'www.googletagmanager.com',
      'stats.g.doubleclick.net',
    ],
    viewportWidth: 1280,
    viewportHeight: 800,
    trashAssetsBeforeRuns: true,
    video: false,
    screenshotOnRunFailure: false,
    numTestsKeptInMemory: 0,
    defaultCommandTimeout: 12000,
    pageLoadTimeout: 90000,
    taskTimeout: 30000,
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser, launchOptions) => {
        if (browser.name === 'chrome') {
          launchOptions.args.push('--disable-dev-shm-usage');
        }
        return launchOptions;
      });
      return config;
    },
  },
});