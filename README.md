# Portfólio — Ana Beatriz Kurihara

Software Developer · Software · Data · AI · Automation
Estudante de Sistemas de Informação na FIAP e estagiária na SAP (iXp — Demand Management).

O portfólio tem **duas versões** com o mesmo conteúdo:

| Página | Versão | Como é |
|---|---|---|
| `index.html` | **Modo sério** | Layout limpo e direto: capa com um painel de consultas SQL sobre o meu perfil, áreas de atuação, experiência, projetos, certificações e contato. |
| `anabia-way.html` | **AnaBia way** | Versão interativa com a minha boneca em 3D, que anda pelo site conforme a rolagem: desfila na capa, digita na mesa, escorrega pela linha do tempo, abre o armário dos projetos e toca nas setas do contato. |

Um botão no topo de cada página leva para a outra versão. O site tem PT, EN e ES e tema claro/escuro.

## Como rodar

É um site estático (HTML, CSS e JavaScript puros, sem build). Como a boneca 3D é carregada por módulos, abra por um servidor local:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Estrutura

```
index.html, anabia-way.html   as duas versões
js/data.js                    todo o conteúdo (textos em PT/EN/ES, projetos, experiência, certificados)
js/pro.js                     versão séria
js/main.js                    versão AnaBia way (rolagem, armário, contato…)
js/avatar3d.js                boneca 3D com three.js
css/                          estilos das duas versões
assets/                       modelo 3D da boneca e fotos
blender/                      scripts do Blender que criam as animações da boneca
```

Para mudar textos, projetos ou certificados, basta editar `js/data.js`.

## Tecnologias

HTML, CSS, JavaScript, [three.js](https://threejs.org/) e Blender (Python) para as animações da boneca.
