class Veiculo{
    #placa
    #capacidadeKg

    constructor(placa, capacidade){
        this.#placa = placa
        this.#capacidadeKg = capacidade
    }

    get placa(){
        return this.#placa
    }

    get capacidadeKg(){
        return this.#capacidadeKg
    }

    exibirDados(){
        console.log("\nPlaca: "+this.#placa)
        console.log("Capacidade KG: "+this.#capacidadeKg)
        console.log("Classe: "+ this.constructor.name)

    }
}

class Terrestre extends Veiculo{}
class Aerio extends Veiculo{}
class Aquatido extends Veiculo{}

class Caminhao extends Terrestre{}
class Moto extends Terrestre{}
class Van extends Terrestre{}

class Drone extends Aerio{}
class Helicoptero extends Aerio{}

class Balsa extends Aquatido{}
class Lancha extends Aquatido{}

class Garagem{
    #numero
    #veiculos = []

    constructor(num){
        this.#numero = num
    }

    get numero(){
        return this.#numero
    }

    get veiculos(){
        return [...this.#veiculos]
    }

    estacionar(veiculo){
        if (!(veiculo instanceof Veiculo)){
            console.log("veiculo nao veio da class veiculo!")
            return
        }

        if (this.#veiculos.length > 0 && this.#veiculos[0].constructor !== veiculo.constructor){
            console.log("Veiculo Recusado")
            return
            
        }
        console.log("Veiculo aceito!")
        this.#veiculos.push(veiculo)
        return
    }
}

class Ala{
    #nome
    #categoriaPermitida
    #garagens = []

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    get garagens(){
        return [...this.#garagens]
    }
    // get categoria(){
    //     return this.#categoriaPermitida
    // }

    adicionarGaragem(garagem){
        if (!(garagem instanceof Garagem) || garagem.veiculos.length == 0){
            console.log("não faz parte da class Garagem ou está vazia")
            return
        }

        if (this.#garagens.length == 0){
            this.#categoriaPermitida = garagem.veiculos[0].constructor
            console.log("primeiro...")
        }

        if (this.#categoriaPermitida !== Object.getPrototypeOf(garagem.veiculos[0])){
            console.log("garagem negado")
            return
        }
        this.#garagens.push(garagem)
        console.log("Adicionado")
    }
}

class CentroDistribuicao{
    #nome
    #alas = []

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    get alas(){
        return [...this.#alas]
    }

    adicionarAla(ala){
        if (!(ala instanceof Ala)){
            console.log("ala nao foi instanciada de Ala!")
            return
        }
        this.#alas.push(ala)
        console.log("Ala adicionado!")
    }

    relatorioModelo(modelo){
        this.#alas.forEach(ala => {

            ala.garagens.forEach(garagem => {

                if (garagem.veiculos.length > 0 && garagem.veiculos[0].constructor === modelo){

                    garagem.veiculos.forEach(veiculo => {
                        veiculo.exibirDados()
                    });
                }
               
                
            });
            
        });
    }

    relatorioCategoria(categoria){
        this.#alas.forEach(ala => {
                ala.garagens.forEach(garagem => {
                    garagem.veiculos.forEach(veiculo => {
                        if(veiculo instanceof categoria){

                            veiculo.exibirDados()
                        }
                        
                    });
                    
                });
            


            
        });
    }

    relatorioAlasCategoria(categoria){
        this.#alas.forEach(ala => {
            // if(ala.garagens[0].veiculos[0] instanceof categoria){
            //     console.log("Nome da ala: "+ala.nome)
                

            // }

            if (ala.garagens.length > 0 && ala.garagens[0].veiculos[0] instanceof categoria) {
                console.log("Nome da ala: " + ala.nome)
            }
            // ala.garagens.forEach(garagem => {
            //     if (garagem.veiculos[0] instanceof categoria){
            //     }                
            // });
            
        });
    }

    relatorioCompleto(nome_ala){
        this.#alas.forEach(ala => {
            if (ala.nome == nome_ala){
                ala.garagens.forEach(garagem => {
                    console.log("\nNumero da garagem: "+garagem.numero)

                    garagem.veiculos.forEach(veiculo => {
                        veiculo.exibirDados()
                        
                    });
                    
                });
                return
            }
            
        });
    }
}



const moto = new Moto('1212', 100)
// moto.exibirDados()
const moto2 = new Moto('1222', 100)
// moto.exibirDados()

const caminhaoo = new Lancha('1342', 90)

const garagem_motos = new Garagem(1090)
garagem_motos.estacionar(moto)
garagem_motos.estacionar(moto2)
garagem_motos.estacionar(caminhaoo)

const garagem_lacha = new Garagem(900)
garagem_lacha.estacionar(caminhaoo)

const ala1 = new Ala('ala1')
ala1.adicionarGaragem(garagem_motos)
ala1.adicionarGaragem(garagem_lacha)

const centro = new CentroDistribuicao("novo")
centro.adicionarAla(ala1)
console.log("\n\nRelatorio por modelo: moto")
centro.relatorioModelo(Moto)

console.log("\n\nRelatorio por categoria: terrestre")
centro.relatorioCategoria(Terrestre)

console.log("\n\nRelatorio de ala por categoria: terrestre")
centro.relatorioAlasCategoria(Terrestre)

console.log("\n\nRelatorio completo: ala 1")
centro.relatorioCompleto('ala1')

