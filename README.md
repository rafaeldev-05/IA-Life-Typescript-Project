# IA-Life

IA-Life é um analisador nutricional com inteligência artificial. O usuário envia uma foto de uma refeição, e a aplicação estima calorias, macronutrientes, fibras, açúcar, sódio, ingredientes detectados e nível de confiança da análise.

O projeto foi construído com Next.js, React, TypeScript e integração server-side com a OpenAI Responses API.

## Funcionalidades

- Upload de imagens por clique ou arrastar e soltar.
- Validação de tipo e tamanho do arquivo.
- Pré-visualização da imagem selecionada.
- Análise visual de alimentos usando IA.
- Retorno estruturado com:
  - calorias;
  - proteínas;
  - carboidratos;
  - gorduras;
  - fibras;
  - açúcar;
  - sódio;
  - tamanho estimado da porção;
  - ingredientes detectados;
  - nível de confiança.
- Interface responsiva com visual moderno.
- API route protegendo a chave da OpenAI no servidor.

## Tecnologias

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Lucide React](https://lucide.dev/)
- [OpenAI Responses API](https://platform.openai.com/docs/api-reference/responses)

## Pré-requisitos

Antes de começar, você precisa ter instalado:

- Node.js 20 ou superior
- pnpm
- uma chave de API da OpenAI

O projeto declara o gerenciador:

```bash
pnpm@10.18.2
```

## Como rodar localmente

Clone o repositório:

```bash
git clone https://github.com/seu-usuario/seu-repositorio.git
cd seu-repositorio
```

Instale as dependências:

```bash
pnpm install
```

Crie o arquivo de ambiente:

```bash
cp .env.example .env
```

Preencha a variável `OPENAI_API_KEY` no arquivo `.env`:

```env
OPENAI_API_KEY=your_openai_api_key_here
OPENAI_MODEL=gpt-5.4
```

Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

Acesse:

```text
http://localhost:3000
```

## Variáveis de ambiente

| Variável | Obrigatória | Descrição |
| --- | --- | --- |
| `OPENAI_API_KEY` | Sim | Chave usada pela rota server-side para chamar a OpenAI. |
| `OPENAI_MODEL` | Não | Modelo usado na análise. Se não for definido, a aplicação usa `gpt-5.4`. |

Nunca envie o arquivo `.env` para o GitHub. Ele contém segredos locais e já está protegido pelo `.gitignore`.

## Scripts disponíveis

```bash
pnpm dev
```

Executa o app em modo desenvolvimento.

```bash
pnpm build
```

Gera a versão de produção.

```bash
pnpm start
```

Inicia a versão de produção após o build.

```bash
pnpm lint
```

Executa o lint configurado no projeto.

## Estrutura principal

```text
app/
  api/analyze-food/route.ts   Rota server-side que chama a OpenAI
  layout.tsx                  Layout base da aplicação
  page.tsx                    Tela principal do analisador

components/
  image-upload.tsx            Componente de upload e preview da imagem
  nutrition-card.tsx          Card com os resultados nutricionais
  stars-background.tsx        Background visual da interface
  ui/                         Componentes reutilizáveis de UI

lib/
  nutrition.ts                Tipos da análise nutricional
  utils.ts                    Utilitários compartilhados
```

## Como funciona

1. O usuário seleciona uma imagem de alimento.
2. O frontend converte a imagem para Data URL.
3. A imagem é enviada para `/api/analyze-food`.
4. A rota valida o payload e chama a OpenAI Responses API.
5. A resposta é forçada a seguir um schema JSON de análise nutricional.
6. O frontend exibe os dados em uma interface visual.

## Segurança

- A chave da OpenAI fica somente no servidor, dentro da API route.
- O arquivo `.env` é ignorado pelo Git.
- O repositório inclui apenas `.env.example`, com placeholders seguros.
- Imagens acima do limite são rejeitadas antes da chamada à IA.

## Observação importante

As informações nutricionais são estimativas feitas por IA com base na imagem enviada. Elas podem variar conforme qualidade da foto, ângulo, iluminação, ingredientes ocultos e tamanho real da porção.

Este projeto não substitui orientação profissional de nutricionistas, médicos ou outros profissionais de saúde.

## Licença

Este projeto está disponível para estudo, adaptação e evolução. Defina uma licença formal antes de publicar ou distribuir em produção.
