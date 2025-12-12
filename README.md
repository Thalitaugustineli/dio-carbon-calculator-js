# 🌱 Calculadora de Emissão de CO₂

Uma aplicação web interativa para calcular e visualizar a emissão de dióxido de carbono (CO₂) em diferentes meios de transporte.

> **Projeto proposto pela DIO** | **Desenvolvido com GitHub Copilot** 🤖

---

## 📋 Sobre o Projeto

Este é um projeto educacional desenvolvido como parte do aprendizado com **GitHub Copilot**. O objetivo é criar uma ferramenta prática e intuitiva que calcule a emissão de CO₂ baseado em diferentes meios de transporte, auxiliando na conscientização ambiental e sustentabilidade.

### 🎯 Objetivo Principal
Educar usuários sobre o impacto ambiental de suas escolhas de transporte e fornecer informações sobre como compensar emissões de carbono.

---

## ✨ Funcionalidades

### 🚗 Cálculo de Emissões
- **Cálculo automático** ou **manual** de distância entre cidades
- Suporte a **6 meios de transporte** com fatores de emissão reais
- Resultados em múltiplas unidades (kg, gramas, toneladas)

### 📊 Análise Detalhada
- 📈 Emissão total de CO₂ em diferentes formatos
- 🌳 Cálculo de árvores necessárias para compensar a emissão
- 💰 Custo ambiental estimado (R$ por tonelada)
- 📌 Classificação do nível de emissão

### 🗺️ Base de Dados de Rotas
- 20+ rotas pré-configuradas entre principais cidades brasileiras
- Busca bidirecional entre cidades
- Possibilidade de inserir distância manualmente

### 💡 Dicas Personalizadas
- Sugestões baseadas no nível de emissão
- Recomendações de transportes mais ecológicos

### 🎨 Interface Moderna
- Design responsivo (desktop e mobile)
- Gradiente visual atrativo
- Feedback visual com cores e mensagens
- Resultados em cards bem formatados

---

## 🚀 Como Usar

### 1️⃣ Abrir o Projeto
Simplesmente abra o arquivo `index.html` em seu navegador web.

```bash
# Se estiver usando Python (opcional para servidor local)
python -m http.server 8000
# Acesse: http://localhost:8000
```

### 2️⃣ Preencher o Formulário
1. **Origem**: Digite a cidade de saída
2. **Destino**: Digite a cidade de chegada
3. **Distância**: 
   - ✅ Calcular automaticamente (recomendado)
   - 📝 Ou inserir manualmente

4. **Transporte**: Selecione o meio de transporte
5. **Calcular**: Clique no botão para ver os resultados

### 3️⃣ Interpretar Resultados
- **Emissão de CO₂**: Quantidade total em diferentes unidades
- **Classificação**: Nível visual do impacto ambiental
- **Árvores**: Quantas árvores compensam essa emissão
- **Dica**: Sugestão personalizada para reduzir impacto

---

## 🚗 Meios de Transporte e Emissões

| Transporte | Emoji | Emissão | Descrição |
|-----------|-------|---------|-----------|
| 🚲 Bicicleta | 🚲 | 0 g/km | Zero emissão - Opção mais sustentável |
| 🚌 Ônibus | 🚌 | 89 g/km | Transporte público eficiente |
| 🏍️ Moto | 🏍️ | 105 g/km | Emissão moderada |
| 🚐 Van | 🚐 | 150 g/km | Transporte compartilhado |
| 🚗 Carro | 🚗 | 192 g/km | Veículo individual padrão |
| 🚛 Caminhão | 🚛 | 850 g/km | Veículo pesado - Maior impacto |

> **Nota**: Todos os valores são baseados em dados reais de emissão veicular e correspondem às médias de mercado.

---

## 🌳 Compensação de Carbono

Uma **árvore absorve aproximadamente 6 kg de CO₂ por ano**.

**Fórmula de cálculo**:
```
Árvores necessárias = (Emissão em kg ÷ 6) × 12 meses
```

---

## 📁 Estrutura do Projeto

```
carbon-calculator/
├── 📄 index.html              # Página principal (HTML)
├── 📄 README.md               # Este arquivo
├── 📁 css/
│   └── style.css              # Estilos e design responsivo
├── 📁 js/
│   ├── app.js                 # Lógica principal da aplicação
│   ├── calculator.js          # Funções de cálculo
│   ├── config.js              # Configurações e fatores
│   ├── routes-data.js         # Base de dados de rotas
│   └── ui.js                  # Funções de interface/feedback
```

### 📝 Descrição dos Arquivos

| Arquivo | Descrição |
|---------|-----------|
| **index.html** | Estrutura HTML com formulário e seções |
| **app.js** | Inicializa eventos e orquestra o fluxo |
| **calculator.js** | Funções matemáticas de cálculo de CO₂ |
| **config.js** | Fatores de emissão por transporte |
| **routes-data.js** | Database de rotas entre cidades |
| **ui.js** | Renderização e feedback visual |
| **style.css** | Estilos modernos e responsivos |

---

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **CSS3**: Design responsivo com gradientes
- **JavaScript (Vanilla)**: Lógica pura sem dependências
- **GitHub Copilot**: Assistente de desenvolvimento IA

---

## 📊 Cidades Disponíveis para Cálculo Automático

As seguintes cidades possuem rotas pré-configuradas:

- 🏙️ São Paulo
- 🏖️ Rio de Janeiro
- 🏛️ Brasília
- ⛰️ Belo Horizonte
- 🏖️ Salvador
- 🌃 Curitiba

**Exemplos de rotas**:
- São Paulo → Rio de Janeiro (430 km)
- Rio de Janeiro → Brasília (1.160 km)
- São Paulo → Curitiba (410 km)
- Belo Horizonte → Salvador (1.300 km)

---

## 🧮 Fórmula de Cálculo

```
Emissão de CO₂ (kg) = Distância (km) × Fator de Emissão (kg/km)
```

**Exemplo**:
```
Distância: 430 km (São Paulo → Rio)
Transporte: 🚗 Carro (0.192 kg/km)
Emissão = 430 × 0.192 = 82.56 kg de CO₂
```

---

## 🎓 Aprendizados com GitHub Copilot

Este projeto foi desenvolvido como exercício de aprendizado com GitHub Copilot, permitindo explorar:

✅ **Autocompletar inteligente** de código  
✅ **Sugestões de funções** baseadas em contexto  
✅ **Refatoração automática** de código  
✅ **Geração de documentação** e comentários  
✅ **Boas práticas** em JavaScript vanilla  
✅ **Otimização de performance** e UX  

---

## 💡 Dicas de Uso

### Reduzindo Emissões de Carbono

1. **Prefira transportes públicos** 🚌
   - Ônibus emite 53% menos que carro
   
2. **Use bicicleta** 🚲
   - Zero emissão + saúde
   
3. **Compartilhe o carro** 🚗
   - Divida a emissão entre passageiros
   
4. **Compense plantando árvores** 🌳
   - Use o resultado para saber quantas árvores plantar

---

## 🌍 Impacto Ambiental

A calculadora ajuda a consciência sobre:

- 🔴 **Poluição do ar** - Emissões de CO₂ contribuem para aquecimento global
- 🌡️ **Mudanças climáticas** - Aumento de 1.5°C afeta todo o planeta
- 💨 **Qualidade do ar** - Cidades com mais carros têm pior qualidade
- 🌿 **Necessidade de reflorestamento** - Árvores absorvem CO₂

---

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Sem necessidade de instalação ou dependências externas
- Funciona offline após carregamento inicial

---

## 🚀 Melhorias Futuras

- 📱 App mobile nativa
- 🗺️ Integração com API de mapas para distância automática
- 💾 Histórico de cálculos (LocalStorage)
- 📊 Gráficos de comparação entre transportes
- 🔗 Compartilhar resultados em redes sociais
- 🌍 Suporte a mais cidades brasileiras
- 🔐 Sistema de certificado de carbono
- 🌐 Suporte a outros países

## 📄 Licença

Este projeto é de código aberto e disponível para fins educacionais.

---

## 🙏 Agradecimentos

- **DIO** - Digital Innovation One, pela proposta do projeto
- **GitHub Copilot** - Ferramenta IA que auxiliou no desenvolvimento
- **Comunidade Open Source** - Por inspiração e boas práticas

---

<div align="center">

### 🌱 Juntos por um Planeta Mais Verde 🌍

**Desenvolvido com ❤️ usando GitHub Copilot**

</div>
