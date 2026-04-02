import LoginPage from "../../pages/LoginPage";

describe("Login Feature - Sauce Demo", () => {
  beforeEach(() => {
    LoginPage.visit();
  });

  it("should successfully log in with valid credentials", () => {
    // Usuário padrão do site Sauce Demo
    LoginPage.fillUsername("standard_user");
    LoginPage.fillPassword("secret_sauce");
    LoginPage.submit();
    
    // Verifica se foi para a página de inventário (o dashboard deles)
    cy.url().should("include", "/inventory.html");
    cy.get(".title").should("be.visible").and("contain", "Products");
  });

  it("should display an error message with invalid credentials", () => {
    LoginPage.fillUsername("user_errado");
    LoginPage.fillPassword("senha_errada");
    LoginPage.submit();
    
    // Verifica a mensagem de erro real do site
    LoginPage.getErrorMessage()
      .should("be.visible")
      .and("contain", "Username and password do not match any user in this service");
  });
});
