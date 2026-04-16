// support/e2e.js — loaded automatically before every spec file

import './commands';

beforeEach(() => {
  cy.intercept(
    { url: /google-analytics|googletagmanager|doubleclick|g\.doubleclick|hotjar|facebook\.net|optimizely|segment\.io|clarity\.ms/i },
    { statusCode: 204, body: '' }
  );
});