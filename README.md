# Typhoon Wiki 

Typhoon Wiki é um hub de informações brasileiro de jogos de luta. O objetivo principal do projeto é centralizar guias, tutoriais e **frame data** de diversos fighting games (como Street Fighter 6, Guilty Gear STRIVE e Tekken 8) em uma interface limpa, moderna e acessível para a comunidade PT-BR.

## 🎮 Jogos Atuais
- Street Fighter 6
- Guilty Gear STRIVE
- Tekken 8

## 🛠️ Tecnologias Utilizadas
- **React** (v18+)
- **Vite** (Build Tool & Dev Server)
- **React Router DOM** (Navegação SPA)
- **Vanilla CSS** (Estilização com variáveis e Flexbox/Grid)

## 🚀 Como Executar o Projeto

1. Clone o repositório (substitua pela URL do seu repositório):
   ```bash
   git clone https://github.com/typhoon-dev/typhoon-wiki.git
   ```
2. Entre na pasta do projeto:
   ```bash
   cd typhoon-wiki
   ```
3. Instale as dependências:
   ```bash
   npm install
   ```
4. Inicie o servidor de desenvolvimento:
   ```bash
   npm run dev
   ```
5. Acesse a URL local fornecida pelo Vite no seu navegador (geralmente `http://localhost:5173`).

## 🗺️ Roadmap (Próximos Passos)

- [ ] **Integração com API Real**: Substituir os dados estáticos do `mockData.js` por chamadas HTTP (`fetch` ou `axios`) consumindo um backend ou banco de dados (ex: Firebase, Supabase).
- [ ] **Expansão do Catálogo**: Adicionar mais jogos populares (ex: Ultimate Marvel vs Capcom 3, Granblue Fantasy Versus: Rising).
- [ ] **Tabelas de Frame Data Detalhadas**: Desenvolver tabelas interativas de frame data (Startup, Active, Recovery, Advantage on Block/Hit) para todos os golpes de cada personagem.
- [ ] **Sistema de Busca / Filtros**: Criar uma barra de pesquisa global para encontrar rapidamente jogos, personagens ou mecânicas específicas de sistema.
- [ ] **Melhorias de Acessibilidade e Mobile**: Refinar a responsividade das tabelas de frame data para que sejam de fácil leitura em telas de celulares.
- [ ] **Dark Mode / Light Mode Toggle**: Implementar um botão na Navbar para o usuário alternar livremente entre os temas claro e escuro.

## 🤝 Como Contribuir
Contribuições são sempre bem-vindas! Se você é um jogador da FGC (Fighting Game Community) e quer ajudar, sinta-se à vontade para abrir uma *Issue* ou enviar um *Pull Request* discutindo novas features, corrigindo dados incorretos ou adicionando novos personagens.
