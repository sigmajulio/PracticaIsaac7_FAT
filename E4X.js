import readline from 'readline';

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

let nombres = [];

rl.question('¿Cuántos nombres? ', (cant) => {
    let cantidad = Number(cant);
    let i = 0;
    const pedir = () => {
        if (i < cantidad) {
            rl.question('Nombre: ', (nom) => {
                nombres.push(nom);
                i = i + 1;
                pedir();
            });
        } else {
            rl.question('Buscar nombre: ', (buscar) => {
                let pos = nombres.indexOf(buscar);
                console.log(pos !== -1 ? 'Existe en posición ' + pos : 'No existe');
                rl.close();
            });
        }
    };
    pedir();
});