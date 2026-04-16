/** Login screen */

const SELECTORS = {
  usernameInput: '[data-test="username"]',
  passwordInput: '[data-test="password"]',
  loginButton: '[data-test="login-button"]',
  errorMessage: '[data-test="error"]',
};

class LoginPage {
  visit() {
    cy.visit('/');
  }

  enterUsername(username) {
    cy.get(SELECTORS.usernameInput).clear().type(username);
  }

  enterPassword(password) {
    cy.get(SELECTORS.passwordInput).clear().type(password);
  }

  submit() {
    cy.get(SELECTORS.loginButton).click();
  }

  login(username, password) {
    this.visit();
    this.enterUsername(username);
    this.enterPassword(password);
    this.submit();
  }

  assertErrorVisible(expectedText) {
    cy.get(SELECTORS.errorMessage).should('be.visible').and('contain.text', expectedText);
  }
}

export default new LoginPage();
