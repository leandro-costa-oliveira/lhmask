module.exports = {
    // Entrada: 12345000 Saída: 12.345-000
    formatarCep(txt) {
        const soNumeros = e.target.value.replace(/[^\d]/g, '')
        if (!soNumeros) onChange(soNumeros);

        let cep = '';
        cep += soNumeros.slice(0, 2);
        if (soNumeros.length > 2)
            cep += '.' + soNumeros.slice(2, 5);

        if (soNumeros.length > 5)
            cep += '-' + soNumeros.slice(5, 8);

        return cep;
    }
}