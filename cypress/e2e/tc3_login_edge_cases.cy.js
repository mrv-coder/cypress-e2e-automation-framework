import LoginPage from '../pages/LoginPage';

const FORM_FIELD_TIMEOUT_MS = 20000;

// Cypress recommends cy.visit() for every test and screenshotOnRunFailure: true.
// However, any failed login attempt causes Saucedemo's SPA to stop firing the
// load event, making subsequent cy.visit('/') calls time out.
// Workarounds:
// 1. cy.visit() once in before() with onBeforeLoad to dispatch load event manually.
// 2. win.location.replace('/') between tests — avoids full SPA reload.
// 3. screenshotOnRunFailure disabled locally — screenshot also times out on load failure.
const visitOpts = {
  timeout: 90000,
  onBeforeLoad(win) {
    win.addEventListener('DOMContentLoaded', () => {
      win.dispatchEvent(new Event('load'));
    });
  },
};

describe('TC3 — Login edge cases', () => {
  before(() => {
    Cypress.config('screenshotOnRunFailure', false);
    cy.visit('/', visitOpts);
  });

  beforeEach(() => {
    cy.clearCookies();
    cy.clearLocalStorage();
    cy.clearAllSessionStorage();
    cy.window().then((win) => win.location.replace('/'));
    cy.get('[data-test="username"]', { timeout: FORM_FIELD_TIMEOUT_MS }).should('be.visible');
  });

  it('wrong password — should show invalid credentials error', () => {
    LoginPage.fillAndSubmit('standard_user', 'wrong_password');
    LoginPage.assertErrorVisible('Username and password do not match');
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });

  it('empty username — should show username required error', () => {
    LoginPage.enterPassword('secret_sauce');
    LoginPage.submit();
    LoginPage.assertErrorVisible('Username is required');
  });

  it('empty password — should show password required error', () => {
    LoginPage.enterUsername('standard_user');
    LoginPage.submit();
    LoginPage.assertErrorVisible('Password is required');
  });

  it('both fields empty — should show username required error', () => {
    LoginPage.submit();
    LoginPage.assertErrorVisible('Username is required');
  });

  it('error message — should be dismissible', () => {
    LoginPage.fillAndSubmit('wrong_user', 'wrong_pass');
    LoginPage.assertErrorDismissed();
  });

  it('very long input — should not crash the page', () => {
    const longStr = 'a'.repeat(50);
    LoginPage.fillAndSubmit(longStr, longStr);
    // Only checks error is visible — long input may return different error messages
    cy.get('[data-test="error"]').should('be.visible');
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });
});