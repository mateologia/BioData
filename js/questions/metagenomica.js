window.questionDatabase.metagenomica = [
  {
    q: "Na literatura científica, o termo 'metagenômica' possui duas definições complementares: uma focada no objeto (Handelsman et al., 1998) e outra no método (Chen & Pachter, 2005). Qual alternativa descreve corretamente essas duas definições?",
    visual: 'metagenomics_definitions',
    caption: 'Definição de metagenômica: o objeto (Handelsman) vs. o método (Chen & Pachter)',
    options: [
      "O objeto é a clonagem de rRNA 16S isolado; o método é o cultivo seletivo de bactérias fastidiosas em meios enriquecidos",
      "O objeto é o metagenoma (a soma dos genomas de uma comunidade tratada como um único genoma); o método é a aplicação de técnicas genômicas diretamente em amostras naturais, dispensando isolamento e cultivo",
      "O objeto é o conjunto de proteínas ativas da célula; o método é a eletroforese bidimensional seguida de espectrometria de massas",
      "O objeto é exclusivamente o DNA viral encapsidado; o método é a amplificação dirigida por primers universais"
    ],
    answer: 1,
    explanation: "Handelsman et al. (1998) definiram o objeto (o metagenoma como a soma coletiva dos genomas de uma comunidade), enquanto Chen & Pachter (2005) definiram o método (aplicação da genômica moderna diretamente no ambiente, sem isolamento ou cultivo)."
  },
  {
    q: "Sobre os dados quantitativos da diversidade microbiana global e o impacto da não-cultivabilidade ('culturômica'), assinale a alternativa correta:",
    visual: 'microbial_diversity',
    caption: 'Biomassa microbiana global e fração não cultivada por ambiente',
    options: [
      "Ambientes humanos são dominados por gêneros ainda não cultivados (cerca de 87%), enquanto solos e oceanos já possuem maioria cultivada",
      "Estima-se a existência de ~10³¹ partículas virais no planeta, representando a maior reserva de diversidade genética conhecida",
      "A biomassa vegetal terrestre supera em ordens de grandeza o carbono armazenado nas 4–6 × 10³⁰ células procarióticas da Terra",
      "Como os microrganismos ambientais possuem genomas de referência completos, o sequenciamento direto da amostra é dispensável"
    ],
    answer: 1,
    explanation: "Existem ~10³¹ partículas virais na Terra (maior reserva de diversidade genética) e 4–6 × 10³⁰ células procarióticas (contendo mais carbono que todas as plantas). Ambientes humanos são a exceção, sendo dominados por gêneros já cultivados (45–97%)."
  },
  {
    q: "Qual alternativa associa corretamente os marcos históricos da metagenômica aos seus respectivos autores e contribuições?",
    visual: 'timeline',
    caption: 'Linha do tempo da evolução conceitual da metagenômica',
    options: [
      "1977 Woese & Fox: cunharam o termo 'metagenoma'; 2004 Venter/Tyson: clonagem direta de rRNA ambiental",
      "1977 Woese & Fox: rRNA como relógio molecular; 1985–86 Pace: rRNA clonado direto do ambiente; 1998 Handelsman: termo 'metagenoma'; 2004 Venter/Tyson: shotgun ambiental",
      "1977 Woese & Fox: shotgun do Mar dos Sargaços; 1998 Handelsman: rRNA como relógio molecular; 2012: catálogos HMP e Tara Oceans",
      "1985–86 Pace: catálogos de corpo humano e oceanos; 1998 Handelsman: clonagem direta de rRNA; 2004 Venter/Tyson: termo 'metagenoma'"
    ],
    answer: 1,
    explanation: "Em 1977 Woese & Fox propuseram o rRNA como relógio molecular; em 1985–86 Pace clonou rRNA direto do ambiente sem cultivo; em 1998 Handelsman cunhou o termo 'metagenoma'; e em 2004 Venter e Tyson realizaram os primeiros estudos shotgun ambientais."
  },
  {
    q: "De acordo com a padronização de termos proposta por Marchesi & Ravel (2015) e Berg et al. (2020), qual é a diferença fundamental entre Microbiota e Microbioma?",
    visual: 'terminology',
    caption: 'Padronização conceitual: microbiota vs. microbioma',
    options: [
      "A microbiota refere-se apenas a bactérias e arqueias, enquanto o microbioma inclui exclusivamente vírus e fungos",
      "A microbiota é a soma de todo o DNA extraído da amostra, enquanto o microbioma é a fração de RNA mensageiro ativo",
      "A microbiota é o conjunto de microrganismos vivos de um ambiente, enquanto o microbioma engloba a microbiota mais seu 'teatro de atividade' (genes, elementos móveis, metabólitos e condições ambientais)",
      "Não há distinção conceitual; ambos os termos definem o sequenciamento de genes marcadores amplificados por PCR"
    ],
    answer: 2,
    explanation: "Microbiota diz respeito à composição taxonômica dos microrganismos vivos ('quem'), enquanto microbioma abrange a microbiota somada ao seu teatro de atividade: genomas, elementos móveis, metabólitos e condições ambientais."
  },
  {
    q: "Um pesquisador deseja responder à seguinte pergunta sobre uma amostra clínica: 'Quais vias metabólicas e microrganismos estão efetivamente ativos neste exato momento?'. Qual abordagem ômicas ele deve escolher?",
    visual: 'multiomics_questions',
    caption: 'Perguntas biológicas respondidas por cada abordagem ômicas',
    options: [
      "Metataxonomia (16S rRNA)",
      "Metagenômica shotgun (DNA)",
      "Metatranscritômica (RNA)",
      "Viroma enriquecido por filtração"
    ],
    answer: 2,
    explanation: "Enquanto o 16S responde 'quem está lá' e o shotgun responde 'quem está lá e o que pode fazer' (potencial genético), apenas a metatranscritômica (RNA) revela o que está sendo efetivamente expresso no momento."
  },
  {
    q: "Por que não existe uma abordagem de metabarcoding universal para vírus (equivalente ao 16S rRNA para bactérias e arqueias)?",
    visual: 'virome_concept',
    caption: 'Ausência de gene marcador universal em vírus',
    options: [
      "Porque o genoma viral é composto exclusivamente por RNA de fita simples, incompatível com sequenciadores Illumina",
      "Porque os vírus não possuem nenhum gene universal conservado em todas as linhagens virais, exigindo sequenciamento shotgun (viroma)",
      "Porque as partículas virais são retidas em filtros de 0,22 µm, impedindo sua extração física",
      "Porque a PCR de genes virais gera taxas de quimeras superiores a 99% em qualquer plataforma"
    ],
    answer: 1,
    explanation: "Como os vírus não compartilham nenhum gene universal conservado entre todas as famílias, não existe um '16S de vírus', tornando o viroma acessível apenas via enriquecimento de partículas e sequenciamento shotgun."
  },
  {
    q: "Sobre os genes marcadores utilizados em metabarcoding, assinale a alternativa que relaciona corretamente o marcador, seu alvo e um banco de referência adequado:",
    visual: 'marker_genes',
    caption: 'Regiões conservadas e variáveis do 16S rRNA e marcadores taxonômicos',
    options: [
      "16S rRNA (região V3-V4, ~460 pb) -> Bactérias e arqueias -> SILVA, RDP ou Greengenes2",
      "18S rRNA -> Exclusivamente fungos filamentosos -> UNITE",
      "ITS (espaçador do operon do rRNA) -> Bactérias e arqueias -> PR²",
      "16S rRNA (região V1-V9 completa) -> Vírus de DNA e protistas -> CARD"
    ],
    answer: 0,
    explanation: "O 16S rRNA (especialmente a região V3-V4 de ~460 pb) é usado para bactérias e arqueias (bancos SILVA, RDP, Greengenes2); o 18S rRNA cobre eucariotos (SILVA, PR²); e o ITS é usado para fungos (UNITE)."
  },
  {
    q: "Comparando as estratégias de Amplicon (16S/18S/ITS) e Metagenômica Shotgun, é correto afirmar que:",
    visual: 'amplicon_vs_shotgun',
    caption: 'Comparação técnica entre metabarcoding (amplicon) e shotgun',
    options: [
      "O sequenciamento de amplicons permite detectar diretamente genes de resistência a antimicrobianos e elementos móveis sem necessidade de inferência",
      "A metagenômica shotgun sofre severos vieses de anelamento de primers e de número de cópias do gene 16S",
      "O DNA do hospedeiro é irrelevante no sequenciamento de amplicon 16S (pois os primers bacterianos não o amplificam), mas pode dominar amostras de tecido/saliva no shotgun",
      "A resolução taxonômica do shotgun limita-se ao nível de filo, enquanto o amplicon 16S resolve rotineiramente até o nível de cepa"
    ],
    answer: 2,
    explanation: "No amplicon 16S, os primers bacterianos não amplificam DNA humano; já no shotgun sem alvo, o DNA do hospedeiro pode ultrapassar 90% das leituras em amostras de saliva, pele ou tecido, exigindo remoção bioinformática."
  },
  {
    q: "Qual plataforma Illumina e ordem de grandeza de leituras são mais indicadas para um projeto de metagenômica shotgun profundo de solo ou sedimento visando à montagem de MAGs (Metagenome-Assembled Genomes)?",
    visual: 'sequencing_platforms',
    caption: 'Capacidade das plataformas Illumina em projetos metagenômicos',
    options: [
      "iSeq 100, gerando cerca de 10⁴ leituras por amostra",
      "MiSeq, gerando até 4 milhões de leituras por corrida",
      "NovaSeq 6000 / NovaSeq X, gerando bilhões de leituras por lâmina",
      "Sanger automatizado, gerando 96 leituras longas por placa"
    ],
    answer: 2,
    explanation: "Enquanto iSeq/MiSeq (4–25 M leituras) atendem bem a amplicons, comunidades hipercomplexas como solo e sedimento exigem bilhões de leituras por lâmina (NovaSeq 6000 / NovaSeq X) para cobrir genomas raros e montar MAGs."
  },
  {
    q: "No preparo de amostras para estudo de viroma, qual é a finalidade do tratamento com nucleases após a filtração (0,22 µm) ou ultracentrifugação?",
    visual: 'virome_prep',
    caption: 'Fluxo de preparo de amostras para viroma vs. comunidade total',
    options: [
      "Fragmentar o DNA viral em pedaços de 250 pb para ligação dos adaptadores",
      "Degradar DNA e RNA livres (não encapsidados, provenientes do hospedeiro ou de bactérias lisadas), preservando apenas o material genético protegido dentro dos capsídeos virais",
      "Converter o RNA viral de fita simples em cDNA dupla fita",
      "Eliminar bactérias Gram-positivas e esporos fúngicos que passaram pelo filtro"
    ],
    answer: 1,
    explanation: "Após reter células por filtração (0,22 µm) ou ultracentrifugação, as nucleases digerem ácidos nucleicos livres (do hospedeiro ou bactérias lisadas) sem atingir o genoma viral protegido pelo capsídeo."
  },
  {
    q: "Sobre os cuidados experimentais no preparo de bibliotecas metagenômicas, assinale a alternativa INCORRETA:",
    visual: 'sample_prep_qc',
    caption: 'Controle de vieses de extração, controles negativos e mock communities',
    options: [
      "Protocolos de lise muito brandos sub-representam bactérias Gram-positivas, esporos e fungos devido à resistência de suas paredes celulares",
      "Controles negativos de extração e de biblioteca são essenciais em amostras de baixa biomassa para identificar o DNA contaminante presente nos próprios reagentes",
      "Comunidades artificiais (mock communities) com proporções conhecidas de microrganismos servem para validar experimentalmente os vieses do protocolo",
      "A amplificação aleatória (MDA) usada em viromas com pouco material elimina completamente qualquer viés de representação genômica"
    ],
    answer: 3,
    explanation: "A amplificação aleatória por deslocamento múltiplo (MDA) é necessária quando há pouquíssimo material viral, mas ela introduz vieses significativos de amplificação (não os elimina)."
  },
  {
    q: "Qual é o objetivo da etapa de alinhamento contra o genoma de referência do hospedeiro (ex.: GRCh38 com Bowtie2) durante o pré-processamento de metagenomas humanos?",
    visual: 'preprocessing_host',
    caption: 'Remoção de leituras do hospedeiro no pré-processamento shotgun',
    options: [
      "Retenção exclusiva das leituras mapeadas ao GRCh38 para estimar a expressão gênica do paciente",
      "Descarte das leituras que alinharam ao hospedeiro (mantendo as não mapeadas via Samtools), aumentando a sensibilidade para espécies raras e evitando falsos positivos em bancos microbianos",
      "Remoção de adaptadores de sequenciamento e correção de índices Phred baixos",
      "Agrupamento de leituras humanas em OTUs a 97% de identidade"
    ],
    answer: 1,
    explanation: "Após a trimagem (fastp/Trimmomatic), alinha-se contra o genoma do hospedeiro (ex.: Bowtie2 -> GRCh38) e mantêm-se apenas as leituras não mapeadas (Samtools) para evitar falsos positivos e aumentar a sensibilidade."
  },
  {
    q: "Qual alternativa associa corretamente as ferramentas de classificação taxonômica baseada em leituras aos seus respectivos princípios e limitações?",
    visual: 'taxonomic_classifiers',
    caption: 'Comparação entre Kraken 2, MetaPhlAn 4 e Kaiju',
    options: [
      "Kraken 2: traduz leituras e busca proteínas no NCBI nr; MetaPhlAn 4: k-mers exatos contra RefSeq; Kaiju: mapeia genes marcadores únicos de clado",
      "Kraken 2: k-mers exatos contra genomas completos (rápido, exige muita RAM); MetaPhlAn 4: genes marcadores únicos de clado (leve e acurado, ignora leituras fora dos marcadores); Kaiju: busca proteica traduzida (sensível a vírus/divergentes, menor resolução)",
      "Kraken 2: mapeia genes marcadores específicos de clado; MetaPhlAn 4: k-mers exatos contra RefSeq; Kaiju: monta grafos de de Bruijn para gerar MAGs",
      "Kraken 2: usa apenas bancos de 16S rRNA; MetaPhlAn 4: usa apenas bancos de ITS fúngico; Kaiju: usa apenas bancos de resistência antimicrobiana"
    ],
    answer: 1,
    explanation: "Kraken 2 usa k-mers exatos (RefSeq) e LCA; MetaPhlAn 4 mapeia contra ~27 mil genes marcadores específicos de clado; Kaiju traduz leituras em aminoácidos para buscar homologia proteica (ideal para vírus e táxons divergentes)."
  },
  {
    q: "No algoritmo do Kraken 2, o que acontece quando os k-mers de uma mesma leitura apontam simultaneamente para duas espécies diferentes pertencentes ao mesmo gênero?",
    visual: 'lca_algorithm',
    caption: 'Resolução de conflitos por Ancestral Comum Mais Baixo (LCA)',
    options: [
      "A leitura é descartada automaticamente como quimera",
      "A leitura é atribuída ao Ancestral Comum Mais Baixo (LCA) — neste caso, o nível de gênero — ganhando precisão à custa de resolução taxonômica",
      "A leitura é duplicada e contabilizada integralmente em ambas as espécies",
      "A leitura é enviada para montagem de novo no MEGAHIT"
    ],
    answer: 1,
    explanation: "Pelo critério do Ancestral Comum Mais Baixo (LCA), quando k-mers apontam para espécies distintas de um mesmo gênero, o classificador atribui a leitura ao gênero, garantindo precisão à custa de resolução."
  },
  {
    q: "Por que a montagem de novo de metagenomas (via grafos de de Bruijn) é substancialmente mais desafiadora do que a montagem de um genoma isolado?",
    visual: 'metagenome_assembly',
    caption: 'Desafios do grafo de de Bruijn em misturas complexas',
    options: [
      "Porque metagenomas não possuem sequências repetitivas nem elementos genéticos móveis",
      "Devido à cobertura desigual entre espécies (dominantes vs. raras), à presença de cepas próximas da mesma espécie (que geram bolhas e ramificações que quebram contigs) e à formação de quimeras por k-mers compartilhados",
      "Porque os sequenciadores geram leituras de tamanho infinito em amostras ambientais",
      "Porque o grafo de de Bruijn só funciona quando todas as espécies possuem exatamente o mesmo conteúdo GC"
    ],
    answer: 1,
    explanation: "A montagem metagenômica enfrenta cobertura heterogênea (sem corte único de k-mer), microdiversidade de cepas (bolhas no grafo que fragmentam contigs) e quimeras causadas por regiões conservadas ou elementos móveis compartilhados."
  },
  {
    q: "Sobre os montadores metagenômicos metaSPAdes e MEGAHIT, e a interpretação da métrica N50, assinale a alternativa correta:",
    visual: 'assemblers_n50',
    caption: 'Escolha de montadores (metaSPAdes vs. MEGAHIT) e limitações do N50',
    options: [
      "O MEGAHIT utiliza um grafo de de Bruijn sucinto com baixo consumo de memória, sendo ideal para metagenomas grandes e complexos (como solo e sedimento), enquanto o metaSPAdes prioriza qualidade em comunidades moderadas",
      "O metaSPAdes exige menos memória RAM que o MEGAHIT e é a única ferramenta capaz de montar amostras de solo em um único nó computacional",
      "O N50 mantém exatamente o mesmo significado biológico da montagem de isolados, pois o tamanho médio dos genomas em uma mistura é conhecido a priori",
      "Um N50 elevado em metagenômica garante que todas as espécies raras foram montadas em cromossomos circulares completos"
    ],
    answer: 0,
    explanation: "MEGAHIT usa grafo de de Bruijn sucinto com baixo uso de memória (ideal para solo/sedimento), enquanto metaSPAdes usa múltiplos k-mers para maior qualidade em comunidades moderadas. O N50 perde o sentido tradicional porque mistura genomas de tamanhos e coberturas distintos."
  },
  {
    q: "No processo de binning (agrupamento de contigs para reconstruir MAGs), quais são as duas principais assinaturas utilizadas pelas ferramentas para agrupar contigs de um mesmo genoma?",
    visual: 'binning_signatures',
    caption: 'Agrupamento de contigs por composição (GC/tetranucleotídeos) e cobertura',
    options: [
      "Tamanho do contig em pares de bases e posição no arquivo FASTQ",
      "Composição de sequência (conteúdo GC e frequência de tetranucleotídeos) e cobertura/co-abundância dos contigs entre múltiplas amostras",
      "Presença exclusiva de genes 16S rRNA e número de cópias de plasmídeos",
      "Taxa de mutação sinônima e ponto isoelétrico das proteínas preditas"
    ],
    answer: 1,
    explanation: "Contigs originados do mesmo genoma compartilham composição nucleotídica (conteúdo GC e frequência de tetranucleotídeos) e perfil de cobertura semelhante, covariando entre múltiplas amostras."
  },
  {
    q: "Qual é a estratégia adotada por ferramentas de refinamento de bins como DAS Tool e MetaWRAP?",
    visual: 'bin_refinement',
    caption: 'Refinamento de bins por consenso entre múltiplos algoritmos',
    options: [
      "Executar apenas o CONCOCT com parâmetros fixos e descartar qualquer contig menor que 50 kb",
      "Combinar os bins gerados por múltiplos algoritmos independentes (ex.: MetaBAT 2, MaxBin 2 e CONCOCT) por consenso, descartando contigs conflitantes para melhorar a qualidade dos MAGs",
      "Alinhar todos os contigs contra o genoma humano e excluir aqueles sem homologia",
      "Substituir os contigs montados por sequências sintéticas geradas por inteligência artificial"
    ],
    answer: 1,
    explanation: "Ferramentas de refinamento (DAS Tool, MetaWRAP) integram bins produzidos por diferentes algoritmos (CONCOCT, MaxBin 2, MetaBAT 2) por consenso e descartam contigs conflitantes."
  },
  {
    q: "Na etapa de anotação funcional de metagenomas, assinale a alternativa que relaciona corretamente a ferramenta ou banco de dados à sua função específica:",
    visual: 'functional_annotation',
    caption: 'Predição gênica e bancos funcionais (KEGG, eggNOG, Pfam, CARD)',
    options: [
      "Prodigal -> Predição de genes em leituras curtas; FragGeneScan -> Predição de genes em contigs longos",
      "DIAMOND -> Busca por homologia proteica cerca de 20.000x mais rápida que o BLASTX",
      "CARD -> Classificação de domínios proteicos conservados via perfis HMM, mesmo em genes novos",
      "Pfam -> Identificação exclusiva de genes de resistência a antimicrobianos (resistoma)"
    ],
    answer: 1,
    explanation: "DIAMOND acelera a busca por homologia em ~20.000x comparado ao BLASTX. Prodigal prediz genes em contigs (FragGeneScan em leituras); KEGG organiza ortólogos/vias; eggNOG usa COGs; Pfam identifica domínios via HMM; e CARD anota genes de resistência (resistoma)."
  },
  {
    q: "Sobre o pipeline MetaWRAP e o servidor MG-RAST, é correto afirmar que:",
    visual: 'metawrap_pipeline',
    caption: 'Arquitetura modular do pipeline MetaWRAP',
    options: [
      "O MetaWRAP é um pipeline modular que encadeia controle de qualidade, montagem, binning com três ferramentas, refinamento, reassembly, quantificação, taxonomia e anotação funcional, embora parâmetros críticos ainda dependam das escolhas do analista",
      "O MG-RAST é atualmente o pipeline de linha de comando mais moderno e ativamente mantido para montagem de MAGs em Nextflow",
      "O uso de pipelines integrados elimina a necessidade de compreender os parâmetros de trimagem, tamanho de k-mer ou cortes de qualidade de MAGs",
      "O módulo BLOBOLOGY do MetaWRAP serve exclusivamente para gerar curvas de rarefação de 16S rRNA"
    ],
    answer: 0,
    explanation: "MetaWRAP (assim como nf-core/mag) automatiza o fluxo modular, mas o analista continua responsável pelas escolhas críticas (trimagem, k-mer, cortes de qualidade). O MG-RAST é um servidor web pioneiro hoje sem suporte ativo."
  },
  {
    q: "Qual é a principal diferença metodológica e conceitual entre OTUs (Operational Taxonomic Units) e ASVs (Amplicon Sequence Variants)?",
    visual: 'otu_vs_asv',
    caption: 'Clusterização a 97% (OTU) vs. resolução de nucleotídeo único por modelo de erro (ASV)',
    options: [
      "OTUs agrupam sequências por um limiar arbitrário de similaridade (tipicamente 97%), perdendo variações abaixo desse corte e dependendo do conjunto de dados; ASVs usam modelos de erro do sequenciador para distinguir variantes biológicas reais com resolução de 1 nucleotídeo e são reutilizáveis entre estudos",
      "OTUs possuem resolução de 1 nucleotídeo e são geradas pelo DADA2, enquanto ASVs usam clusterização a 97% no mothur",
      "ASVs são aplicadas exclusivamente a dados de metagenômica shotgun, enquanto OTUs são exclusivas de metatranscritômica",
      "OTUs identificam cepas virais, enquanto ASVs identificam apenas eucariotos multicelulares"
    ],
    answer: 0,
    explanation: "OTUs (mothur, UPARSE, QIIME 1) agrupam leituras a 97% de similaridade, perdendo microvariações; ASVs (DADA2, Deblur, UNOISE no QIIME 2) modelam erros de sequenciamento para resolver variantes exatas com diferença de 1 nucleotídeo."
  },
  {
    q: "Considere uma comunidade microbiana hipotética composta por exatamente 25% de células de cada uma das espécies A, B, C e D. As espécies A, B, C e D possuem, respectivamente, 1, 2, 4 e 8 cópias do gene 16S rRNA por genoma (ou tamanhos de genoma de 1, 2, 4 e 8 Mb no shotgun). Qual será a proporção aproximada de leituras obtidas para a espécie D?",
    visual: 'copy_number_bias',
    caption: 'Viés de número de cópias do 16S rRNA e tamanho de genoma',
    options: [
      "25%, pois o sequenciador conta diretamente o número de células intactas",
      "7%, pois genomas maiores ou com mais cópias são sub-representados na biblioteca",
      "53% (8 de um total de 15 cópias/Mb), demonstrando que o sequenciamento conta cópias de sequência e não células",
      "100%, pois a espécie D inibe a amplificação das demais"
    ],
    answer: 2,
    explanation: "Nenhuma estratégia conta células, mas sim cópias de sequência. Somando 1 + 2 + 4 + 8 = 15 unidades, a espécie D (com 8 cópias/Mb) gera 8/15 ≈ 53% das leituras, mesmo representando apenas 25% das células reais."
  },
  {
    q: "Em relação à ferramenta PICRUSt / PICRUSt2, que infere potencial funcional a partir de dados de 16S rRNA, quando seu uso NÃO é recomendado?",
    visual: 'picrust_workflow',
    caption: 'Predição funcional via reconstrução de estado ancestral (PICRUSt)',
    options: [
      "Em amostras de microbiota intestinal humana bem representadas nos bancos de referência, para gerar hipóteses exploratórias",
      "Quando a comunidade possui táxons filogeneticamente distantes de qualquer genoma sequenciado (índice NSTI alto) ou quando o objetivo é estudar genes de resistência e elementos móveis que variam entre cepas",
      "Quando se deseja obter uma tabela predita de ortólogos KEGG (KO) por amostra a partir de ASVs",
      "Quando o orçamento do projeto não permite realizar sequenciamento shotgun profundo"
    ],
    answer: 1,
    explanation: "O PICRUSt funciona bem em comunidades com genomas próximos nos bancos (ex.: intestino humano), mas falha quando há táxons distantes (índice NSTI alto) e não captura genes acessórios/móveis ou de resistência que variam entre cepas."
  },
  {
    q: "Sobre as escalas de diversidade ecológica (alfa, beta e gama) aplicadas à metagenômica, assinale a alternativa correta:",
    visual: 'alpha_beta_gamma',
    caption: 'Escalas ecológicas de diversidade: alfa, beta e gama',
    options: [
      "A diversidade alfa mede o quão diferentes são duas amostras entre si por meio de matrizes de distância",
      "A diversidade beta quantifica o número total de espécies em uma única amostra isolada",
      "A diversidade gama representa a diversidade total (riqueza) do conjunto de todas as amostras ou de uma região estudada",
      "As três diversidades são numericamente idênticas sempre que se utiliza o índice de Shannon"
    ],
    answer: 2,
    explanation: "Na ecologia de comunidades, alfa é a diversidade dentro de uma amostra; beta mede a diferença/dissimilaridade entre amostras; e gama representa a diversidade total do conjunto de amostras ou região."
  },
  {
    q: "Em um estudo comparando a microbiota fecal de controles (Ctrl) e pacientes com Doença de Parkinson (PD), observou-se redução estatisticamente significativa nos índices Riqueza observada e Chao1 no grupo PD, mas nenhuma diferença nos índices Shannon e Simpson. Qual é a interpretação biológica correta desse resultado?",
    visual: 'alpha_indices_pd',
    caption: 'Comparação de índices de diversidade alfa (Ctrl vs. Doença de Parkinson)',
    options: [
      "Houve colapso total das espécies dominantes da microbiota intestinal nos pacientes com Parkinson",
      "A perda de diversidade nos pacientes com Parkinson ocorreu principalmente nos táxons raros (aos quais Riqueza e Chao1 são mais sensíveis), mantendo-se preservada a estrutura das espécies dominantes (equitabilidade/dominância)",
      "Os índices Shannon e Simpson foram calculados sem rarefação, invalidando apenas os resultados de Chao1",
      "A profundidade de sequenciamento foi maior no grupo PD, reduzindo artificialmente a riqueza observada"
    ],
    answer: 1,
    explanation: "Riqueza observada e Chao1 (que corrige por singletons e doubletons) são muito sensíveis a táxons raros, enquanto Shannon e Simpson pesam a equitabilidade e dominância. A queda apenas nos dois primeiros indica perda seletiva de táxons raros."
  },
  {
    q: "Analisando curvas de rarefação, se a Amostra A atinge um platô claro com 20.000 leituras enquanto a Amostra B mantém uma inclinação fortemente ascendente até 60.000 leituras, o que se pode concluir?",
    visual: 'rarefaction_curves',
    caption: 'Curvas de rarefação e saturação da profundidade de sequenciamento',
    options: [
      "A Amostra A possui maior riqueza real de espécies do que a Amostra B em qualquer profundidade",
      "A profundidade de sequenciamento capturou a maior parte da riqueza da Amostra A, mas foi insuficiente para saturar a diversidade da Amostra B; comparar a riqueza bruta de ambas sem rarefação/ajuste é metodologicamente inválido",
      "A Amostra B sofreu contaminação por DNA humano, o que impede a curva de atingir o platô",
      "Ambas as amostras devem ser descartadas, pois curvas de rarefação válidas nunca atingem um platô"
    ],
    answer: 1,
    explanation: "O platô na Amostra A indica saturação da riqueza capturada, enquanto a curva ascendente da Amostra B mostra que mais leituras revelariam novos tipos. Riquezas de amostras com profundidades distintas exigem rarefação/normalização antes da comparação."
  },
  {
    q: "Sobre as métricas de diversidade beta, ordenação (PCoA) e testes de hipóteses (PERMANOVA), assinale a alternativa correta:",
    visual: 'beta_pcoa_permanova',
    caption: 'Métricas de distância beta, ordenação PCoA e teste PERMANOVA',
    options: [
      "A distância de Jaccard considera as abundâncias relativas e a distância filogenética entre os táxons",
      "A distância UniFrac (ponderada ou não ponderada) incorpora a árvore filogenética da comunidade para avaliar se as diferenças envolvem linhagens evolutivamente distantes",
      "Uma PERMANOVA significativa garante exclusivamente que os centroides dos grupos são distintos, sendo totalmente imune a diferenças na dispersão interna dos grupos (PERMDISP)",
      "A PCoA assume obrigatoriamente distribuição normal multivariada dos dados brutos de contagem"
    ],
    answer: 1,
    explanation: "Jaccard usa presença/ausência; Bray-Curtis usa abundâncias relativas; e UniFrac incorpora a árvore filogenética. A PERMANOVA testa centroides por permutação sem assumir normalidade, mas pode ser confundida por diferenças de dispersão (PERMDISP)."
  },
  {
    q: "Por que testar diretamente proporções brutas (abundâncias relativas) em análises de abundância diferencial gera falsos positivos, e qual abordagem estatística corrige esse problema?",
    visual: 'compositional_data',
    caption: 'Natureza composicional dos dados metagenômicos e análise diferencial',
    options: [
      "Porque dados de sequenciamento são composicionais (somam 100% por restrição do sequenciador): se um táxon aumenta em abundância absoluta, os demais parecem diminuir relativamente; usa-se transformação de razão logarítmica centrada (CLR) ou modelos como o ANCOM-BC",
      "Porque as proporções brutas não possuem zeros; usa-se o teste t de Student sem correção para múltiplos testes",
      "Porque o efeito de lote (batch effect) nunca afeta proporções relativas, apenas contagens brutas",
      "Porque táxons raros apresentam valores de log2FC extremamente estáveis e confiáveis quando analisados por proporção simples"
    ],
    answer: 0,
    explanation: "Como os dados são composicionais (fechados em 100%), o aumento real de um táxon provoca queda aparente dos demais. Métodos baseados em razões logarítmicas (CLR) ou modelos como ANCOM-BC, associados à correção de Benjamini-Hochberg, corrigem esse viés."
  },
  {
    q: "No estudo histórico da identificação do SARS-CoV-2 em dezembro de 2019 (Wu et al. e Zhou et al., 2020), por que a metagenômica/metatranscritômica shotgun sem alvo foi decisiva?",
    visual: 'sarscov2_case',
    caption: 'Descoberta do SARS-CoV-2 por sequenciamento sem alvo',
    options: [
      "Porque já existiam primers específicos de RT-PCR validados para o SARS-CoV-2 antes do surto em Wuhan",
      "Porque o patógeno era desconhecido e não havia cultivo prévio nem gene marcador universal; a montagem de novo a partir do lavado broncoalveolar recuperou o genoma completo (~30 kb), permitindo identificar o receptor ACE2 e desenhar os primers diagnósticos mundiais",
      "Porque o isolamento viral em cultura celular levou apenas 2 horas, dispensando o sequenciamento",
      "Porque o uso de amplicons 16S rRNA amplificou diretamente a proteína Spike do coronavírus"
    ],
    answer: 1,
    explanation: "Sem cultivo e sem primers prévios, o sequenciamento de RNA total sem alvo do lavado broncoalveolar montou de novo o genoma de ~30 kb (89,1% idêntico a coronavírus de morcego), possibilitando identificar o receptor ACE2 e criar os testes de RT-PCR."
  },
  {
    q: "Sobre os achados da expedição Tara Oceans (Sunagawa et al., 2015) e os estudos de microbiota intestinal na resposta à imunoterapia oncológica (anti-PD-1 / anti-CTLA-4), assinale a alternativa correta:",
    visual: 'case_studies_tara_immunotherapy',
    caption: 'Aplicações em escala global (Tara Oceans) e clínica (imunoterapia)',
    options: [
      "Na expedição Tara Oceans, a geografia e a concentração de nutrientes explicaram a composição planctônica muito melhor do que a temperatura da água",
      "O catálogo de >40 milhões de genes não redundantes da Tara Oceans mostrou que não há qualquer sobreposição funcional entre o microbioma oceânico e o intestino humano",
      "Na imunoterapia contra o câncer, a microbiota intestinal modula tanto a eficácia antitumoral quanto os eventos adversos imunorrelacionados (irAEs), exigindo experimentos como transplante de microbiota fecal para comprovar causalidade além da associação",
      "Os estudos de imunoterapia demonstraram que apenas a lista taxonômica (quem está lá) importa, sendo irrelevantes os metabólitos produzidos pelas bactérias"
    ],
    answer: 2,
    explanation: "Na imunoterapia (bloqueio de checkpoint), a microbiota modula resposta e toxicidade (irAEs), exigindo transplante fecal em camundongos/pacientes para testar causalidade e função metabólica. Na Tara Oceans, a temperatura foi o principal driver e revelou-se um núcleo funcional compartilhado entre oceano e intestino."
  }
];
