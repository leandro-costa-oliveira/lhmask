module.exports = {
    // Entrada: 12345000 Saída: 12.345-000
    formatarCep(txt) {
        const soNumeros = `${txt}`.replace(/[^\d]/g, '')
        if (!soNumeros) onChange(soNumeros);

        let cep = '';
        cep += soNumeros.slice(0, 2);
        if (soNumeros.length > 2)
            cep += '.' + soNumeros.slice(2, 5);

        if (soNumeros.length > 5)
            cep += '-' + soNumeros.slice(5, 8);

        return cep;
    },
    // Entrada: 12345678000100 Saida: 12.345.678/0001-00
    formatarCnpj(txt) {
        const soNumeros = `${txt}`.replace(/[^\d]/g, '')
        if (!soNumeros) onChange(soNumeros);

        let cnpj = '';
        cnpj += soNumeros.slice(0, 2)

        if (soNumeros.length > 2)
            cnpj += '.' + soNumeros.slice(2, 5)

        if (soNumeros.length > 5)
            cnpj += '.' + soNumeros.slice(5, 8)

        if (soNumeros.length > 8)
            cnpj += '/' + soNumeros.slice(8, 12)

        if (soNumeros.length > 12)
            cnpj += '-' + soNumeros.slice(12, 14)

        return cnpj
    }
}