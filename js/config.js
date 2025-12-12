// Fatores de emissão de CO2 em kg por km
// Baseado em dados reais de emissão veicular
const emissionFactors = {
  bicicleta: 0.00,      // Zero emissão
  onibus: 0.089,        // Aproximadamente 89g/km per passageiro
  van: 0.15,            // Aproximadamente 150g/km
  moto: 0.105,          // Aproximadamente 105g/km
  carro: 0.192,         // Aproximadamente 192g/km (média de carros)
  caminhao: 0.85        // Aproximadamente 850g/km (veículos pesados)
};

// Conversão de unidades
const CONVERSION = {
  g_to_kg: 0.001,
  tree_per_kg: 0.167   // Aproximadamente 1 árvore absorve 6kg de CO2 por ano
};