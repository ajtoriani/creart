# 💐 Creart Decorações - Catálogo Interativo & Moodboard

![Project Status](https://img.shields.io/badge/status-active-success)
![Design](https://img.shields.io/badge/design-Pinterest%20Style-red)
![Tech](https://img.shields.io/badge/tech-Vanilla%20JS%20+%20GSAP-yellow)
![A11y](https://img.shields.io/badge/acessibilidade-VLibras-blue)

> **Inspiração, Organização e Sonho.**
> Uma plataforma visual imersiva estilo "Pinterest", projetada para que noivas explorem, selecionem e compartilhem suas referências de decoração diretamente com a especialista.

---

##  Sobre o Projeto

O projeto **Creart Decorações** sofreu um *pivot* estratégico: deixou de ser uma Landing Page tradicional de vendas para se tornar uma **Ferramenta de Trabalho Visual**. 

Identificamos que o maior gargalo no atendimento de decoração era a troca desorganizada de prints e referências. Esta aplicação resolve isso transformando o portfólio em um **Catálogo Interativo (Masonry Grid)**, onde a cliente pode navegar por centenas de fotos sem travamentos e montar sua própria "Pasta de Inspirações" para envio imediato via WhatsApp.

###  Funcionalidades Principais

* **Galeria Masonry (Pinterest-like):** Layout fluido que se adapta verticalmente, permitindo a exibição elegante de centenas de fotos de diferentes proporções.
* **Moodboard Pessoal (LocalStorage):** Sistema de "Favoritos" que persiste no navegador. A noiva pode fechar o site e voltar depois que suas escolhas estarão lá.
* **Integração WhatsApp API:** * Envio de foto única ("Amei essa!").
    * Envio da Pasta Completa (Gera uma lista formatada com os IDs de todas as fotos selecionadas).
* **Zoom & Imersão:** Lightbox nativa para visualização de detalhes em alta resolução.
* **Performance Extrema:**
    * *Lazy Loading* nativo.
    * Carregamento em lotes (Infinite Scroll) para não sobrecarregar a memória do dispositivo.
* **Acessibilidade:** Widget **VLibras** integrado para inclusão digital.

---

##  Tecnologias & Engenharia

O projeto segue a filosofia **"No-Backend, High-Performance"**. Toda a lógica de banco de dados foi substituída por um sistema inteligente de leitura de arquivos estáticos.

* **HTML5 Semântico:** Estrutura otimizada.
* **CSS3 Moderno:** Uso de `column-count` para o grid masonry (mais leve que Flexbox/Grid para este caso) e Variáveis CSS.
* **JavaScript (ES6+):**
    * **Lógica de Arquivos:** Script customizado que gera URLs dinâmicas baseadas em padrões de nome (`categoria- (n).jpeg`), eliminando a necessidade de banco de dados.
    * **GSAP (GreenSock):** Para animações de entrada e slider cinematográfico.
    * **LocalStorage API:** Para persistência dos dados da pasta do usuário.
* **Libs Auxiliares:**
    * `SimpleLightbox`: Zoom leve e responsivo.
    * `FontAwesome`: Ícones de UI.

---

##  Decisões de UX/UI

Como Tech Lead, as decisões visaram simplificar a jornada da noiva:

1.  **Foco no Conteúdo:** A interface é "invisível". O branco predomina para que as cores da decoração (flores, luzes) sejam o destaque.
2.  **Separação de Camadas de Clique:**
    * Clicar na **Foto** -> Abre o Zoom (Imersão).
    * Clicar no **Coração/Zap** -> Ação imediata (Funcionalidade).
    * *Solução Técnica:* Uso de `pointer-events` no CSS para gerenciar camadas de toque em telas mobile.
3.  **Padrão de Renomeação Windows:** O sistema foi codificado para aceitar o padrão nativo de renomeação em lote do Windows (`nome- (1).jpeg`), facilitando a manutenção do portfólio pela cliente final sem conhecimentos técnicos.

---

##  Como Adicionar Novas Fotos

O sistema não possui painel administrativo (CMS) propositalmente, para manter o custo zero de hospedagem e manutenção.

1.  Coloque as fotos na pasta `img/`.
2.  Renomeie as fotos em lote seguindo o padrão da categoria:
    * `igreja- (1).jpeg`, `igreja- (2).jpeg`...
    * `campo- (1).jpeg`...
3.  Abra o arquivo `script.js` e atualize a contagem no topo:
    ```javascript
    const photoConfig = {
        igreja: 150, // Total de fotos de igreja
        campo: 50,   // Total de fotos de campo
        // ...
    };
    ```
4.  O site atualizará automaticamente.

---

##  Estrutura de Pastas

```text
creart-decoracoes/
├── index.html        # Estrutura e Markup
├── style.css         # Estilos e Grid Masonry
├── script.js         # Core: Lógica de Galeria, Favoritos e Scroll
├── img/              # Banco de imagens (Flat structure)
│   ├── igreja- (1).jpeg
│   ├── igreja- (2).jpeg
│   └── ...
└── favicon.ico

````

## Contribuições
Contribuições são bem-vindas! Se você tiver sugestões ou melhorias, sinta-se à vontade para abrir uma _issue_ ou um _pull request_.

## Contato
Conecte-se comigo no LinkedIn:
Ana Julia


[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/ajtp/)
[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ajtoriani)
[![Behance](https://img.shields.io/badge/Behance-1769ff?style=for-the-badge&logo=behance&logoColor=white)](https://www.behance.net/ajtp)
[![E-mail](https://img.shields.io/badge/-Email-000?style=for-the-badge&logo=gmail&logoColor=AA42F7)](mailto:anajuliatoriani@gmail.com)
---
## Licença
Este projeto está sob a licença MIT.

---
Desenvolvido por Ana Julia Toriani Pessoa
