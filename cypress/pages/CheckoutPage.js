/** Checkout step one, step two, order complete */

const SELECTORS = {
  firstNameInput: '[data-test="firstName"]',
  lastNameInput: '[data-test="lastName"]',
  postalCodeInput: '[data-test="postalCode"]',
  continueBtn: '[data-test="continue"]',
  finishBtn: '[data-test="finish"]',
  completeHeader: '[data-test="complete-header"]',
  backHomeBtn: '[data-test="back-to-products"]',
};

class CheckoutPage {
  assertOnStepOne() {
    cy.url().should('match', /checkout-step-one/i);
  }

  fillCustomerInfo({ firstName, lastName, postalCode }) {
    cy.get(SELECTORS.firstNameInput).clear().type(firstName);
    cy.get(SELECTORS.lastNameInput).clear().type(lastName);
    cy.get(SELECTORS.postalCodeInput).clear().type(postalCode);
    cy.get(SELECTORS.continueBtn).click();
  }

  assertOnStepTwo() {
    cy.url().should('match', /checkout-step-two/i);
  }

  finishOrder() {
    cy.get(SELECTORS.finishBtn).click();
  }

  assertOnCompletePage() {
    cy.url().should('match', /checkout-complete/i);
  }

  assertOrderConfirmationVisible() {
    cy.get(SELECTORS.completeHeader)
      .should('be.visible')
      .and('contain.text', 'Thank you for your order!');
  }

  backToProducts() {
    cy.get(SELECTORS.backHomeBtn).click();
  }
}

export default new CheckoutPage();
