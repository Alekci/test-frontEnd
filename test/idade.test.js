import { expect } from "chai";
import maiorDeIdade from '../idade.js';
// Utilizando o mocha
describe('Função Maior de idade',()=>{
    it('deve retornar true quando for maior de idade', ()=>{
        //Utilizando o Chai
        expect(maiorDeIdade(18).to.be.true);
        expect(maiorDeIdade(20).to.be.true);
        expect(maiorDeIdade(70).to.be.true);
    });
    it('deve retornar true quando for maior de idade', ()=>{
        //Utilizando o Chai
        expect(maiorDeIdade(17).to.be.false);
        expect(maiorDeIdade(0).to.be.false);
        expect(maiorDeIdade(3).to.be.false);
    });
});

