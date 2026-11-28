1. A aplicação deverá apresentar um botão com o texto exato “Buscar Livros”.

2. A consulta à API deverá acontecer somente quando o usuário clicar nesse botão.

3. Consultar o endpoint:
````https://potterapi-fedeperin.vercel.app/en/books````

4. Exibir os livros retornados pela API em uma lista usando componentes Ionic.

5. Na listagem, exibir somente:
- título do livro;
- ano de publicação.

6. O ano deverá ser extraído do campo releaseDate da resposta. A API fornece a data de publicação em formato textual; a aplicação deve obter e apresentar o ano de forma apropriada.

7. Ao tocar em um item da lista, mostrar um card com os detalhes do livro selecionado.

8. Antes de selecionar um livro, o card de detalhes não precisa estar visível.

9. Exibir um indicador de carregamento enquanto os dados estão sendo buscados.

10. Tratar erros de conexão ou resposta da API, exibindo uma mensagem ao usuário

11. Card de detalhes do livro
Ao selecionar um livro, exibir em um card Ionic:
- título;
- ano de publicação;
- capa do livro, utilizando a URL fornecida pela API.