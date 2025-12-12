// Inicializa a aplicação quando o DOM está pronto
document.addEventListener('DOMContentLoaded', function() {
  // Setup de event listeners
  const checkboxDistancia = document.getElementById('distanciaManual');
  const botaoAutoDistancia = document.getElementById('autoDistancia');
  const form = document.getElementById('formCO2');
  
  // Toggle para distância manual
  checkboxDistancia.addEventListener('change', toggleDistanciaManual);
  
  // Botão para calcular distância automaticamente
  botaoAutoDistancia.addEventListener('click', function(e) {
    e.preventDefault();
    handleAutoDistance();
  });
  
  // Submit do formulário
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    
    // Captura valores do formulário
    const origem = document.getElementById('origem').value.trim();
    const destino = document.getElementById('destino').value.trim();
    const distanciaManual = document.getElementById('distanciaManual').checked;
    let distancia = parseFloat(document.getElementById('distancia').value);
    
    // Validação de entrada
    if (!origem || !destino) {
      showMessage('⚠️ Por favor, preencha origem e destino.', 'warning');
      return;
    }
    
    // Se não for manual, busca automaticamente
    if (!distanciaManual) {
      const autoDist = getDistance(origem, destino);
      if (autoDist) {
        distancia = autoDist;
      } else {
        showMessage(
          `❌ Distância não encontrada para esta rota.\n` +
          `Marque a caixa 'Inserir distância manualmente' ou escolha outra rota.\n` +
          `Cidades disponíveis: ${getAvailableCities().slice(0, 5).join(', ')}...`,
          'error'
        );
        return;
      }
    }
    
    // Validação de distância
    if (!distancia || distancia <= 0) {
      showMessage('⚠️ Por favor, insira uma distância válida.', 'warning');
      return;
    }
    
    // Obtém transporte selecionado
    const transporte = document.querySelector('input[name="transporte"]:checked');
    if (!transporte) {
      showMessage('⚠️ Por favor, selecione um meio de transporte.', 'warning');
      return;
    }
    
    // Calcula emissão
    const emissao = calculateEmission(distancia, transporte.value);
    
    // Exibe resultado
    showResult(origem, destino, distancia, transporte.value, emissao);
  });
  
  // Inicializa o estado do formulário
  toggleDistanciaManual();
});