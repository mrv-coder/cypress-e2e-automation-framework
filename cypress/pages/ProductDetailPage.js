/** Single product detail — listing uses slug-based buttons; detail uses generic add/remove */

const SELECTORS = {
  backButton: '[data-test="back-to-products"]',
  addToCartBtn: '[data-test="add-to-cart"]',
  removeBtn: '[data-test="remove"]',
  productName: '[data-test="inventory-item-name"]',
  productPrice: '[data-test="inventory-item-price"]',
};

class ProductDetailPage {
  goBack() {
    cy.get(SELECTORS.backButton).click();
  }

  addToCart() {
    cy.get(SELECTORS.addToCartBtn).click();
  }

  removeFromCart() {
    cy.get(SELECTORS.removeBtn).click();
  }

  assertOnProductDetailPage() {
    cy.url().should('match', /inventory-item/i);
  }

  assertProductName(expectedName) {
    cy.get(SELECTORS.productName).should('have.text', expectedName);
  }

  assertRemoveBtnVisible() {
    cy.get(SELECTORS.removeBtn).should('be.visible');
  }

  assertAddToCartBtnVisible() {
    cy.get(SELECTORS.addToCartBtn).should('be.visible');
  }
}

export default new ProductDetailPage();
