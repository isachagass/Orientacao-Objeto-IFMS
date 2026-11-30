class Paciente{
    #nome
    #pesoKg

    constructor(nome, peso){
        this.#nome = nome
        this.#pesoKg = peso
    }

    get nome(){
        return this.#nome
    }

    get pesoKg(){
        return this.#pesoKg
    }

    fichaClinica(){
        console.log("\nNome: "+this.#nome)
        console.log("Peso: "+this.#pesoKg)
        console.log("Especie: "+this.constructor.name)
    }

    calcularDoseMedicamento(){
        return this.#pesoKg * 0.5
    }
}

class Domestico extends Paciente{
    #numeroChip

    constructor(nome, peso, numero){
        super(nome, peso)
        this.#numeroChip = numero
    }

    get numeroChip(){
        return this.#numeroChip
    }

    fichaClinica(){
        super.fichaClinica()
        console.log("Numero do chip: "+this.#numeroChip)
    }
}

class Silvestre extends Paciente{
    #registroIbama

    constructor(nome, peso, registro){
        super(nome, peso)
        this.#registroIbama = registro
    }

    get registroIbama(){
        return this.#registroIbama
    }


    fichaClinica(){
        super.fichaClinica()
        console.log("Numero do chip: "+this.#registroIbama)
    }


}

class Cachorro extends Domestico{}

class Gato extends Domestico{
    calcularDoseMedicamento(){
        return this.pesoKg * 0.2
    }
}

class Arara extends Silvestre{}

class Serpente extends Silvestre{
    #peconhenta

    constructor(nome, peso, registro, peconhenta){
        super(nome, peso, registro)
        this.#peconhenta = peconhenta
    }

    get peconhenta(){
        return this.#peconhenta
    }

    calcularDoseMedicamento(){
        // super()
        return this.pesoKg * 0.1
    }
}

class Enfermaria{
    #codigo
    #capacidadeMax
    #pacientes = []

    constructor(codigo, capacidade){
        this.#codigo = codigo
        this.#capacidadeMax = capacidade
    }

    get codigo(){
        return this.#codigo
    }

    get capacidadeMax(){
        return this.#capacidadeMax
    }

    get pacientes(){
        return [...this.#pacientes]
    }

    internar(paciente){
        if(!(paciente instanceof Paciente) || this.#capacidadeMax == this.#pacientes.length){
            console.log("PAciente recusado!")
            return
        }

        if (this.#pacientes.length > 0){
            if(this.#pacientes[0].constructor !== paciente.constructor){
                console.log("Paciente de especie diferente!")
                return
            }
        }

        this.#pacientes.push(paciente)
        console.log("PAciente internado!")
    }
}

class Pavilhao{
    #nome
    #grupoPermitido
    #enfermarias = []

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    get grupoPermitido(){
        return this.#grupoPermitido
    }

    get enfermarias(){
        return [...this.#enfermarias]
    }

    adicionarEnfermaria(enfermaria){
        if (!(enfermaria instanceof Enfermaria) || enfermaria.pacientes.length == 0){
            console.log("Enfemaria vazia ou errada!")
            return
        }

        if (this.#enfermarias.length == 0){
            this.#grupoPermitido = Object.getPrototypeOf(enfermaria.pacientes[0].constructor)
        }

        if (this.#enfermarias.length > 0 && !(enfermaria.pacientes[0] instanceof this.#grupoPermitido)){
            console.log("Tipo de paciente errado!")
            return

        }

        this.#enfermarias.push(enfermaria)
        console.log("enfermaria adicionada!")
    }
}

class HospitalVeterinario{
    #nome
    #pavilhoes = []

    constructor(nome){
        this.#nome = nome
    }

    get nome(){
        return this.#nome
    }

    get pavilhoes(){
        return [...this.#pavilhoes]
    }

    adicionarPavilhao(pavilhao){
        this.#pavilhoes.push(pavilhao)
    }

    relatorioMedicaoTotal(){
        let total_mg = 0

        this.#pavilhoes.forEach(pavilhao => {
            pavilhao.enfermarias.forEach(enfermaria => {
                enfermaria.pacientes.forEach(paciente => {
                    total_mg += paciente.calcularDoseMedicamento()
                    
                });
                
            });
            
        });

        console.log("\nTotal de medicamento necessario no hospital: "+total_mg)
    }

    relatorioSerpentesPeconhentas(){
        console.log("\nRelatorio de cobras peconhentas")

        this.#pavilhoes.forEach(pavilhao => {
            if (pavilhao.grupoPermitido == Silvestre){
                pavilhao.enfermarias.forEach(enfermaria => {
                    if (enfermaria.pacientes[0] instanceof Serpente){
                        enfermaria.pacientes.forEach(paciente => {
                            if (paciente.peconhenta){
                                paciente.fichaClinica()
                            }
                            
                        });
                    }
                    
                });
            }
        });
    }

    relatorioPavilhoesGrupo(grupo){
        this.#pavilhoes.forEach(pavilhao => {
            if (pavilhao.grupoPermitido == grupo){
                console.log("Nome do pavulhao: "+pavilhao.nome)
            }
            
        });
    }
}


const paciente1 = new Paciente("isa", 10)
// paciente1.fichaClinica()

const paciente2 = new Domestico("novo", 10, 5) 
// paciente2.fichaClinica()

const cachorro = new Cachorro('dog', 10, 15)
cachorro.fichaClinica()

const cachorro2 = new Arara('cat', 4, 122)

const cobra1 = new Serpente('cobra1', 10, 11, true)
const cobra2 = new Serpente('cobra2', 10, 11, false)

const enfermaria_cobra = new Enfermaria(333, 2)
enfermaria_cobra.internar(cobra1)
enfermaria_cobra.internar(cobra2)

const pavilhao2 = new Pavilhao('cobrasss')
pavilhao2.adicionarEnfermaria(enfermaria_cobra)

const enfermaria = new Enfermaria(111, 1)
enfermaria.internar(cachorro)
enfermaria.internar(cachorro2)

const enfermaria2 = new Enfermaria(2222, 1)
enfermaria2.internar(cachorro2)

const pavilhao = new Pavilhao('pavilhao 1')
pavilhao.adicionarEnfermaria(enfermaria)
pavilhao.adicionarEnfermaria(enfermaria2)

const hospital = new HospitalVeterinario('hr')
hospital.adicionarPavilhao(pavilhao)
hospital.adicionarPavilhao(pavilhao2)
hospital.relatorioMedicaoTotal()
hospital.relatorioSerpentesPeconhentas()
hospital.relatorioPavilhoesGrupo(Silvestre)