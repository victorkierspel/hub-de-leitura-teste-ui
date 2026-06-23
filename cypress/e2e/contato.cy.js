describe("Funcionalidade: Contato", () => {
  beforeEach(() => {
    cy.visit("index.html");
  });

  
  it("Deve preencher o formulário de contato com sucesso", () => {
    cy.get('[name="name"]').type("Taylor Swift");
    cy.get('[name="email"]').type("taylorswift@teste.com");
    cy.get('[name="subject"]').select("Dúvidas Gerais");
    cy.get('[name="message"]').type("Taylor Swift");
    cy.get("#btn-submit").click();
    cy.contains("Contato enviado com sucesso!").should("exist");
  });

  //Cenários Negativos

  it("Deve validar mensagem de erro ao enviar sem preencher nome", () => {
    cy.get('[name="name"]').clear();
    cy.get('[name="email"]').type("taylorswift@gmail.com");
    cy.get('[name="subject"]').select("Dúvidas Gerais");
    cy.get('[name="message"]').type("Taylor Swift");
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, preencha o campo Nome.",
    );
  });

  it("Deve validar mensagem de erro ao enviar sem preencher email", () => {
    cy.get('[name="name"]').type("Taylor Swift");
    cy.get('[name="email"]').clear();
    cy.get('[name="subject"]').select("Dúvidas Gerais");
    cy.get('[name="message"]').type("Taylor Swift");
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, preencha o campo E-mail.",
    );
  });

  it("Deve validar mensagem de erro ao enviar sem selecionar o assunto", () => {
    cy.get('[name="name"]').type("Taylor Swift");
    cy.get('[name="email"]').type("taylorswift@gmail.com");
    cy.get('[name="subject"]').select("");
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, selecione o Assunto.",
    );
  });

  it("Deve validar mensagem de erro ao enviar sem preencher a mensagem", () => {
    cy.get('[name="name"]').type("Taylor Swift");
    cy.get('[name="email"]').type("taylorswift@gmail.com");
    cy.get('[name="subject"]').select("Dúvidas Gerais");
    cy.get('[name="message"]').clear();
    cy.get("#btn-submit").click();
    cy.get("#alert-container").should(
      "contain",
      "Por favor, escreva sua Mensagem.",
    );
  });
});
