class heroi {
    constructor(nome, idade, tipo){
    this.nome = nome;
    this.idade = idade;
    this.tipo = tipo;
    }
    atacar(){
        let ataque;
        if (this.tipo === "guerreiro"){
            ataque = "usou espada";
        } else if (this.tipo === "mago"){
            ataque = "usou magia";
        } else if (this.tipo === "monge"){
            ataque = "usou artes marciais";
        } else if (this.tipo === "ninja"){
            ataque = "usou shuriken";
        } else {
            ataque = "errou o ataque";
        }
        console.log(`O ${this.tipo} atacou usando ${ataque}!`);
    }
}

const heroi1 = new heroi("Mago Negro", 3000, "mago");
heroi1.atacar();

const heroi2 = new heroi("Zoro", 23, "guerreiro");
heroi2.atacar();

const heroi3 = new heroi("Naruto", 16, "ninja");
heroi3.atacar();

const heroi4 = new heroi("Aang", 16, "monge");
heroi4.atacar();