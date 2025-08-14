// qe-showcase/cypress/e2e/purchase.saucedemo.cy.js
/// <reference types="cypress" />

/**
 * Basic purchase flow on saucedemo.com
 * Steps:
 *  - Login
 *  - Sort items by price (low→high) and verify sorting
 *  - Add an item to cart
 *  - Checkout
 *  - Assert order success
 *
 * Notes:
 *  - We use "Sauce Labs Onesie" because it’s the cheapest after low→high sort.
 *  - Assertions focus on key UX signals: URLs, headers, cart badge, item presence, and confirmation text.
 */
describe('SauceDemo basic purchase flow', () => {
    const itemName = 'Sauce Labs Onesie';   // cheap item after low→high sort
  
    it('completes a purchase successfully', () => {
      // Login
      cy.login(); // default: standard_user / secret_sauce
  
      // Sort by price (low to high) and verify list is actually sorted
      cy.sortBy('Price (low to high)');
      cy.get('.inventory_item_price').then(($prices) => {
        const nums = [...$prices].map((el) => parseFloat(el.innerText.replace('$', '')));
        const sorted = [...nums].sort((a, b) => a - b);
        expect(nums, 'prices are sorted ascending').to.deep.equal(sorted);
      });
  
      // Add one item and validate cart badge
      cy.addItemToCart(itemName);
      cy.get('.shopping_cart_badge').should('have.text', '1');
  
      // Cart page → verify item present
      cy.goToCart();
      cy.contains('.cart_item', itemName).should('be.visible');
      cy.get('[data-test="checkout"]').click();
      cy.url().should('include', '/checkout-step-one.html');
  
      // Fill checkout info (any data is fine)
      cy.get('[data-test="firstName"]').type('Julia');
      cy.get('[data-test="lastName"]').type('K');
      cy.get('[data-test="postalCode"]').type('95661');
      cy.get('[data-test="continue"]').click();
  
      // Overview page: item still present
      cy.url().should('include', '/checkout-step-two.html');
      cy.contains('.cart_item', itemName).should('be.visible');
  
      // Finish purchase → confirmation
      cy.get('[data-test="finish"]').click();
      cy.url().should('include', '/checkout-complete.html');
      cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
      cy.get('[data-test="back-to-products"]').should('be.visible');
    });
  });
  