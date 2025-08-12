# Conversor WebP - React + Vite

Uma aplicação web moderna para conversão em massa de imagens PNG e JPEG para formato WebP otimizado para web.

## 🚀 Funcionalidades

- ✅ **Conversão em massa**: Selecione múltiplas imagens PNG/JPEG de uma vez
- ✅ **Preview inteligente**: Visualize as imagens com tamanho original em KB
- ✅ **Otimização avançada**: Redimensionamento automático (máx. 1920px) + compressão WebP (65%)
- ✅ **Seleção de pasta**: Escolha uma pasta para salvar todos os arquivos automaticamente
- ✅ **Estatísticas detalhadas**: Veja compressão em tempo real (original → novo tamanho)
- ✅ **Processo em 2 etapas**: Conversão primeiro, depois escolha onde salvar
- ✅ **Interface moderna**: Design profissional com feedback visual completo
- ✅ **Compatibilidade total**: Navegadores modernos (seleção de pasta) + fallback para antigos
- ✅ **Tratamento de erros**: Mensagens claras e recuperação automática

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca para interface de usuário
- **Vite** - Build tool moderna e rápida
- **Canvas API** - Para conversão e otimização de imagens no navegador
- **File System Access API** - Para seleção de pasta em navegadores modernos
- **CSS-in-JS** - Estilização inline moderna e responsiva

## 📦 Instalação

1. Clone o repositório:

```bash
git clone <url-do-repositorio>
cd converso-webp
```

2. Instale as dependências:

```bash
npm install
```

3. Execute o projeto:

```bash
npm run dev
```

4. Acesse no navegador:

```
http://localhost:5173/
```

## 🎯 Como Usar

### **Processo em Duas Etapas:**

#### **1ª Etapa - Conversão e Otimização:**

1. **Selecionar Imagens**: Clique no campo de seleção e escolha suas imagens PNG/JPEG
2. **Preview Inteligente**: Veja miniaturas das imagens com tamanho original em KB
3. **Converter e Otimizar**: Clique no botão para processar todas as imagens
4. **Acompanhar Progresso**: Barra de progresso mostra o andamento da conversão
5. **Ver Estatísticas**: Analise a compressão obtida (original → novo tamanho + % redução)

#### **2ª Etapa - Salvamento:**

6. **Navegadores Modernos (Chrome 86+, Edge 86+)**:

   - Clique "Escolher Pasta e Salvar Todos os Arquivos"
   - Selecione a pasta de destino uma única vez
   - Todos os arquivos são salvos automaticamente

7. **Navegadores Antigos (Fallback)**:
   - Download individual de cada arquivo
   - Selecione local para cada arquivo separadamente

### **Otimizações Automáticas Aplicadas:**

- 🖼️ **Redimensionamento**: Máximo 1920px na maior dimensão
- 🗜️ **Compressão WebP**: 65% de qualidade (ótimo para web)
- ✨ **Suavização**: Alta qualidade para preservar nitidez
- 📉 **Redução de peso**: Tipicamente 60-80% menor que originais

## 📁 Estrutura do Projeto

```
converso-webp/
├── src/
│   ├── App.jsx              # Componente principal
│   ├── ImageConverter.jsx   # Componente do conversor
│   └── main.jsx            # Ponto de entrada
├── public/                 # Arquivos estáticos
├── package.json           # Dependências e scripts
└── README.md             # Este arquivo
```

## ⚙️ Scripts Disponíveis

```bash
npm run dev        # Inicia o servidor de desenvolvimento
npm run build      # Gera build de produção
npm run preview    # Preview da build de produção
npm run lint       # Executa linter ESLint
```

## 🔧 Configurações de Conversão

- **Qualidade**: 65% (otimizada para máxima compressão web)
- **Redimensionamento**: Máximo 1920px na maior dimensão
- **Formato de saída**: WebP com alta eficiência
- **Formatos aceitos**: PNG, JPEG, JPG
- **Salvamento**: Seleção de pasta única (modernos) ou individual (antigos)

## 🌟 Características Técnicas

- **File System Access API**: Seleção de pasta nativa em navegadores modernos
- **Canvas API**: Conversão e otimização client-side de alta performance
- **Fallback inteligente**: Compatibilidade automática com navegadores antigos
- **Processamento em lote**: Conversão otimizada de múltiplas imagens
- **Estatísticas em tempo real**: Feedback detalhado de compressão por arquivo
- **Interface responsiva**: Design adaptável para desktop e mobile
- **UX profissional**: Processo em duas etapas com controle total do usuário

## 📝 Notas Importantes

- **100% Client-side**: Conversão acontece inteiramente no navegador
- **Privacidade total**: Imagens nunca saem do seu computador
- **Compatibilidade**:
  - ✅ **Chrome 86+, Edge 86+**: Seleção de pasta + salvamento automático
  - ✅ **Outros navegadores**: Download individual com seleção de local
- **Otimização inteligente**: Reduz drasticamente o tamanho mantendo qualidade visual
- **Ideal para web**: Arquivos otimizados para carregamento ultra-rápido
- **Zero dependências externas**: Funciona offline após carregamento inicial

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/nova-feature`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova feature'`)
4. Push para a branch (`git push origin feature/nova-feature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

---

Desenvolvido com ❤️ usando React + Vite
