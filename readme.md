# Podcast Manager

Descrição
- Projeto de aprendizado: um backend que expõe episódios de podcasts em vídeo organizados por categoria, pensado para demonstrar estrutura de API REST e organização de código.

Motivação
- Mostrar conhecimento prático em TypeScript/Node: rotas, controllers, serviços e repositório em JSON.

Principais features
- Listagem de episódios com: nome do podcast, título do episódio, id do vídeo, imagem de capa, link e categorias.
- Filtro por nome do podcast via query string (ex.: `GET /podcasts?name=flow`).
- Repositório local em JSON para dados (fácil de editar e versionar).

Instalação & execução
- Instalar dependências:
```bash
npm install
```
- Rodar em desenvolvimento:
```bash
npm run start:dev
```
- Rodar em modo watch:
```bash
npm run start:watch
```
- Build + rodar dist:
```bash
npm run start:dist
```

API (resumo)
- Listar episódios: `GET /podcasts`
- Filtrar por nome: `GET /podcasts?name=<nome-do-podcast>`

Exemplo de requisição
```bash
curl "http://localhost:3000/podcasts?name=flow"
```

Fonte de dados
- Dados estáticos em podcasts.json.

Estrutura principal
- Entrada/servidor: server.ts  
- App e rotas: app.ts, routes.ts  
- Controller: podcasts-controller.ts  
- Repositório: podcasts-repository.ts  
- Modelos: podcast-model.ts  
- Documentação do escopo: app.md