class NotaFiscalTable {
    constructor() {
        this.ordenacaoCrescente = true;
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        $('#filtroCliente').on('keyup', () => this.filtrar());
        $('#btnOrdenar').on('click', () => this.ordenarPorValor());
    }

    exibir(notas) {
        const tbody = $('#tabelaNotas tbody');
        tbody.empty();
        
        if (notas.length === 0) {
            tbody.append('<tr><td colspan="5" class="text-center">Nenhuma nota cadastrada</td></tr>');
            return;
        }
        
        notas.forEach(nota => {
            const dataEmissao = new Date(nota.dataEmissao).toLocaleDateString('pt-BR');
            const dataCadastro = new Date(nota.dataCadastro).toLocaleString('pt-BR');
            
            const valorFormatado = 'R$ ' + nota.valor.toFixed(2).replace('.', ',');
            
            tbody.append(`
                <tr>
                    <td>${nota.numero}</td>
                    <td>${nota.cliente}</td>
                    <td>${valorFormatado}</td>
                    <td>${dataEmissao}</td>
                    <td>${dataCadastro}</td>
                </tr>
            `);
        })
    }

    filtrar() {
        const filtro = $('#filtroCliente').val().toLowerCase();
        
        $('#tabelaNotas tbody tr').each(function() {
            const cliente = $(this).find('td:eq(1)').text().toLowerCase();
            $(this).toggle(cliente.includes(filtro));
        });
    }

    ordenarPorValor() {
        const tbody = $('#tabelaNotas tbody');
        const linhas = tbody.find('tr').toArray();
        
        this.ordenacaoCrescente = !this.ordenacaoCrescente;
        
        linhas.sort((a, b) => {
            const valorA = parseFloat($(a).find('td:eq(2)').text().replace('R$ ', '').replace(',', '.'));
            const valorB = parseFloat($(b).find('td:eq(2)').text().replace('R$ ', '').replace(',', '.'));
            
            return this.ordenacaoCrescente ? valorA - valorB : valorB - valorA;
        });
        
        tbody.empty().append(linhas);
        
        $('#btnOrdenacao').text(this.ordenacaoCrescente ? 'arrow_upward' : 'arrow_downward');
    }
}
