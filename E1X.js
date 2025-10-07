import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let miArray = [];

rl.question('¿Cuántos elementos? ', (cant) => {
    let cantidad = Number(cant);
    let i = 0;
    const pedir = () => {
        if (i < cantidad) {
            rl.question('Elemento: ', (elem) => {
                miArray.push(elem);
                i = i + 1;
                pedir();
            });
        } else {
            console.log(miArray);
            rl.close();
        }
    };
    pedir();
});