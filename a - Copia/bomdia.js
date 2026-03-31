function bumdia (dia, hora){
    if (hora >= 5 && hora <= 12) {
        console.log("bom dia e otima(o) " + dia);
    } else if(hora >= 13 && hora <= 18){
        console.log("boa tarde e otima(o) " + dia);
    }else if(hora >= 19 && hora <= 4){
        console.log("boa noite e otima(o) " + dia);
    }
}

const hora = 10;
const dia = "segunda";
const Mensagem = bumdia(hora, dia);

bumdia(dia,hora);