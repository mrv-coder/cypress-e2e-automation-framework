const ERROR_SEL = '[data-test="error"]';
const FORM_FIELD_TIMEOUT_MS = 20000;

const visitOpts = {
  timeout: 90000,
  onBeforeLoad(win) {
    win.addEventListener('DOMContentLoaded', () => {
      win.dispatchEvent(new Event('load'));
    });
  },
};

function fillAndSubmit(username, password) {
  cy.get('[data-test="username"]', { timeout: FORM_FIELD_TIMEOUT_MS }).clear().type(username);
  cy.get('[data-test="password"]', { timeout: FORM_FIELD_TIMEOUT_MS }).clear().type(password, { log: false });
  cy.get('[data-test="login-button"]').click();
}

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
    fillAndSubmit('standard_user', 'wrong_password');
    cy.get(ERROR_SEL).should('be.visible').and('contain.text', 'Username and password do not match');
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });

  it('empty username — should show username required error', () => {
    cy.get('[data-test="password"]', { timeout: FORM_FIELD_TIMEOUT_MS }).clear().type('secret_sauce', { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.get(ERROR_SEL).should('be.visible').and('contain.text', 'Username is required');
  });

  it('empty password — should show password required error', () => {
    cy.get('[data-test="username"]', { timeout: FORM_FIELD_TIMEOUT_MS }).clear().type('standard_user');
    cy.get('[data-test="login-button"]').click();
    cy.get(ERROR_SEL).should('be.visible').and('contain.text', 'Password is required');
  });

  it('both fields empty — should show username required error', () => {
    cy.get('[data-test="login-button"]').click();
    cy.get(ERROR_SEL).should('be.visible').and('contain.text', 'Username is required');
  });

  it('error message — should be dismissible', () => {
    fillAndSubmit('wrong_user', 'wrong_pass');
    cy.get(ERROR_SEL).should('be.visible');
    cy.get('[data-test="error-button"]').click();
    cy.get(ERROR_SEL).should('not.exist');
  });


  it('very long input — should not crash the page', () => {
    const longStr = 'a'.repeat(50);
    fillAndSubmit(longStr, longStr);
    cy.get(ERROR_SEL).should('be.visible');
    cy.url().should('eq', Cypress.config('baseUrl') + '/');
  });
});