window.questionDatabase.projetoGenomaHumanoEtica = [
  {
    q: "Sobre o Projeto Genoma Humano (PGH), seu cronograma, metas e legado institucional, assinale a alternativa correta:",
    visual: 'hgp_overview',
    caption: 'Marcos, métricas e legado institucional do Projeto Genoma Humano (1990–2003)',
    options: [
      "Lançado em 1990 e concluído em abril de 2003 (dois anos antes do previsto), custou cerca de US$ 2,7 bilhões aos EUA, entregou >95% da eucromatina com erro <1/100 mil e destinou 3–5% do orçamento ao programa ELSI",
      "Foi financiado exclusivamente por empresas privadas norte-americanas e manteve todas as sequências sob sigilo comercial por 20 anos",
      "Sequenciou o genoma humano antes de qualquer organismo-modelo bacteriano ou eucariótico",
      "Atingiu 100% de cobertura absoluta de todos os centrômeros e do cromossomo Y já na versão de 2003"
    ],
    answer: 0,
    explanation: "O PGH (outubro de 1990 a abril de 2003) teve contribuição de US$ 2,7 bi dos EUA, sequenciou genomas-modelo prévios (H. influenzae, levedura, C. elegans, drosófila), instituiu os Princípios das Bermudas (dados abertos em 24 h) e criou o programa ELSI (3–5% do orçamento para ética)."
  },
  {
    q: "Na corrida de 2001 entre o Consórcio Público (IHGSC, liderado por Francis Collins) e a empresa privada Celera Genomics (liderada por Craig Venter), qual foi a diferença fundamental entre as estratégias de sequenciamento e políticas de dados?",
    visual: 'ihgsc_vs_celera',
    caption: 'Comparação entre o Consórcio Público (IHGSC) e a Celera Genomics em 2001',
    options: [
      "O IHGSC usou shotgun de genoma inteiro sem mapa físico; a Celera usou exclusivamente sequenciamento Nanopore ultralongo",
      "O IHGSC utilizou shotgun hierárquico (mapa físico de BACs seguido de sequenciamento clone a clone) com liberação diária e sem patentes; a Celera utilizou shotgun de genoma inteiro (WGS) com montagem computacional, acesso por assinatura e meta de patentear genes",
      "Ambos os grupos utilizaram exatamente a mesma estratégia de clones BAC e depositaram os dados no GenBank a cada 24 horas",
      "A Celera publicou a versão final acabada em 2003 enquanto o Consórcio Público abandonou o projeto em 2001"
    ],
    answer: 1,
    explanation: "O Consórcio Público empregou shotgun hierárquico (~30 mil BACs ordenados em mapa físico) com dados públicos imediatos; a Celera aplicou WGS computacional (incorporando também os dados públicos) sob modelo comercial por assinatura e patentes."
  },
  {
    q: "Como funcionava a estratégia de 'shotgun hierárquico' empregada pelo Consórcio Público (IHGSC) para superar a limitação das leituras curtas de Sanger na época do PGH?",
    visual: 'hierarchical_shotgun',
    caption: 'Fluxo do shotgun hierárquico: biblioteca de BACs, mapa físico, Phred e Phrap',
    options: [
      "Amplificava todo o genoma humano em um único tubo por PCR multiplex sem clonagem bacteriana",
      "Fragmentava o DNA genômico em pedaços de 100–200 kb clonados em cromossomos artificiais bacterianos (BACs), ordenava os clones via mapa físico e sequenciava cada BAC por shotgun Sanger, montando com Phred e Phrap",
      "Isolava apenas o RNA mensageiro cerebral e convertia em cDNA antes de montar os cromossomos",
      "Alinhava leituras de 50 pb diretamente contra o genoma do chimpanzé já concluído em 1995"
    ],
    answer: 1,
    explanation: "Sem leituras longas para resolver repetições globais, dividiu-se o genoma em ~30 mil clones BAC (100–200 kb) previamente mapeados; cada BAC foi fragmentado e sequenciado por Sanger (8–10x), avaliado pelo Phred e montado pelo Phrap."
  },
  {
    q: "Quais foram as principais surpresas científicas reveladas pela análise do rascunho do genoma humano em 2001 em contraste com as expectativas de 1990?",
    visual: 'human_genome_composition_2001',
    caption: 'Composição do genoma humano (~3.200 Mb) e revisão das estimativas de 1990',
    options: [
      "Confirmou-se que o genoma humano possui mais de 100 mil genes codificadores de proteínas e quase nenhum DNA repetitivo",
      "Encontraram-se apenas ~20 mil genes codificadores de proteínas (em vez dos ~100 mil esperados), ~45% de elementos transponíveis (~8% de ERVs), e descobriu-se que a referência veio de poucos doadores anônimos (~70% de um único indivíduo)",
      "Descobriu-se que 95% do genoma humano é composto por éxons codificantes e que todas as variantes de doenças estão dentro de proteínas",
      "Verificou-se que os elementos LINEs e SINEs somam menos de 1 Mb no genoma humano"
    ],
    answer: 1,
    explanation: "Em vez de ~100 mil genes, o genoma humano revelou ~20 mil genes codificadores (~48 Mb), abundância de repetições intercaladas (LINEs 640 Mb, SINEs 420 Mb, LTRs 250 Mb) e revelou-se um mosaico derivado majoritariamente (~70%) de um único doador."
  },
  {
    q: "Sobre o consórcio Telomere-to-Telomere (T2T-CHM13, 2022–2023), que preencheu os ~8% restantes deixados pela referência de 2003, assinale a alternativa correta:",
    visual: 't2t_chm13',
    caption: 'Fechamento das lacunas genômicas pelo consórcio T2T (2022–2023)',
    options: [
      "Utilizou leituras longas (PacBio HiFi e Nanopore ultralongas) para montar 3,055 Gb sem lacunas (incluindo centrômeros e braços curtos acrocêntricos) e o cromossomo Y completo (62,46 Mb) em 2023; usou uma mola hidatiforme (CHM13), gerando uma referência haploide de origem europeia",
      "Foi montado exclusivamente com leituras curtas de 35 pb sem uso de tecnologias de leitura longa",
      "Utilizou células diploides altamente heterozigóticas de 500 indivíduos africanos para gerar o genoma CHM13",
      "Não adicionou nenhuma sequência nova nem predições de genes em relação à montagem GRCh38"
    ],
    answer: 0,
    explanation: "Graças a PacBio HiFi e Nanopore ultralongas, o T2T adicionou ~200 Mb novas e fechou centrômeros e o cromossomo Y (62,46 Mb). A escolha técnica da linhagem CHM13 (mola hidatiforme com dois genomas paternos idênticos) facilitou a montagem, mas resulta em uma referência haploide europeia."
  },
  {
    q: "Por que a publicação do primeiro Pangenoma Humano de Referência (Liao et al., 2023, baseado em 47 genomas diploides fásicos de diversas ancestralidades) representa um avanço tanto técnico quanto ético?",
    visual: 'human_pangenome_2023',
    caption: 'Pangenoma humano em grafo: redução do viés de referência e representatividade',
    options: [
      "Porque substitui o grafo genômico por uma única sequência linear proveniente de um doador europeu anônimo",
      "Porque adiciona +119 Mb de sequência polimórfica e 1.115 duplicações gênicas ausentes no GRCh38, reduz em 34% os erros em variantes pequenas, dobra (+104%) a detecção de variantes estruturais e combate o viés de referência que exclui ancestralidades não europeias",
      "Porque elimina completamente a necessidade de sequenciar pacientes com doenças raras",
      "Porque reduz o custo de sequenciamento de um genoma humano para zero"
    ],
    answer: 1,
    explanation: "Mapear indivíduos contra uma referência única de outra ancestralidade perde variantes (viés de referência). O grafo do pangenoma humano incorpora 47 genomas diploides diversos, melhorando a detecção de variantes e tornando a definição de 'genoma normal' mais representativa."
  },
  {
    q: "Analisando a curva histórica do custo de sequenciamento de um genoma humano (NHGRI), o que ocorreu a partir de 2008 em relação à Lei de Moore, e qual deslocamento ético isso provocou?",
    visual: 'sequencing_cost_curve',
    caption: 'Queda do custo por genoma humano (2001–2021) vs. Lei de Moore',
    options: [
      "O custo permaneceu estagnado em US$ 100 milhões até 2020 devido ao monopólio da eletroforese capilar",
      "A partir de 2008 (com o sequenciamento de nova geração), o custo caiu muito mais rápido que a Lei de Moore, baixando de US$ 2,7 bi para menos de US$ 1.000 — deslocando a questão de 'conseguimos sequenciar?' para 'devemos? para quem? com que consequência?'",
      "A Lei de Moore previu corretamente a queda de preço, mantendo o exame genômico mais caro que qualquer cirurgia cardíaca",
      "O barateamento eliminou todos os dilemas éticos sobre privacidade, acesso e discriminação genética"
    ],
    answer: 1,
    explanation: "Com a introdução do NGS em 2008, a queda de custo superou drasticamente a Lei de Moore, tornando o sequenciamento acessível na rotina clínica e deslocando o foco do desafio técnico para as decisões éticas e sociais."
  },
  {
    q: "Comparando os grandes projetos populacionais em escala de centenas de milhares de genomas (1000 Genomas, UK Biobank, All of Us, Genomics England e DNA do Brasil), assinale a alternativa correta:",
    visual: 'national_genome_projects',
    caption: 'Escala, financiamento e modelos de acesso dos grandes projetos genômicos',
    options: [
      "Todos os projetos possuem exatamente o mesmo modelo de acesso aberto com download livre irrestrito para qualquer pessoa na internet",
      "O All of Us (EUA, 2024) destaca-se por incluir 77% de participantes de comunidades sub-representadas (>275 milhões de variantes novas); o UK Biobank (~500 mil genomas) teve 9 meses de acesso exclusivo às 4 farmacêuticas cofinanciadoras; e o Genomics England opera em ambiente seguro sem download",
      "O projeto 1000 Genomas sequenciou 1 milhão de pacientes exclusivamente britânicos com acesso restrito a seguradoras",
      "O projeto DNA do Brasil (2025) não encontrou nenhuma variante inédita em relação aos bancos europeus"
    ],
    answer: 1,
    explanation: "Quem financia, quem acessa e quem está representado são decisões políticas e éticas de desenho: 1000 Genomas é totalmente público; UK Biobank deu exclusividade temporária às farmacêuticas financiadoras; All of Us priorizou sub-representados; Genomics England e DNA do Brasil adotam acesso controlado."
  },
  {
    q: "Sobre o projeto 'DNA do Brasil' (Nunes et al., 2025) e os desafios da genômica na população brasileira, assinale a alternativa correta:",
    visual: 'dna_do_brasil_2025',
    caption: 'Miscigenação brasileira, variantes inéditas e limitações dos escores poligênicos',
    options: [
      "O sequenciamento de 2.723 brasileiros revelou >8 milhões de variantes inéditas e 36.637 potencialmente deletérias correlacionadas com a ancestralidade; escores de risco poligênico treinados em europeus funcionam pior no Brasil, e variantes raras lá podem ser comuns aqui (e vice-versa), gerando risco de erro clínico",
      "A população brasileira é geneticamente homogênea e idêntica às populações do norte da Europa",
      "O Brasil já possui uma lei federal específica exclusiva para dados genéticos que supera todas as lacunas da LGPD",
      "O estudo já concluiu o sequenciamento completo e representativo de todos os povos indígenas brasileiros"
    ],
    answer: 0,
    explanation: "A miscigenação brasileira (pico nos sécs. XVIII–XIX) gerou um mosaico único de haplótipos com >8 milhões de variantes inéditas. Isso reduz a acurácia de escores poligênicos europeus, exige cuidado na classificação clínica de variantes e demanda atenção ética para não estigmatizar ancestralidades."
  },
  {
    q: "Diversas aplicações genômicas já fazem parte da rotina clínica ou estão em fase piloto. Assinale a alternativa que associa corretamente a aplicação clínica ao seu respectivo dilema ético central:",
    visual: 'clinical_genomics_dilemmas',
    caption: 'Aplicações clínicas da genômica e suas questões éticas específicas',
    options: [
      "NIPT (cfDNA fetal no sangue materno) -> Rastreio de aneuploidias -> Achados incidentais sobre a própria mãe (ex.: tumores ocultos) e seleção de fetos",
      "Exoma/genoma clínico -> Diagnóstico de doenças raras -> Ausência total de achados incidentais ou dilemas sobre o direito de não saber",
      "Rastreio genômico em recém-nascidos -> Consentimento informado assinado diretamente pelo próprio recém-nascido",
      "Terapias gênicas (ex.: Casgevy) -> Custo irrelevante de centavos por dose, garantindo acesso imediato global"
    ],
    answer: 0,
    explanation: "Cada aplicação traz dilemas próprios: exoma clínico envolve achados incidentais e direito de não saber; NIPT pode revelar alterações maternas e induzir seleção fetal; rastreio neonatal envolve consentimento por procuração sobre o futuro da criança; e terapias gênicas esbarram em custos altíssimos."
  },
  {
    q: "Quais são os quatro princípios clássicos da bioética principialista (Beauchamp & Childress) utilizados como método para analisar conflitos na genômica?",
    visual: 'bioethics_four_principles',
    caption: 'Os quatro pilares da bioética: autonomia, beneficência, não maleficência e justiça',
    options: [
      "Sigilo absoluto, lucro comercial, patenteamento universal e seleção embrionária",
      "Autonomia (decidir sobre si com informação), Beneficência (agir para o bem do afetado), Não maleficência (não causar dano, inclusive futuro) e Justiça (distribuir riscos e benefícios com equidade)",
      "Determinismo genético, eugenia privada, anonimização irreversível e exclusividade de mercado",
      "Parcimônia, neutralidade, ortologia e sintenia"
    ],
    answer: 1,
    explanation: "A bioética não é uma simples lista de proibições, mas um método baseado em Autonomia, Beneficência, Não maleficência e Justiça para deliberar quando valores legítimos entram em conflito."
  },
  {
    q: "Sobre o caso histórico de Henrietta Lacks e as células HeLa (1951–2023), qual conflito ético e genômico tornou-se emblemático em 2013?",
    visual: 'henrietta_lacks_hela',
    caption: 'Células HeLa: ausência de consentimento, compartilhamento de benefícios e privacidade familiar',
    options: [
      "A linhagem HeLa nunca foi utilizada em pesquisas médicas relevantes devido à sua baixa taxa de divisão celular",
      "Em 2013, o genoma das células HeLa foi publicado sem consultar a família Lacks; como o genoma da linhagem revela informações genéticas dos descendentes vivos, o NIH criou um comitê com participação da família para controlar o acesso",
      "A família Lacks recebeu royalties automáticos sobre todas as patentes de vacinas desde 1951",
      "A Suprema Corte dos EUA proibiu o uso de células HeLa em qualquer laboratório público ou privado em 2013"
    ],
    answer: 1,
    explanation: "Retiradas sem consentimento em 1951 (prática comum então), as células HeLa geraram >75 mil estudos e lucros bilionários sem retorno à família. Em 2013, a publicação do genoma HeLa expôs a privacidade genética dos descendentes, levando à criação de um comitê de acesso com a família e posterior acordo judicial com a Thermo Fisher (2023)."
  },
  {
    q: "No caso da tribo Havasupai contra a Arizona State University (1990–2010), por que a coleta de sangue gerou um processo judicial histórico e o banimento da universidade da reserva?",
    visual: 'havasupai_case',
    caption: 'Caso Havasupai: limites do consentimento amplo e dano coletivo',
    options: [
      "Porque as amostras foram destruídas antes de qualquer análise sobre diabetes",
      "Porque os membros doaram sangue acreditando que seria usado apenas para estudar diabetes, mas o termo amplo ('distúrbios comportamentais/médicos') foi usado para publicar estudos não autorizados sobre esquizofrenia, consanguinidade e origem migratória que contradiziam a narrativa cultural da tribo",
      "Porque os pesquisadores venderam as amostras para a empresa 23andMe por US$ 305 milhões",
      "Porque a tribo exigiu o patenteamento exclusivo do gene BRCA1"
    ],
    answer: 1,
    explanation: "O caso Havasupai demonstrou que 'fazer boa ciência' não basta sem consentimento específico e respeito ao dano coletivo (estigma de endogamia/esquizofrenia e afronta à narrativa de origem), impulsionando os conceitos de consentimento comunitário e soberania de dados indígenas."
  },
  {
    q: "Qual foi o episódio envolvendo os povos indígenas Karitiana e Suruí (Rondônia) denunciado nos anos 2000, e quais marcos regulatórios brasileiros surgiram posteriormente?",
    visual: 'karitiana_surui_case',
    caption: 'Caso Karitiana e Suruí: comercialização de linhagens celulares e soberania genética',
    options: [
      "Pesquisadores estrangeiros sequenciaram o genoma do café em Rondônia sem autorização do IBAMA",
      "Amostras de sangue coletadas nos anos 1970 e 1990 (sob promessa de remédios e sem entendimento real sobre DNA) foram depositadas no Coriell Institute (EUA), que vendia linhagens celulares online por ~US$ 85 sem conhecimento das comunidades nem repartição de benefícios",
      "A Funai autorizou a venda das amostras na bolsa de valores de Nova York para financiar hospitais locais",
      "O caso ocorreu após a aprovação da LGPD em 2018 e foi resolvido com a exclusão imediata de todos os artigos publicados"
    ],
    answer: 1,
    explanation: "As linhagens celulares de Karitiana e Suruí foram comercializadas pelo Coriell Institute (EUA) e usadas em centenas de artigos sem consentimento informado real ou repartição de benefícios, motivando ação da Funai/PF e legislações posteriores como a Resolução CNS 304/2000 e a Lei 13.123/2015 (Patrimônio Genético)."
  },
  {
    q: "Na disputa judicial entre a Association for Molecular Pathology e a Myriad Genetics (1998–2013) sobre os genes BRCA1 e BRCA2, qual foi a decisão unânime da Suprema Corte dos EUA e sua consequência prática?",
    visual: 'myriad_brca_patents',
    caption: 'Patentes de genes humanos: DNA genômico natural vs. cDNA sintético',
    options: [
      "A Suprema Corte manteve o monopólio da Myriad por 50 anos, proibindo qualquer laboratório público de sequenciar BRCA1",
      "A Suprema Corte decidiu que segmentos de DNA genômico natural isolado são produtos da natureza e não são patenteáveis (embora o cDNA sintético seja); após o fim do monopólio, a testagem de mulheres nos EUA saltou de 34 para 488 por 100 mil",
      "A Suprema Corte decidiu que nem DNA natural nem cDNA sintético nem equipamentos laboratoriais podem ser patenteados",
      "A decisão levou à falência imediata de toda a indústria farmacêutica e paralisou a pesquisa oncológica"
    ],
    answer: 1,
    explanation: "Em 2013, a Suprema Corte dos EUA distinguiu descoberta de invenção: DNA natural isolado não é patenteável, apenas cDNA criado em laboratório. O fim do monopólio derrubou preços, permitiu segunda opinião e multiplicou em mais de 14 vezes o acesso ao teste (no Brasil, a Lei 9.279/1996 já proibia patentear material genético natural)."
  },
  {
    q: "O vazamento de dados (2023) e o pedido de falência da empresa de testes genéticos diretos ao consumidor 23andMe (2025) expuseram quais vulnerabilidades éticas e legais?",
    visual: '23andme_breach_bankruptcy',
    caption: 'Privacidade genômica, exposição de parentes e dados genéticos como ativo de falência',
    options: [
      "Apenas os usuários que autorizaram expressamente tiveram seus dados expostos, sem qualquer impacto sobre familiares",
      "Dados genéticos de milhões de clientes (incluindo listas segmentadas por ascendência asquenaze e chinesa) vazaram e foram vendidos na dark web; na falência, o banco genético foi leiloado como ativo comercial (comprado por US$ 305 M), expondo também parentes que nunca consentiram",
      "A lei federal norte-americana HIPAA protege integralmente todos os clientes de empresas comerciais de testes de ancestralidade contra venda de dados",
      "A empresa destruiu todos os arquivos genéticos antes de iniciar o processo de falência em 2025"
    ],
    answer: 1,
    explanation: "O caso 23andMe revelou três riscos graves: (1) dados genéticos tratados como ativo comercial transferível na falência; (2) exposição involuntária de parentes biológicos; e (3) risco de discriminação étnica/genética em países sem lei específica abrangente (nos EUA, a HIPAA não cobre empresas de consumo; no Brasil, a LGPD exige consentimento específico para dado sensível)."
  },
  {
    q: "Sobre as primeiras terapias gênicas baseadas em edição genética — como o Casgevy (CRISPR para anemia falciforme, 2023) e a edição personalizada de bases no bebê KJ (2025) — qual é o principal dilema bioético?",
    visual: 'gene_therapy_justice',
    caption: 'Justiça distributiva e precificação de terapias CRISPR e edições personalizadas (N=1)',
    options: [
      "As terapias demonstraram eficácia clínica nula em todos os pacientes tratados até hoje",
      "Justiça distributiva e sustentabilidade econômica: o Casgevy cura crises de dor em 29 de 30 pacientes, mas custa US$ 2,2 milhões enquanto a maioria dos ~20 milhões de portadores vive na África ou depende de sistemas públicos; já terapias sob medida (N=1) desafiam os modelos tradicionais de regulação e precificação",
      "A anemia falciforme afeta exclusivamente bilionários europeus, não havendo demanda em sistemas públicos como o SUS",
      "O tratamento com Casgevy consiste em um comprimido simples tomado em casa sem necessidade de internação ou quimioterapia"
    ],
    answer: 1,
    explanation: "Apesar da eficácia transformadora (Casgevy a US$ 2,2 mi, Lyfgenia a US$ 3,1 mi, além de quimioterapia e internação; e o editor de bases personalizado para deficiência de CPS1 em 2025), há um abismo de justiça distributiva entre o preço da tecnologia e as populações afetadas."
  },
  {
    q: "Em 2025, startups como Nucleus Genomics, Orchid e Herasight passaram a comercializar o ranqueamento de embriões em fertilização in vitro (FIV) por escores poligênicos de doenças, altura e até QI (por até US$ 50 mil). Qual é a crítica científica e ética consensual de sociedades como ACMG e ESHG?",
    visual: 'embryo_polygenic_selection',
    caption: 'Seleção embrionária por escores poligênicos (PGT-P): limitações científicas e eugenia privada',
    options: [
      "As sociedades médicas recomendam o ranqueamento de QI em todos os embriões por ter precisão determinística de 100%",
      "A ciência mostra que a previsão poligênica para traços complexos é fraca (treinada em europeus e com baixo poder discriminatório entre irmãos do mesmo casal), não há validação clínica e a prática abre portas para uma 'eugenia privada' e desigualdade social",
      "O ranqueamento poligênico de altura e QI já é obrigatório pelo sistema público de saúde do Reino Unido",
      "Escores poligênicos funcionam exatamente com a mesma certeza diagnóstica que testes para doenças monogênicas graves (PGT-M)"
    ],
    answer: 1,
    explanation: "Diferente do diagnóstico pré-implantacional para doenças monogênicas graves (PGT-M, amplamente aceito), o ranqueamento poligênico (PGT-P) para traços como QI tem baixíssima validade preditiva entre irmãos (que compartilham 50% do DNA) e configura seleção eugênica guiada pelo mercado."
  },
  {
    q: "No caso do UK Biobank (~500 mil genomas sequenciados com cofinanciamento de quatro farmacêuticas e posterior controvérsia sobre acesso por seguradoras em 2023), quais questões sobre governança e discriminação genética vieram à tona?",
    visual: 'uk_biobank_insurers',
    caption: 'Governança de biobancos, desvio de finalidade e leis contra discriminação genética',
    options: [
      "A lei norte-americana GINA (2008) e a legislação brasileira proíbem expressamente o uso de dados genéticos por seguradoras de vida e previdência privada",
      "Levantou-se o debate sobre desvio de finalidade (voluntários doaram 'para pesquisa em saúde'), fragilidade da anonimização (reidentificação via genealogia genética) e lacunas legais contra discriminação em seguros de vida (não cobertos pela GINA nos EUA e sem lei específica no Brasil)",
      "O UK Biobank jamais recebeu recursos privados e proíbe qualquer pesquisador de fora do Reino Unido de acessar a nuvem",
      "Dados genômicos desidentificados são matematicamente impossíveis de serem reidentificados por qualquer técnica"
    ],
    answer: 1,
    explanation: "O caso UK Biobank expôs a tensão entre financiamento privado e finalidade pública, a fragilidade da anonimização genômica e o vácuo legal para seguros de vida: a lei GINA (EUA) cobre apenas empregadores e planos de saúde, e o Brasil ainda carece de lei específica contra discriminação genética."
  },
  {
    q: "O que estabeleciam os 'Princípios das Bermudas' (1996), adotados durante o Projeto Genoma Humano?",
    visual: 'bermuda_principles',
    caption: 'Princípios das Bermudas (1996): o genoma humano como patrimônio público',
    options: [
      "Que todas as sequências geradas deveriam ser mantidas em segredo até o depósito de patentes comerciais",
      "Que todas as sequências genômicas humanas montadas acima de 1–2 kb deveriam ser liberadas publicamente na internet em até 24 horas, impedindo o patenteamento de sequências brutas e consolidando o genoma como bem público",
      "Que apenas pesquisadores norte-americanos poderiam acessar os dados do GenBank mediante pagamento de royalties",
      "Que o sequenciamento humano deveria ser interrompido por 20 anos até o desenvolvimento da tecnologia Nanopore"
    ],
    answer: 1,
    explanation: "Os Princípios das Bermudas (1996) revolucionaram a biologia ao exigir liberação pública diária (em 24 horas) dos dados de sequenciamento, garantindo acesso livre mundial e criando a cultura de dados abertos da genômica e metagenômica."
  },
  {
    q: "Por que a anonimização tradicional (remoção de nome, endereço e documentos) é considerada frágil e insuficiente para proteger a privacidade de amostras em bancos genômicos?",
    visual: 'genomic_reidentification',
    caption: 'Reidentificação de genomas anonimizados por genealogia genética e fenótipos',
    options: [
      "Porque todos os seres humanos possuem sequências de DNA 100% idênticas entre si",
      "Porque a própria sequência de DNA é um identificador biométrico único e hereditário: cruzando variantes com bancos públicos de genealogia genética e metadados básicos, é possível reidentificar o doador e seus parentes biológicos",
      "Porque os arquivos FASTQ contêm obrigatoriamente o número do CPF do paciente no cabeçalho",
      "Porque apenas o DNA mitocondrial varia entre indivíduos não aparentados"
    ],
    answer: 1,
    explanation: "Como cada genoma é único e compartilhado parcialmente com familiares, técnicas de genealogia genética conseguem cruzar perfis 'anônimos' com árvores genealógicas públicas e identificar indivíduos e parentes, tornando a anonimização absoluta ilusória."
  },
  {
    q: "No contexto da genética clínica e do rastreio genômico (exoma clínico ou sequenciamento neonatal), o que significam 'achados incidentais' (ou secundários) e o 'direito de não saber'?",
    visual: 'incidental_findings_right_not_to_know',
    caption: 'Dilemas clínicos: achados incidentais e autonomia do paciente',
    options: [
      "Achados incidentais são erros de sequenciamento causados por reagentes contaminados; o direito de não saber obriga o médico a divulgar todos os resultados à seguradora",
      "Achados incidentais são variantes patogênicas identificadas em genes não relacionados ao motivo original do exame (ex.: predisposição a câncer hereditário); o direito de não saber protege a autonomia do paciente (ou da criança no futuro) de escolher não receber informações preditivas indesejadas",
      "O direito de não saber aplica-se exclusivamente a testes de paternidade forense",
      "Achados incidentais ocorrem apenas quando o paciente se recusa a assinar o termo de consentimento"
    ],
    answer: 1,
    explanation: "Ao sequenciar um exoma ou genoma completo, podem surgir variantes acionáveis ou incuráveis não buscadas inicialmente. Respeitar a autonomia exige definir previamente no consentimento o que o paciente deseja ou não saber (dilema ainda mais complexo em recém-nascidos)."
  },
  {
    q: "Qual é a situação legal atual no Brasil em relação à proteção de dados genéticos e ao patenteamento de sequências naturais?",
    visual: 'brazil_genomic_legislation',
    caption: 'Marco legal brasileiro: LGPD (2018), Lei de Patentes (1996) e Patrimônio Genético (2015)',
    options: [
      "O Brasil permite o patenteamento irrestrito de genes humanos isolados e não reconhece dados genéticos como sensíveis",
      "A Lei de Propriedade Industrial (Lei 9.279/1996) proíbe patentear material genético natural; a Lei 13.123/2015 regula o patrimônio genético e repartição de benefícios; e a LGPD (Lei 13.709/2018) classifica o dado genético como dado pessoal sensível, embora ainda falte lei específica contra discriminação genética",
      "A LGPD isenta empresas privadas de testes diretos ao consumidor de obterem consentimento específico para dados genéticos",
      "O Brasil proibiu legalmente qualquer projeto de sequenciamento populacional como o DNA do Brasil"
    ],
    answer: 1,
    explanation: "No Brasil, genes naturais não são patenteáveis (Lei 9.279/1996), pesquisas com povos indígenas seguem a Res. CNS 304/2000 e Lei 13.123/2015, e a LGPD protege dados genéticos como sensíveis — mas ainda falta legislação específica detalhada sobre discriminação genética (como em seguros)."
  },
  {
    q: "Por que os Escores de Risco Poligênico (PRS — Polygenic Risk Scores) treinados majoritariamente em coortes de ancestralidade europeia apresentam perda acentuada de acurácia quando aplicados a populações miscigenadas como a brasileira?",
    visual: 'prs_portability_bias',
    caption: 'Viés de portabilidade dos Escores de Risco Poligênico entre populações',
    options: [
      "Porque brasileiros não possuem variantes genéticas associadas a doenças complexas",
      "Porque as frequências alélicas, os padrões de desequilíbrio de ligação (blocos de haplótipos) e o ambiente diferem entre populações; variantes marcadoras identificadas em europeus podem não estar ligadas às variantes causais em haplótipos africanos ou indígenas",
      "Porque os sequenciadores utilizados no Brasil possuem taxa de erro 100 vezes maior que os da Europa",
      "Porque doenças complexas em populações miscigenadas são causadas exclusivamente por mutações mitocondriais"
    ],
    answer: 1,
    explanation: "Como mais de 80% dos estudos GWAS históricos foram feitos em europeus, os pesos dos escores poligênicos refletem o desequilíbrio de ligação e as frequências alélicas europeias, perdendo poder preditivo em populações miscigenadas e ampliando disparidades clínicas."
  },
  {
    q: "Em termos de infraestrutura e computação, qual foi o impacto duradouro da linha de produção industrial do Projeto Genoma Humano (como no Whitehead Institute) para as áreas vistas nas aulas anteriores?",
    visual: 'hgp_industrial_legacy',
    caption: 'Legado tecnológico e computacional do PGH para a genômica moderna',
    options: [
      "Criou a escala Phred de qualidade por base (ainda usada nos arquivos FASTQ), estruturou grandes centros de sequenciamento e consolidou repositórios públicos como o GenBank",
      "Provou que o armazenamento digital de sequências em bancos públicos é inviável",
      "Eliminou a necessidade de bioinformática na análise de genomas eucarióticos",
      "Restringiu o sequenciamento de DNA exclusivamente a laboratórios governamentais dos Estados Unidos"
    ],
    answer: 0,
    explanation: "O PGH transformou a biologia em ciência de dados em escala industrial, gerando ferramentas fundacionais (como a qualidade Phred usada até hoje no FASTQ), centros que sequenciaram o camundongo, chimpanzé e 1000 Genomas, e a cultura de depósitos abertos."
  },
  {
    q: "Se sequenciássemos hoje um genoma humano utilizando leituras longas modernas (PacBio HiFi / Nanopore) e montadores atuais, qual etapa trabalhosa do fluxograma original do IHGSC (2001) deixaria de ser necessária?",
    visual: 'wgs_vs_bac_hierarchical',
    caption: 'Substituição do mapeamento físico de BACs pela montagem direta com leituras longas',
    options: [
      "A extração de DNA genômico da amostra biológica",
      "A construção prévia de bibliotecas de clones BAC em bactérias e o mapeamento físico clone a clone antes do sequenciamento",
      "A avaliação da qualidade das bases e a verificação de completude da montagem",
      "A análise ética e o consentimento informado do doador"
    ],
    answer: 1,
    explanation: "No PGH, o mapa físico de ~30 mil BACs era indispensável porque as leituras Sanger curtas (~500–800 pb) não atravessavam repetições longas. Leituras longas (15–100+ kb) resolvem essas repetições diretamente na montagem de genoma inteiro (como no T2T)."
  },
  {
    q: "No caso da edição genética personalizada realizada em 2025 no bebê KJ (portador de deficiência grave de CPS1 com 50% de mortalidade), qual novo desafio regulatório e bioético esse avanço inaugura?",
    visual: 'n_of_1_gene_editing',
    caption: 'Terapias gênicas sob medida (N=1): desafios regulatórios, científicos e de equidade',
    options: [
      "A proibição definitiva de qualquer uso de editores de bases em doenças metabólicas raras",
      "Como testar segurança, regular e precificar um medicamento biológico desenhado sob medida em poucos meses para um único paciente (N=1), e como garantir equidade para que essa tecnologia não fique restrita a poucos centros de elite",
      "A substituição completa de todos os antibióticos hospitalares por editores de bases personalizados",
      "A comprovação de que mutações monogênicas graves não precisam de diagnóstico genômico prévio"
    ],
    answer: 1,
    explanation: "O tratamento do bebê KJ mostrou que é possível desenvolver e infundir um editor de bases personalizado em meses para uma mutação única, mas desafia as agências regulatórias (que exigem ensaios clínicos com centenas de pacientes) e os sistemas de saúde quanto ao custo e acesso."
  },
  {
    q: "Por que a questão genética transcende o indivíduo e afeta diretamente terceiros não consultados — um fenômeno evidente nos casos Henrietta Lacks, 23andMe e rastreio clínico?",
    visual: 'familial_shared_genome',
    caption: 'Natureza compartilhada e hereditária do genoma: implicações para familiares',
    options: [
      "Porque o DNA de uma pessoa é transmitido horizontalmente pelo ar para vizinhos e colegas de trabalho",
      "Porque compartilhamos 50% do nosso genoma com pais, filhos e irmãos: quando um indivíduo publica seu genoma, sofre vazamento ou descobre uma variante hereditária grave, revela automaticamente probabilidades genéticas de parentes que nunca consentiram",
      "Porque empresas de testes genéticos são obrigadas por lei a sequenciar todos os vizinhos do cliente",
      "Porque apenas gêmeos monozigóticos compartilham alelos em comum"
    ],
    answer: 1,
    explanation: "Diferente de um exame de glicemia ou raio-X, o genoma é um dado intrinsecamente familiar e geracional; decisões individuais de compartilhamento ou achados clínicos impactam diretamente a privacidade e a saúde de parentes biológicos."
  },
  {
    q: "Comparando o conceito de 'consentimento amplo' (broad consent) com o 'consentimento específico' e o 'consentimento comunitário', qual lição emergiu dos casos Havasupai e Karitiana/Suruí?",
    visual: 'informed_consent_models',
    caption: 'Evolução dos modelos de consentimento na pesquisa genômica',
    options: [
      "Um termo genérico assinado uma única vez autoriza perpetuamente qualquer uso comercial ou pesquisa culturalmente sensível sem nova consulta",
      "O consentimento deve ser verdadeiramente informado (compreensível na língua e cultura dos participantes), específico quanto às finalidades (evitando desvios de escopo) e, em populações indígenas ou tradicionais, exige deliberação e consentimento comunitário",
      "Pesquisadores estão dispensados de obter consentimento quando as amostras são enviadas para repositórios internacionais",
      "O consentimento comunitário aplica-se apenas a estudos com bactérias ambientais de solo"
    ],
    answer: 1,
    explanation: "Os casos Havasupai e Karitiana/Suruí demonstraram que termos vagos ou obtidos sem compreensão real violam a autonomia e podem gerar danos coletivos, exigindo transparência de finalidade, governança contínua e consentimento comunitário."
  },
  {
    q: "Integrando toda a trajetória das Aulas I a X — da estrutura molecular do DNA à genômica clínica e populacional — qual conclusão sintetiza a relação entre ciência genômica e bioética?",
    visual: 'genomics_ethics_synthesis',
    caption: 'Síntese da Aula X: capacidade técnica, representatividade e responsabilidade social',
    options: [
      "A ciência genômica deve operar isolada de qualquer regulação ética ou social para acelerar descobertas comerciais",
      "À medida que ler e editar genomas tornou-se rápido e barato, as decisões mais críticas deixaram de ser apenas técnicas e passaram a ser éticas, políticas e sociais: garantir representatividade nos bancos (como no Pangenoma e DNA do Brasil), proteger a privacidade e assegurar justiça no acesso às terapias",
      "Com o fechamento do genoma T2T em 2022, todas as questões científicas e éticas da genômica humana foram definitivamente encerradas",
      "A bioética serve apenas para impedir o avanço das terapias gênicas e dos diagnósticos de doenças raras"
    ],
    answer: 1,
    explanation: "Desde a criação do programa ELSI no PGH até os desafios atuais de pangenomas, biobancos, edição CRISPR e seleção embrionária, o domínio técnico exige governança ética para evitar vieses de ancestralidade, discriminação e desigualdade de acesso."
  }
];
