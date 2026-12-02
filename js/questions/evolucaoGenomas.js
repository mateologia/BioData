window.questionDatabase.evolucaoGenomas = [
  {
    q: "Na relação entre seleção natural e variação genômica, qual é o papel fundamental da seleção natural segundo a síntese evolutiva moderna?",
    visual: 'darwin_variation',
    caption: 'A seleção natural filtra a variação já existente; a genômica estuda a origem dessa variação',
    options: [
      "A seleção natural cria diretamente mutações vantajosas em resposta às necessidades imediatas do ambiente",
      "A seleção natural não cria variação, mas seleciona variantes hereditárias já existentes que conferem reprodução diferencial",
      "A seleção natural atua apenas sobre mutações sinônimas, ignorando rearranjos e transferências horizontais",
      "A seleção natural garante que toda mudança no DNA produza um fenótipo visível e adaptativo"
    ],
    answer: 1,
    explanation: "A seleção natural apenas filtra a variação hereditária que já existe na população; a variação nasce de processos como mutação, duplicação, rearranjo, transposição e transferência horizontal, e a maior parte das mudanças no DNA é neutra/invisível à seleção."
  },
  {
    q: "Qual é o dilema central da origem dos sistemas genômicos ('quem veio primeiro?') e como a hipótese do Mundo do RNA (Gilbert, 1986) o resolve?",
    visual: 'rna_world_paradox',
    caption: 'O dilema DNA vs. proteína e a solução dupla do RNA',
    options: [
      "O DNA catalisa reações mas não guarda informação; as proteínas guardam informação mas não catalisam; o RNA resolve isso formando membranas lipídicas",
      "O DNA armazena informação mas não catalisa, enquanto as proteínas catalisam mas não se replicam; o RNA reúne informação genética e atividade catalítica (ribozimas) na mesma molécula",
      "As proteínas replicam o DNA sem gasto energético; o RNA surgiu apenas após o aparecimento dos ribossomos eucarióticos",
      "O DNA e as proteínas surgiram simultaneamente por síntese prebiótica espontânea sem intermediários"
    ],
    answer: 1,
    explanation: "DNA guarda informação sem catálise e proteínas catalisam sem auto-replicação; a hipótese do Mundo do RNA propõe que o RNA desempenhava ambos os papéis antes do DNA e das proteínas, apoiada pela descoberta de ribozimas por Cech e Altman."
  },
  {
    q: "Embora a hipótese do Mundo do RNA seja amplamente aceita como quadro geral, quais são as três lacunas centrais que ainda desafiam a pesquisa sobre a origem da vida?",
    visual: 'rna_world_gaps',
    caption: 'Lacunas abertas na compreensão completa do Mundo do RNA',
    options: [
      "A origem dos íntrons spliceossômicos, a formação de pseudogenes processados e o crossing-over desigual",
      "A síntese e polimerização prebiótica de nucleotídeos em quantidade, a existência de uma ribozima replicase com fidelidade suficiente e o confinamento em protocélulas para ação da seleção",
      "A transcrição reversa em retrovírus endógenos, a metilação de histonas e a poliploidia em angiospermas",
      "A perda de porinas bacterianas, a catraca de Muller em endossimbiontes e o embaralhamento de éxons"
    ],
    answer: 1,
    explanation: "As três lacunas centrais do Mundo do RNA são: (1) como nucleotídeos se formaram e polimerizaram em quantidade na Terra primitiva, (2) qual ribozima consegue se auto-copiar com fidelidade e (3) como o RNA foi confinado em protocélulas."
  },
  {
    q: "Quais propriedades químicas explicam por que o genoma de DNA foi selecionado para substituir o RNA como arquivo genético permanente das células?",
    visual: 'rna_to_dna_chemistry',
    caption: 'Estabilidade química do DNA vs. reatividade do RNA',
    options: [
      "A presença da hidroxila 2'-OH na desoxirribose e o uso de uracila para facilitar a hidrólise rápida",
      "A ausência do grupo 2'-OH (evitando auto-hidrólise), a fita dupla (que fornece molde para reparo) e o uso de timina (permitindo reconhecer e reparar citosinas desaminadas em uracila)",
      "A capacidade catalítica superior da dupla-hélice de DNA em comparação às enzimas proteicas",
      "A incapacidade do DNA sofrer qualquer tipo de mutação ou dano químico durante a replicação"
    ],
    answer: 1,
    explanation: "Sem o grupo 2'-OH reativo da ribose, o DNA é muito mais estável; além disso, a fita dupla permite reparo por molde e a timina permite distinguir e corrigir citosinas desaminadas espontaneamente em uracila."
  },
  {
    q: "Sobre os efeitos típicos das diferentes classes de mutações pontuais e indels na sequência codificante de um gene, assinale a alternativa correta:",
    visual: 'mutation_types',
    caption: 'Consequências moleculares de substituições e indels na tradução',
    options: [
      "Indels múltiplos de 3 nucleotídeos (em fase) alteram toda a fase de leitura a jusante, gerando invariavelmente proteínas truncadas",
      "Substituições sinônimas nunca têm qualquer efeito biológico, pois não alteram o splicing nem a eficiência da tradução",
      "Indels fora de fase (não múltiplos de 3) alteram a fase de leitura (frameshift) levando quase sempre à perda de função, enquanto mutações nonsense introduzem códons de parada prematuros",
      "Mutações fora de regiões codificantes (em promotores ou enhancers) não alteram quando nem quanto o gene é expresso"
    ],
    answer: 2,
    explanation: "Indels fora de fase causam frameshift (quase sempre perda de função), mutações nonsense geram códons de parada prematuros (via de pseudogenização), indels em fase (3n) adicionam/removem aminoácidos e mutações regulatórias alteram a expressão."
  },
  {
    q: "De acordo com a 'hipótese do limite da deriva' (drift-barrier hypothesis, Lynch) e os dados de sequenciamento de famílias (Kong et al., 2012), o que explica as diferenças nas taxas de mutação entre espécies e indivíduos?",
    visual: 'mutation_rates_drift_barrier',
    caption: 'Taxas de mutação por sítio, idade paterna e hipótese do limite da deriva',
    options: [
      "Bactérias possuem taxas de mutação por sítio muito maiores que humanos porque seu tamanho populacional efetivo (Ne) é minúsculo",
      "Em humanos (~1,1 × 10⁻⁸/sítio/geração), nascem ~60–70 mutações de novo por criança, majoritariamente de origem materna e independentes da idade dos pais",
      "A seleção reduz a taxa de mutação apenas até o limite imposto pela deriva genética: espécies com Ne pequeno (como eucariotos multicelulares) têm seleção mais fraca para fidelidade e exibem taxas por sítio maiores que bactérias",
      "Microssatélites possuem as menores taxas de mutação do genoma (~10⁻¹² por geração) devido à alta estabilidade da DNA polimerase"
    ],
    answer: 2,
    explanation: "Segundo a hipótese do limite da deriva, em populações pequenas (Ne baixo, como eucariotos), a seleção para fidelidade replicativa é fraca, resultando em taxas por sítio maiores que em bactérias (~10⁻¹⁰ a 10⁻⁹). Em humanos, a maioria das ~60–70 mutações novas é paterna e aumenta com a idade do pai."
  },
  {
    q: "Qual foi a conclusão fundamental do experimento clássico de Luria e Delbrück (1943) com bactérias expostas ao bacteriófago T1?",
    visual: 'luria_delbruck',
    caption: 'Flutuação de colônias resistentes ao fago T1 no experimento de Luria-Delbrück',
    options: [
      "As mutações de resistência são induzidas diretamente pelo contato com o fago, gerando números uniformes (distribuição de Poisson) em todas as culturas",
      "As mutações ocorrem espontaneamente e ao acaso antes da exposição ao agente seletivo, gerando culturas 'sortudas' com muitos mutantes resistentes",
      "Bactérias resistentes surgem exclusivamente por transferência horizontal de plasmídeos virais",
      "A variação genética só aparece na população depois que a pressão seletiva é aplicada"
    ],
    answer: 1,
    explanation: "A grande variância entre culturas paralelas ('culturas sortudas' com muitas colônias resistentes) provou que as mutações ocorrem ao acaso antes da exposição ao fago ou antibiótico, e não induzidas por eles."
  },
  {
    q: "Diferentes mecanismos moleculares duplicam segmentos de DNA e deixam assinaturas características no genoma. Assinale a alternativa que associa corretamente o mecanismo à sua marca genômica:",
    visual: 'gene_duplication_mechanisms',
    caption: 'Mecanismos de duplicação gênica e suas assinaturas no genoma',
    options: [
      "Retrotransposição de mRNA -> Gera cópias em tandem no mesmo cromossomo contendo todos os íntrons originais",
      "Crossing-over desigual -> Gera cópias em tandem no mesmo cromossomo devido ao alinhamento fora de registro entre sequências repetitivas",
      "Duplicação segmental -> Insere sempre uma única cópia processada sem íntrons em um cromossomo distinto",
      "Duplicação do genoma inteiro -> Produz exclusivamente pseudogenes isolados sem conservação de sintenia"
    ],
    answer: 1,
    explanation: "Crossing-over desigual entre repetições gera cópias em tandem no mesmo cromossomo; retrotransposição de mRNA gera cópias sem íntrons em outros cromossomos (retrogenes/pseudogenes processados); duplicação segmental gera blocos de 1–200 kb espalhados."
  },
  {
    q: "Após um evento de duplicação gênica, uma das cópias nasce redundante e livre da seleção purificadora original. Qual é o destino mais frequente dessa cópia duplicada e quais são os destinos alternativos?",
    visual: 'duplicated_gene_fates',
    caption: 'Trajetórias evolutivas de genes duplicados',
    options: [
      "A neofuncionalização é a regra geral (ocorre em >90% dos casos), enquanto a não funcionalização é extremamente rara",
      "A não funcionalização (acúmulo de mutações inativadoras gerando um pseudogene) é a regra; alternativas incluem conservação por dosagem, subfuncionalização (divisão das funções/tecidos ancestrais) e neofuncionalização (aquisição de função nova)",
      "Ambas as cópias são sempre eliminadas simultaneamente por deleção na geração seguinte",
      "A subfuncionalização ocorre apenas em vírus de RNA e nunca após duplicações completas de genoma"
    ],
    answer: 1,
    explanation: "A maioria das cópias duplicadas sofre não funcionalização (virando pseudogene em poucos milhões de anos). As que sobrevivem são mantidas por dosagem (ex.: amilase), subfuncionalização (divisão de funções/tecidos) ou neofuncionalização (nova função)."
  },
  {
    q: "Na evolução da família das globinas humanas, qual processo evolutivo é ilustrado pela divergência entre as globinas embrionárias, fetais (Gγ, Aγ) e adultas (β, δ)?",
    visual: 'globin_family_tree',
    caption: 'Árvore evolutiva das globinas humanas: duplicações e especialização',
    options: [
      "Transferência horizontal de genes bacterianos por conjugação",
      "Subfuncionalização por estágio do desenvolvimento após duplicações dentro dos clusters α e β, acompanhada de pseudogenização (ψ) em algumas cópias",
      "Eliminação completa de todos os íntrons por retrotransposição reversa",
      "Poliploidia alopoliploide recente ocorrida há menos de 10 mil anos"
    ],
    answer: 1,
    explanation: "Após a separação antiga entre mioglobina e hemoglobina (~800 Ma, neofuncionalização) e entre clusters α e β (~500 Ma), duplicações subsequentes geraram globinas especializadas por estágio do desenvolvimento (subfuncionalização) e pseudogenes (ψ)."
  },
  {
    q: "Sobre a duplicação do genoma inteiro (poliploidia) e o exemplo clássico do trigo hexaploide (Triticum aestivum, AABBDD), assinale a alternativa correta:",
    visual: 'polyploidy_wheat',
    caption: 'Autopoliploidia vs. alopoliploidia e a origem do trigo panificável',
    options: [
      "Autopoliploides resultam da hibridização entre espécies diferentes e apresentam pareamento meiótico perfeitamente estável",
      "Alopoliploides surgem por hibridização entre espécies seguida de duplicação, permitindo que cada subgenoma pareie estavelmente com o seu próprio homólogo na meiose (como no trigo AABBDD)",
      "Em leveduras, quase 100% dos genes duplicados há ~100 milhões de anos permanecem ativos em pares até hoje",
      "A hipótese 2R de Ohno propõe que os vertebrados sofreram perda completa de todos os clusters de genes HOX"
    ],
    answer: 1,
    explanation: "Na alopoliploidia (ex.: trigo AABBDD = T. turgidum AABB × Aegilops tauschii DD), cada subgenoma pareia estavelmente com seu par na meiose. Após duplicações antigas, a maioria das cópias é perdida (em leveduras, só ~13% persistem em pares); em vertebrados, duas rodadas antigas (2R) explicam os 4 clusters HOX."
  },
  {
    q: "No mecanismo de embaralhamento de éxons (exon shuffling), por que os íntrons e a simetria de fase dos éxons desempenham um papel decisivo na criação de proteínas mosaico?",
    visual: 'exon_shuffling',
    caption: 'Recombinação intrônica e inserção de éxons de fase simétrica',
    options: [
      "Porque os íntrons são regiões codificantes altamente conservadas que impedem qualquer quebra de DNA",
      "Porque íntrons são longos e sem restrição de sequência (permitindo recombinação sem destruir domínios), e éxons flanqueados por íntrons de mesma fase (ex.: 1-1) podem ser inseridos sem alterar a fase de leitura",
      "Porque apenas éxons de fase assimétrica (ex.: 0-2) mantêm a fase de leitura intacta quando duplicados",
      "Porque o embaralhamento de éxons ocorre exclusivamente por transcrição reversa de rRNA ribossômico"
    ],
    answer: 1,
    explanation: "A recombinação dentro de íntrons longos evita quebrar domínios proteicos; quando um éxon possui fases intrônicas simétricas nas extremidades (ex.: 1-1), sua inserção preserva a fase de leitura, gerando proteínas mosaico como fatores de coagulação e receptores de LDL."
  },
  {
    q: "Elementos transponíveis compõem cerca de 45% do genoma humano. Assinale a alternativa que descreve corretamente as classes desses elementos e sua dinâmica no genoma humano:",
    visual: 'transposable_elements_human',
    caption: 'Composição de elementos transponíveis no genoma humano',
    options: [
      "Os transposons de DNA (~300 mil cópias) são os elementos mais ativos atualmente em humanos, saltando via intermediário de RNA",
      "Os elementos SINE (como Alu, ~1,1 milhão de cópias) são autônomos e codificam sua própria transcriptase reversa",
      "Os elementos LINE (L1, ~21% do genoma, com ~100 cópias ainda ativas) movem-se por retrotransposição e fornecem a maquinaria utilizada pelos SINEs (Alu); novas inserções ocorrem em ~1 a cada 20–40 nascimentos",
      "Retrovírus endógenos (LTR) representam mais de 55% do genoma humano e todos mantêm genes de envelope infecciosos"
    ],
    answer: 2,
    explanation: "LINEs (21%, ~100 L1 ativos) retrotranspõem via RNA->cDNA e emprestam sua maquinaria aos SINEs/Alu (13%, ~1,1 milhão de cópias). Retrovírus endógenos somam ~8% e transposons de DNA (~3%) são todos fósseis inativos no genoma humano."
  },
  {
    q: "Além de causarem mutações por inserção (como hemofilia A por L1 no gene F8), de que maneiras os elementos transponíveis contribuem positivamente para a inovação evolutiva do hospedeiro?",
    visual: 'te_domestication_regulation',
    caption: 'Impactos evolutivos dos elementos transponíveis: regulação, transdução e domesticação',
    options: [
      "Fornecendo promotores e enhancers (LTRs e L1 em redes da placenta e interferon), promovendo transdução 3' de éxons e sendo domesticados como genes essenciais (ex.: RAG1/2 vindos de transposon Transib)",
      "Impedindo qualquer forma de metilação do DNA e eliminando a necessidade de proteínas KRAB-ZNF",
      "Convertendo genes nucleares eucarióticos em operons policistrônicos bacterianos",
      "Atuando exclusivamente como telômeros lineares em cromossomos circulares de arqueias"
    ],
    answer: 0,
    explanation: "Elementos transponíveis fornecem sítios reguladores (promotores/enhancers), carregam éxons vizinhos (transdução 3' por L1), servem de substrato para duplicação (γ-globinas) e são domesticados como genes do hospedeiro (ex.: RAG1/2 da imunidade adaptativa e sincitinas)."
  },
  {
    q: "Em procariotos, a transferência horizontal de genes (HGT) dá à base da árvore da vida um aspecto de teia. Quais são os três mecanismos clássicos de HGT bacteriana e suas respectivas assinaturas genômicas?",
    visual: 'bacterial_hgt',
    caption: 'Transformação, transdução, conjugação e detecção de genes importados',
    options: [
      "Meiose, fecundação e crossing-over; reconhecidos pela presença de centrômeros e telômeros",
      "Transformação (DNA livre), transdução (bacteriófago) e conjugação (plasmídeo por contato); reconhecidos por conteúdo GC/códons atípicos, filogenia discordante e ilhas flanqueadas por tRNAs e integrases",
      "Endocitose, exocitose e fagocitose; reconhecidos pela presença exclusiva de íntrons spliceossômicos",
      "Retrotransposição, splicing alternativo e poly-A; reconhecidos por ausência total de mutações sinônimas"
    ],
    answer: 1,
    explanation: "Bactérias importam genes por transformação (DNA livre), transdução (fagos) e conjugação (plasmídeos/contato). Genes importados são identificados por composição atípica (GC e uso de códons), filogenia discordante da espécie e ilhas genômicas próximas a tRNAs/integrases."
  },
  {
    q: "Por que a transferência horizontal de genes é muito mais rara em eucariotos multicelulares do que em procariotos, e qual é a principal exceção evolutiva documentada no genoma dos mamíferos?",
    visual: 'eukaryotic_hgt_ervs',
    caption: 'Barreiras à HGT em eucariotos e endogenização de retrovírus',
    options: [
      "Porque eucariotos não possuem DNA polimerases; a exceção são plasmídeos bacterianos que substituem as mitocôndrias",
      "Porque o DNA estrangeiro precisa atingir a linhagem germinativa isolada e superar barreiras de núcleo/cromatina/íntrons; a grande exceção são retrovírus que infectam gametas, integram-se como provírus (ERVs) e são herdados verticalmente",
      "Porque bactérias nunca interagem com insetos ou rotíferos; a exceção é a transferência de cloroplastos para vertebrados",
      "Porque genes virais integrados na linhagem somática são automaticamente transmitidos aos gametas por meiose"
    ],
    answer: 1,
    explanation: "Em eucariotos, o isolamento da linhagem germinativa e a organização nuclear dificultam a HGT. Contudo, retrovírus que infectam células germinativas integram-se ao genoma (ERVs, ~8% do genoma humano) e passam a ser herdados de forma mendeliana."
  },
  {
    q: "Sobre a evolução redutiva de genomas em bactérias endossimbiontes obrigatórias (como Buchnera aphidicola, ~640 kb, e Carsonella ruddii, ~160 kb), assinale a alternativa correta:",
    visual: 'genome_reduction_symbionts',
    caption: 'Redução extrema de genomas em endossimbiontes e a catraca de Muller',
    options: [
      "São genomas minimalistas perfeitamente otimizados onde todas as proteínas evoluem extremamente devagar devido à intensa recombinação sexual",
      "Quando o hospedeiro fornece metabólitos, a seleção purificadora sobre esses genes desaparece, levando à pseudogenização e deleção; populações pequenas e sem recombinação acumulam mutações deletérias (catraca de Muller), gerando genomas degenerados ricos em chaperonas",
      "Endossimbiontes mantêm todas as vias de biossíntese de vida livre e eliminam apenas os genes de replicação e tradução",
      "A redução genômica ocorre porque endossimbiontes possuem tamanhos populacionais efetivos (Ne) infinitos"
    ],
    answer: 1,
    explanation: "Com a perda da seleção sobre vias supridas pelo hospedeiro e o efeito da catraca de Muller (populações pequenas e assexuadas que não eliminam mutações deletérias), endossimbiontes sofrem erosão genômica, ficando com genomas degenerados, proteínas de evolução rápida e abundância de chaperonas."
  },
  {
    q: "Por que grandes quantidades de DNA não codificante (elementos transponíveis, pseudogenes, íntrons extensos) persistem em genomas como o humano, explicando a falta de correlação entre tamanho do genoma e complexidade?",
    visual: 'noncoding_dna_mutational_hazard',
    caption: 'Seleção funcional vs. tolerância por deriva (hipótese do risco mutacional)',
    options: [
      "Porque 100% do DNA não codificante codifica proteínas essenciais ainda não descobertas",
      "Parte é mantida por seleção (reguladores, centrômeros, telômeros, ncRNAs), mas grande parte é simplesmente tolerada porque em populações pequenas (Ne baixo) o pequeno custo energético de replicar DNA extra é invisível à seleção (hipótese do risco mutacional de Lynch)",
      "Porque células eucarióticas são fisicamente incapazes de sofrer deleções cromossômicas",
      "Porque bactérias acumulam mais DNA não codificante do que mamíferos devido ao seu alto Ne"
    ],
    answer: 1,
    explanation: "Enquanto parte do DNA não codificante tem função regulatória/estrutural, a hipótese do risco mutacional (Lynch) explica que, em populações pequenas (Ne baixo), a seleção é fraca demais para eliminar inserções de TEs e pseudogenes cujo custo seletivo é minúsculo."
  },
  {
    q: "Comparando os quatro tipos de íntrons e suas químicas de remoção, qual evidência molecular liga a origem dos íntrons spliceossômicos eucarióticos aos íntrons bacterianos do Grupo II?",
    visual: 'intron_types_chemistry',
    caption: 'Química de splicing: íntrons spliceossômicos vs. autosplicing de Grupo I e Grupo II',
    options: [
      "Ambos utilizam uma guanosina livre externa para atacar o sítio 5' sem formar estruturas circulares",
      "Ambos são removidos exclusivamente por endonucleases e ligases proteicas sem participação de RNA",
      "Ambos utilizam uma adenosina interna para formar um intermediário em laço (lariat), e os snRNAs catalíticos U2/U6 do spliceossomo apresentam forte semelhança estrutural e funcional com os domínios catalíticos dos íntrons de Grupo II",
      "Ambos existem apenas em genes de tRNA de arqueias hipertermofílicas"
    ],
    answer: 2,
    explanation: "Íntrons de Grupo II (autosplicing) e íntrons spliceossômicos compartilham exatamente a mesma química de transesterificação via adenosina interna formando um laço (lariat), e os snRNAs U2/U6 derivam dos domínios catalíticos do Grupo II."
  },
  {
    q: "No debate histórico entre as hipóteses 'Íntrons Precoces' (Intron Early) e 'Íntrons Tardios' (Intron Late), qual é a síntese atualmente aceita pela genômica comparativa?",
    visual: 'intron_evolution_synthesis',
    caption: 'Invasão ancestral de íntrons de Grupo II na eucariogênese seguida de perda diferencial',
    options: [
      "LUCA já possuía spliceossomo completo e todos os procariotos atuais mantêm milhares de íntrons spliceossômicos",
      "Durante a origem dos eucariotos, íntrons móveis de Grupo II vindos do endossimbionte mitocondrial invadiram massivamente os genes nucleares do hospedeiro arqueano, originando os íntrons spliceossômicos; posteriormente, algumas linhagens perderam íntrons (fungos/protistas) e outras os mantiveram (vertebrados)",
      "Os íntrons spliceossômicos surgiram apenas nos mamíferos há 50 milhões de anos",
      "Os éxons de todos os genes eucarióticos correspondem perfeitamente a domínios proteicos sem exceção"
    ],
    answer: 1,
    explanation: "A síntese atual indica que íntrons móveis de Grupo II do endossimbionte alfaproteobacteriano invadiram o genoma nuclear na origem dos eucariotos (o ancestral eucariótico já era rico em íntrons), separando o aparato catalítico (spliceossomo), seguido de perda na maioria das linhagens."
  },
  {
    q: "Quando uma mutação nova sobrevive e atinge frequência populacional superior a 1% (por convenção), passa a ser chamada de polimorfismo. Sobre as classes de polimorfismos humanos, assinale a alternativa correta:",
    visual: 'polymorphism_classes',
    caption: 'Classes de variação genética em populações humanas',
    options: [
      "STRs (microssatélites) são repetições de 1–6 pb com baixíssima taxa de mutação (~10⁻¹¹), sendo inúteis para identificação forense",
      "SNPs ocorrem aproximadamente a cada 1.000 pb entre dois cromossomos humanos e são amplamente usados em mapeamento de doenças, ancestralidade e farmacogenômica",
      "Variações estruturais (deleções, duplicações e inversões >50 pb) nunca ocorrem em indivíduos saudáveis",
      "O polimorfismo impede a adaptação rápida a mudanças ambientais porque exige o surgimento de mutações inéditas após o estresse"
    ],
    answer: 1,
    explanation: "SNPs (~1 a cada 1.000 pb) são a base do mapeamento genético e farmacogenômica; STRs (1–6 pb) têm alta taxa de mutação (~10⁻³ por deslizamento da polimerase) e são usados na genética forense. O polimorfismo funciona como variação em estoque para seleção rápida."
  },
  {
    q: "Segundo a Teoria Neutra da Evolução Molecular (Kimura, 1968), qual é a probabilidade de fixação de uma mutação estritamente neutra nova e qual a condição para que a seleção natural consiga enxergar uma mutação vantajosa?",
    visual: 'kimura_neutral_theory',
    caption: 'Probabilidade de fixação em função da vantagem seletiva (s) e do tamanho efetivo (Ne)',
    options: [
      "Uma mutação neutra fixa-se com probabilidade 100%, e a seleção enxerga qualquer vantagem s > 0 independentemente do tamanho da população",
      "Uma mutação neutra fixa-se com probabilidade 1/(2N) (ritmo de substituição igual à taxa de mutação, base do relógio molecular); se a vantagem seletiva s < ~1/Ne, a mutação comporta-se como neutra e fica sujeita à deriva",
      "Em humanos (Ne ~10⁴), a seleção é muito mais eficiente para fixar vantagens mínimas do que em bactérias (Ne ~10⁸)",
      "O ritmo de substituições neutras depende diretamente do tamanho populacional N, invalidando o uso do relógio molecular"
    ],
    answer: 1,
    explanation: "Pela teoria de Kimura, a taxa de substituição neutra iguala-se à taxa de mutação (fundamento do relógio molecular). Quando s < ~1/Ne, a deriva domina: bactérias (Ne ~10⁸) selecionam vantagens mínimas, enquanto humanos (Ne ~10⁴) deixam mutações fracamente vantajosas ao acaso."
  },
  {
    q: "A evolução da resistência bacteriana a antibióticos reúne em um único problema clínico todos os mecanismos evolutivos estudados. Assinale a alternativa que associa corretamente o mecanismo de resistência à sua origem genética:",
    visual: 'antibiotic_resistance_mechanisms',
    caption: 'Mecanismos genéticos de resistência a antibióticos',
    options: [
      "Inativação enzimática (β-lactamases) -> Exclusivamente perda de porinas por deleção cromossômica",
      "Efluxo aumentado -> Superexpressão de bombas de efluxo causada por mutação regulatória no gene repressor",
      "Alvo alterado (gyrA, rpoB) -> Transferência horizontal obrigatória de retrovírus endógenos",
      "Amplificação gênica -> Processo irreversível causado por substituição sinônima em íntrons"
    ],
    answer: 1,
    explanation: "Resistência envolve mutação pontual no alvo (gyrA, rpoB) ou em porinas (menor entrada), mutação regulatória em repressores (superexpressão de bombas de efluxo), transferência horizontal via plasmídeos/integrons (β-lactamases) e duplicação gênica reversível (amplificação)."
  },
  {
    q: "O estudo das sincitinas em mamíferos (Mi et al., 2000; Lavialle et al., 2013) ilustra de forma exemplar quais fenômenos evolutivos simultâneos?",
    visual: 'syncytin_evolution',
    caption: 'Endogenização retroviral, domesticação e evolução convergente das sincitinas',
    options: [
      "Exclusivamente duplicação do genoma inteiro (poliploidia) compartilhada entre monotremados e aves",
      "Transferência horizontal via endogenização de retrovírus, domesticação de genes virais de envelope (env) para fundir células do sinciciotrofoblasto placentário e evolução convergente por capturas independentes em primatas, roedores e carnívoros",
      "Perda total da placenta em mamíferos eutérios devido à inserção de elementos Alu",
      "Embaralhamento de éxons entre genes mitocondriais e genes de hemoglobina"
    ],
    answer: 1,
    explanation: "As sincitinas (como HERV-W env em humanos) são genes de envelope retroviral capturados na linhagem germinativa e domesticados para formar o sinciciotrofoblasto placentário, tendo sido cooptadas independentemente em diversas ordens de mamíferos (convergência)."
  },
  {
    q: "Sobre o destino das linhagens após a endogenização de um retrovírus na linhagem germinativa de um hospedeiro vertebrado, qual é a trajetória mais comum observada no genoma humano?",
    visual: 'erv_lifecycle',
    caption: 'Da infecção germinativa à fossilização ou domesticação de retrovírus endógenos',
    options: [
      "Todos os retrovírus integrados permanecem produzindo partículas virais infecciosas ativas indefinidamente",
      "Após a integração como provírus e fixação na população, a grande maioria sofre decaimento por mutações e deleções entre LTRs (tornando-se fósseis genômicos que somam ~8% do genoma), enquanto uma minoria é domesticada",
      "Os retrovírus endógenos são imediatamente excisados pelo spliceossomo durante a replicação do DNA",
      "A infecção de células somáticas da pele transmite o provírus diretamente aos descendentes por herança mendeliana"
    ],
    answer: 1,
    explanation: "Apenas a infecção de células germinativas permite transmissão vertical; uma vez integrado como provírus e fixado, a maioria decai por mutações e recombinação entre LTRs (virando fósseis que compõem ~8% do genoma humano), enquanto raros casos são domesticados (ex.: sincitinas)."
  },
  {
    q: "Como o hospedeiro eucariótico se defende da atividade mutagênica contínua dos elementos transponíveis (LINEs, SINEs, ERVs) dentro de seu próprio genoma?",
    visual: 'host_te_defense',
    caption: 'Corrida armamentista intragenômica: silenciamento epigenético de elementos transponíveis',
    options: [
      "Estimulando a transcrição reversa contínua de todos os elementos L1 durante a meiose",
      "Por meio de uma corrida armamentista intragenômica envolvendo metilação do DNA, pequenos RNAs (piRNAs) e proteínas repressoras como KRAB-ZNF que silenciam os elementos",
      "Eliminando todos os íntrons e regiões intergênicas em cada geração embrionária",
      "Substituindo a DNA polimerase eucariótica pela transcriptase reversa viral"
    ],
    answer: 1,
    explanation: "O hospedeiro mantém uma corrida armamentista contra os elementos transponíveis utilizando silenciamento epigenético por metilação do DNA, vias de piRNAs na linhagem germinativa e famílias de proteínas repressoras KRAB-ZNF."
  },
  {
    q: "Qual é a principal diferença entre os mecanismos de autosplicing dos íntrons de Grupo I e dos íntrons de Grupo II?",
    visual: 'group1_vs_group2_splicing',
    caption: 'Comparação estrutural e química entre íntrons de Grupo I e Grupo II',
    options: [
      "Íntrons de Grupo I usam uma guanosina livre externa para atacar o sítio 5' (liberando íntron linear), enquanto íntrons de Grupo II usam uma adenosina interna para formar uma estrutura em laço (lariat)",
      "Íntrons de Grupo I dependem do spliceossomo nuclear humano, enquanto íntrons de Grupo II usam endonucleases de tRNA",
      "Íntrons de Grupo I formam laço (lariat) com timina interna, enquanto íntrons de Grupo II não possuem atividade catalítica",
      "Não há diferença química; ambos ocorrem exclusivamente no núcleo de mamíferos"
    ],
    answer: 0,
    explanation: "Ambos realizam autosplicing (ribozimas), mas os íntrons de Grupo I utilizam uma guanosina livre como cofator nucleofílico, ao passo que os de Grupo II utilizam o grupo 2'-OH de uma adenosina interna, formando um laço (lariat)."
  },
  {
    q: "Na evolução das plantas angiospermas e na agricultura, qual foi o papel seletivo da alopoliploidia na domesticação do trigo panificável (Triticum aestivum)?",
    visual: 'wheat_domestication',
    caption: 'Adição de subgenomas (AABB + DD) e propriedades tecnológicas do glúten',
    options: [
      "A perda do subgenoma D eliminou todas as proteínas de reserva, tornando o grão estéril como a banana triploide",
      "A combinação dos alelos de glutenina do subgenoma D (vindo de Aegilops tauschii) com os subgenomas A e B conferiu à massa a elasticidade necessária para a panificação, sendo selecionada durante a domesticação",
      "A autopoliploidia triploide (3x) permitiu que o trigo se reproduzisse exclusivamente por sementes sem meiose",
      "A hibridização reduziu o tamanho do genoma do trigo em 90% pela expulsão de todos os retrotransposons"
    ],
    answer: 1,
    explanation: "O cruzamento entre Triticum turgidum (AABB, 4x) e Aegilops tauschii (DD, 2x) gerou o trigo hexaploide (AABBDD, 6x), cujos alelos de glutenina do genoma D conferiram elasticidade ideal para panificação, sendo fortemente selecionados na domesticação."
  },
  {
    q: "Por que os microssatélites (STRs) apresentam taxas de mutação por locus de ~10⁻⁵ a 10⁻³ por geração — ordens de grandeza acima da taxa de substituições pontuais (~10⁻⁸)?",
    visual: 'microsatellite_slippage',
    caption: 'Deslizamento da DNA polimerase (replication slippage) em repetições curtas em tandem',
    options: [
      "Porque são alvo preferencial de integração de bacteriófagos temperados",
      "Devido ao 'escorregamento' (slippage) da DNA polimerase durante a replicação de sequências curtas repetidas em tandem (1–6 pb), gerando ganho ou perda de unidades de repetição",
      "Porque são compostos exclusivamente por uracila em vez de timina",
      "Porque sofrem crossing-over desigual apenas em células somáticas pós-mitóticas"
    ],
    answer: 1,
    explanation: "Em repetições curtas em tandem (STRs de 1–6 pb), o escorregamento (slippage) da DNA polimerase ocorre com alta frequência (10⁻⁵ a 10⁻³), tornando esses loci hipervariáveis e ideais para testes de paternidade e identificação forense."
  },
  {
    q: "Observando a história evolutiva dos genomas como um todo, como a genômica moderna sintetiza a relação entre mutação, rearranjos, elementos móveis, deriva e seleção natural?",
    visual: 'genome_evolution_synthesis',
    caption: 'Síntese dos processos geradores de variação e filtros evolutivos',
    options: [
      "Cada genoma atual é produto de um único mecanismo isolado (apenas mutação pontual em procariotos e apenas poliploidia em eucariotos)",
      "Os mecanismos geradores de variação operam em múltiplas escalas (de 1 nt a genomas inteiros) e agem simultaneamente; o genoma observado hoje é o resultado acumulado desses eventos filtrado pela seleção natural e pela deriva genética",
      "A seleção natural elimina 100% das mutações neutras e dos elementos transponíveis em todas as espécies, independentemente do tamanho populacional",
      "O genoma é uma estrutura estática definida na origem da vida que não sofre mais alterações estruturais ou de conteúdo gênico"
    ],
    answer: 1,
    explanation: "Nenhum mecanismo age sozinho: mutações pontuais, duplicações, rearranjos de éxons, transposições, transferências horizontais e perdas operam em diferentes escalas e são continuamente filtrados pela seleção e pela deriva genética ao longo do tempo."
  }
];
