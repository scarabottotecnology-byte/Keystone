// Fotos do Pexels (licença gratuita, uso comercial sem crédito obrigatório:
// https://www.pexels.com/license/). O número é o final do endereço da página da foto.
const FOTOS: Record<string, number> = {
  home: 8730124, // aperto de mãos em reunião
  servicos: 3183153, // equipe analisando gráficos
  "santo-andre": 17937671, // trabalhador na indústria
  blog: 6248987, // mãos apontando gráficos no notebook
  "mei-estourou-o-limite": 7857553, // pequena empresária
  "documentos-para-pedir-ao-contador-antigo": 7641842, // assinatura de documentos
  "certidao-positiva-o-que-fazer": 8730998, // empresário assinando
  "certificado-digital-vencendo": 6801643, // relatórios no notebook
  "como-saber-se-a-empresa-da-lucro": 33175651, // calculadora e demonstrativos
  "o-que-terceirizar-no-financeiro": 8296990, // cálculo financeiro
  "controladoria-pme-por-onde-comecar": 7693733, // reunião de equipe
  "modelo-financeiro-integrado-mfi": 3183171, // análise de dados em reunião
  "precificacao-e-margem-de-contribuicao": 6648402, // lojista no balcão
};

export function fotoUrl(name: string, width = 1600, height?: number) {
  const id = FOTOS[name] ?? FOTOS.servicos;
  const crop = height ? `&h=${height}&fit=crop` : "";
  return `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${width}${crop}`;
}
