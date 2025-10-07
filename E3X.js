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
            rl.question('Número límite: ', (limite) => {
                let mayores = numeros.filter(num => num > Number(limite));
                console.log('Cantidad de mayores: ' + mayores.length);
                rl.close();
            });
        }
    };
    pedir();
});