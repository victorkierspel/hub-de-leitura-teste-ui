/// <reference types="cypress" />
import { faker } from "@faker-js/faker";
import CadastroPage from "../support/pages/cadastro-page-js"


describe("Funcionalidade: Cadastro", () => {
  beforeEach(() => {
    CadastroPage.visitarPaginaCadastro();
  });

   afterEach(() => {
    cy.screenshot();
  });

  it("Deve fazer cadastro com sucesso, usando função JS", () => {
    let email = `teste${Date.now()}@teste.com`;
    cy.get("#name").type("Victor Fernandes");
    cy.get("#email").type(email);
    cy.get("#phone").type("1140568826");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();
    cy.url().should("include", "dashboard");
  });

  it("Deve fazer cadastro com sucesso, usando Faker", () => {
    let nome = faker.person.fullName();
    let email = faker.internet.email();
    cy.get("#name").type(nome);
    cy.get("#email").type(email);
    cy.get("#phone").type("1140568826");
    cy.get("#password").type("Teste@123");
    cy.get("#confirm-password").type("Teste@123");
    cy.get("#terms-agreement").check();
    cy.get("#register-btn").click();

    cy.url().should("include", "dashboard");
    cy.get("#user-name").should("contain", nome);
  });
  it("Deve preencher cadastro com sucesso - Usando comando customizado", () => {
    let email = `teste${Date.now()}@teste.com`;
    let nome = faker.person.fullName ({sex: 'male'});
    cy.preencherCadastro (nome,email,"1140568826","Teste@123","Teste@123");
    cy.url().should("include", "dashboard");
    
   
  });
  
  it("Deve fazer cadastro com sucesso - Usando Page Objects", () => {
    let email = `teste${Date.now()}@teste.com`;
    CadastroPage.preencherCadastro('Victor Fernandes', email, '1140568826', 'senha123', 'senha123')
    cy.url().should("include", "dashboard");
   
    
    



  })

  it.only('Deve validar mensagem de erro ao cadastrar sem preencher o nome', () => {
    CadastroPage.preencherCadastro('', 'victor@teste.com', '1140568826', 'senha123', 'senha123')
    cy.get(':nth-child(1) > .invalid-feedback').should ('contain', 'Nome deve ter pelo menos 2 caracteres')


  })

});
