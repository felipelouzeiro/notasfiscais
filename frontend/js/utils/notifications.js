class Notifications {
    static mostrar(mensagem, tipo) {
        $('.alert').remove();
        
        const alerta = `<div class="alert alert-${tipo} alert-dismissible fade show position-fixed" 
            style="top: 20px; right: 20px; z-index: 9999; min-width: 300px;" role="alert">
            ${mensagem}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        </div>`;
        
        $('body').append(alerta);
        
        setTimeout(function() {
            $('.alert').fadeOut();
        }, 4000);
    }
}
