//Classes participantes

class Tutor {
    private _nome: string;
    private _telefone: string;

    constructor(
        nome: string,
        telefone: string
    ) {

        this._nome = nome;
        this._telefone = telefone;

    }

    public get nome(): string {
        return this._nome;
    }

    public get telefone(): string {
        return this._telefone;
    }


}

class Porte {
    private _nome: string;
    private _preco: number;

    constructor(
        nome: string,
        preco: number
    ) {

        this._nome = nome;
        this._preco = preco;
    }

    public get nome(): string {
        return this._nome;
    }

    public get preco(): number {
        return this._preco;
    }

}

class Animal {
    private _nome: string;
    private _porte: Porte;

    constructor(
        nome: string,
        porte: Porte
    ) {
        this._nome = nome;
        this._porte = porte;
    }

    public get nome(): string {
        return this._nome;
    }

    public get porte(): Porte {
        return this._porte;
    }
}

class Servico {

    private _nome: string;
    private _preco: number;

    constructor(
        nome: string,
        preco: number
    ) {

        this._nome = nome;
        this._preco = preco;

    }

    public get nome(): string {
        return this._nome;
    }

    public get preco(): number {
        return this._preco;
    }


}

class itemAnimal {
    private _animal: Animal;
    private _servico: Servico;

    constructor(
        animal: Animal,
        servico: Servico,
    ) {
        
        this._animal = animal;
        this._servico = servico;
    }

    public get animal(): Animal {
        return this._animal;
    }

    public get servico(): Servico {
        return this._servico;
    }

    public calcularPreco(): number {
        let itemPreco = this._animal.porte.preco + this._servico.preco;
        return itemPreco;
    }


    public imprimir(): void {
        console.log(this._animal.nome, ' | ' ,this._animal.porte.nome , ' | ' , this._servico.nome, ' | ' , (this.calcularPreco()).toFixed(2));

    }
}




class Registro {
    private _itensAnimal: itemAnimal[] = [];
    private _tutorResponsavel: Tutor;
    private _dataRegistro: Date;

    constructor(
        tutorResponsavel: Tutor
    ) {

        this._tutorResponsavel = tutorResponsavel;
        this._itensAnimal = [];
        this._dataRegistro = new Date();
    }

    public get itensAnimal(): itemAnimal[] {
        return this._itensAnimal;
    }

    public get tutorResponsavel(): Tutor {
        return this._tutorResponsavel;
    }

    public adicionar(animal: Animal, servico: Servico): void {
        const item: itemAnimal = new itemAnimal(animal, servico);
        this._itensAnimal.push(item);
    }

    public calcularDesconto(preco: number): number {
        if (this._itensAnimal.length > 1) {
            return (preco * 0.1);
        } else {
            return 0;
        }
    }

    public calcularTotal(): number {

        let precoTotal: number = 0;

        for (let item of this._itensAnimal) {
            precoTotal += item.calcularPreco();
        }

        return (precoTotal - this.calcularDesconto(precoTotal));
    }

    public mostrarTabela(): void {
        console.log("Dados do Tutor:")
        console.log("Nome: ", this._tutorResponsavel.nome)
        console.log("Telefone: ", this._tutorResponsavel.telefone)
        console.log(" ")
        console.log("---------------------------------------------")
        console.log("Animal  | Servico  |  Porte  |  Preço")
        console.log("---------------------------------------------")


        for (let item of this._itensAnimal) {
            item.imprimir();
        }

        console.log("---------------------------------------------");
        console.log(" ")

        
        let valorTotal = this.calcularTotal();
        console.log("Valor Total: ", valorTotal.toFixed(2))
        let dia = this._dataRegistro.getDay();
        let mes = this._dataRegistro.getMonth();
        let ano = this._dataRegistro.getFullYear();
        console.log("Data do registro: ", `${dia-1} / ${mes+1} / ${ano}`)

        

    }

}



const banho: Servico = new Servico("Banho", 20)
const hidratacao: Servico = new Servico("Hidrataçao", 50)
const tosa: Servico = new Servico("Tosa", 30)
const pacoteCompleto: Servico = new Servico("Pacote Completo", 90)

const pequeno: Porte = new Porte("Pequeno", 20)
const medio: Porte = new Porte("Medio", 40)
const grande: Porte = new Porte("grande", 60)

const Maria: Tutor = new Tutor("Maria ", "(86) 0000-000");
const Max: Animal = new Animal("Max", pequeno );
const Bob: Animal = new Animal("Bob", grande);
const lola: Animal = new Animal("Lola", medio);

const registro1: Registro = new Registro(Maria);


registro1.adicionar(Max, banho);
registro1.adicionar(Bob, tosa);
registro1.adicionar(lola, hidratacao);
registro1.mostrarTabela();
