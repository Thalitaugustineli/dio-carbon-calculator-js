// Base de dados de rotas entre cidades brasileiras
const routesData = {
  // São Paulo
  "São Paulo-Rio de Janeiro": 430,
  "Rio de Janeiro-São Paulo": 430,
  "São Paulo-Belo Horizonte": 590,
  "Belo Horizonte-São Paulo": 590,
  "São Paulo-Brasília": 1020,
  "Brasília-São Paulo": 1020,
  "São Paulo-Salvador": 2150,
  "Salvador-São Paulo": 2150,
  "São Paulo-Curitiba": 410,
  "Curitiba-São Paulo": 410,
  
  // Rio de Janeiro
  "Rio de Janeiro-Belo Horizonte": 450,
  "Belo Horizonte-Rio de Janeiro": 450,
  "Rio de Janeiro-Brasília": 1160,
  "Brasília-Rio de Janeiro": 1160,
  "Rio de Janeiro-Salvador": 1700,
  "Salvador-Rio de Janeiro": 1700,
  
  // Belo Horizonte
  "Belo Horizonte-Brasília": 740,
  "Brasília-Belo Horizonte": 740,
  "Belo Horizonte-Salvador": 1300,
  "Salvador-Belo Horizonte": 1300,
  
  // Brasília
  "Brasília-Salvador": 1580,
  "Salvador-Brasília": 1580,
  
  // Curitiba
  "Curitiba-Rio de Janeiro": 900,
  "Rio de Janeiro-Curitiba": 900,
  "Curitiba-Belo Horizonte": 1000,
  "Belo Horizonte-Curitiba": 1000,
  "Curitiba-Salvador": 2500,
  "Salvador-Curitiba": 2500,
  
  // Salvador
  "Salvador-Curitiba": 2500,
  "Curitiba-Salvador": 2500
};

// Função para buscar distância entre duas cidades
function getDistance(origem, destino) {
  if (!origem || !destino) return null;
  
  // Limpa espaços em branco
  origem = origem.trim();
  destino = destino.trim();
  
  // Tenta buscar a combinação direta
  const key = `${origem}-${destino}`;
  if (routesData[key]) {
    return routesData[key];
  }
  
  // Se não encontrar, retorna null
  return null;
}

// Função para listar cidades disponíveis
function getAvailableCities() {
  const cities = new Set();
  Object.keys(routesData).forEach(key => {
    const [origem, destino] = key.split('-');
    cities.add(origem);
    cities.add(destino);
  });
  return Array.from(cities).sort();
}