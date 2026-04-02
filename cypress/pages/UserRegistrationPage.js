class UserRegistrationPage {
  visit() {
    // Página inicial de login/cadastro do site de exercícios
    cy.visit("https://automationexercise.com/login" );
  }

  fillSignupName(name) {
    // Campo de nome no formulário de "New User Signup!"
    cy.get('input[data-qa="signup-name"]').type(name);
  }

  fillSignupEmail(email) {
    // Campo de email no formulário de "New User Signup!"
    cy.get('input[data-qa="signup-email"]').type(email);
  }

  clickSignup() {
    // Botão de Signup
    cy.get('button[data-qa="signup-button"]').click();
  }

  fillPassword(password) {
    // Campo de senha na segunda etapa do cadastro
    cy.get('#password').type(password);
  }

  fillFirstName(firstName) {
    cy.get('#first_name').type(firstName);
  }

  fillLastName(lastName) {
    cy.get('#last_name').type(lastName);
  }

  fillAddress(address) {
    cy.get('#address1').type(address);
  }

  fillState(state) {
    cy.get('#state').type(state);
  }

  fillCity(city) {
    cy.get('#city').type(city);
  }

  fillZipcode(zipcode) {
    cy.get('#zipcode').type(zipcode);
  }

  fillMobileNumber(mobile) {
    cy.get('#mobile_number').type(mobile);
  }

  submit() {
    // Botão final de criar conta
    cy.get('button[data-qa="create-account"]').click();
  }

  getSuccessMessage() {
    // Mensagem que aparece após criar a conta
    return cy.get('h2[data-qa="account-created"]');
  }
}

export default new UserRegistrationPage();
