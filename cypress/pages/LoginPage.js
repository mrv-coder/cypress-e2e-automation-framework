/** Login screen */

const SELECTORS = {
  usernameInput: '[data-test="username"]',
  passwordInput: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  errorMessage: '[data-test="error"]',
  errorButton: '[data-test="error-button"]',
};

class LoginPage {
  visit() {
    cy.visit('/');
  }

  enterUsername(username, timeout = 20000) {
    cy.get(SELECTORS.usernameInput, { timeout }).clear().type(username);
  }

  enterPassword(password, timeout = 20000) {
    cy.get(SELECTORS.passwordInput, { timeout }).clear().type(password, { log: false });
  }

  submit() {
    cy.get(SELECTORS.loginButton).click();
  }

  fillAndSubmit(username, password, timeout = 20000) {
    this.enterUsername(username, timeout);
    this.enterPassword(password, timeout);
    this.submit();
  }

  assertErrorVisible(expectedText) {
    cy.get(SELECTORS.errorMessage).should('be.visible').and('contain.text', expectedText);
  }

  assertErrorDismissed() {
    cy.get(SELECTORS.errorButton).click();
    cy.get(SELECTORS.errorMessage).should('not.exist');
  }
}

export default new LoginPage();