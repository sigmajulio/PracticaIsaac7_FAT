
import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let numeros = [];

rl.question('¿Cuántos números? ', (cant) => {
    let cantidad = Number(cant);
    let i = 0;
    const pedir = () => {
        if (i < cantidad) {
            rl.question('Número: ', (num) => {
                numeros.push(Number(num));
                i = i + 1;
                pedir();
            });
        } else {
            let suma = numeros.reduce((total, num) => total + num, 0);
            console.log('Suma total: ' + suma);
            rl.close();
        }
    };
    pedir();
});