import UserRegistrationPage from "../../pages/UserRegistrationPage";

describe("User Registration Feature - Automation Exercise", () => {
  beforeEach(() => {
    UserRegistrationPage.visit();
  });

  it("should successfully register a new user", () => {
    // Gera um email aleatório para não dar erro de "email já cadastrado"
    const randomEmail = `teste${Math.floor(Math.random() * 10000)}@manus.com`;

    // Etapa 1: Nome e Email
    UserRegistrationPage.fillSignupName("Novo Usuario Manus");
    UserRegistrationPage.fillSignupEmail(randomEmail);
    UserRegistrationPage.clickSignup();

    // Etapa 2: Preencher o formulário completo
    UserRegistrationPage.fillPassword("Senha123!");
    UserRegistrationPage.fillFirstName("Manus");
    UserRegistrationPage.fillLastName("AI");
    UserRegistrationPage.fillAddress("Rua dos Testes, 123");
    UserRegistrationPage.fillState("Santa Catarina");
    UserRegistrationPage.fillCity("Florianópolis");
    UserRegistrationPage.fillZipcode("88000-000");
    UserRegistrationPage.fillMobileNumber("48999999999");
    
    UserRegistrationPage.submit();

   UserRegistrationPage.getSuccessMessage()
  .invoke('text')
  .should('match', /ACCOUNT CREATED!|CONTA CRIADA!/i);
  });
});
