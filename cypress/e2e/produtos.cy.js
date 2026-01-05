/// <reference types= "cypress"/>
import contrato from '../Contratos/produtos.contratos'

describe('Teste de API - Produtos', () => {

    let token
    beforeEach(() => {
        cy.token('fulano@qa.com','teste').then(tkn => {
            token=tkn
        })
    })
    it.only('Deve validar contrato de produtos com sucesso', () => {
        cy.request('produtos').then(response => {
            return contrato.validateAsync(response.body)
        })
    });

    it('Deve listar os produtos com sucesso - GET', () => {
        cy.request({
            method: 'GET',
            url: 'produtos'
        }).should((response) => {
            expect(response.status).equal(200)
            expect(response.body).to.have.property('produtos')
        })

    });
    it('Deve cadastrar os produtos com sucesso - POST', () => {
        let produto = 'Produto Ebac ' + Math.floor(Math.random() * 1000000) 
        cy.cadastrarProduto(token,produto,2300,'Celular',100)
        .should((response) => {
            expect(response.status).equal(201)
            expect(response.body.message).equal('Cadastro realizado com sucesso')
        })
    });
    it('Deve validar a mensagem de produto já cadastrado - POST', () => {
        cy.cadastrarProduto(token,'Samsung S24',2300,'Celular',100)
        .should((response) => {
            expect(response.status).equal(400)
            expect(response.body.message).equal('Já existe produto com esse nome')
        })
    })
    it('Deve editar um produto - PUT', () => {
        let produto = 'Produto Ebac Editado ' + Math.floor(Math.random() * 1000000) 
        cy.cadastrarProduto(token,produto,2300,'Produto Editado',100)
            .then(response => {
                let id = response.body._id
                cy.request({
                    method: 'PUT',
                    url: `produtos/${id}`,
                    headers: {authorization: token},
                    body: {
                        "nome": produto,
                        "preco": 1000,
                        "descricao": "Produto Editado",
                        "quantidade": 50
                    }
                }).should(response => {
                    expect(response.body.message).to.equal('Registro alterado com sucesso')
                    expect(response.status).to.equal(200)
                })
            })
        
    });
    it('Deve deletar um produto - DELETE', () => {
        let produto = 'Produto Ebac a ser Deletado ' + Math.floor(Math.random() * 1000000) 
        cy.cadastrarProduto(token,produto,2300,'Deletar',100)
            .then(response => {
                let id = response.body._id
                cy.request({
                    method: 'DELETE',
                    url: `produtos/${id}`,
                    headers: {authorization: token}
                })
            }).should(response => {
                expect(response.body.message).to.equal('Registro excluído com sucesso')
                expect(response.status).to.equal(200)
            })

    })
})