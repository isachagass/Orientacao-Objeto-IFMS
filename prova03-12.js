// # Prova TADS — Sistema de Supermercado

// Implemente um sistema de supermercado com controle de estoque, carrinho de compras, cupom fiscal e múltiplas filiais.

// ---

// ## Requisitos Gerais

// * **Ciclo de Vida do Produto:** Cada instância física de um produto deve estar em **apenas um** local por vez:
//   1. `ESTOQUE`
//   2. `CARRINHO_DE_COMPRAS`
//   3. `CUPOM_DE_COMPRA`
//   *(Utilizar um `id` incremental único para controlar cada instância individualmente, mesmo havendo vários itens iguais).*
// * **Atributos Base:** Todos os produtos possuem `nome`, `fabricante` e `preço`, além de atributos específicos de sua categoria.

// * **Filiais:** O sistema deve suportar múltiplas filiais de supermercado.

// * **Produtos Obrigatórios (Mínimo 4 itens — 1 por categoria):**
//   * **Limpeza:** Detergente
//   * **Açougue:** Picanha
//   * **Hortifruti:** Legumes
//   * **Bebidas:** Suco Integral

// ### Funcionalidades Opcionais (Pontos Extras)
// * **Reposição de Estoque:** Implementar uma função para restabelecer o estoque de um determinado produto em uma filial.
// * **Relatórios Gerenciais:** Implementar para exibir:
//   * Relatório de itens disponíveis em **estoque**;
//   * Relatório de itens que foram **vendidos** (presentes em cupons);
//   * Relatório de itens que estão atualmente no **carrinho de compras**.

// ---

// ## Especificação das Categorias

// ### 1. Limpeza (`ProdutoLimpeza`)
// * **Composição química / princípio ativo:** Define a base do produto (ex.: *hipoclorito de sódio*, *tensoativos*).
// * **Necessidade de diluição (`requerDiluicao`):** `boolean` que indica se é concentrado ou pronto para uso.

// ### 2. Hortifruti (`ProdutoHortifruti`)
// * **Orgânico (`isOrganico`):** `boolean` que influencia na precificação e fiscalização.
// * **Forma de venda / pesagem:** Define se é vendido por *unidade* ou por *peso/quilo*.

// ### 3. Açougue (`ProdutoAcougue`)
// * **Origem animal (espécie):** *Bovina*, *suína*, *ave* ou *peixe*.
// * **Registro de inspeção sanitária:** Código obrigatório (ex.: `SIF` ou `SIE`).

// ### 4. Bebidas (`ProdutoBebida`)
// * **Volume líquido:** Capacidade em `ml` ou `litros`.
// * **Teor alcoólico:** Percentual de álcool (mesmo sendo `0` em sucos/refrigerantes).

// ---

// ## Resumo da Hierarquia Recomendada

// | Nível da Classe | Exemplo | Atributos Principais |
// | :--- | :--- | :--- |
// | **Classe Base** | `Produto` | `idUnico`, `nome`, `fabricante`, `preco`, `statusLocal` (`Estoque`, `Carrinho`, `Cupom`) |
// | **Subclasse (Categoria)** | `ProdutoBebida` | `volumeMl`, `teorAlcoolico` |
// | **Subclasse (Específica)** | `SucoIntegral` | `sabor`, `semAdicaoAcucar` |

class Produto{
  #id_produto
  #nome 
  #fabricante
  #preco
  #status = ""

  constructor(id,nome,fabricante, preco){
    this.#id_produto = id
    this.#nome = nome
    this.#fabricante = fabricante
    this.#preco = preco
  }

  get id_produto(){
    return this.#id_produto
  }

  get nome(){
    return this.#nome
  }

  get fabricante(){
    return this.#fabricante
  }

  get preco(){
    return this.#preco
  }

  get status(){
    return this.#status
  }

  modificar_status(novo_status){
    this.#status = novo_status

  }

  exibir(){
    console.log("id:", this.#id_produto)
    console.log("nome:", this.#nome)
    console.log("fabricante:", this.#fabricante)
    console.log("preco:", this.#preco)
  }

}

class Limpeza extends Produto{
  #comp_quimica 
  #diluicao

  constructor(id, nome, fabricante, preco, composicao, diluicao){
    super(id, nome, fabricante, preco)
    this.#comp_quimica = composicao
    this.#diluicao = diluicao
  }

  get comp_quimica(){
    return this.#comp_quimica
  }

  get diluicao(){
    return this.#diluicao
  }
}

class Hortifruti extends Produto{
  #organico
  #medida

  constructor(id, nome, fabricante, preco, organico, medida){
    super(id, nome, fabricante, preco)
    this.#organico = organico
    this.#medida = medida
  }
  
  get organico(){
    return this.#organico
  }
  
  get medida(){
    return this.#medida
  }
  
}

class Acougue extends Produto{
  #origem_animal 
  #registro_sanitario
  
  constructor(id, nome, fabricante, preco, origem, registro){
    super(id, nome, fabricante, preco)
    this.#origem_animal = origem
    this.#registro_sanitario = registro
  }
  
  get origem_animal(){
    return this.#origem_animal
  }
  
  get registro_sanitario(){
    return this.#registro_sanitario
  }
}

class Bebida extends Produto{
  #volume
  #teor_alcolico
  
  constructor(id, nome, fabricante, preco, volume, alcolico){
    super(id, nome, fabricante, preco)
    this.#volume = volume
    this.#teor_alcolico = alcolico
  }

  get volume(){
    return this.#volume
  }

  get teor_alcolico(){
    return this.#teor_alcolico
  }


}

class Detergente extends Limpeza{
  #volume

  constructor(id, nome, fabricante, preco, composicao, diluicao, volume){
    super(id, nome, fabricante, preco, composicao, diluicao)
    this.#volume = volume
  }

  get volume(){
    return this.#volume
  }

  
}

class Picanha extends Acougue{
  #validade

  constructor(id, nome, fabricante, preco, origem, registro, validade){
    super(id, nome, fabricante, preco, origem, registro)
    this.#validade = validade
  }

  get validade(){
    return this.#validade
  }
  
}

class Legume extends Hortifruti{
  #cor

  constructor(id, nome, fabricante, preco, organico, medida, cor){
    super(id, nome, fabricante, preco, organico, medida)
    this.#cor = cor
  }

  get cor(){
    return this.#cor
  }
}

class SucoIntegral extends Bebida{
  #sabor

  constructor(id, nome, fabricante, preco, volume, alcolico, sabor){
    super(id, nome, fabricante, preco,volume, alcolico)
    this.#sabor = sabor
  }

  get sabor(){
    return this.#sabor
  }
}

class Estoque{
  #produtos = []

  adicionar_produto(produto, quantidade){

    if (produto.status !== ""){
      console.log("O produto precisa sair da area "+ produto.status+" antes de ser adicionada!")
      return
    }

    produto.modificar_status("estoque")
    let estoque = [produto, quantidade]

    this.#produtos.push(estoque)
    console.log("Adicionado")
    console.log(this.#produtos)

  }

  retirar_produto(produto){
    let achou = false

    let novo_prod = []

    this.#produtos.forEach(estoque => {
      console.log(estoque)
      if (estoque[0].id_produto == produto.id_produto){
        achou = true
        console.log("Produto no estoque ")
      } else{
        novo_prod.push(estoque)
      }
    
      if (!achou){
        console.log("Produto nao encontrado!")
        return
      }
      
      produto.modificar_status("")
      this.#produtos = novo_prod
      console.log("Estoque atualizado!")
      // console.log(this.#produtos)

      
    });
  }

  reestabelecer_produto(produto, nova_quantidade){
    let achou = false

    let novo_prod = []

    this.#produtos.forEach(estoque => {
      console.log(estoque)
      if (estoque[0].id_produto == produto.id_produto){
        achou = true
        estoque[1] = nova_quantidade
        console.log("Atualizado")
        console.log(estoque)
      } 
      novo_prod.push(estoque)
    
      if (!achou){
        console.log("Produto nao encontrado!")
        return
      }
      
      this.#produtos = novo_prod
      console.log("Estoque atualizado!")
      // console.log(this.#produtos)

      
    });
  }

  relatorio(){
    console.log("Relatorio de estoque")
    this.#produtos.forEach(produto => {
      produto[0].exibir()
      console.log("Estoque:", produto[1])
      
    });
  }
}

class CarrinhoCompra{
  #produtos = []

  adicionar_produto(produto, quantidade){

    if (produto.status !== ""){
      console.log("O produto precisa sair da area "+ produto.status+" antes de ser adicionada!")
      return
    }

    produto.modificar_status("carrinho")
    let carrinho = [produto, quantidade]
    
    this.#produtos.push(carrinho)
    console.log("Adicionado no carrinho")
    console.log(this.#produtos)
    
  }
  
  retirar_produto(produto){
    let achou = false
    
    let novo_prod = []
    
    this.#produtos.forEach(estoque => {
      console.log(estoque)
      if (estoque[0].id_produto == produto.id_produto){
        achou = true
        console.log("Produto no carrinho ")
      } else{
        novo_prod.push(estoque)
      }
      
      if (!achou){
        console.log("Produto nao encontrado!")
        return
      }
      
      produto.modificar_status("")
      this.#produtos = novo_prod
      console.log("Carrinho atualizado!")
      // console.log(this.#produtos)

      
    });

  }

  relatorio(){
    console.log("Relatorio de carrinho")
    this.#produtos.forEach(produto => {
      produto[0].exibir()
      
    });
  }
}
class CupomCompra{
  #produtos = []

  adicionar_produto(produto, quantidade){

    if (produto.status !== ""){
      console.log("O produto precisa sair da area "+ produto.status+" antes de ser adicionada!")
      return
    }

    produto.modificar_status("compra")
    let carrinho = [produto, quantidade]
    
    this.#produtos.push(carrinho)
    console.log("Comprado")
    console.log(this.#produtos)
    
  }
  
  retirar_produto(produto){
    let achou = false
    
    let novo_prod = []
    
    this.#produtos.forEach(estoque => {
      console.log(estoque)
      if (estoque[0].id_produto == produto.id_produto){
        achou = true
        console.log("Produto na compra ")
      } else{
        novo_prod.push(estoque)
      }
      
      if (!achou){
        console.log("Produto nao encontrado!")
        return
      }
      
      produto.modificar_status("")
      this.#produtos = novo_prod
      console.log("Compra atualizado!")
      // console.log(this.#produtos)

      
    });
  }

  relatorio(){
    console.log("Relatorio de vendidos")
    this.#produtos.forEach(produto => {
      produto[0].exibir()
      console.log("Quantidade:", produto[1])
      
    });
  }
}

class Filial{

}

const tomate = new Legume(1, 'tomate', 'horta1', 5.00, true, 'Kg', 'vermelho')
const detergente = new Detergente(2, 'detergente de limao', 'industria 1', 2.5, 'alcool', false, 300)
const suco_uva = new SucoIntegral(3, 'suco de uva', 'loja2', 12.00, 500, false, 'uva')
const carne = new Picanha(4, 'carne picanha', 'acougue 2', 65.00, 'bovina', 12345, '04/12/2026')

// console.log("Status tomate: "+tomate.status)

const estoque = new Estoque()
estoque.adicionar_produto(tomate, 2)

// console.log("Status tomate: "+tomate.status)
// console.log("executado")

estoque.retirar_produto(tomate)
// console.log("Status tomate: "+tomate.status)

const carrinho = new CarrinhoCompra()
carrinho.adicionar_produto(suco_uva)
// console.log("Status tomate: "+tomate.status)
carrinho.retirar_produto(tomate)

const compra = new CupomCompra()
compra.adicionar_produto(detergente, 4)

estoque.adicionar_produto(tomate)

estoque.reestabelecer_produto(tomate, 5)

estoque.relatorio()

carrinho.relatorio()

compra.relatorio()
