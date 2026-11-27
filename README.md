# DJ P7 — Official Archive

Site estático responsivo para publicar no GitHub Pages.

## Arquivos
- `index.html`: estrutura do site
- `styles.css`: identidade visual preto e dourado
- `releases.js`: cadastro dos lançamentos
- `script.js`: filtros e busca

## Como adicionar um lançamento
Abra `releases.js` e adicione um objeto dentro da lista `releases`:

```js
{
  title: "NOME DO LANÇAMENTO",
  type: "Single", // Álbum, EP ou Single
  year: "2026",
  date: "27/11/2026",
  cover: "assets/nome-da-capa.jpg",
  spotify: "https://open.spotify.com/...",
  youtube: "https://youtube.com/..."
}
```

Coloque a imagem da capa na pasta `assets` e use o caminho no campo `cover`.
Deixe `spotify` ou `youtube` vazio se ainda não tiver o link.

## Publicar gratuitamente no GitHub Pages
1. Entre em https://github.com e crie uma conta, se ainda não tiver.
2. Crie um repositório público chamado `dj-p7-official-archive`.
3. Envie todos os arquivos e a pasta `assets` para a raiz do repositório.
4. Abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione a branch `main` e a pasta `/ (root)`, depois clique em **Save**.
7. Aguarde a publicação. O endereço será parecido com `https://SEU-USUARIO.github.io/dj-p7-official-archive/`.

## Observação importante sobre o painel administrativo
O GitHub Pages hospeda arquivos estáticos. Portanto, este primeiro modelo não possui login nem grava alterações feitas por visitantes. Para um painel administrativo seguro que salve lançamentos online, precisaremos conectar um CMS ou backend gratuito em uma próxima etapa.
