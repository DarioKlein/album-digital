# O Livro da Nossa História — 2 Anos de Nós

Livro digital interativo em 3D feito com **Vite + React + TypeScript + Tailwind CSS + Framer Motion**, com capa dura, virada de página 3D real, papel antigo texturizado, polaroides que viram no verso, carta com lacre, cartinhas *"Abra quando…"* e surpresas.

---

## 1. Como rodar localmente

```bash
npm install
npm run dev
```

Depois abra `http://localhost:5173` no navegador.

---

## 2. Como personalizar com as coisas de vocês

Todo o conteúdo (nomes, data do início do namoro, linha do tempo, história em capítulos, legendas das polaroides, carta, cartinhas, motivos, raspadinha e roleta) fica em um único arquivo:

- **`src/data/albumData.ts`**

### Adicionando as fotos
Salve suas fotos em `public/fotos/` e preencha o campo `src` em `src/data/albumData.ts`:
- `capa.jpg` — Foto da capa
- `historia-1.jpg` até `historia-4.jpg` — Fotos dos 4 capítulos da história de vocês
- `polaroid-1.jpg` até `polaroid-8.jpg` — Fotos do álbum de polaroides (com texto no verso)
- `final.jpg` — Foto de encerramento

### Adicionando a música de fundo
Salve o arquivo MP3 em `public/audio/nossa-musica.mp3` e ajuste título/artista em `albumData.couple.music`.

---

## 3. Como publicar gratuitamente (Vercel ou Netlify)

1. Suba o projeto para o GitHub (ou faça `npm run build` e envie a pasta `dist/`).
2. Configure **Build command:** `npm run build` e **Output directory:** `dist`.
3. Compartilhe o link com ela!
