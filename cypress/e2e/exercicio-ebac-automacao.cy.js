import { faker } from '@faker-js/faker';

it('Deve fazer login com sucesso', () => {
  const email = faker.internet.email();
  const senha = `Teste@${faker.number.int({
    min: 1000,
    max: 9999
  })}`;

  // Cadastro
  cy.visit('/register.html');

  cy.get('#name').type(faker.person.fullName());
  cy.get('#email').type(email);
  cy.get('#phone').type('11913506238');
  cy.get('#password').type(senha);
  cy.get('#confirm-password').type(senha);
  cy.get('#terms-agreement').check();
  cy.get('#register-btn').click();

  // Login com o usuário recém-criado
  cy.visit('/login.html');

  cy.get('#email').type(email);
  cy.get('#password').type(senha);
  cy.get('#login-btn').click();

  // Resultado esperado
  cy.url().should('include', '/dashboard.html');
});