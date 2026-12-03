# Portfólio de Erick S. Meucci

Portfólio em HTML, CSS e JavaScript com apresentação profissional, projetos, currículo e contatos. Preserva as montanhas, cores neutras e ícones da versão original.

## Executar localmente

Não requer instalação de dependências nem compilação. Na pasta do projeto:

```sh
python -m http.server 8080
```

Abra <http://localhost:8080>. Pode ser hospedado em serviços estáticos, como Netlify ou GitHub Pages. Os caminhos relativos permitem usar subdiretórios.

## Organização e manutenção

- `index.html`: conteúdo, metadados, navegação e projetos.
- `styles.css`: layout responsivo, tipografia e foco visual.
- `script.js`: menu móvel, carrossel com melhoria progressiva e ano do rodapé.
- `assets/`: imagens WebP, favicon e currículo PDF.
- Pastas de fotos e ícones: arquivos originais preservados.

Atualize as experiências e datas na seção `resume` e substitua `assets/Curriculo_Erick_Meucci.pdf` ao revisar o currículo. Novos elementos `article.project` são incluídos automaticamente no carrossel.

As descrições profissionais não incluem acessos ou dados internos de clientes. Os diagramas são ilustrações dos fluxos, não capturas dos sistemas. ComingUpApp e Remotion não são atribuídos a clientes da RFMobi.

## Acessibilidade

Menu por teclado com Escape, link para pular ao conteúdo, foco visível, botões nativos e contagem de projetos anunciada. As setas do teclado alternam os projetos quando a região está em foco. Sem JavaScript, navegação e todos os projetos permanecem visíveis. O site respeita a preferência por movimento reduzido.

## Verificação

```sh
node --check script.js
```

Conferir navegação, carrossel, PDF e ausência de rolagem horizontal em celular e desktop, incluindo zoom de 200% e navegação sem JavaScript.
