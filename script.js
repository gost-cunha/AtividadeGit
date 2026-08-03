function mudarCorAleatoria() {
    const letras = '0123456789ABCDEF';
    let cor = '#';

    for (let i = 0; i < 6; i++) {
        cor += letras[Math.floor(Math.random() * 16)];
    };

    document.getElementById('caixa').style.backgroundColor = cor;
};