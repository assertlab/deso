// Contratos de cobrança por projeto. No projeto da equipe, viriam do banco.

const contratos = new Map([
  ['Compasso', { projeto: 'Compasso', valorHora: 100, inicioHoraExtra: '18:00', fatorHoraExtra: 1.5 }],
  ['Bússola', { projeto: 'Bússola', valorHora: 80, inicioHoraExtra: '20:00', fatorHoraExtra: 2 }],
]);

export function buscar(projeto) {
  return contratos.get(projeto);
}
