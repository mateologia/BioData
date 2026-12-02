window.questionDatabase.genomicaComparativa = [
  {
    q: "Qual é o objetivo central e o princípio fundamental da genômica comparativa?",
    visual: 'comparative_genomics_overview',
    caption: 'Princípio da genômica comparativa: conservação funcional vs. divergência específica',
    options: [
      "Sequenciar exclusivamente regiões codificantes de uma única espécie modelo para eliminar a necessidade de alinhamentos",
      "Comparar sequências completas de genomas para identificar o que é conservado (genes essenciais e elementos reguladores) e o que é específico de cada linhagem, partindo do princípio de que quanto mais próximo o ancestral comum, mais parecidos são os genomas",
      "Substituir todas as análises filogenéticas por contagens absolutas de pares de bases sem considerar parentesco evolutivo",
      "Demonstrar que todas as diferenças entre dois genomas relacionados resultam de adaptação positiva recente"
    ],
    answer: 1,
    explanation: "A genômica comparativa compara genomas inteiros sob o princípio de que a diferença é informação: regiões conservadas por milhões de anos revelam genes essenciais e sinais reguladores, enquanto diferenças apontam especificidades de linhagem, patogenicidade ou estilo de vida."
  },
  {
    q: "De acordo com a hipótese do limite da deriva (drift-barrier hypothesis) aplicada às taxas de mutação entre grandes grupos biológicos, qual é a relação observada entre tamanho populacional efetivo (Ne) e taxa de mutação por sítio por geração (u)?",
    visual: 'drift_barrier_taxa',
    caption: 'Relação negativa entre tamanho populacional efetivo (Ne) e taxa de mutação (u)',
    options: [
      "Eucariotos multicelulares (Ne baixo) possuem taxas de mutação por sítio menores que eubactérias (Ne alto)",
      "Existe uma correlação negativa: eubactérias (Ne ~10⁸) apresentam taxas de mutação por sítio muito menores (~10⁻¹⁰) do que eucariotos multicelulares (Ne ~10⁴–10⁵, taxas ~10⁻⁸), pois a seleção para fidelidade replicativa é mais eficaz quando Ne é grande",
      "A taxa de mutação por sítio é estritamente idêntica (~10⁻⁸) em bactérias, eucariotos unicelulares e mamíferos",
      "O tamanho do genoma em megabases (Mb) é o único fator que reduz a taxa de mutação por sítio em mamíferos"
    ],
    answer: 1,
    explanation: "Pela hipótese do limite da deriva, a seleção reduz a taxa de mutação até onde a deriva genética permite. Como eubactérias têm Ne muito elevado, a seleção purificadora mantém polimerases de altíssima fidelidade (u menor), enquanto eucariotos multicelulares (Ne menor) acumulam taxas por sítio mais altas."
  },
  {
    q: "Ao planejar um estudo de genômica comparativa a partir da linhagem humana, qual espécie deve ser escolhida para cada objetivo específico de acordo com a distância evolutiva?",
    visual: 'evolutionary_distances_human',
    caption: 'Distâncias evolutivas em relação ao humano e o que cada comparação revela',
    options: [
      "Chimpanzé (~6,5 Ma) para identificar elementos reguladores conservados, pois o DNA neutro já divergiu completamente entre ambos",
      "Camundongo (~87 Ma) para encontrar elementos funcionais/reguladores conservados (pois o DNA neutro já divergiu), e chimpanzé (~6,5 Ma) para detectar diferenças recentes específicas da linhagem humana",
      "Levedura (~1.100 Ma) para mapear inserções recentes de elementos Alu exclusivos de primatas",
      "Peixe-zebra (~430 Ma) para catalogar polimorfismos populacionais humanos (SNPs) com frequência de 1%"
    ],
    answer: 1,
    explanation: "Entre humano e chimpanzé (~6,5 Ma), quase tudo ainda se alinha (inclusive DNA neutro), revelando diferenças específicas da nossa linhagem. Já em distância intermediária como camundongo (~87 Ma), o DNA neutro divergiu e o que permanece conservado destaca elementos funcionais e reguladores."
  },
  {
    q: "Na comparação gênica entre espécies, qual é a distinção fundamental entre genes ortólogos, parálogos e homólogos, e como a ortologia é inferida na prática?",
    visual: 'orthologs_paralogs',
    caption: 'Relações de homologia: ortólogos (especiação) vs. parálogos (duplicação)',
    options: [
      "Ortólogos surgem por duplicação dentro de um mesmo genoma; parálogos surgem por eventos de especiação",
      "Ortólogos são o mesmo gene em espécies diferentes originado por especiação (costumam manter função conservada); parálogos surgem por duplicação gênica (podem sofrer sub/neofuncionalização); ambos são homólogos, inferidos na prática reconciliando árvores de genes com árvores de espécies (ex.: OrthoFinder)",
      "Homólogos são genes sem ancestral comum que adquiriram a mesma função por convergência evolutiva",
      "O método de 'melhor hit recíproco' (reciprocal best hit) nunca falha, dispensando a reconstrução filogenética de árvores gênicas"
    ],
    answer: 1,
    explanation: "Homólogos compartilham ancestral comum e dividem-se em ortólogos (separados por especiação, ex.: human-α e mouse-α) e parálogos (separados por duplicação, ex.: human-α e human-β). Ferramentas como OrthoFinder comparam árvores de genes à árvore de espécies para distinguir ortologia com precisão."
  },
  {
    q: "A genômica comparativa opera em três níveis principais de resolução. Assinale a alternativa que associa corretamente o nível de resolução, a unidade comparada e um evento típico detectado:",
    visual: 'comparison_resolutions',
    caption: 'Níveis de resolução comparativa: genoma, gene e nucleotídeo',
    options: [
      "Resolução de nucleotídeo -> Blocos de Mb -> Fusão cromossômica do cromossomo 2 humano",
      "Resolução de genoma -> Blocos de Mb e ordem dos genes -> Inversões, translocações e fusões de cromossomos (ex.: sintenia humano-camundongo)",
      "Resolução de gene -> Sítios únicos alinhados -> Substituições sinônimas e SNPs entre dois indivíduos",
      "Resolução de genoma -> Presença/ausência de um único par de bases -> Divergência de 1,06% entre humano e chimpanzé"
    ],
    answer: 1,
    explanation: "Quanto maior a resolução, menor o fragmento comparado: nível de genoma (blocos de Mb) detecta inversões, translocações e fusões; nível de gene detecta expansões de famílias, perdas e ilhas genômicas; nível de nucleotídeo detecta SNPs e indels curtos."
  },
  {
    q: "Em um gráfico de comparação genômica do tipo dot plot (como na comparação entre cromossomos de Xanthomonas), o que representam respectivamente uma linha diagonal contínua, um segmento em antidiagonal e uma interrupção abrupta no alinhamento?",
    visual: 'synteny_dotplot',
    caption: 'Interpretação de dot plots genômicos: colinearidade, inversões e ilhas genômicas',
    options: [
      "Diagonal: ilha genômica exclusiva; Antidiagonal: colinearidade perfeita; Interrupção: fusão telomérica",
      "Diagonal: colinearidade (sintenia conservada na mesma orientação); Antidiagonal: inversão de segmento cromossômico; Interrupção/deslocamento: translocação ou ilha específica de um dos genomas",
      "Diagonal: ausência total de homologia; Antidiagonal: duplicação em tandem; Interrupção: erro de sequenciamento Sanger",
      "Todos os padrões em um dot plot indicam exclusivamente mutações pontuais sinônimas"
    ],
    answer: 1,
    explanation: "No dot plot, a diagonal indica colinearidade (ordem e orientação conservadas), uma linha perpendicular (antidiagonal) indica inversão de um bloco e quebras ou deslocamentos revelam translocações ou inserções de ilhas exclusivas de uma linhagem."
  },
  {
    q: "De acordo com o projeto Zoonomia (2023), que alinhou 240 genomas de mamíferos para medir restrição evolutiva por modelos filogenéticos (phastCons, phyloP), qual foi a principal descoberta sobre o genoma humano?",
    visual: 'zoonomia_constraint',
    caption: 'Fração do genoma humano sob restrição evolutiva em 240 mamíferos (Zoonomia)',
    options: [
      "Apenas 1,5% do genoma humano apresenta qualquer sinal de conservação evolutiva entre mamíferos",
      "Cerca de 10,7% do genoma humano (~101 milhões de bases) está sob restrição evolutiva incomum, e 80% dessas bases conservadas localizam-se fora de éxons codificantes (incluindo elementos ultraconservados reguladores)",
      "Todos os elementos ultraconservados (>100 Ma quase idênticos) codificam enzimas metabólicas ribossomais",
      "Metade do genoma humano (~50%) é composta por éxons codificantes de proteínas"
    ],
    answer: 1,
    explanation: "Enquanto éxons codificantes representam apenas ~1,5% do genoma humano, o Zoonomia mostrou que ~10,7% está sob restrição evolutiva em 240 mamíferos — sendo 80% fora de éxons, demonstrando que conservação comparativa revela elementos reguladores críticos."
  },
  {
    q: "Na análise comparativa de repertórios gênicos bacterianos, como se definem 'genoma central' (core), 'genes acessórios' e 'pangenoma aberto'?",
    visual: 'pangenome_curves',
    caption: 'Curvas de pangenoma e genoma central (core) em bactérias',
    options: [
      "Genoma central: genes exclusivos de uma única cepa patogênica; Genes acessórios: genes presentes em 100% dos isolados",
      "Genoma central (core): genes compartilhados por todos os isolados da espécie (replicação, transcrição, metabolismo básico); Genes acessórios: presentes em parte dos isolados (ilhas, profagos, plasmídeos); Pangenoma aberto: união de todos que continua crescendo a cada novo genoma sequenciado",
      "Pangenoma fechado: ocorre quando cada novo genoma sequenciado adiciona milhares de genes inéditos sem estabilizar",
      "Genes acessórios são sempre herdados verticalmente desde o ancestral comum mais antigo sem transferência horizontal"
    ],
    answer: 1,
    explanation: "O genoma central (core) estabiliza-se com o aumento de isolados sequenciados e reúne funções essenciais, enquanto o pangenoma (core + acessórios como ilhas, profagos e plasmídeos) permanece 'aberto' quando cada novo isolado continua trazendo genes novos."
  },
  {
    q: "A comparação dos genes de vitelogenina (proteína da gema do ovo) entre galinha, ornitorrinco (monotremado) e humanos revela que a galinha tem 3 genes funcionais, o ornitorrinco tem 1 funcional e 2 pseudogenes, e o humano tem apenas 3 pseudogenes. Qual é a explicação evolutiva mais parcimoniosa?",
    visual: 'vitellogenin_loss',
    caption: 'Pseudogenização progressiva dos genes de vitelogenina na evolução dos mamíferos',
    options: [
      "O ornitorrinco adquiriu o gene de vitelogenina por transferência horizontal recente a partir de aves",
      "Os três genes de vitelogenina já estavam presentes no ancestral comum dos amniotas e foram progressivamente inativados (pseudogenizados) em mamíferos após o surgimento das caseínas do leite (~200–310 Ma)",
      "Os humanos nunca tiveram ancestrais ovíparos e criaram os três pseudogenes de novo a partir de íntrons",
      "A presença de pseudogenes de vitelogenina em humanos comprova seleção positiva intensa para produção de gema"
    ],
    answer: 1,
    explanation: "Por parcimônia filogenética (já que aves e monotremados possuem o gene), os três genes estavam no ancestral comum dos amniotas e foram perdidos/pseudogenizados progressivamente em marsupiais e eutérios à medida que a lactação (caseínas) substituiu a nutrição pela gema."
  },
  {
    q: "Sobre a comparação genômica entre humanos e camundongos (Waterston et al., 2002), separados há ~75–90 milhões de anos, assinale a alternativa correta:",
    visual: 'human_mouse_comparison',
    caption: 'Comparação humano vs. camundongo: ortologia, sintenia e expansão de famílias',
    options: [
      "Menos de 10% dos genes de camundongo possuem algum homólogo no genoma humano",
      "Cerca de 99% dos genes de camundongo têm homólogo humano (~80% ortólogos 1:1), ~40% do genoma ainda se alinha e o genoma humano cabe em ~340 blocos sintênicos no camundongo, que apresenta famílias expandidas em olfato, imunidade, reprodução e desintoxicação",
      "Humanos e camundongos possuem exatamente o mesmo número de cromossomos sem qualquer rearranjo sintênico desde o ancestral comum",
      "A taxa de substituição nucleotídica na linhagem humana é duas vezes maior que na linhagem do camundongo"
    ],
    answer: 1,
    explanation: "Apesar de ~75–90 Ma de divergência e taxa de substituição ~2× maior no camundongo, ~99% dos genes têm homólogos (~80% ortólogos 1:1) e a ordem local é preservada em ~340 blocos sintênicos, fundamentando o uso de modelos knockout."
  },
  {
    q: "Humanos possuem 3 opsinas de cones (visão tricromática), enquanto camundongos possuem apenas 2. Como a genômica comparativa determina se houve ganho em primatas ou perda em roedores?",
    visual: 'opsins_parsimony',
    caption: 'Polarização de eventos de ganho e perda gênica usando grupos externos',
    options: [
      "Comparando exclusivamente o genoma humano e o de camundongo, pois duas espécies bastam para saber a direção da mudança",
      "Polarizando com grupos externos: como primatas do Velho Mundo (chimpanzé, gorila) têm a terceira opsina e mamíferos não primatas não têm, a hipótese mais parcimoniosa é um ganho por duplicação no ancestral dos primatas do Velho Mundo",
      "Medindo apenas o tamanho do cromossomo X sem verificar a presença do gene em outros mamíferos",
      "Assumindo que todo gene ausente em roedores foi obrigatoriamente perdido por deleção"
    ],
    answer: 1,
    explanation: "Presença/ausência entre duas espécies nunca define direção evolutiva. Ao incluir grupos externos (outros primatas e mamíferos não primatas) e aplicar parcimônia, confirma-se que a terceira opsina surgiu por duplicação no ancestral dos primatas do Velho Mundo."
  },
  {
    q: "Na comparação entre os genomas de humano e chimpanzé (divergência há ~6–7 Ma), por que afirmar simplesmente que 'somos 98–99% idênticos' exige ressalvas metodológicas importantes?",
    visual: 'human_chimp_divergence',
    caption: 'Divergência humano-chimpanzé: substituições pontuais vs. indels e duplicações segmentares',
    options: [
      "Porque não existe nenhuma substituição nucleotídica entre humanos e chimpanzés",
      "Porque ~1,06%–1,2% refere-se apenas a substituições de nucleotídeo único nas regiões alinháveis (~35 milhões); quando se incluem ~5 milhões de indels (~90 Mb sem correspondente, ~3%) e duplicações segmentares (que mudaram 2,7% dos genomas), a divergência estrutural é bem maior",
      "Porque 98% das proteínas humanas diferem completamente em sequência de aminoácidos das proteínas de chimpanzé",
      "Porque o genoma do chimpanzé é 50% menor que o genoma humano devido à perda de cromossomos"
    ],
    answer: 1,
    explanation: "Embora a divergência por substituições pontuais seja ~1,06%–1,2%, os indels (~90 Mb) e especialmente as duplicações segmentares (que afetaram 2,7% da paisagem genômica, mais que todas as substituições) representam diferenças estruturais substanciais."
  },
  {
    q: "O gene CMAH codifica a enzima que converte o ácido siálico Neu5Ac em Neu5Gc. Na comparação entre humanos e grandes símios (chimpanzé, gorila), o que ocorreu com esse gene na linhagem humana?",
    visual: 'cmah_inactivation',
    caption: 'Inativação humana do gene CMAH por deleção mediada por Alu e perda de Neu5Gc',
    options: [
      "O gene CMAH sofreu duplicação em tandem em humanos, gerando 20 cópias ativas e excesso de Neu5Gc",
      "Uma deleção de 92 pb mediada por elemento Alu inativou o gene CMAH (frameshift) na linhagem humana há ~2–3 Ma, fazendo com que humanos não sintetizem Neu5Gc, embora os grandes símios o mantenham intacto",
      "Os chimpanzés perderam o gene CMAH por transferência horizontal bacteriana",
      "A inativação de CMAH ocorreu antes da separação entre mamíferos e aves há 300 milhões de anos"
    ],
    answer: 1,
    explanation: "Uma deleção de 92 pb mediada por Alu há ~2–3 Ma inativou CMAH em humanos (pseudogene com ω ≈ 1), abolindo a síntese de Neu5Gc — o que pode ter conferido resistência a patógenos que usavam Neu5Gc como receptor, mas hoje causa reação inflamatória ao Neu5Gc ingerido na dieta."
  },
  {
    q: "Por que as inserções de elementos Alu são consideradas marcadores filogenéticos superiores aos SNPs para reconstruir o parentesco entre humanos, chimpanzés e gorilas (Salem et al., 2003)?",
    visual: 'alu_phylogenetic_markers',
    caption: 'Inserções de SINEs (Alu) como marcadores homoplasia-free com polaridade conhecida',
    options: [
      "Porque elementos Alu são removidos perfeitamente a cada geração, revertendo ao estado ancestral com alta frequência",
      "Porque uma inserção de Alu quase nunca ocorre duas vezes independentemente no mesmo locus nem é excisada com precisão, garantindo polaridade conhecida (ausente -> presente) e baixíssima homoplasia",
      "Porque elementos Alu estão presentes em todas as bactérias, arqueias e plantas",
      "Porque os SNPs nunca sofrem mutação reversa ou convergência em sítios hipermutáveis"
    ],
    answer: 1,
    explanation: "Como inserções de Alu (SINEs exclusivos de primatas) são eventos praticamente irreversíveis e únicos no locus, compartilhamento indica ancestralidade comum sem ambiguidade de polaridade — confirmando o clado humano-chimpanzé (7 inserções exclusivas compartihadas)."
  },
  {
    q: "Grandes símios (chimpanzé, gorila, orangotango) possuem 24 pares de cromossomos, enquanto humanos possuem 23. Quais são as três evidências genômicas (em resolução cromossômica, gênica e nucleotídica) que comprovam a fusão que originou o cromossomo 2 humano?",
    visual: 'human_chromosome2_fusion',
    caption: 'Assinaturas moleculares e sintênicas da fusão ancestral no cromossomo 2 humano',
    options: [
      "Ausência total de telômeros nas pontas, duplicação do cromossomo X e perda de todos os íntrons",
      "Sequências teloméricas (TTAGGG)n invertidas cabeça-a-cabeça no meio do cromossomo (banda 2q13), um segundo centrômero inativado vestigial e a conservação da sintenia dos dois cromossomos acrocêntricos dos símios",
      "Presença de 4 centrômeros ativos simultâneos e inserção de um plasmídeo mitocondrial na região 2q13",
      "Inversão completa de todos os genes do cromossomo 2 em relação ao chimpanzé sem nenhuma marca telomérica interna"
    ],
    answer: 1,
    explanation: "O cromossomo 2 humano resulta da fusão ponta-a-ponta de dois acrocêntricos ancestrais, comprovada por sequências teloméricas internas cabeça-a-cabeça em 2q13, um centrômero relíquia inativado e conservação da ordem gênica (sintenia)."
  },
  {
    q: "De acordo com os dados do Projeto 1000 Genomas (2.504 indivíduos de 26 populações), qual afirmação descreve corretamente a variação genética intraespecífica entre seres humanos?",
    visual: 'thousand_genomes_variation',
    caption: 'Variantes genômicas humanas catalogadas no Projeto 1000 Genomas',
    options: [
      "Dois genomas humanos diferem em cerca de 10% de suas bases, não havendo polimorfismos compartilhados entre continentes",
      "Dois genomas humanos são ~99,9% idênticos (1 variante a cada ~1.000 pb, totalizando 4–5 milhões de sítios diferentes da referência); embora SNPs sejam mais numerosos (84,7 M), variantes estruturais (60 mil) afetam mais pares de bases no total",
      "O genoma humano de referência representa o genoma ancestral perfeito sem nenhuma variante rara",
      "Variações estruturais (>50 pb) nunca ocorrem em populações humanas saudáveis"
    ],
    answer: 1,
    explanation: "A diferença de ~0,1% corresponde a 4–5 milhões de variantes por indivíduo em relação à referência (que é um mosaico). Embora menos frequentes em número que SNPs e indels, as variantes estruturais afetam um volume maior de nucleotídeos."
  },
  {
    q: "Sobre as Variações no Número de Cópias (CNVs) no genoma humano e o exemplo clássico do gene da amilase salivar (AMY1, Perry et al., 2007), assinale a alternativa correta:",
    visual: 'cnv_amy1',
    caption: 'Variação no número de cópias (CNV) de AMY1 e adaptação dietética',
    options: [
      "Todos os seres humanos possuem exatamente 2 cópias diploides do gene AMY1, sem variação populacional",
      "CNVs cobrem ~12% do genoma humano e afetam mais nucleotídeos que todos os SNPs juntos; o gene AMY1 varia de ~2 a >15 cópias entre pessoas, apresentando maior número de cópias (e mais enzima na saliva) em populações com dieta rica em amido",
      "CNVs nunca estão associadas a condições médicas ou síndromes do neurodesenvolvimento",
      "A variação no número de cópias de AMY1 é causada exclusivamente por mutações sinônimas pontuais"
    ],
    answer: 1,
    explanation: "CNVs representam duplicações e deleções polimórficas (ex.: região 16p11.2 ligada ao autismo). No gene AMY1, populações agrícolas/ricas em amido têm mais cópias que caçadores-coletores de floresta ou Ártico, ilustrando seleção positiva sobre CNV."
  },
  {
    q: "Sobre o Sequenciamento de Exoma Completo (WES — captura por sondas dos ~1–2% codificantes do genoma) e suas limitações comparativas, assinale a alternativa correta:",
    visual: 'exome_sequencing',
    caption: 'Captura exônica por sondas e limitações fora das regiões codificantes',
    options: [
      "Permite detectar com precisão todas as mutações em enhancers profundos, promotores distais e variantes estruturais complexas",
      "É mais barato e profundo para identificar mutações mendelianas em éxons (como na síndrome de Freeman-Sheldon, Ng et al., 2009), mas é cego às regiões não codificantes onde residem 80% das bases sob restrição evolutiva e a maioria das diferenças humano-chimpanzé",
      "Captura uniformemente regiões com conteúdo GC extremo e duplicações segmentares idênticas sem viés de cobertura",
      "Substitui completamente o sequenciamento de genoma completo (WGS) em estudos de elementos ultraconservados intergênicos"
    ],
    answer: 1,
    explanation: "O exoma foi um marco na descoberta de genes de doenças mendelianas raras (Ng et al., 2009), mas ignora os ~98–99% não codificantes (onde está a maioria dos elementos reguladores conservados) e tem dificuldade com GC extremo e CNVs."
  },
  {
    q: "A comparação genômica entre Escherichia coli O157:H7 (patogênica enterohemorrágica, 5,5 Mb) e E. coli K-12 (comensal de laboratório, 4,6 Mb) revelou um arcabouço colinear de ~4,1 Mb interrompido por centenas de ilhas específicas. Qual é a implicação biológica e aplicada desse achado?",
    visual: 'ecoli_comparative',
    caption: 'Arcabouço colinear e ilhas de patogenicidade entre E. coli O157:H7 e K-12',
    options: [
      "A linhagem O157:H7 divergiu de K-12 exclusivamente por acúmulo gradual de substituições pontuais sem transferência horizontal",
      "Mais de 1.300 genes específicos de O157:H7 (toxinas, sistemas de secreção, profagos) entraram por transferência horizontal; portanto, alvos de diagnóstico e vacinas contra patógenos devem focar nos genes acessórios e não no genoma central (core)",
      "Todas as linhagens patogênicas de E. coli formam um único ramo monofilético idêntico em conteúdo gênico",
      "O genoma central (core) compartilhado entre K-12, O157:H7 e CFT073 representa menos de 5% das proteínas de cada linhagem"
    ],
    answer: 1,
    explanation: "O157:H7 possui 1.387 genes em ilhas específicas adquiridos via HGT (fagos, plasmídeos, ilhas de patogenicidade). Como o core (~39% das proteínas comuns às três linhagens) está presente também nas comensais, vigilância e vacinas devem mirar os genes acessórios."
  },
  {
    q: "Na análise evolutiva de sequências codificantes ortólogas, utiliza-se a razão Ka/Ks (ou dN/dS, representada por ω), que compara a taxa de substituições não sinônimas (Ka) à de sinônimas (Ks). Como se interpretam os valores de ω?",
    visual: 'kaks_selection',
    caption: 'Interpretação da razão Ka/Ks (ω): seleção negativa, neutralidade e seleção positiva',
    options: [
      "ω < 1 indica seleção positiva intensa; ω > 1 indica seleção purificadora (negativa)",
      "ω < 1 indica seleção negativa/purificadora (regra na maioria dos genes, como média ~0,20 em hominídeos); ω ≈ 1 indica evolução neutra (ex.: pseudogenes como CMAH e vitelogenina); ω > 1 indica seleção positiva (ex.: imunidade, reprodução, olfato)",
      "ω ≈ 1 ocorre exclusivamente em genes ribossomais altamente essenciais sob forte restrição funcional",
      "A maioria dos genes ortólogos entre humano e chimpanzé apresenta ω > 5,0 ao longo de toda a proteína"
    ],
    answer: 1,
    explanation: "Como mutações sinônimas (Ks) são aproximadamente neutras, Ka < Ks (ω < 1) reflete eliminação de trocas deletérias (seleção negativa, regra geral). Ka ≈ Ks (ω ≈ 1) indica ausência de restrição (pseudogenes), e Ka > Ks (ω > 1) sinaliza seleção positiva."
  },
  {
    q: "Sobre os principais candidatos genômicos estudados como responsáveis por características derivadas da linhagem humana desde a separação do chimpanzé, assinale a alternativa correta:",
    visual: 'human_specific_candidates',
    caption: 'Candidatos evolutivos humanos: HAR1, FOXP2, SRGAP2C e hCONDELs',
    options: [
      "HAR1 é uma enzima metabólica hepática que sofreu deleção completa em humanos modernos",
      "SRGAP2C surgiu de uma duplicação incompleta há ~2,4 Ma cuja proteína antagoniza o gene parental (coincidindo com a expansão do neocórtex), enquanto hCONDELs são 510 deleções quase todas não codificantes (como a perda de um enhancer de AR ligada à perda de vibrissas e espinhos penianos)",
      "FOXP2 apresenta dezenas de mutações exclusivas de Homo sapiens ausentes em neandertais, com varredura seletiva recente confirmada em todas as populações",
      "Todos os candidatos com impacto fenotípico humano são mutações em regiões codificantes de proteínas, sem participação de elementos reguladores"
    ],
    answer: 1,
    explanation: "Os melhores candidatos à evolução fenotípica humana envolvem regulação e estrutura: HAR1 (RNA não codificante acelerado no córtex), SRGAP2C (duplicação parcial há ~2,4 Ma ligada à sinaptogênese/neocórtex) e hCONDELs (deleções de enhancers conservados). Além disso, sinal sequencial exige validação funcional."
  },
  {
    q: "Por que a hipótese de uma varredura seletiva recente no gene FOXP2 durante a origem do Homo sapiens moderno (proposta inicialmente por Enard et al., 2002) foi posteriormente relativizada pela genômica comparativa e populacional?",
    visual: 'foxp2_reassessment',
    caption: 'Reavaliação evolutiva do gene FOXP2 em hominínios arcaicos e populações diversas',
    options: [
      "Porque descobriu-se que chimpanzés e camundongos possuem exatamente as mesmas duas substituições humanas em FOXP2",
      "Porque as duas substituições de aminoácidos derivadas já estavam presentes em hominínios arcaicos (neandertais/denisovanos) e análises em amostras humanas mais diversas (Atkinson et al., 2018) não confirmaram o sinal de varredura seletiva recente",
      "Porque o gene FOXP2 é um pseudogene inativo em todos os primatas atuais",
      "Porque o gene FOXP2 localiza-se no DNA mitocondrial e sofre recombinação frequente"
    ],
    answer: 1,
    explanation: "O caso do FOXP2 ilustra a importância de testar hipóteses com mais genomas: as duas substituições são compartilhadas com hominínios arcaicos e, ao ampliar a amostragem populacional humana (Atkinson et al., 2018), o sinal de varredura seletiva recente desapareceu."
  },
  {
    q: "Qual ferramenta bioinformática foi mencionada na aula para realizar alinhamentos múltiplos de genomas inteiros (whole-genome alignment) entre dezenas ou centenas de espécies, como no projeto Zoonomia?",
    visual: 'wga_tools',
    caption: 'Ferramentas de alinhamento múltiplo de genomas e detecção de restrição',
    options: [
      "DADA2 e Deblur",
      "Cactus e LASTZ / MultiZ",
      "Bowtie2 contra o banco SILVA 16S",
      "Kraken 2 e MetaPhlAn 4"
    ],
    answer: 1,
    explanation: "Alinhamentos múltiplos de genomas inteiros utilizam ferramentas como Cactus e LASTZ/MultiZ para identificar blocos alinháveis entre espécies, sobre os quais modelos filogenéticos (phastCons, phyloP) calculam escores de conservação por base."
  },
  {
    q: "Se comparássemos exclusivamente o genoma humano e o genoma do camundongo (sem nenhum outro mamífero como grupo externo) e observássemos que humanos têm 3 opsinas e camundongos têm 2, qual conclusão metodologicamente correta poderia ser tirada?",
    visual: 'two_species_limitation',
    caption: 'Limitação da comparação entre apenas duas espécies sem grupo externo',
    options: [
      "Seria possível afirmar com 100% de certeza que o ancestral comum tinha 2 opsinas e humanos ganharam 1",
      "Seria possível afirmar com 100% de certeza que o ancestral comum tinha 3 opsinas e camundongos perderam 1",
      "Não seria possível distinguir se houve um ganho na linhagem humana ou uma perda na linhagem do camundongo, pois ambas as hipóteses exigem exatamente um evento evolutivo (igualmente parcimoniosas sem grupo externo)",
      "Seria possível concluir que as opsinas surgiram por transferência horizontal de vírus"
    ],
    answer: 2,
    explanation: "Com apenas dois táxons (humano = 3, camundongo = 2), um ganho em humanos ou uma perda em camundongos têm exatamente o mesmo custo evolutivo (1 passo). Somente a adição de grupos externos permite polarizar o estado ancestral."
  },
  {
    q: "Por que a maioria das diferenças sequenciais observadas entre os genomas de duas espécies próximas (como as ~35 milhões de substituições entre humano e chimpanzé) NÃO pode ser automaticamente interpretada como responsável pelas diferenças fenotípicas entre elas?",
    visual: 'neutral_null_hypothesis',
    caption: 'A hipótese nula da neutralidade na interpretação de diferenças genômicas',
    options: [
      "Porque mutações em DNA não codificante são sempre letais antes do nascimento",
      "Porque a hipótese nula da evolução molecular é a neutralidade: a imensa maioria das diferenças cai fora de regiões funcionais ou é neutra/quase neutra e fixou-se por deriva genética, exigindo testes funcionais para comprovar causalidade",
      "Porque a seleção natural atua apenas para eliminar todas as diferenças entre espécies irmãs",
      "Porque substituições nucleotídicas nunca ocorrem em regiões intergênicas"
    ],
    answer: 1,
    explanation: "Toda comparação gera uma lista extensa de diferenças, mas a hipótese nula é a neutralidade (deriva genética). Coincidência temporal ou sinal estatístico apenas geram hipóteses; demonstrar efeito fenotípico exige validação funcional experimental."
  },
  {
    q: "Na comparação entre o genoma do camundongo (2,5 Gb) e o genoma humano (2,9 Gb), qual é a relação entre o tamanho do genoma e a proporção de bases sob restrição seletiva?",
    visual: 'genome_size_constraint',
    caption: 'Tamanho genômico e fração funcional sob seleção entre humano e camundongo',
    options: [
      "O genoma do camundongo é ~14% menor que o humano (2,5 vs. 2,9 Gb), e cerca de 5% do genoma humano mostra-se sob restrição seletiva na comparação com camundongo — mais do que o triplo dos ~1,5% codificantes",
      "O genoma do camundongo é duas vezes maior que o humano porque possui o dobro de cromossomos",
      "Apenas 0,01% do genoma humano está sob seleção quando comparado ao camundongo",
      "O tamanho menor do genoma do camundongo deve-se à ausência completa de elementos transponíveis"
    ],
    answer: 0,
    explanation: "O genoma do camundongo é ~14% menor (2,5 Gb contra 2,9 Gb do humano) devido a taxas maiores de deleção e substituição, e a comparação revelou ~5% do genoma humano sob restrição purificadora (muito além dos ~1,5% de éxons)."
  },
  {
    q: "Como o conhecimento da sintenia (conservação da ordem local dos genes em blocos cromossômicos) auxilia na anotação e na reconstrução evolutiva de genomas recém-sequenciados?",
    visual: 'synteny_applications',
    caption: 'Aplicações da sintenia na transferência de anotação e datação de rearranjos',
    options: [
      "Permite eliminar a etapa de montagem de contigs em qualquer projeto de metagenômica ambiental",
      "Permite transferir anotações funcionais, prever a localização de genes ortólogos em blocos intactos e datar eventos de rearranjo cromossômico ao observar onde um bloco se quebrou em uma linhagem mas permaneceu íntegro em outra",
      "Garante que espécies divergentes há mais de 1 bilhão de anos mantenham 100% de colinearidade cromossômica",
      "Impede que inversões e translocações ocorram durante a especiação de mamíferos"
    ],
    answer: 1,
    explanation: "Embora a sintenia decaia com o tempo de divergência, blocos conservados sobrevivem por dezenas de milhões de anos, permitindo prever ortólogos por vizinhança gênica e datar rearranjos cromossômicos na filogenia."
  },
  {
    q: "Na evolução das linhagens patogênicas de Escherichia coli (como O157:H7 enterohemorrágica e CFT073 uropatogênica) em comparação à comensal K-12, o que a genômica comparativa demonstrou sobre a origem da 'patogenicidade'?",
    visual: 'ecoli_pathogenicity_origins',
    caption: 'Evolução independente de patógenos de E. coli por aquisição de ilhas distintas',
    options: [
      "Todas as E. coli patogênicas herdaram um único conjunto idêntico de genes de virulência de um ancestral patogênico único",
      "Os patógenos diferem tanto entre si quanto em relação à linhagem benigna K-12: 'patogenicidade' não é um ramo evolutivo único, mas surgiu múltiplas vezes pela aquisição independente de diferentes ilhas genômicas, fagos e plasmídeos",
      "A linhagem comensal K-12 possui mais ilhas de toxinas e sistemas de secreção do que O157:H7 e CFT073 somadas",
      "A transferência horizontal não desempenha papel relevante na evolução da virulência bacteriana"
    ],
    answer: 1,
    explanation: "Welch et al. (2002) mostraram que apenas ~39% das proteínas são compartilhadas entre K-12, O157:H7 e CFT073; cada patógeno adquiriu repertórios distintos de ilhas e profagos por HGT, provando que a patogenicidade evoluiu por múltiplas rotas independentes."
  },
  {
    q: "Qual característica dos dados de variação estrutural (CNVs, inversões, inserções/deleções >50 pb) explica por que eles são considerados tão relevantes quanto os SNPs na genética humana e evolutiva?",
    visual: 'structural_variation_impact',
    caption: 'Impacto quantitativo das variantes estruturais vs. SNPs por genoma',
    options: [
      "Existem 100 vezes mais variantes estruturais do que SNPs em cada indivíduo humano",
      "Embora sejam muito menos numerosas que os SNPs (milhares por genoma contra milhões de SNPs), cada variante estrutural envolve segmentos extensos (centenas de pb a Mb), afetando no total mais nucleotídeos por genoma do que todos os SNPs juntos",
      "Variantes estruturais nunca alteram a dosagem gênica nem a expressão de genes vizinhos",
      "Variantes estruturais são detectadas com 100% de sensibilidade por sequenciamento de exoma curto"
    ],
    answer: 1,
    explanation: "Tanto no estudo de Redon et al. (2006) quanto no Projeto 1000 Genomas (2015), demonstrou-se que, apesar de numericamente menores que os SNPs, as variantes estruturais e CNVs abrangem mais pares de bases por genoma e alteram diretamente a dosagem gênica."
  },
  {
    q: "Considerando o fluxo completo da Aula IX — desde a comparação entre grandes grupos (bactérias vs. mamíferos) até a comparação entre indivíduos humanos — qual lição metodológica unifica todos os níveis da genômica comparativa?",
    visual: 'comparative_genomics_synthesis',
    caption: 'Síntese metodológica da genômica comparativa: filogenia, escala e validação',
    options: [
      "A identidade percentual bruta entre duas sequências dispensa qualquer modelo evolutivo ou grupo externo",
      "Toda análise comparativa exige escolher a distância evolutiva e a escala de resolução adequadas à pergunta, distinguir ortólogos de parálogos, usar grupos externos para polarizar ganhos/perdas, considerar a neutralidade como hipótese nula e validar funcionalmente os candidatos",
      "Apenas regiões codificantes de proteínas sofrem seleção natural ou contribuem para diferenças fenotípicas entre espécies",
      "A genômica comparativa aplica-se exclusivamente a eucariotos multicelulares com genomas maiores que 1 Gb"
    ],
    answer: 1,
    explanation: "A genômica comparativa integra distância evolutiva, ortologia, resolução (genoma, gene, nucleotídeo), polarização filogenética com grupos externos e testes de seleção/neutralidade (Ka/Ks, restrição) antes da validação experimental."
  }
];
