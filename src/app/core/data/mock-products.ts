import { Brand, Category, Product } from '../models';

const image = (id: string): string => `https://picsum.photos/seed/dag-${id}/600/600`;

const brand = (name: string): Brand => ({
  id: name.toLocaleLowerCase('pt-BR').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-'),
  name,
});

const BRANDS = Object.fromEntries(
  ['Unilever', 'Colgate', 'Dove', 'Rexona', 'Seda', 'TRESemmé', 'Nivea', "L'Oréal", 'Bic', 'Cless', 'Davene', 'Palmolive', 'Johnson’s', 'Gillette', 'Risqué'].map(
    (name) => [name, brand(name)],
  ),
) as Record<string, Brand>;

type ProductSeed = readonly [string, string, string, string, string, number, boolean?, boolean?, boolean?];

const seeds: readonly ProductSeed[] = [
  ['001', 'Shampoo Seda Ceramidas 325 ml', 'Seda', 'cabelo', 'CX 12 UN', 89.88, true, true],
  ['002', 'Condicionador Seda Ceramidas 325 ml', 'Seda', 'cabelo', 'CX 12 UN', 92.28, false, true],
  ['003', 'Shampoo Hidratação Profunda 400 ml', 'TRESemmé', 'cabelo', 'CX 12 UN', 143.88, true],
  ['004', 'Condicionador Blindagem Antifrizz 400 ml', 'TRESemmé', 'cabelo', 'CX 12 UN', 149.88],
  ['005', 'Creme para Pentear Seda Boom Definição 300 ml', 'Seda', 'cabelo', 'CX 12 UN', 107.88, false, true],
  ['006', 'Tintura Imédia Excellence Castanho Natural', "L'Oréal", 'cabelo', 'CX 6 UN', 179.94, false, false, true],
  ['007', 'Creme Dental Colgate Total 12 90 g', 'Colgate', 'higiene-oral', 'CX 12 UN', 95.88, true, true],
  ['008', 'Creme Dental Colgate Máxima Proteção 90 g', 'Colgate', 'higiene-oral', 'CX 12 UN', 59.88],
  ['009', 'Escova Dental Colgate ZigZag Macia', 'Colgate', 'higiene-oral', 'CX 12 UN', 71.88],
  ['010', 'Enxaguante Bucal Colgate Plax 500 ml', 'Colgate', 'higiene-oral', 'CX 6 UN', 89.94, false, true],
  ['011', 'Absorvente Intimus Noturno com Abas 8 UN', 'Unilever', 'cuidado-intimo', 'FD 24 PT', 119.76, true],
  ['012', 'Absorvente Intimus Gel Tripla Proteção 16 UN', 'Unilever', 'cuidado-intimo', 'FD 12 PT', 107.88],
  ['013', 'Protetor Diário Intimus Respirável 40 UN', 'Unilever', 'cuidado-intimo', 'CX 12 PT', 155.88, false, true],
  ['014', 'Sabonete Líquido Dove Nutrição Profunda 250 ml', 'Dove', 'corpo-rosto', 'CX 6 UN', 77.94, true, true],
  ['015', 'Sabonete Dove Original 90 g', 'Dove', 'corpo-rosto', 'CX 48 UN', 143.52],
  ['016', 'Sabonete Palmolive Naturals 85 g', 'Palmolive', 'corpo-rosto', 'CX 48 UN', 119.52],
  ['017', 'Loção Hidratante Davene Corpo a Corpo 200 ml', 'Davene', 'corpo-rosto', 'CX 12 UN', 131.88, false, false, true],
  ['018', 'Água Micelar L’Oréal Paris 200 ml', "L'Oréal", 'corpo-rosto', 'CX 6 UN', 107.94],
  ['019', 'Desodorante Rexona Clinical Feminino 150 ml', 'Rexona', 'desodorantes', 'CX 12 UN', 179.88, true, true],
  ['020', 'Desodorante Rexona Antibacterial Masculino 150 ml', 'Rexona', 'desodorantes', 'CX 12 UN', 143.88],
  ['021', 'Desodorante Dove Original Aerosol 150 ml', 'Dove', 'desodorantes', 'CX 12 UN', 155.88],
  ['022', 'Desodorante Nivea Milk Sensation 150 ml', 'Nivea', 'desodorantes', 'CX 6 UN', 83.94, false, true],
  ['023', 'Body Splash Davene Rosas 200 ml', 'Davene', 'desodorantes', 'CX 6 UN', 89.94, false, false, true],
  ['024', 'Hidratante Nivea Milk 400 ml', 'Nivea', 'cuidados-pele', 'CX 6 UN', 137.94, true, true],
  ['025', 'Creme Nivea Lata 56 g', 'Nivea', 'cuidados-pele', 'CX 12 UN', 119.88],
  ['026', 'Loção Dove Nutrição Essencial 400 ml', 'Dove', 'cuidados-pele', 'CX 6 UN', 125.94],
  ['027', 'Protetor Solar L’Oréal Solar Expertise FPS 60', "L'Oréal", 'cuidados-pele', 'CX 6 UN', 203.94, false, true],
  ['028', 'Gel de Barbear Gillette Sensitive 198 g', 'Gillette', 'barbearia', 'CX 6 UN', 107.94, true],
  ['029', 'Aparelho Bic Comfort 3', 'Bic', 'barbearia', 'CX 12 PT', 95.88],
  ['030', 'Aparelho Gillette Prestobarba 3', 'Gillette', 'barbearia', 'CX 12 PT', 143.88, false, true],
  ['031', 'Creme Depilatório Nivea Pele Normal 100 ml', 'Nivea', 'barbearia', 'CX 6 UN', 101.94, false, false, true],
  ['032', 'Shampoo Johnson’s Baby 400 ml', 'Johnson’s', 'infantil', 'CX 6 UN', 119.94, true, true],
  ['033', 'Condicionador Johnson’s Baby 200 ml', 'Johnson’s', 'infantil', 'CX 6 UN', 83.94],
  ['034', 'Sabonete Johnson’s Baby Hora do Sono 80 g', 'Johnson’s', 'infantil', 'CX 24 UN', 95.76],
  ['035', 'Colônia Johnson’s Baby Lavanda 200 ml', 'Johnson’s', 'infantil', 'CX 6 UN', 137.94, false, true],
  ['036', 'Esmalte Risqué Renda 8 ml', 'Risqué', 'unhas', 'CX 6 UN', 29.94, true, true],
  ['037', 'Esmalte Risqué Gabriela 8 ml', 'Risqué', 'unhas', 'CX 6 UN', 29.94],
  ['038', 'Esmalte Risqué Diamond Gel Vermelho 9,5 ml', 'Risqué', 'unhas', 'CX 6 UN', 47.94, false, false, true],
  ['039', 'Removedor de Esmalte Cless 100 ml', 'Cless', 'unhas', 'CX 12 UN', 71.88],
  ['040', 'Spray Fixador Cless Charming Extra Forte 250 ml', 'Cless', 'cabelo', 'CX 6 UN', 101.94, true],
  ['041', 'Óleo Capilar Dove Bond Intense Repair 60 ml', 'Dove', 'cabelo', 'CX 6 UN', 125.94, false, true, true],
  ['042', 'Fio Dental Colgate Total 50 m', 'Colgate', 'higiene-oral', 'CX 12 UN', 83.88],
  ['043', 'Sabonete Facial Nivea Acne Control 150 ml', 'Nivea', 'cuidados-pele', 'CX 6 UN', 113.94, true],
  ['044', 'Desodorante Rexona Sem Perfume 150 ml', 'Rexona', 'desodorantes', 'CX 12 UN', 143.88, false, true],
  ['045', 'Aparelho Bic Soleil Sensitive 3 Lâminas', 'Bic', 'barbearia', 'CX 12 PT', 119.88, false, false, true],
] as const;

export const MOCK_PRODUCTS: readonly Product[] = seeds.map(
  ([id, name, brandName, categoryId, packageLabel, price, isOffer = false, isRecommended = false, isNew = false], index) => ({
    id,
    name,
    brand: BRANDS[brandName] ?? brand(brandName),
    categoryId,
    code: `DAG-${id.padStart(5, '0')}`,
    packageLabel: `Embalagem: ${packageLabel}`,
    packageUnit: packageLabel.slice(0, 2) as Product['packageUnit'],
    price,
    imageUrl: image(id),
    imageAlt: `${name} — imagem ilustrativa do produto`,
    isOffer,
    isRecommended,
    isNew,
    salesRank: index + 1,
  }),
);

const categoryNames: Readonly<Record<string, string>> = {
  cabelo: 'CABELO',
  'higiene-oral': 'HIGIENE ORAL',
  'cuidado-intimo': 'ABSORVENTES / CUIDADO ÍNTIMO',
  'corpo-rosto': 'CORPO E ROSTO',
  desodorantes: 'DESODORANTES / PERFUMARIA',
  'cuidados-pele': 'CUIDADOS COM A PELE',
  barbearia: 'BARBEARIA / DEPILAÇÃO',
  infantil: 'INFANTIL',
  unhas: 'UNHAS',
};

export const MOCK_CATEGORIES: readonly Category[] = Object.entries(categoryNames).map(([id, name]) => ({
  id,
  name,
  count: MOCK_PRODUCTS.filter((product) => product.categoryId === id).length,
}));

export const MOCK_BRANDS: readonly Brand[] = [...new Map(MOCK_PRODUCTS.map((product) => [product.brand.id, product.brand])).values()].sort(
  (a, b) => a.name.localeCompare(b.name, 'pt-BR'),
);
