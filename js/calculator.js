// Calcula a emissão de CO2 em kg
function calculateEmission(distancia, transporte) {
  if (!emissionFactors[transporte] || distancia <= 0) return 0;
  
  const emissao = distancia * emissionFactors[transporte];
  return Math.round(emissao * 100) / 100; // Arredonda para 2 casas decimais
}

// Calcula quantas árvores são necessárias para compensar a emissão
function calculateTreesNeeded(emissao) {
  // Uma árvore absorve aproximadamente 6kg de CO2 por ano
  // Portanto precisamos de emissao / 6 árvores
  return Math.ceil((emissao / 6) * 100) / 100;
}

// Formata a emissão em diferentes unidades
function formatEmission(emissao) {
  return {
    kg: emissao,
    g: Math.round(emissao * 1000),
    tons: (emissao / 1000).toFixed(3)
  };
}

// Calcula o custo ambiental (opcional)
function calculateEnvironmentalCost(emissao) {
  // Valor estimado: R$ 100 por tonelada de CO2
  const custoPorTon = 100;
  return (emissao / 1000) * custoPorTon;
}