# Portfólio da Júlia Reis

Site pessoal em [jjuliafreis.vercel.app](https://jjuliafreis.vercel.app): landing com projetos, trajetória e contato.

Feito com React 19, TypeScript, Vite, React Router e Motion.

## Rodar na máquina

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # confere os tipos e gera a pasta dist
```

## Onde mexer

| Quero mudar | Arquivo |
|---|---|
| Nome, resumo, e-mail, redes, texto do "Sobre" | `src/dados/perfil.ts` |
| Tecnologias da página inicial e do "Sobre" | `src/dados/stack.ts` |
| Projetos (cada um vira `/projetos/<slug>`) | `src/dados/projetos.ts` |
| Experiência, formação e certificações | `src/dados/trajetoria.ts` |
| Cores, espaços, fontes e tempos de animação | `src/estilos/tokens.css` |
| Imagens dos projetos | `public/img/projetos/` |

Projeto novo: acrescente um item em `src/dados/projetos.ts` (e a imagem em `public/img/projetos/`, se tiver).
Tecnologia sem ícone aparece com um ícone genérico; para dar um ícone próprio, inclua o nome em
`src/componentes/Icones.tsx`.

## Rotas

| Endereço | Página |
|---|---|
| `/` | Início |
| `/sobre` | Sobre mim e tecnologias |
| `/projetos` | Todos os projetos (`?categoria=profissional`, `academico` ou `estudo`) |
| `/projetos/<slug>` | Um projeto |
| `/experiencia` | Trajetória (`?aba=formacao` ou `certificacoes`) |
| `/contato` | Contato e formulário |
| `/obrigado` | Depois de enviar o formulário |

Os endereços antigos (`/src/pages/*.html`) redirecionam para os novos pelo `vercel.json`.

## Formulário de contato

Envia pelo [FormSubmit](https://formsubmit.co) para o e-mail de `perfil.ts`, sem servidor próprio.

## Publicar

A Vercel publica sozinha a cada envio para a `main`. O `vercel.json` já diz que é um projeto Vite, qual é o
comando de build e que toda rota cai no `index.html`.
