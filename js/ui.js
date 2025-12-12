// Exibe o resultado do cálculo de forma bem formatada
function showResult(origem, destino, distancia, transporte, emissao) {
  const resultadoDiv = document.getElementById("resultado");
  
  // Calcula valores adicionais
  const arvoresNecessarias = calculateTreesNeeded(emissao);
  const formatado = formatEmission(emissao);
  const custoBrasil = calculateEnvironmentalCost(emissao);
  
  // Obtém informações do transporte
  const nomeTransporte = {
    'bicicleta': '🚲 Bicicleta',
    'carro': '🚗 Carro',
    'onibus': '🚌 Ônibus',
    'van': '🚐 Van',
    'moto': '🏍️ Moto',
    'caminhao': '🚛 Caminhão'
  }[transporte];
  
  // Determina a classificação ambiental
  const classificacao = emissao === 0 ? '✅ ZERO EMISSÃO' : 
                       emissao < 50 ? '🟢 BAIXA EMISSÃO' :
                       emissao < 150 ? '🟡 MÉDIA EMISSÃO' : '🔴 ALTA EMISSÃO';
  
  // Cria HTML com resultado detalhado
  const html = `
    <div class="resultado-container">
      <h2>📊 Resultado do Cálculo</h2>
      
      <div class="resultado-item">
        <strong>🌍 Trajeto:</strong> ${origem} → ${destino}
      </div>
      
      <div class="resultado-item">
        <strong>📋 Distância:</strong> ${distancia.toFixed(2)} km
      </div>
      
      <div class="resultado-item">
        <strong>🚗 Transporte:</strong> ${nomeTransporte}
      </div>
      
      <div class="resultado-item destaque">
        <strong>💨 Emissão de CO₂:</strong> 
        <span class="valor-grande">${formatado.kg.toFixed(2)} kg</span>
        <br><small>(${formatado.g}g ou ${formatado.tons} tons)</small>
      </div>
      
      <div class="resultado-item classificacao">
        <strong>Classificação:</strong> ${classificacao}
      </div>
      
      <div class="resultado-item">
        <strong>🌳 Árvores para compensar:</strong> <span class="valor-arvores">${arvoresNecessarias}</span> árvore(s)
      </div>
      
      <div class="resultado-item">
        <strong>💰 Custo ambiental estimado:</strong> R$ ${custoBrasil.toFixed(2)}
      </div>
      
      <div class="dica">
        <strong>💡 Dica:</strong> 
        ${emissao === 0 ? 'Excelente! Você está usando um transporte sem emissão de carbono!' : 
          emissao < 150 ? 'Considere usar transporte público ou bicicleta para reduzir emissões.' : 
          'Considere carpooling ou transporte público para reduzir significativamente suas emissões.'}
      </div>
    </div>
  `;
  
  resultadoDiv.innerHTML = html;
  resultadoDiv.scrollIntoView({ behavior: 'smooth' });
}

// Habilita/desabilita o campo de distância manual
function toggleDistanciaManual() {
  const checkbox = document.getElementById('distanciaManual');
  const input = document.getElementById('distancia');
  const botao = document.getElementById('autoDistancia');
  
  input.disabled = !checkbox.checked;
  botao.disabled = checkbox.checked;
  
  if (!checkbox.checked) {
    input.value = '';
  }
}

// Mostra mensagens de feedback
function showMessage(message, type = 'info') {
  const resultadoDiv = document.getElementById('resultado');
  const html = `
    <div class="message message-${type}">
      ${message}
    </div>
  `;
  resultadoDiv.innerHTML = html;
}

// Calcula distância automaticamente e mostra feedback
function handleAutoDistance() {
  const origem = document.getElementById('origem').value.trim();
  const destino = document.getElementById('destino').value.trim();
  const distanciaInput = document.getElementById('distancia');
  
  if (!origem || !destino) {
    showMessage('⚠️ Por favor, preencha origem e destino primeiro.', 'warning');
    return;
  }
  
  const distancia = getDistance(origem, destino);
  
  if (distancia) {
    distanciaInput.value = distancia;
    showMessage(`✅ Distância encontrada: ${distancia} km`, 'success');
  } else {
    showMessage(
      `❌ Rota de "${origem}" para "${destino}" não encontrada.\n` +
      `Cidades disponíveis: ${getAvailableCities().join(', ')}`,
      'error'
    );
  }
}