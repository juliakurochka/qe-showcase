// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
Cypress.Commands.add('login', (
    username = Cypress.env('SWAG_USER') || 'standard_user',
    password = Cypress.env('SWAG_PASS') || 'secret_sauce'
  ) => {
    cy.visit('/');
    cy.get('[data-test="username"]').type(username);
    cy.get('[data-test="password"]').type(password, { log: false });
    cy.get('[data-test="login-button"]').click();
    cy.url().should('include', '/inventory.html');
    cy.get('.title').should('have.text', 'Products');
  });

// Sort by visible option text (e.g., "Price (low to high)")
Cypress.Commands.add('sortBy', (label) => {
    cy.get('[data-test="product_sort_container"]').select(label);
  });

// Add item to cart by name card
Cypress.Commands.add('addItemToCart', (name) => {
    cy.contains('.inventory_item', name)
      .find('button[id^="add-to-cart"]')
      .click();
  });
  
  // Go to cart page and assert URL
  Cypress.Commands.add('goToCart', () => {
    cy.get('.shopping_cart_link').click();
    cy.url().should('include', '/cart.html');
  });
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })