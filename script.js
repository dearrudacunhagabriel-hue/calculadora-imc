const botao = document.getElementById('btn-calcular');

botao.addEventListener('click', function() {
   
    // Capturando os elementos
    const inputPeso = document.getElementById('peso');
    const inputAltura = document.getElementById('altura');
    const displayImc = document.getElementById('res-imc');
    const displayClass = document.getElementById('res-classificacao');

    // Transformando os valores em números
    const peso = Number(inputPeso.value);
    const altura = Number(inputAltura.value);

    // Validação simples
    if (peso > 0 && altura > 0) {
       
        // Cálculo do IMC: peso / (altura * altura)
        const imc = peso / (altura * altura);
        
        // Exibindo o valor
        displayImc.textContent = "Seu IMC: " + imc.toFixed(2);

        // Lógica de Classificação
        if (imc < 18.5) {
            displayClass.textContent = "Classificação: Abaixo do peso";
        } else if (imc >= 18.5 && imc <= 24.9) {
            displayClass.textContent = "Classificação: Peso normal";
        } else {
            displayClass.textContent = "Classificação: Sobrepeso/Obesidade";
        }
    } else {
        alert("Gabriel, preenche os dados direito aí, mano!");
    }
});