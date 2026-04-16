import InventoryPage from '../pages/InventoryPage';
import CartPage from '../pages/CartPage';
import ProductDetailPage from '../pages/ProductDetailPage';
import CheckoutPage from '../pages/CheckoutPage';

const BIKE_LIGHT = { name: 'Sauce Labs Bike Light', slug: 'sauce-labs-bike-light' };
const BOLT_TSHIRT = { name: 'Sauce Labs Bolt T-Shirt', slug: 'sauce-labs-bolt-t-shirt' };
const ONESIE = { name: 'Sauce Labs Onesie', slug: 'sauce-labs-onesie' };
const OTHER_PRODUCTS = [
  { slug: 'sauce-labs-backpack' },
  { slug: 'sauce-labs-fleece-jacket' },
  { slug: 'test.allthethings()-t-shirt-(red)' },
];

describe('TC1 — Add products, cart, detail remove, checkout', () => {
  beforeEach(function () {
    cy.fixture('users.json').as('userData');
    cy.loginBySession(
      Cypress.env('USERNAME') || 'standard_user',
      Cypress.env('PASSWORD') || 'secret_sauce'
    );
    cy.visit('/?/inventory.html', { timeout: 90000 });
  });

  it('full workflow', function () {
    const { checkoutInfo } = this.userData;

    InventoryPage.addToCartBySlug(BIKE_LIGHT.slug);
    InventoryPage.addToCartBySlug(BOLT_TSHIRT.slug);
    InventoryPage.addToCartBySlug(ONESIE.slug);
    InventoryPage.assertCartBadgeCount(3);
    InventoryPage.navigateToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartItemCount(3);
    CartPage.assertCartContains(BIKE_LIGHT.name);
    CartPage.assertCartContains(BOLT_TSHIRT.name);
    CartPage.assertCartContains(ONESIE.name);
    CartPage.clickProductLink(ONESIE.name);
    ProductDetailPage.assertOnProductDetailPage();
    ProductDetailPage.assertProductName(ONESIE.name);
    ProductDetailPage.assertRemoveBtnVisible();
    ProductDetailPage.removeFromCart();
    ProductDetailPage.assertAddToCartBtnVisible();
    ProductDetailPage.goBack();
    InventoryPage.assertOnInventoryPage();
    InventoryPage.assertCartBadgeCount(2);
    InventoryPage.assertProductInCart(BIKE_LIGHT.slug);
    InventoryPage.assertProductInCart(BOLT_TSHIRT.slug);
    InventoryPage.assertProductNotInCart(ONESIE.slug);
    OTHER_PRODUCTS.forEach(({ slug }) => InventoryPage.assertProductNotInCart(slug));
    InventoryPage.navigateToCart();
    CartPage.assertOnCartPage();
    CartPage.assertCartItemCount(2);
    CartPage.assertCartContains(BIKE_LIGHT.name);
    CartPage.assertCartContains(BOLT_TSHIRT.name);
    CartPage.assertCartDoesNotContain(ONESIE.name);
    CartPage.proceedToCheckout();
    CheckoutPage.assertOnStepOne();
    CheckoutPage.fillCustomerInfo(checkoutInfo);
    CheckoutPage.assertOnStepTwo();
    CheckoutPage.finishOrder();
    CheckoutPage.assertOnCompletePage();
    CheckoutPage.assertOrderConfirmationVisible();
    CheckoutPage.backToProducts();
    InventoryPage.assertOnInventoryPage();
    InventoryPage.assertCartBadgeCount(0);
    const allSlugs = [BIKE_LIGHT.slug, BOLT_TSHIRT.slug, ONESIE.slug, ...OTHER_PRODUCTS.map((p) => p.slug)];
    allSlugs.forEach((slug) => InventoryPage.assertProductNotInCart(slug));
  });
});