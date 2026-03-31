function Hipotenusa(a, b){
    const ValorHipotenusa = Math.sqrt ((a * a) + (b * b))
    return ValorHipotenusa
}

const a = 4
const b = 3
const ValorHipotenusa = Hipotenusa(a,b)

console.log("o valor da hipotenusa é " + ValorHipotenusa)