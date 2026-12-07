// Backend da ONG Raízes Urbanas: mutirões e inscrições de voluntários.
// Funciona, mas está tudo neste arquivo. É o ponto de partida do laboratório.
import express from 'express';

const app = express();
app.use(express.json());

const db = {
  mutiroes: [
    { id: 1, nome: 'Plantio na Jaqueira', vagas: 20, inscritos: 15 },
    { id: 2, nome: 'Horta da Escola Municipal', vagas: 10, inscritos: 10 },
    { id: 3, nome: 'Limpeza do Capibaribe', vagas: 30, inscritos: 8 },
  ],
  inscricoes: [],
};

app.get('/mutiroes', (req, res) => {
  if (req.query.comVagas === 'true') {
    return res.json(db.mutiroes.filter((m) => m.vagas - m.inscritos > 0));
  }
  return res.json(db.mutiroes);
});

app.get('/mutiroes/:id', (req, res) => {
  const m = db.mutiroes.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  return res.json(m);
});

app.post('/mutiroes/:id/inscricoes', (req, res) => {
  const b = req.body ?? {};
  if (!b.nome || b.nome.trim().length < 3) {
    return res.status(400).json({ erro: 'Nome precisa ter pelo menos 3 letras' });
  }
  if (!b.email || !b.email.includes('@')) {
    return res.status(400).json({ erro: 'E-mail inválido' });
  }
  const m = db.mutiroes.find((x) => x.id === Number(req.params.id));
  if (!m) return res.status(404).json({ erro: 'Mutirão não encontrado' });
  const x = m.vagas - m.inscritos;
  if (x <= 0) return res.status(409).json({ erro: 'Mutirão sem vagas' });
  if (db.inscricoes.some((i) => i.mutiraoId === m.id && i.email === b.email)) {
    return res.status(409).json({ erro: 'E-mail já inscrito neste mutirão' });
  }
  const i = { id: db.inscricoes.length + 1, mutiraoId: m.id, nome: b.nome.trim(), email: b.email };
  db.inscricoes.push(i);
  m.inscritos++;
  return res.status(201).json(i);
});

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Raízes Urbanas ouvindo em http://localhost:${porta}`);
});
