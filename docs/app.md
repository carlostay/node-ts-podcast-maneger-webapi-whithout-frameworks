# Podcast Manager

### Descrição

Um app ao estilo netflix onde eu possa centralizar diferentes episódios de podcasts separados por categoria

### Domínio

Podcasts feito em vídeo

### Features

- Listar os epísodios de podcasts em sessões de categorias
    - [saúde, bodybuilder, mentalidade, humor]
- Filtrar episódios por nome de podcast

## Como

### Ferature:
Listar os episódios de podcasts em sessões de categorias

#### Como vou implementar

Vou retornar em uma api rest (JSON) o nome do podcast, nome do episódio, imagem de capa, link, categoria


GET: Retorna  lista de episódios

response:

```js
[
    {
        podcastName: "flow",
        episode: "MARIO JORGE (O Comandante) + FERNANDO DE BORTHOLE - Flow #553",
        videoId: "lpfmnBSFI7o",
        cover: "https://i.ytimg.com/vi/lpfmnBSFI7o/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=lpfmnBSFI7o",
        category: ["diversos", "curiosidades"]
    },
    {
        podcastName: "flow",
        episode: "MARIO JORGE (O Comandante) + FERNANDO DE BORTHOLE - Flow #553",
        videoId: "lpfmnBSFI7o",
        cover: "https://i.ytimg.com/vi/lpfmnBSFI7o/maxresdefault.jpg",
        link: "https://www.youtube.com/watch?v=lpfmnBSFI7o",
        category: ["diversos", "curiosidades"]
    }
]
```

GET: retorna uma lista de episódios baseado em um parâmetro enviado pelo clietne do nome do podcast