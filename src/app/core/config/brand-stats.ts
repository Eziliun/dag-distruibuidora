/**
 * Fonte única para números institucionais. A empresa divulga anos e datas de
 * fundação inconsistentes; valide estes valores antes da integração final.
 */
export const BRAND_STATS = {
  anosDeMercado: 65,
  clientes: '+12 mil',
  municipios: 184,
  entregasMes: 'milhares',
  entregasMesDestaque: '+60.000',
} as const;

export type BrandStats = typeof BRAND_STATS;
