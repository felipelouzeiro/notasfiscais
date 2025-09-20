class Validators {
    static validarNota(nota) {
        if (!nota.numero || nota.numero <= 0) {
            return { valido: false, mensagem: 'Número da nota é obrigatório e deve ser maior que zero' };
        }
        
        if (!nota.cliente || !nota.cliente.trim()) {
            return { valido: false, mensagem: 'Cliente é obrigatório' };
        }
        
        if (!nota.valor || nota.valor <= 0) {
            return { valido: false, mensagem: 'Valor deve ser maior que zero' };
        }
        
        if (!nota.dataEmissao) {
            return { valido: false, mensagem: 'Data de emissão é obrigatória' };
        }
        
        return { valido: true };
    }
}
