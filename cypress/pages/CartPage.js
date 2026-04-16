/** Cart page */

const SELECTORS = {
  cartContainer: '[data-test="cart-contents-container"]',
  cartItem: '[data-test="inventory-item"]',
  itemName: '[data-test="inventory-item-name"]',
  continueShoppingBtn: '[data-test="continue-shopping"]',
  checkoutBtn: '[data-test="checkout"]',
};

class CartPage {
  visit() {
    cy.visit('/?/cart.html', { timeout: 60000 });
  }

  continueShopping() {
    cy.get(SELECTORS.continueShoppingBtn).click();
  }

  proceedToCheckout() {
    cy.get(SELECTORS.checkoutBtn).click();
  }

  clickProductLink(productName) {
    if (!productName?.trim()) throw new Error('productName');
    cy.get(SELECTORS.cartContainer).within(() => {
      cy.contains(SELECTORS.itemName, productName.trim()).click();
    });
  }

  assertOnCartPage() {
    cy.url().should('match', /cart/i);
    cy.get(SELECTORS.cartContainer).should('be.visible');
  }

  assertCartItemCount(expectedCount) {
    cy.get(SELECTORS.cartItem).should('have.length', expectedCount);
  }

  assertCartContains(productName) {
    cy.get(SELECTORS.itemName)
      .contains(productName.trim())
      .should('be.visible');
  }

  assertCartDoesNotContain(productName) {
    const needle = productName.trim();
    cy.get(SELECTORS.cartContainer).then(($container) => {
      const items = $container.find('[data-test="inventory-item-name"]');
      if (items.length === 0) return;
      cy.wrap(items).each(($el) => {
        expect($el.text().trim()).not.to.equal(needle);
      });
    });
  }
}

export default new CartPage();