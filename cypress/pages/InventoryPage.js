/** Inventory (product listing) — https://www.saucedemo.com/inventory.html */

const SELECTORS = {
  container: '[data-test="inventory-container"]',
  sortSelect: 'select.product_sort_container',
  cartLink: '.shopping_cart_link',
  cartBadge: '.shopping_cart_badge',
};

class InventoryPage {
  assertOnInventoryPage() {
    cy.url().should('match', /inventory/i);
    cy.get(SELECTORS.container, { timeout: 25000 }).should('be.visible');
  }

  addToCartBySlug(slug) {
    if (!slug?.trim()) throw new Error('slug boş olamaz');
    cy.get(`[data-test="add-to-cart-${slug.trim()}"]`).click();
  }

  assertCartBadgeCount(expectedCount) {
    const n = Number(expectedCount);
    if (n === 0) {
      cy.get(SELECTORS.cartBadge).should('not.exist');
    } else {
      cy.get(SELECTORS.cartBadge).should('have.text', String(n));
    }
  }

  navigateToCart() {
    cy.get(SELECTORS.cartLink).click();
  }

  assertProductInCart(slug) {
    if (!slug?.trim()) throw new Error('slug must not be empty');
    cy.get(`[data-test="remove-${slug.trim()}"]`).should('be.visible');
  }

  assertProductNotInCart(slug) {
    if (!slug?.trim()) throw new Error('slug must not be empty');
    cy.get(`[data-test="add-to-cart-${slug.trim()}"]`).should('be.visible');
  }

  selectSortOption(value) {
    cy.get(SELECTORS.sortSelect).select(value);
  }

  assertSortOptionSelected(value) {
    cy.get(SELECTORS.sortSelect).should('have.value', value);
  }
}

export default new InventoryPage();
