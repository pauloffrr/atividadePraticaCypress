import DashboardPage from "../../pages/DashboardPage";
import LoginPage from "../../pages/LoginPage";

describe("Dashboard Feature - Sauce Demo", () => {
  beforeEach(() => {
    // 1. Faz o login com as credenciais CORRETAS do site
    LoginPage.visit();
    LoginPage.fillUsername("standard_user");
    LoginPage.fillPassword("secret_sauce");
    LoginPage.submit();
    
    // 2. No Sauce Demo, o "dashboard" é a página de inventário (/inventory.html)
    cy.url().should("include", "/inventory.html");
  });

  it("should display the products title", () => {
    // No Sauce Demo, verificamos se o título "Products" está visível
    cy.get(".title").should("be.visible").and("contain", "Products");
  });

  it("should have items in the inventory", () => {
    // Verifica se existem itens sendo exibidos na tela
    cy.get(".inventory_item").should("have.length.at.least", 1);
  });
});
