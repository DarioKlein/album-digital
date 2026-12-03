# O Livro da Nossa História — 2 Anos de Nós

Livro digital interativo em 3D feito com **Vite + React + TypeScript + Tailwind CSS + Framer Motion**, com capa dura em linho e fita interativa, virada de página 3D real (e leitura página a página no celular), folhas de guarda ilustradas (*Ex Libris* e Sumário), linha do tempo interativa em 2 páginas, 15 capítulos da história, mapa celeste com estrelas cadentes, 8 polaroides que viram no verso, carta com lacre, cartinhas *"Abra quando…"*, motivos, raspadinha, roleta de encontros, trilha sonora e sons reais de virada de página.

---

## 1. Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra `http://localhost:5173` no navegador.

### Atalhos durante a leitura
- **Setas `←` / `→`** (ou arrastar lateralmente no celular): virar páginas.
- **`+` / `-` / `Ctrl + Scroll`**: aproximar ou afastar as páginas (`100%`, `135%`, `175%`) com arraste para mover.
- **`0` / `Esc`**: voltar ao tamanho normal (ou fechar a cartinha aberta).

---

## 2. Como personalizar o conteúdo

Todo o conteúdo do livro (nomes, datas, linha do tempo, 15 capítulos, mapa celeste, polaroides, carta, cartinhas, motivos, raspadinha, roleta e caminhos das fotos/áudios) fica centralizado em:

- **`src/data/albumData.ts`**

### Fotos (`public/fotos/`)
Salve as imagens em `public/fotos/` e preencha o campo `src` em `src/data/albumData.ts`:
- `capa-medalhao.jpg` — Foto em medalhão da capa (original em `capa.jpg`)
- `leonara-medalhao.jpg` — Retrato em medalhão da Página 1 (original em `foto-leonara.jpg`)
- `cap-01-comeco.jpg` até `cap-15-dois-anos.jpg` — Fotos dos 15 capítulos (páginas 5 a 19)
- `polaroid-1.jpg` até `polaroid-8.jpg` — Fotos das 8 polaroides com anotações no verso (páginas 21 a 24)
- `final.jpg` — Foto de encerramento (página 29)

### Áudio (`public/audio/`)
- `chuva-de-arroz.mp3` — Música de abertura da capa (configurada em `albumData.couple.music`)
- `folha-virando-01.mp3` até `folha-virando-04.mp3` — Sons reais de virada de página alternados automaticamente

---

## 3. Como publicar gratuitamente (Vercel ou Netlify)

1. Suba o projeto para o GitHub (ou faça `npm run build` e envie a pasta `dist/`).
2. Configure **Build command:** `npm run build` e **Output directory:** `dist`.
3. Compartilhe o link com ela!
