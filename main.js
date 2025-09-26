$(document).ready(function(){
    $('.botao-menu button').click(function(){
        $('.menu').slideToggle();
    });
    
    $('.produto button').click(function(){
        const produtoNome = $(this).closest('.produto').find('h3').text();
        $(this).text('Adicionado!').css('background-color', '#27ae60');
        
        setTimeout(() => {
            $(this).text('Adicionar ao carrinho').css('background-color', '#e74c3c');
        }, 2000);
        
        console.log(`Produto "${produtoNome}" adicionado ao carrinho`);
    });
});