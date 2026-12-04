# Barbearia Mangabeiras — site de demonstração

Site de demonstração (Astro + Tailwind CSS) para a Barbearia Mangabeiras,
Av. Bandeirantes, 452, Mangabeiras, Belo Horizonte — proposta de Felipe Souza.

## Conteúdo

Informações públicas da barbearia (Instagram @barbeariamangabeiras e
diretórios). Preços não confirmados: aparecem como "sob consulta".
Horário de fechamento não confirmado: o site informa "terça a sábado, a
partir das 8h" e pede confirmação no WhatsApp.

A marca é tipográfica, recriada a partir da identidade visual do perfil
(não há logo enviada): preto + laranja automotivo, com tesoura.

## Desenvolvimento

```sh
npm install
npm run dev
npm run build
```

Os favicons PNG são gerados no `prebuild` a partir dos SVGs em `public/`
(script `scripts/generate-favicons.mjs`) e não vão para o repositório.
