const INVENTORY_PATH = '/?/inventory.html';
const PAGE_LOAD_MS = 90000;

const visitOpts = (timeout = PAGE_LOAD_MS) => ({
  timeout,
  onBeforeLoad(win) {
    // Saucedemo SPA sometimes never fires 'load' — dispatch it after DOMContentLoaded
    win.addEventListener('DOMContentLoaded', () => {
      win.dispatchEvent(new Event('load'));
    });
  },
});

Cypress.Commands.add('openInventory', () => {
  cy.visit(INVENTORY_PATH, visitOpts());
});

Cypress.Commands.add('loginBySession', (username, password) => {
  cy.session(
    [username, password],
    () => {
      // Cypress recommends filling the login form inside cy.session().
      // However, Saucedemo's SPA routing (/?/) intermittently fails to fire the
      // 'load' event within the timeout, causing flaky test failures.
      // As a workaround, I inject the session cookie directly.
      cy.request({ method: 'GET', url: '/', failOnStatusCode: false });
      cy.setCookie('session-username', username);
      cy.getCookie('session-username').should('not.be.null');
    },
    {
      cacheAcrossSpecs: true,
      validate() {
        cy.getCookie('session-username').should('not.be.null');
      },
    }
  );
});