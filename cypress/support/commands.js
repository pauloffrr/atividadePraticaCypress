// cypress/support/commands.js
import LoginPage from "../pages/LoginPage";

Cypress.Commands.add("login", (username, password) => {
  LoginPage.visit();
  LoginPage.fillUsername(username);
  LoginPage.fillPassword(password);
  LoginPage.submit();
});
// Exemplo de uso em um teste:
// cy.login("user@example.com", "password123");
