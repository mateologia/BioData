window.questionDatabase.ferramentas = [
        {
          q: "Qual é a sequência lógica e encadeada de etapas obrigatórias em um projeto de sequenciamento de DNA?",
          visual: 'workflow',
          caption: 'O fluxo de etapas encadeadas em um projeto de sequenciamento',
          options: [
            "Montagem in silico → Extração de DNA → Sequenciamento → Preparo de biblioteca",
            "Amostra/Extração de DNA íntegro → Preparo da biblioteca (adaptadores) → Sequenciamento na plataforma → Controle de qualidade (FASTQ/trimagem) → Montagem e análise",
            "Trimagem de leituras → Eletroforese capilar → Adição de primers → Extração fenólica",
            "Anotação de genes → Construção de contigs → Transcrição reversa → Amplificação em emulsão"
          ],
          answer: 1,
          explanation: "Como enfatizado na aula, nenhuma etapa compensa a falha da anterior ('dado ruim na entrada é dado ruim na saída'); o fluxo parte da extração pura, preparo da biblioteca com adaptadores, corrida na máquina, controle de qualidade dos dados brutos e montagem in silico."
        },
        {
          q: "Ao inspecionar visualmente um eletroferograma gerado por sequenciamento de Sanger, como se reconhece um trecho de EXCELENTE qualidade?",
          visual: 'electropherogram',
          caption: 'Eletroferograma de alta qualidade: picos uniformes e linha de base sem ruído',
          options: [
            "Picos sobrepostos e difusos com sinal constante em todas as quatro cores simultaneamente",
            "Picos altos, bem definidos, simétricos, com espaçamento constante entre si e linha de base perfeitamente limpa (sem ruído)",
            "Linha de base irregular com picos largos e achatados abaixo do limiar de fluorescência",
            "Sequência contínua de letras 'N' associada a picos de fluorescência ausentes"
          ],
          answer: 1,
          explanation: "Um eletroferograma confiável exibe picos nítidos, altos e isolados com espaçamento regular entre bases vizinhas e ausência de ruído residual de fundo na linha de base."
        },
        {
          q: "Em relação ao método clássico de Sanger (primeira geração), quais são suas principais vantagens e desvantagens?",
          options: [
            "Vantagens: Maior taxa de erro da indústria e custo nulo por megabase; Desvantagens: Não sequencia amplicons",
            "Vantagens: Alta confiabilidade (>99,9%), leituras de até 1.000 pb e ideal para genes específicos; Desvantagens: Baixo rendimento (throughput), alto custo por megabase e inviável para genomas inteiros",
            "Vantagens: Geração de terabases por corrida; Desvantagens: Impossibilidade de ler fragmentos plasmidiais",
            "Vantagens: Leitura direta por corrente elétrica sem enzimas; Desvantagens: Exige bioinformática massiva de De Bruijn"
          ],
          answer: 1,
          explanation: "O Sanger continua sendo o padrão ouro em confiabilidade analítica e resolução de amplicons pontuais (~500-900 pb), mas possui rendimento reduzido (máximo 96 amostras simultâneas em capilares) e custo proibitivo para montagens de genomas inteiros."
        },
        {
          q: "Qual transformação fundamental marcou a transição da primeira geração (Sanger) para o sequenciamento de segunda geração (NGS)?",
          options: [
            "A eliminação do uso de DNA polimerase, passando a usar apenas microscopia de força atômica",
            "A substituição de reações individuais em capilares por amplificação clonal massiva e sequenciamento de milhões de fragmentos em paralelo (alto rendimento)",
            "O aumento do tamanho de leitura de 900 pb para mais de 1 milhão de pares de bases",
            "O abandono de suportes sólidos e sensores ópticos em favor de papel de filtro"
          ],
          answer: 1,
          explanation: "A segunda geração (NGS) revolucionou a área ao paralelizar a reação: fragmenta o genoma e sequencia milhões a bilhões de leituras clonais simultaneamente na mesma corrida, derrubando o custo por megabase."
        },
        {
          q: "Qual é a diferença operacional e analítica entre leituras Single-End e Paired-End em sequenciadores NGS?",
          visual: 'pairedend',
          caption: 'Arquitetura de leituras pareadas (Paired-end) com distância interna conhecida',
          options: [
            "Single-end lê apenas a fita molde de RNA; Paired-end requer replicação mitocondrial",
            "Single-end sequencia apenas uma das pontas do fragmento; Paired-end sequencia as duas extremidades da mesma molécula com uma distância interna conhecida",
            "Single-end é exclusivo de sequenciamento de terceira geração; Paired-end só existe no método de Sanger",
            "Paired-end descarta o read 2 automaticamente se houver homopolímeros no read 1"
          ],
          answer: 1,
          explanation: "No sequenciamento Paired-End, ambas as pontas do mesmo fragmento de DNA são sequenciadas gerando dois reads; a distância física conhecida entre eles permite ancorar sequências sobre regiões repetitivas e resolver variações estruturais."
        },
        {
          q: "A plataforma Roche 454 foi a pioneira da segunda geração. Qual é a sua base química e qual era sua maior desvantagem?",
          visual: 'pyro',
          caption: 'Cascata enzimática de pirosequenciamento (PPi → ATP → Luz)',
          options: [
            "Baseia-se em sensores de corrente iônica; Desvantagem: Requer temperaturas abaixo de zero",
            "Baseia-se no pirosequenciamento (liberação de PPi convertida em ATP e emissão de luz pela luciferase); Desvantagem: Dificuldade e perda de linearidade na quantificação de homopolímeros",
            "Baseia-se em terminadores reversíveis marcados a laser; Desvantagem: Gera apenas 25 pb por leitura",
            "Baseia-se na clivagem com piperidina; Desvantagem: Alta radiação ionizante no laboratório"
          ],
          answer: 1,
          explanation: "O 454 detectava a luz emitida pela luciferase após a liberação de pirofosfato (PPi); em trechos homopoliméricos (ex.: AAAAA), a incorporação simultânea perde a proporcionalidade linear luminosa a partir da 4ª ou 5ª base, gerando erros frequentes de inserção/deleção."
        },
        {
          q: "A tecnologia Ion Torrent emprega chips semicondutores para sequenciamento. Como funciona a detecção do sinal e qual sua principal limitação?",
          visual: 'iontorrent',
          caption: 'Detecção de prótons H+ liberados pela síntese em poços semicondutores',
          options: [
            "Mede a absorção de luz ultravioleta por fluoróforos; Limitação: Custo de reagentes ópticos",
            "Mede a liberação de íons H⁺ (prótons) e a variação local de pH por transistores de silício a cada base incorporada; Limitação: Problemas de acurácia na resolução de homopolímeros",
            "Mede a condutividade térmica da membrana celular; Limitação: Leituras restritas a 10 pb",
            "Emprega radioatividade com fósforo-32; Limitação: Tempo de meia-vida curto dos reagentes"
          ],
          answer: 1,
          explanation: "A tecnologia semicondutora do Ion Torrent mede diretamente o pulso elétrico gerado pela queda de pH (liberação de H⁺) nos micropoços a cada incorporação. Por ofertar um dNTP por vez sem bloqueador, também padece com homopolímeros longos."
        },
        {
          q: "Em corridas na plataforma Illumina, por que tipicamente observa-se uma queda progressiva do valor Phred (Q) em direção à extremidade final (3') das leituras?",
          options: [
            "Porque os primers se soltam espontaneamente da flow cell no meio da síntese",
            "Devido à perda progressiva de sincronia química (phasing/pre-phasing) das moléculas dentro do mesmo cluster e ao decaimento do sinal fluorescente/enzimático",
            "Porque a temperatura da máquina cai drasticamente para poupar eletricidade",
            "Porque as pontes de hidrogênio entre as fitas sofrem metilação espontânea irreversível"
          ],
          answer: 1,
          explanation: "A queda de qualidade ao longo da leitura ocorre porque as milhares de moléculas em cada cluster perdem a sincronia perfeita de incorporação (algumas atrasam ou adiantam), acumulando ruído de fundo que confunde o sensor ótico nos ciclos finais."
        },
        {
          q: "Quais são as principais vantagens e desvantagens consolidadas da plataforma Illumina?",
          options: [
            "Vantagens: Leituras nativas de 100 kb; Desvantagens: Incapaz de processar RNA-seq",
            "Vantagens: Altíssimo throughput (geração massiva de dados), alta acurácia por base (>99,9%) e versatilidade de protocolos; Desvantagens: Leituras curtas (dificuldade em repetições longas) e viés em regiões de alto teor GC",
            "Vantagens: Dispensa bibliotecas; Desvantagens: Uso exclusivo de capilares de vidro",
            "Vantagens: Equipamentos portáteis de bolso; Desvantagens: Alta taxa de erro randômico (~15%)"
          ],
          answer: 1,
          explanation: "A Illumina domina o mercado pelo imenso rendimento em gigabases e precisão nas chamadas de bases individuais, mas sofre limitações em regiões ricas em GC e suas leituras curtas (50-300 pb) têm dificuldade para transpor regiões repetitivas complexas na montagem."
        },
        {
          q: "Qual é a marca distintiva conceitual da Terceira Geração de sequenciamento em relação às tecnologias de segunda geração (NGS)?",
          options: [
            "O retorno ao uso obrigatório de autorradiografias em placas de poliacrilamida",
            "A leitura em tempo real de moléculas individuais únicas de DNA, dispensando etapas de amplificação clonal por PCR e gerando leituras longas",
            "O confinamento de milhões de bactérias em biorreatores para transcrição forçada",
            "A exigência de bibliotecas marcadas exclusivamente com radioisótopos pesados"
          ],
          answer: 1,
          explanation: "A terceira geração é caracterizada pelo sequenciamento de molécula única em tempo real (sem amplificação por PCR, eliminando seus vieses) e pela capacidade de produzir leituras muito longas (dezenas a centenas de kilobases)."
        },
        {
          q: "A tecnologia Pacific Biosciences (PacBio SMRT) utiliza guias de onda em modo zero (ZMW). Quais são suas principais vantagens e desvantagens?",
          options: [
            "Vantagens: Leituras longas facilitando montagens e detecção de modificações epigenéticas na cinética enzimática; Desvantagens: Alto custo de equipamentos/reagentes e risco de leituras quiméricas",
            "Vantagens: Plataforma mais barata do mercado (< 100 dólares); Desvantagens: Produz apenas leituras de 50 pb",
            "Vantagens: Não utiliza DNA polimerase; Desvantagens: Só sequencia genomas virais de fita simples",
            "Vantagens: Acurácia absoluta de 100% sem necessidade de reads de consenso; Desvantagens: Incompatível com DNA genômico"
          ],
          answer: 0,
          explanation: "PacBio destaca-se por leituras longas (15-25 kb) que resolvem regiões repetitivas e revelam marcas epigenéticas pela velocidade de incorporação da polimerase, tendo como contrapontos o alto investimento em instrumentação/reagentes e taxa de erro em corridas contínuas simples corrigida pelo modo circular HiFi."
        },
        {
          q: "A plataforma Oxford Nanopore (como o MinION) fundamenta-se na leitura física do DNA através de poros. Quais são suas vantagens e desvantagens mais marcantes?",
          visual: 'nanopore',
          caption: 'Sequenciamento em nanoporo por translocação de fita nativa',
          options: [
            "Vantagens: Dependência mandatória de amplificação em emulsão; Desvantagens: Leituras restritas a 200 pb",
            "Vantagens: Leituras ultralongas (até >1 Mb), equipamento compacto/portátil alimentado por USB e baixo custo inicial; Desvantagens: Células de fluxo descartáveis e taxa de erro individual mais elevada",
            "Vantagens: Eliminação total de computadores para análise; Desvantagens: Falta de reprodutibilidade em DNA humano",
            "Vantagens: Leitura indireta por conversão em ATP; Desvantagens: Necessidade de lasers infravermelhos"
          ],
          answer: 1,
          explanation: "O Nanopore permite sequenciamento direto no campo em tempo real via portas USB com leituras que podem ultrapassar megabases de comprimento, mas possui uma taxa de erro bruta por base superior às plataformas de síntese e flow cells com tempo de vida útil limitado."
        },
        {
          q: "Qual é o princípio bioquímico fundamental responsável pela interrupção da síntese da cadeia polinucleotídica no sequenciamento de Sanger?",
          visual: 'ddntp',
          caption: 'Comparação estrutural entre dNTP e ddNTP',
          options: [
            "A degradação enzimática dos primers por exonucleases dependentes de temperatura elevada",
            "A clivagem química das bases púricas por tratamento subsequente com piperidina e dimetilsulfato",
            "A desnaturação irreversível da DNA polimerase ao entrar em contato com nucleotídeos fluorescentes",
            "A incorporação de didesoxinucleotídeos (ddNTPs) que carecem do grupo 3'-OH na ribose"
          ],
          answer: 3,
          explanation: "Os ddNTPs possuem um átomo de hidrogênio no carbono 3' em vez da hidroxila (3'-OH); sem essa hidroxila livre, a DNA polimerase não consegue formar a próxima ligação fosfodiéster."
        },
        {
          q: "Na avaliação de qualidade de dados de sequenciamento, a escala Phred atribui uma pontuação Q a cada base chamada. O que significa um Phred score Q=30?",
          options: [
            "Uma probabilidade de erro de 1 em 1.000 bases chamadas (acurácia de 99,9%)",
            "Uma probabilidade de erro de 1 em 10 bases chamadas (acurácia de 90,0%)",
            "Uma probabilidade de erro de 1 em 10.000 bases chamadas (acurácia de 99,99%)",
            "Uma probabilidade de erro de 1 em 100 bases chamadas (acurácia de 99,0%)"
          ],
          answer: 0,
          explanation: "Pela fórmula Phred Q = -10 · log10(P), quando Q=30, P = 10⁻³ = 0,001, ou seja, 1 erro a cada 1.000 bases chamadas (99,9% de acurácia)."
        },
        {
          q: "Na plataforma Illumina (Next-Generation Sequencing), qual é a estratégia utilizada para amplificar o sinal e gerar leituras clonais na flow cell?",
          visual: 'bridge',
          caption: 'Amplificação em ponte gerando clusters clonais na lâmina de fluxo',
          options: [
            "Amplificação em ponte (bridge amplification) formando aglomerados locais densos (clusters)",
            "Translocação de fita única por nanoporos de membrana sem necessidade de amplificação prévia",
            "Pirosequenciamento em microgotas isoladas por emulsão água-óleo contendo esferas magnéticas",
            "Confinamento de uma única polimerase em câmaras ópticas de guia de ondas em modo zero (ZMW)"
          ],
          answer: 0,
          explanation: "Na Illumina, fragmentos com adaptadores ligam-se aos oligonucleotídeos da superfície da flow cell e dobram-se em 'pontes' durante ciclos térmicos de amplificação em fase sólida, gerando os clusters clonais."
        },
        {
          q: "A tecnologia Illumina utiliza a química de 'Sequenciamento por Síntese' (SBS) com terminadores reversíveis. Qual é a grande vantagem prática desse bloqueio químico reversível?",
          options: [
            "Garante a incorporação de apenas uma única base por ciclo, prevenindo erros em homopolímeros",
            "Permite sintetizar fragmentos contínuos de mais de 100 kilobases sem interrupção óptica",
            "Dispensa totalmente o uso de lasers ou detectores fluorescentes no equipamento de leitura",
            "Impede a perda de sincronia (phasing) ao longo de corridas longas superiores a mil ciclos"
          ],
          answer: 0,
          explanation: "Ao usar nucleotídeos terminadores reversíveis, cada ciclo incorpora exatamente um dNTP marcado, evitando que trechos de bases repetidas (homopolímeros) incorporem múltiplas bases de uma só vez de modo descontrolado."
        },
        {
          q: "Um pesquisador deseja determinar a profundidade de cobertura teórica (C) para o sequenciamento de um genoma bacteriano de 5 Mb (5×10⁶ pb). Ele gerou 2×10⁶ leituras com comprimento médio de 150 pb. Qual é a cobertura alcançada?",
          options: [
            "30x",
            "120x",
            "15x",
            "60x"
          ],
          answer: 3,
          explanation: "A cobertura é calculada por C = (N × L) / G. Substituindo os valores: C = (2×10⁶ × 150) / (5×10⁶) = 300×10⁶ / 5×10⁶ = 60x."
        },
        {
          q: "Na montagem de novo de genomas baseada em leituras curtas (short reads), qual estrutura de dados algorítmica é amplamente empregada para lidar com a sobreposição de k-mers?",
          visual: 'debruijn',
          caption: 'Grafo de De Bruijn montado com sobreposição de k-mers',
          options: [
            "Matrizes de substituição PAM250",
            "Tabelas de hidropatia de Kyte-Doolittle",
            "Grafos de De Bruijn",
            "Árvores filogenéticas de Neighbour-Joining"
          ],
          answer: 2,
          explanation: "Montadores modernos de leituras curtas dividem os reads em substrings de tamanho k (k-mers) e constroem Grafos de De Bruijn, onde nós e arestas representam sobreposições exatas de tamanho k-1."
        },
        {
          q: "Em relatórios estatísticos de montagem genômica, a métrica N50 é padrão para avaliar a continuidade dos dados. O que representa o valor de N50?",
          visual: 'n50_graph',
          caption: 'Definição visual de contiguidade N50',
          options: [
            "A média aritmética simples do comprimento de todos os contigs gerados pelo montador",
            "A quantidade numérica de contigs que cobrem exatamente metade do comprimento de um cromossomo",
            "O percentual absoluto de bases sequenciadas com pontuação de qualidade Phred superior a 50",
            "O comprimento do contig tal que contigs deste tamanho ou maiores somam 50% do tamanho total da montagem"
          ],
          answer: 3,
          explanation: "O N50 é o comprimento do contig no ponto em que, ao somar os contigs ordenados do maior para o menor, atinge-se metade (50%) do tamanho total acumulado da montagem."
        },
        {
          q: "Para avaliar a qualidade de uma montagem genômica quanto ao conteúdo biológico e completude gênica (e não apenas fragmentação), utiliza-se a ferramenta BUSCO. Qual é o fundamento dessa análise?",
          options: [
            "A verificação da ausência de leituras quiméricas por medição da corrente de íons nos poros",
            "O cálculo da porcentagem de bases timina e adenina nos elementos de terminação do óperon",
            "A contagem manual de sítios de restrição enzimática para a enzima de corte EcoRI no cromossomo",
            "A quantificação da presença de genes ortólogos conservados de cópia única esperados para aquela linhagem"
          ],
          answer: 3,
          explanation: "O BUSCO (Benchmarking Universal Single-Copy Orthologs) afere a completude da montagem verificando se conjuntos de genes essenciais e conservados de cópia única específicos do grupo taxonômico foram recuperados intactos."
        },
        {
          q: "Duas montagens do MESMO genoma (100 Mb): X → N50 = 3,0 Mb, L50 = 10, BUSCO completos = 96%. Y → N50 = 90 kb, L50 = 260, BUSCO completos = 72%. Qual interpretação é correta?",
          options: [
            "Y é melhor porque o L50 maior indica mais contigs bem montados",
            "X é superior nas duas dimensões: mais contígua (N50 maior, L50 menor) e mais completa (BUSCO maior)",
            "X é pior porque o número menor de contigs (L50 = 10) indica perda de informação",
            "As montagens são equivalentes, pois o BUSCO independe da contiguidade"
          ],
          answer: 1,
          explanation: "Quanto maior o N50 e menor o L50, mais contígua e menos fragmentada é a montagem; associado a um percentual de BUSCO superior (96% vs 72%), a montagem X é claramente superior tanto em continuidade física quanto em integridade gênica."
        },
        {
          q: "Sobre o fluxo de um projeto de sequenciamento e seus conceitos, assinale a afirmação correta:",
          options: [
            "O controle de qualidade ocorre antes da extração do DNA, para decidir se vale sequenciar",
            "Um 'read' corresponde ao genoma inteiro já montado, e a biblioteca é o produto da anotação",
            "A montagem acontece antes do sequenciamento, orientando quais fragmentos gerar",
            "A 'biblioteca' é o conjunto de fragmentos com adaptadores prontos para o sequenciamento"
          ],
          answer: 3,
          explanation: "Uma biblioteca de sequenciamento consiste na coleção de fragmentos de DNA (ou cDNA) de tamanho selecionado com adaptadores moleculares específicos ligados nas duas extremidades para ancoragem e priming na plataforma."
        },
        {
          q: "Em uma leitura de sequenciamento, a base na posição 20 tem score Phred Q = 30 e a base na extremidade final (posição 150) tem Q = 13. Qual afirmação está correta?",
          options: [
            "A queda ocorre porque a DNA polimerase se esgota completamente já no primeiro ciclo de síntese",
            "A base Q13 é mais confiável, pois valores menores de Q indicam menor probabilidade de erro",
            "As duas bases têm a mesma confiabilidade, pois o Phred não depende da posição na leitura",
            "A base Q30 é mais confiável (P ≈ 0,001) que a Q13 (P ≈ 0,05), sendo típica a queda de Q na extremidade da leitura"
          ],
          answer: 3,
          explanation: "Q30 indica 99,9% de acurácia (P=0,001), enquanto Q13 corresponde a ~95% (P≈0,05). Em plataformas como Illumina, a qualidade cai progressivamente em direção à extremidade 3' devido à perda de sincronia (phasing) e decaimento de sinal."
        },
        {
          q: "Qual é a diferença funcional entre o ddNTP do método de Sanger e o terminador utilizado no sequenciamento empregado na plataforma Illumina?",
          options: [
            "O ddNTP para a síntese de forma DEFINITIVA; o terminador da Illumina bloqueia o 3' de forma REVERSÍVEL, sendo clivado a cada ciclo",
            "Ambos param a síntese definitivamente, diferindo apenas no suporte físico (capilar vs flow cell)",
            "O ddNTP é reversível e o terminador da Illumina é definitivo — o oposto do observado",
            "O terminador da Illumina não tem fluoróforo e depende de prótons H+ para gerar sinal"
          ],
          answer: 0,
          explanation: "No método de Sanger o ddNTP carece irreversivelmente do 3'-OH gerando terminação final; na Illumina, o nucleotídeo possui um grupo bloqueador 3' e fluoróforo que são clivados quimicamente após a captura da imagem para permitir o ciclo seguinte."
        },
        {
          q: "Deseja-se sequenciar um genoma repleto de elementos de transposição recentes e famílias gênicas em tandem muito parecidas. Qual estratégia de sequenciamento seria mais adequada?",
          options: [
            "Apenas short reads de 50 pb em baixa cobertura (5x), pois bastam para atravessar qualquer repetição",
            "Sanger de uma biblioteca de cDNA, dispensando o DNA genômico",
            "Somente aumentar a cobertura de short reads para 200x, o que elimina a ambiguidade das repetições",
            "Leituras longas (long reads), atravessando as repetições"
          ],
          answer: 3,
          explanation: "Leituras curtas mapeiam de forma ambígua em regiões idênticas repetidas, quebrando a montagem em pequenos contigs; leituras longas (PacBio HiFi ou Nanopore) conseguem cobrir a repetição e ancorar em regiões flanqueadoras únicas."
        },
        {
          q: "Uma equipe sequenciou uma bactéria SEM genoma de referência próximo disponível e quer descobrir novos genes e grandes rearranjos cromossômicos. Qual estratégia é adequada?",
          options: [
            "Montagem de novo, pois não depende de referência e revela novidades",
            "Montagem por referência contra qualquer bactéria, pois é sempre mais precisa que a de novo",
            "Montagem de novo, mas ela é incapaz de detectar variantes estruturais",
            "Nenhuma montagem é necessária: os reads já constituem o genoma completo"
          ],
          answer: 0,
          explanation: "A montagem por referência impõe um 'viés de molde', forçando os reads a se alinharem a um modelo preexistente e mascarando rearranjos inéditos; a montagem de novo reconstrói o genoma a partir da sobreposição das leituras sem qualquer viés."
        },
        {
          q: "Dois sequenciamentos do mesmo genoma bacteriano apresentaram profundidades diferentes: amostra P (60x) e amostra Q (8x). O que se espera da montagem de novo da amostra Q em relação à P?",
          options: [
            "A amostra Q terá montagem melhor, pois menos reads reduzem o ruído",
            "A amostra Q terá cobertura irregular, mais lacunas e contigs mais curtos",
            "As duas montagens serão idênticas, pois a cobertura não afeta a contiguidade",
            "A amostra Q terá maior N50, porque baixa cobertura força contigs mais longos"
          ],
          answer: 1,
          explanation: "Uma cobertura de apenas 8x é insuficiente para montagem de novo de genomas (o recomendado é 50-100x); regiões do genoma deixarão de ser amostradas aleatoriamente, gerando quebras no grafo de montagem, lacunas (gaps) e contigs muito curtos."
        }
      ];
