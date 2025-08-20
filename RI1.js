const personagem = {
    nome: "Steve Rogers",
    codinome: "Capitão America",
    armaPrincipal: "Escudo Americano",
    armaSecundaria: "",
    velocidade: 75,
    forca: 75,
    resistencia: 80,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem2 = {
    nome: "Eric Brooks ",
    codinome: "Blade",
    armaPrincipal: "Katana",
    armaSecundaria: "Estacas de madeira",
    velocidade: 90,
    forca: 75,
    resistencia: 80,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem3 = {
    nome: "Benjamin Jacob Grimm",
    codinome: "Coisa",
    armaPrincipal: "Punho",
    armaSecundaria: "",
    velocidade: 30,
    forca: 95,
    resistencia: 100,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem4 = {
    nome: "Peter Parker",
    codinome: "Homem Aranha",
    armaPrincipal: "Lançadores de teia",
    armaSecundaria: "",
    velocidade: 85,
    forca: 85,
    resistencia: 70,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem5 = {
    nome: "Thanos",
    codinome: "",
    armaPrincipal: "Manopla do infinito",
    armaSecundaria: "",
    velocidade: 90,
    forca: 100,
    resistencia: 90,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem6 = {
    nome: "Bruce Banner",
    codinome: "Hulk",
    armaPrincipal: "Punho",
    armaSecundaria: "",
    velocidade: 70,
    forca: 100,
    resistencia: 100,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem7 = {
    nome: "Remy Etienne LeBeau",
    codinome: "Gambit",
    armaPrincipal: "Bastão",
    armaSecundaria: "",
    velocidade: 85,
    forca: 75,
    resistencia: 60,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

const personagem8 = {
    nome: "Adam Warlock",
    codinome: "Ele",
    armaPrincipal: "Cajado Cármico",
    armaSecundaria: "",
    velocidade: 65,
    forca: 75,
    resistencia: 70,
    descricao: function(){
        return "Nome do personagem: " + this.nome + "\n"
        + "Codinome: " + this.codinome + "\n"
        + "Arma Principal: " + this.armaPrincipal + "\n" 
        + "Arma Secundaria: " + this.armaSecundaria + "\n"
        + "Nivel de força: " + this.velocidade + "\n"
        + "Nivel de velocidade: " + this.forca + "\n"
        + "Nivel de resistencia: " + this.resistencia + "\n"   
    }
}

lista = []
lista.push(personagem,personagem2,personagem3,personagem4,personagem5,personagem6,personagem7)

let maisForte = {
    nome: '',
    velocidade: 0,
    forca: 0,
    resistencia: 0
}

for (let i = 0; i < lista.length; i++) {
    for(let x = 0; x < lista.length; x++){
        if(i !== x){
            let ganhador = 0
            if (lista[i].forca > lista[x].forca) {
                ganhador++
            }
            if (lista[i].velocidade > lista[x].velocidade) {
                ganhador++
            }
            if (lista[i].resistencia > lista[x].resistencia) {
                ganhador++
            }
            if(ganhador < 2){
                console.log(lista[x].nome + ' Ganha do '+ lista[i].nome + '\n'+ '\n')
            } else {
                console.log(lista[i].nome + ' Ganha do '+ lista[x].nome + '\n'+ '\n')
            }
        }
    }
}

for (let i = 0; i < lista.length; i++){
    console.log(lista[i].descricao())
}
