/// <reference types="cypress" />
import contrato from '../Contratos/usuarios.contratos'

describe('Testes da Funcionalidade Usuários', () => {

  it.only('Deve validar contrato de usuários', () => {
    cy.request('usuarios').then(response => {
        return contrato.validateAsync(response.body)
        })
  });

  it('Deve listar usuários cadastrados', () => {
    cy.request({
      method: 'GET',
      url: 'usuarios',
    }).should(response => {
      expect(response.status).to.equal(200)
    })
  });

  it('Deve cadastrar um usuário com sucesso', () => {
    let nome = 'Nome Cadastro ' + Math.floor(Math.random() * 1000000) 
    let email = 'NomeCadastro' + Math.floor(Math.random() * 1000000)  + '@gmail.com' 
    cy.cadastrarUsuario(nome,email).should(response => {
      expect(response.body.message).to.equal('Cadastro realizado com sucesso')
      expect(response.status).to.equal(201)
    })
  });

  it('Deve validar um usuário com email inválido', () => {
    let nome = 'Nome Cadastro ' + Math.floor(Math.random() * 1000000) 
    let email = 'Email invalido'
    cy.cadastrarUsuario(nome,email).should(response => {
      expect(response.body.email).to.equal('email deve ser um email válido')
      expect(response.status).to.equal(400)
    })
  });

    it('Deve editar um usuário previamente cadastrado', () => {
    let nome = 'Nome Editado ' + Math.floor(Math.random() * 1000000) 
    let email = 'NomeEditado' + Math.floor(Math.random() * 1000000)  + '@gmail.com' 
    cy.cadastrarUsuario(nome,email)
      .then(response => {
                let id = response.body._id
                cy.request({
                    method: 'PUT',
                    url: `usuarios/${id}`,
                    body: {
                      "nome": nome,
                      "email": 'NomeEditado' + Math.floor(Math.random() * 1000000)  + '@gmail.com',
                      "password": "teste",
                      "administrador": "true"
                    }
                }).should(response => {
                    expect(response.body.message).to.equal('Registro alterado com sucesso')
                    expect(response.status).to.equal(200)
                })
            })
          })
  it('Deve deletar um usuário previamente cadastrado', () => {
    let nome = 'Nome Deletar ' + Math.floor(Math.random() * 1000000) 
    let email = 'NomeDeletar' + Math.floor(Math.random() * 1000000)  + '@gmail.com' 
    cy.cadastrarUsuario(nome,email)
      .then(response => {
                let id = response.body._id
                cy.request({
                    method: 'DELETE',
                    url: `usuarios/${id}`
                }).should(response => {
                    expect(response.body.message).to.equal('Registro excluído com sucesso')
                    expect(response.status).to.equal(200)
                })
            })
           
  });


});
