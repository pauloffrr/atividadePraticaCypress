class LoginPage {
  visit() {
    // Site real de testes na internet
    cy.visit("https://www.saucedemo.com/" );
  }

  fillUsername(username) {
    // O seletor real do campo de usuário no site é #user-name
    cy.get("#user-name").type(username);
  }

  fillPassword(password) {
    // O seletor real do campo de senha no site é #password
    cy.get("#password").type(password);
  }

  submit() {
    // O seletor real do botão de login no site é #login-button
    cy.get("#login-button").click();
  }

  getErrorMessage() {
    // O seletor real da mensagem de erro no site é .error-message-container
    return cy.get(".error-message-container");
  }
}

export default new LoginPage();
