# 🎨 Design System — PicNest

> Versão: 1.0
> Projeto: PicNest
> Última atualização: Julho de 2026

---

# 📖 Sobre

O Design System do PicNest define os padrões visuais utilizados durante o desenvolvimento da aplicação.

Seu objetivo é manter consistência entre todas as telas, componentes e futuras funcionalidades do sistema, garantindo uma interface organizada, moderna e intuitiva.

Toda interface desenvolvida para o projeto deverá seguir este documento.

---

# 🪪 Identidade

## Nome

**PicNest**

O nome é formado pela junção de duas palavras:

- **Pic** → Picture (Imagem/Fotografia)
- **Nest** → Ninho

A proposta é representar um local seguro, organizado e acolhedor para armazenar memórias em forma de fotografias.

---

## Slogan

> **Onde suas memórias encontram um lar.**

---

## Missão

Permitir que qualquer usuário organize, visualize e preserve suas fotografias em uma plataforma simples, moderna e segura.

---

## Visão

Ser uma aplicação que demonstre boas práticas de desenvolvimento Full Stack, servindo como portfólio acadêmico e profissional.

---

## Público-alvo

Pessoas que desejam armazenar e organizar suas fotografias pessoais de maneira simples e intuitiva.

---

# ✨ Personalidade da Marca

A interface do PicNest deve transmitir:

- Modernidade
- Simplicidade
- Organização
- Elegância
- Confiabilidade

Sempre que houver dúvida durante o desenvolvimento, a decisão deve respeitar esses cinco princípios.

---

# 📐 Princípios de Design

## Simplicidade

Evitar excesso de elementos visuais.

Cada componente deve possuir uma função clara.

---

## Clareza

O usuário deve compreender imediatamente o funcionamento da interface.

Evitar elementos desnecessários.

---

## Consistência

Componentes iguais devem possuir o mesmo comportamento visual.

Exemplo:

- Botões iguais devem parecer iguais.
- Inputs iguais devem possuir o mesmo padrão.
- Cores devem manter sempre o mesmo significado.

---

## Hierarquia Visual

As informações mais importantes devem chamar atenção primeiro.

A interface deve conduzir naturalmente o olhar do usuário.

---

## Espaçamento

O espaço em branco faz parte do design.

Evitar telas poluídas.

---

## Feedback

Toda ação do usuário deve gerar um retorno visual.

Exemplos:

- Upload realizado
- Álbum criado
- Foto removida
- Login realizado
- Erro de autenticação

---

# 🎨 Paleta de Cores

## Cor Primária

Hex:

`#6C63FF`

Uso:

- Botões principais
- Links
- Ícones ativos
- Destaques
- Barra lateral (item selecionado)

---

## Cor Secundária

Hex:

`#8B5CF6`

Uso:

- Hover
- Gradientes
- Elementos auxiliares

---

## Background

Hex:

`#F8FAFC`

Uso:

Cor padrão das páginas.

---

## Cards

Hex:

`#FFFFFF`

Uso:

- Cards
- Modais
- Formulários
- Sidebar

---

## Texto Principal

Hex:

`#111827`

Uso:

- Títulos
- Botões
- Informações principais

---

## Texto Secundário

Hex:

`#6B7280`

Uso:

- Descrições
- Placeholders
- Textos auxiliares

---

## Bordas

Hex:

`#E5E7EB`

Uso:

- Inputs
- Cards
- Divisórias
- Tabelas

---

## Cor de Sucesso

Hex:

`#22C55E`

Uso:

- Upload concluído
- Cadastro realizado
- Operações concluídas

---

## Cor de Erro

Hex:

`#EF4444`

Uso:

- Mensagens de erro
- Campos inválidos
- Exclusões

---

## Cor de Aviso

Hex:

`#F59E0B`

Uso:

- Alertas
- Confirmações
- Avisos importantes

---

# 🎨 Uso das Cores

As cores devem possuir significado fixo durante toda a aplicação.

| Cor | Finalidade |
|------|------------|
| Roxo | Ações principais |
| Verde | Sucesso |
| Vermelho | Erros |
| Amarelo | Avisos |
| Branco | Cards e superfícies |
| Cinza | Informações secundárias |
| Preto | Texto principal |

Nunca utilizar novas cores sem necessidade.

A identidade visual do PicNest deve permanecer consistente em todas as telas.

# 🔤 Tipografia

A tipografia utilizada no PicNest deve priorizar legibilidade, simplicidade e aparência moderna.

## Fonte Principal

**Inter**

Motivos da escolha:

- Excelente leitura em telas.
- Muito utilizada em aplicações modernas.
- Compatível com todos os navegadores.
- Integra perfeitamente com Tailwind CSS.

---

## Hierarquia Tipográfica

### Título Principal (H1)

Uso:

- Nome das páginas
- Splash Screen

Tamanho:

32px

Peso:

700 (Bold)

Tailwind:

```html
text-3xl font-bold
```

---

### Título Secundário (H2)

Uso:

- Seções
- Cards
- Modais

Tamanho:

24px

Peso:

600 (SemiBold)

Tailwind:

```html
text-2xl font-semibold
```

---

### Título Pequeno (H3)

Uso:

- Cards
- Listagens
- Álbuns

Tamanho:

20px

Peso:

600

Tailwind:

```html
text-xl font-semibold
```

---

### Texto Principal

Uso:

- Conteúdo geral

Tamanho:

16px

Peso:

400

Tailwind:

```html
text-base
```

---

### Texto Auxiliar

Uso:

- Descrições
- Placeholders
- Informações secundárias

Tamanho:

14px

Peso:

400

Tailwind:

```html
text-sm
```

---

### Texto Pequeno

Uso:

- Rodapés
- Informações discretas

Tamanho:

12px

Peso:

400

Tailwind:

```html
text-xs
```

---

# 📐 Grid

Toda interface deverá utilizar uma estrutura consistente.

## Desktop

Layout principal dividido em:

- Sidebar fixa
- Área de conteúdo

Exemplo:

```
+----------+--------------------------+
| Sidebar  |         Conteúdo         |
|          |                          |
|          |                          |
+----------+--------------------------+
```

---

## Mobile

Layout em coluna única.

A Sidebar será substituída por um menu lateral (Drawer).

---

# 📏 Espaçamentos

O projeto utilizará apenas múltiplos de 4px.

## Escala

| Pixels | Tailwind |
|---------|----------|
| 4px | p-1 |
| 8px | p-2 |
| 12px | p-3 |
| 16px | p-4 |
| 20px | p-5 |
| 24px | p-6 |
| 32px | p-8 |
| 40px | p-10 |
| 48px | p-12 |
| 64px | p-16 |

Evitar valores arbitrários.

Sempre utilizar esta escala.

---

# 📦 Containers

## Página

Padding interno:

32px

Tailwind

```html
p-8
```

---

## Cards

Padding:

24px

Tailwind

```html
p-6
```

---

## Formulários

Espaçamento entre campos:

16px

Tailwind

```html
space-y-4
```

---

# 🔲 Bordas

O projeto utilizará poucos tamanhos de borda.

## Inputs

12px

Tailwind

```html
rounded-xl
```

---

## Botões

12px

Tailwind

```html
rounded-xl
```

---

## Cards

20px

Tailwind

```html
rounded-2xl
```

---

## Modais

20px

Tailwind

```html
rounded-2xl
```

---

# 🌫 Sombras

As sombras devem ser discretas.

Nunca utilizar sombras fortes.

## Cards

Tailwind

```html
shadow-sm
```

---

## Hover

```html
hover:shadow-md
```

---

## Modais

```html
shadow-lg
```

---

# 📐 Alinhamento

Sempre utilizar alinhamento consistente.

Preferencialmente:

- Flexbox
- Grid

Evitar posicionamentos absolutos quando não forem necessários.

---

# 📏 Largura Máxima

Conteúdo principal:

```html
max-w-7xl
```

Formulários:

```html
max-w-md
```

Modais:

```html
max-w-lg
```

---

# 📱 Responsividade Base

O projeto seguirá os breakpoints padrão do Tailwind.

| Dispositivo | Breakpoint |
|--------------|------------|
| Mobile | <640px |
| Tablet | ≥640px |
| Notebook | ≥1024px |
| Desktop | ≥1280px |

As páginas deverão funcionar corretamente em todos os tamanhos suportados.

# 🧩 Componentes

Todos os componentes da interface devem seguir um padrão visual consistente.

Evite criar novas variações sem necessidade.

Sempre reutilize componentes existentes.

---

# 🔘 Botões

O PicNest utiliza três tipos principais de botões.

## Botão Primário

Utilizado para ações principais da tela.

Exemplos:

- Entrar
- Criar Álbum
- Fazer Upload
- Salvar
- Confirmar

Características

Cor:

Primária (#6C63FF)

Texto:

Branco

Altura:

48px

Borda:

12px

Sombra:

Leve

Tailwind

```html
h-12
px-6
rounded-xl
bg-primary
text-white
font-medium
hover:opacity-90
transition
```

---

## Botão Secundário

Utilizado para ações menos importantes.

Exemplos

- Cancelar
- Voltar
- Fechar

Características

Fundo branco

Borda cinza

Texto escuro

Tailwind

```html
border
border-gray-300
bg-white
rounded-xl
hover:bg-gray-50
```

---

## Botão de Perigo

Utilizado para ações irreversíveis.

Exemplos

- Excluir
- Excluir permanentemente
- Remover conta

Cor

Vermelha

Tailwind

```html
bg-red-500
text-white
rounded-xl
hover:bg-red-600
```

---

# 📝 Inputs

Todos os campos do sistema devem seguir o mesmo padrão.

Características

Altura:

48px

Borda:

Cinza clara

Raio:

12px

Placeholder:

Cinza

Texto:

Escuro

Padding interno:

16px

Tailwind

```html
h-12
px-4
rounded-xl
border
border-gray-300
focus:ring-2
focus:ring-primary
outline-none
```

---

## Campo Inválido

Quando existir erro de validação.

Cor

Vermelho

Mensagem abaixo do campo.

Tailwind

```html
border-red-500
text-red-500
```

---

# 📦 Cards

Os cards são utilizados em praticamente todas as páginas.

Exemplos

- Álbuns
- Fotos
- Dashboard
- Configurações

Características

Cor

Branca

Padding

24px

Raio

20px

Sombra

Leve

Tailwind

```html
bg-white
rounded-2xl
shadow-sm
p-6
```

Hover

```html
hover:shadow-md
transition
```

---

# 📂 Sidebar

A Sidebar será exibida apenas no Desktop.

Itens

- Dashboard
- Álbuns
- Todas as Fotos
- Favoritos
- Lixeira
- Configurações

Características

Cor

Branca

Largura

280px

Item ativo

Cor primária

Ícone roxo

Texto em negrito

Tailwind

```html
w-72
bg-white
border-r
```

---

# 📄 Header

O Header permanece presente nas telas autenticadas.

Elementos

- Título da página
- Campo de pesquisa (quando necessário)
- Avatar do usuário

Altura

72px

Tailwind

```html
h-18
flex
items-center
justify-between
```

---

# 🔍 Campo de Pesquisa

Utilizado em:

- Álbuns
- Fotos
- Favoritos

Características

Ícone de lupa

Placeholder

Pesquisar...

Altura

44px

Raio

12px

Tailwind

```html
rounded-xl
border
pl-10
```

---

# 👤 Avatar

Formato

Circular

Tamanho padrão

40px

Tailwind

```html
w-10
h-10
rounded-full
object-cover
```

Quando o usuário não possuir avatar, deverá ser exibida a imagem padrão do sistema.

---

# ♻ Reutilização

Antes de criar qualquer novo componente, verificar se já existe um componente semelhante.

O objetivo do projeto é reutilizar o máximo possível de componentes para manter consistência visual e facilitar a manutenção.

# 🖼️ Componentes da Galeria

A galeria é o principal componente da aplicação e deve manter o mesmo padrão visual em todas as páginas.

---

## Card de Foto

Cada imagem será exibida dentro de um card.

Componentes:

- Miniatura da imagem
- Nome da foto
- Data de upload (opcional)
- Menu de ações

Características

Proporção:

1:1

Bordas:

20px

Hover:

Leve aumento de sombra

Tailwind

```html
rounded-2xl
overflow-hidden
shadow-sm
hover:shadow-md
transition
```

---

## Card de Álbum

Cada álbum será apresentado como um card clicável.

Componentes

- Capa do álbum
- Nome
- Quantidade de fotos

Características

Cursor:

Pointer

Hover:

Elevação leve

Tailwind

```html
cursor-pointer
hover:shadow-md
transition
```

---

## Menu de Ações

Cada foto ou álbum poderá possuir um menu de ações.

Exemplos

- Renomear
- Favoritar
- Compartilhar
- Mover para lixeira

O menu deverá utilizar o ícone de três pontos.

---

# 🪟 Modais

Todos os modais seguirão o mesmo padrão.

Características

- Fundo branco
- Cantos arredondados
- Fundo da página escurecido
- Botões alinhados à direita

Tailwind

```html
bg-white
rounded-2xl
shadow-lg
p-6
```

---

## Modais previstos

- Criar Álbum
- Editar Álbum
- Confirmar Exclusão
- Excluir Permanentemente
- Restaurar
- Logout

Todos devem possuir:

Título

Descrição

Botão Cancelar

Botão Confirmar

---

# 🎯 Estados da Interface

Todos os componentes devem possuir estados bem definidos.

---

## Estado Normal

Interface pronta para uso.

---

## Hover

Aplicado apenas em componentes interativos.

Exemplos

- Botões
- Cards
- Links
- Menu

---

## Focus

Campos de formulário devem destacar quando selecionados.

Tailwind

```html
focus:ring-2
focus:ring-primary
```

---

## Disabled

Quando uma ação não puder ser executada.

Características

- Opacidade reduzida
- Cursor padrão

Tailwind

```html
opacity-50
cursor-not-allowed
```

---

## Loading

Sempre que uma operação depender do servidor.

Exemplos

- Login
- Cadastro
- Upload
- Criar Álbum

Utilizar spinner ou skeleton.

Nunca deixar a interface "travada".

---

## Estado Vazio

Quando não existirem dados.

Exemplos

Sem fotos

Sem favoritos

Sem álbuns

Sem itens na lixeira

Sempre apresentar:

- Ilustração simples
- Mensagem amigável
- Botão de ação

---

## Estado de Erro

Sempre informar ao usuário o motivo do problema.

Nunca exibir mensagens técnicas.

Exemplo

❌ Email ou senha inválidos.

Em vez de:

❌ Error 401

---

# 🎨 Ícones

Biblioteca oficial

Lucide React

Não misturar bibliotecas diferentes.

Todos os ícones devem possuir o mesmo estilo.

---

## Tamanho

Pequeno

16px

Médio

20px

Grande

24px

---

# 📱 Responsividade

Desktop será a prioridade do projeto.

Posteriormente o sistema deverá adaptar-se ao mobile.

Breakpoints

Mobile

<640px

Tablet

640px

Notebook

1024px

Desktop

1280px+

---

## Desktop

Sidebar fixa.

Conteúdo centralizado.

---

## Mobile

Menu lateral (Drawer).

Cards em coluna.

Botões ocupando largura total quando necessário.

---

# ✨ Microinterações

O sistema deverá possuir pequenas animações para melhorar a experiência do usuário.

Exemplos

- Hover em botões
- Hover em cards
- Fade em modais
- Feedback de upload
- Hover nos menus

As animações devem ser rápidas e discretas.

Duração recomendada

200ms

Tailwind

```html
transition-all
duration-200
```

# ♿ Acessibilidade

O PicNest deve ser simples e acessível para todos os usuários.

Sempre que possível, seguir boas práticas de acessibilidade.

---

## Contraste

As cores utilizadas devem possuir contraste suficiente entre texto e fundo.

Evitar textos claros sobre fundos claros.

---

## Navegação

Todos os elementos clicáveis devem possuir área de clique confortável.

Botões muito pequenos devem ser evitados.

---

## Feedback

O usuário deve sempre saber o resultado de uma ação.

Exemplos:

- Login realizado
- Álbum criado
- Upload concluído
- Foto removida
- Erro ao conectar

---

## Formulários

Todo campo deverá possuir:

- Label
- Placeholder
- Mensagem de erro quando necessário

Nunca utilizar apenas cor para indicar erro.

Sempre apresentar uma mensagem de texto.

---

# 📝 Convenções

Para manter consistência durante o desenvolvimento, as seguintes regras deverão ser respeitadas.

---

## Componentes

Criar componentes reutilizáveis sempre que possível.

Evitar repetição de código.

---

## Cores

Nunca utilizar novas cores sem necessidade.

Toda nova cor deverá ser adicionada ao Design System.

---

## Tipografia

Utilizar apenas os tamanhos definidos neste documento.

Evitar tamanhos arbitrários.

---

## Espaçamento

Utilizar somente a escala oficial de espaçamentos.

Evitar valores aleatórios.

---

## Ícones

Utilizar exclusivamente a biblioteca Lucide React.

Não misturar bibliotecas diferentes.

---

## Componentes

Antes de criar um novo componente, verificar se já existe outro semelhante.

Sempre priorizar reutilização.

---

# 📋 Checklist para criação de novas telas

Antes de considerar uma tela concluída, verificar:

- Segue a paleta de cores?
- Utiliza a tipografia oficial?
- Respeita os espaçamentos?
- Utiliza componentes reutilizáveis?
- Possui responsividade?
- Possui estados de Loading?
- Possui mensagens de erro?
- Possui estados vazios?
- Segue os princípios de design?
- Está consistente com as demais telas?

Se qualquer resposta for "Não", revisar a implementação.

---

# 🚀 Evolução do Design System

Este documento deverá evoluir junto com o projeto.

Novos componentes poderão ser adicionados conforme novas funcionalidades forem implementadas.

Mudanças devem manter compatibilidade visual com a identidade do PicNest.

---

# 📌 Considerações Finais

O objetivo deste Design System não é limitar a criatividade da equipe, mas garantir consistência visual durante todo o desenvolvimento.

Sempre que houver dúvida sobre aparência, comportamento ou organização de um componente, este documento deverá ser utilizado como referência principal.

A consistência da interface é um dos fatores que contribuem para uma boa experiência do usuário.

---

# 📄 Versão

Versão: 1.0

Status:

✅ Aprovado para desenvolvimento.

Última atualização:

Julho de 2026.
