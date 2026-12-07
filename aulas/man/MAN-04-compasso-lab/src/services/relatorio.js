// Relatório de faturamento de um projeto.
// Funciona e tem testes. Ninguém quer mexer.

export function rel(es, p, vh, he, fx) {
  if (Array.isArray(es)) {
    if (vh > 0) {
      let m1 = 0;
      let v1 = 0;
      for (let i = 0; i < es.length; i++) {
        if (es[i].projeto === p) {
          if (es[i].inicio < he) {
            let m = Math.ceil(es[i].minutos / 15) * 15;
            m1 = m1 + m;
            v1 = v1 + (m / 60) * vh;
          }
        }
      }
      let m2 = 0;
      let v2 = 0;
      for (let i = 0; i < es.length; i++) {
        if (es[i].projeto === p) {
          if (es[i].inicio >= he) {
            let m = Math.ceil(es[i].minutos / 15) * 15;
            m2 = m2 + m;
            v2 = v2 + (m / 60) * vh * fx;
          }
        }
      }
      return {
        projeto: p,
        normal: { minutos: m1, valor: Math.round(v1 * 100) / 100 },
        extra: { minutos: m2, valor: Math.round(v2 * 100) / 100 },
        total: { minutos: m1 + m2, valor: Math.round((v1 + v2) * 100) / 100 },
      };
    } else {
      throw new Error('O valor-hora precisa ser maior que zero.');
    }
  } else {
    throw new Error('As entradas precisam ser uma lista.');
  }
}
