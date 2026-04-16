import InventoryPage from '../pages/InventoryPage';

const NAME_SELECTOR = '[data-test="inventory-item-name"]';
const PRICE_SELECTOR = '[data-test="inventory-item-price"]';

function assertNamesAscending() {
  cy.get(NAME_SELECTOR, { timeout: 15000 }).should(($els) => {
    expect($els.length).to.be.at.least(2);

    const names = Cypress.$.makeArray($els).map((el) => el.textContent.trim());

    for (let i = 1; i < names.length; i += 1) {
      expect(names[i - 1].localeCompare(names[i])).to.be.at.most(0);
    }
  });
}

function assertNamesDescending() {
  cy.get(NAME_SELECTOR, { timeout: 15000 }).should(($els) => {
    expect($els.length).to.be.at.least(2);

    const names = Cypress.$.makeArray($els).map((el) => el.textContent.trim());

    for (let i = 1; i < names.length; i += 1) {
      expect(names[i - 1].localeCompare(names[i])).to.be.at.least(0);
    }
  });
}

function assertPricesAscending() {
  cy.get(PRICE_SELECTOR, { timeout: 15000 }).should(($els) => {
    expect($els.length).to.be.at.least(2);

    const prices = Cypress.$.makeArray($els).map((el) =>
      Number(el.textContent.trim().replace('$', ''))
    );

    expect(prices.every((price) => !Number.isNaN(price))).to.be.true;

    for (let i = 1; i < prices.length; i += 1) {
      expect(prices[i]).to.be.at.least(prices[i - 1]);
    }
  });
}

function assertPricesDescending() {
  cy.get(PRICE_SELECTOR, { timeout: 15000 }).should(($els) => {
    expect($els.length).to.be.at.least(2);

    const prices = Cypress.$.makeArray($els).map((el) =>
      Number(el.textContent.trim().replace('$', ''))
    );

    expect(prices.every((price) => !Number.isNaN(price))).to.be.true;

    for (let i = 1; i < prices.length; i += 1) {
      expect(prices[i]).to.be.at.most(prices[i - 1]);
    }
  });
}

describe('TC2 — Product sort', () => {
  beforeEach(() => {
    cy.loginBySession(
      Cypress.env('USERNAME') || 'standard_user',
      Cypress.env('PASSWORD') || 'secret_sauce'
    );

    cy.openInventory();
    InventoryPage.assertOnInventoryPage();

    cy.get(NAME_SELECTOR, { timeout: 15000 }).should(($els) => {
      expect($els.length).to.be.at.least(2);
    });

    cy.get(PRICE_SELECTOR, { timeout: 15000 }).should(($els) => {
      expect($els.length).to.be.at.least(2);
    });
  });

  it('should sort products by name and price correctly', () => {
    InventoryPage.assertSortOptionSelected('az');
    assertNamesAscending();

    InventoryPage.selectSortOption('za');
    InventoryPage.assertSortOptionSelected('za');
    assertNamesDescending();

    InventoryPage.selectSortOption('lohi');
    InventoryPage.assertSortOptionSelected('lohi');
    assertPricesAscending();

    InventoryPage.selectSortOption('hilo');
    InventoryPage.assertSortOptionSelected('hilo');
    assertPricesDescending();
  });
});