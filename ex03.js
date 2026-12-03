class Aeronave{
    #prefixo
    #autonomiaKm

    constructor(prefixo, autonomia){
        this.#prefixo = prefixo
        this.#autonomiaKm = autonomia
    }

    get prefixo(){
        return this.#prefixo
    }

    get autonomiaKm(){
        return this.#autonomiaKm
    }

    status(){
        console.log("Prefixo: "+ this.#prefixo)
        console.log("Autonomia de KM: "+ this.#autonomiaKm)
        console.log("Classe: "+ this.constructor.name)
    }

}

class Comercial extends Aeronave{
    #passageiros

    constructor(prefixo, autonomia, passageiros){
        super(prefixo, autonomia)
        this.#passageiros = passageiros
    }

    get passageiros(){
        return this.#passageiros
    }

    status(){
        super.status()
        console.log("Passageiros: "+this.#passageiros)
    }
}

class Carga extends Aeronave{
    #toneladasMax

    constructor(prefixo, autonomia, toneladas){
        super(prefixo, autonomia)
        this.#toneladasMax = toneladas
    }

    get toneladasMax(){
        return this.#toneladasMax
    }

    status(){
        super.status()
        console.log("Toneladas Maxima: "+this.#toneladasMax)
    }
}

class JatoCormercial extends Comercial{}
class TurboHelice extends Comercial{}

class CargueiroPesado extends Carga{}

class Boeing737 extends JatoCormercial{}
class AirbusA320 extends JatoCormercial{}

class ATR72 extends TurboHelice{}

class Antonov124 extends CargueiroPesado{}
class Boeing747F extends CargueiroPesado{}

class Patio{
    #codigo
    #autonomiaMinimaKm
    #aeronaves = []

    constructor(codigo, autonomia){
        this.#codigo = codigo
        this.#autonomiaMinimaKm = autonomia
    }

    get codigo(){
        return this.#codigo
    }

    get autonomiaMinimaKm(){
        return this.#autonomiaMinimaKm
    }

    get aeronaves(){
        return [...this.#aeronaves]
    }

    estacionar(aeronave){
        if (!(aeronave instanceof Aeronave)){
            console.log("Objeto nao veio de Aeronave")
            return
        }

        if (this.#aeronaves.length != 0 && this.#aeronaves[0].constructor != aeronave.constructor){
            console.log("Tipo de aeronave nao aceita")
            return
        }

        if (aeronave.autonomiaKm <= this.#autonomiaMinimaKm){
            console.log("Aeronave tem autonimia errada!")
            return
        }
        
        this.#aeronaves.push(aeronave)
        return
    }
}

class Terminal{
    #letra
    #finalidadePermitida
    #patios = []

    constructor(letra){
        this.#letra = letra
    }

    get letra(){
        return this.#letra
    }

    get finalidadePermitida(){
        return this.#finalidadePermitida
    }

    get patios(){
        return [...this.#patios]
    }

    adicionarPatio(patio){

        if(!(patio instanceof Patio) || patio.aeronaves.length == 0){
            console.log("Patio vazio ou nao é um patio!")
            return
        }

        if(this.#patios.length == 0){
            this.#finalidadePermitida = Object.getPrototypeOf(Object.getPrototypeOf(patio.aeronaves[0].constructor))
            console.log("Finalidade definida")

        }

        if (!(patio.aeronaves[0] instanceof this.#finalidadePermitida)){
            console.log("Patio nao é da mesma familia")
            return
        }

        this.#patios.push(patio)
        console.log("Patio adicionado")
        return

    }
}

class Aeroporto{
    #nome
    #terminais = []

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    get terminais(){
        return [...this.#terminais]
    }

    adicionarTermial(terminal){
        if (terminal instanceof Terminal){
            this.#terminais.push(terminal)
            return
        }
    }

    relatorioPorPropulsao(tipoPropulsao){
        console.log("\nAeronaves do tipo "+tipoPropulsao.name)

        this.#terminais.forEach(terminal => {
            terminal.patios.forEach(patio => {
                patio.aeronaves.forEach(aeronave => {
                    if(aeronave instanceof tipoPropulsao){
                        aeronave.status()
                    }
                    
                });
                
            });
            
        });
    }

    relatorioCapacidadeCargaTotal(){
        let carga_total = 0

        this.#terminais.forEach(terminal => {
            if (terminal.finalidadePermitida == Carga){
                terminal.patios.forEach(patio => {
                    patio.aeronaves.forEach(aeronave => {
                        carga_total += aeronave.toneladasMax
                        
                    });
                    
                });
            }
            
        });

        console.log("Carga total: "+carga_total)
    }

    relatorioTerminalComercial(){
        console.log("Relatorio comerciais")

        this.#terminais.forEach(terminal => {
            if (terminal.finalidadePermitida == Comercial){
                console.log("Letra: "+terminal.letra)

            }
            
        });
    }
}

const aeronave1 = new Boeing737('aa', 200, 10)
const aeronave2 = new Boeing737('bb', 10, 20)
const aeronave3 = new AirbusA320('cc', 10, 20)

// aeronave3.status()

const patio = new Patio('123',150)
patio.estacionar(aeronave1)
patio.estacionar(aeronave2)
// patio.estacionar(aeronave3)
console.log(patio.aeronaves)


const terminal = new Terminal('A')
terminal.adicionarPatio(patio)

const aeroporto = new Aeroporto("novooo")
aeroporto.adicionarTermial(terminal)
aeroporto.relatorioTerminalComercial()