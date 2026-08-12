import { faker } from '@faker-js/faker';

describe('Login', () => {
  it('Deve cadastrar um usuário e fazer login com sucesso', () => {
    // Dados dinâmicos
    const nome = faker.person.fullName();
    const email = faker.internet.email();
    const senha = `Teste@${faker.number.int({
      min: 1000,
      max: 9999
    })}`;

    // Cadastro
    cy.visit('/register.html');

    cy.get('#name').type(nome);
    cy.get('#email').type(email);
    cy.get('#phone').type('11913506238');
    cy.get('#password').type(senha);
    cy.get('#confirm-password').type(senha);
    cy.get('#terms-agreement').check();
    cy.get('#register-btn').click();

    // Login
    cy.visit('/login.html');

    cy.get('#email').type(email);
    cy.get('#password').type(senha);
    cy.get('#login-btn').click();

    // Validação
    // Exemplo:
    // cy.url().should('include', '/dashboard.html');
  });
});