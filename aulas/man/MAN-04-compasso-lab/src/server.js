// Ponto de entrada: só este arquivo abre a porta.
import { app } from './app.js';

const porta = process.env.PORT ?? 3000;
app.listen(porta, (erro) => {
  if (erro) throw erro; // por exemplo, porta ocupada (EADDRINUSE)
  console.log(`Compasso ouvindo em http://localhost:${porta}`);
});
