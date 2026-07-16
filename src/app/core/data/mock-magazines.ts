import { MagazineEdition } from '../models';

const edition = (number: number, month: string, year: number, isCurrent = false): MagazineEdition => ({
  id: `${year}-${String(number).padStart(2, '0')}`,
  title: `Revista DAG — Edição ${number}`,
  edition: number,
  month,
  year,
  cover: {
    url: `https://picsum.photos/seed/dag-revista-${year}-${number}/720/960`,
    alt: `Capa ilustrativa da Revista DAG, edição ${number}, ${month} de ${year}`,
    width: 720,
    height: 960,
  },
  viewerUrl: `/revista/visualizador/${year}-${number}`,
  shareUrl: `/revista?edicao=${year}-${number}`,
  isCurrent,
});

export const MOCK_MAGAZINES: readonly MagazineEdition[] = [
  edition(42, 'julho', 2026, true),
  edition(41, 'maio', 2026),
  edition(40, 'março', 2026),
  edition(39, 'dezembro', 2025),
  edition(38, 'outubro', 2025),
  edition(37, 'agosto', 2025),
  edition(36, 'junho', 2025),
  edition(35, 'abril', 2025),
] as const;
