window.questionDatabase.estrutura = [
        {
          q: "Qual é a fronteira arquitetônica decisiva que separa os genomas procarióticos dos eucarióticos?",
          visual: 'cellular',
          caption: 'Arquitetura celular procariótica vs eucariótica',
          options: [
            "A presença de replicação semiconservativa exclusiva em procariotos",
            "A ausência de membrana nuclear e organelas em procariotos contra o núcleo compartimentalizado nos eucariotos",
            "O uso exclusivo de ribonucleotídeos como genoma pelos eucariotos",
            "A existência de ribossomos apenas nas linhagens de eucariotos multicelulares"
          ],
          answer: 1,
          explanation: "A fronteira decisiva é a organização celular: procariotos têm nucleoide sem membrana e sem organelas; eucariotos têm núcleo delimitado e organelas endomembranares com genomas próprios."
        },
        {
          q: "Do ponto de vista molecular funcional, qual é a definição correta de um 'gene'?",
          visual: 'gene_def',
          caption: 'Produtos possíveis da transcrição gênica',
          options: [
            "Qualquer sequência de DNA que codifica exclusivamente uma cadeia polipeptídica",
            "Uma sequência de nucleotídeos necessária e suficiente para a síntese de um polipeptídeo ou de uma molécula estável de RNA (rRNA, tRNA)",
            "Apenas o trecho contendo as regiões reguladoras promotoras e terminadoras",
            "Todo segmento cromossômico que obrigatoriamente sofre splicing alternativo"
          ],
          answer: 1,
          explanation: "Um gene é a sequência de nucleotídeos necessária e suficiente para gerar um produto funcional: um polipeptídeo ou uma molécula de RNA estável (como rRNA e tRNA)."
        },
        {
          q: "O que constitui o genoma de uma célula e qual a sua principal função biológica?",
          options: [
            "É o conjunto de todas as enzimas ativas no citosol, servindo como motor catalítico",
            "A informação genética total (genes e demais elementos de DNA), atuando como repositório replicativo da informação",
            "Apenas as sequências de RNA mensageiro expressas em um momento fisiológico específico",
            "O complexo proteico nuclear responsável pelo empacotamento das histonas"
          ],
          answer: 1,
          explanation: "O genoma engloba toda a informação genética celular (genes estruturais, regiões reguladoras e DNA intergênico/repetitivo), funcionando como o repositório replicativo da vida."
        },
        {
          q: "Na relação 'Genótipo x Fenótipo', como se define a interação com o ambiente?",
          options: [
            "O fenótipo é fixo e imutável pelo ambiente após a fertilização",
            "Fenótipo = genótipo + ambiente: o mesmo genótipo pode produzir fenótipos diferentes em condições ambientais distintas",
            "O fenótipo dita retroativamente a sequência de nucleotídeos do genótipo nuclear",
            "Genótipo corresponde às características visíveis e fenótipo à constituição alélica"
          ],
          answer: 1,
          explanation: "Genótipo é a constituição gênica; fenótipo são os traços observáveis. Fenótipo resulta da interação do genótipo com o meio (Fenótipo = Genótipo + Ambiente)."
        },
        {
          q: "O Paradoxo do Valor C descreve uma observação clássica sobre o tamanho dos genomas. O que esse paradoxo evidencia?",
          options: [
            "A constância estrita da proporção de bases púricas e pirimídicas entre diferentes linhagens filogenéticas",
            "A ausência de correlação direta entre o tamanho do genoma e a complexidade biológica do organismo",
            "A relação inversamente proporcional obrigatória entre a densidade de íntrons e o número de éxons",
            "A dependência direta entre a taxa de mutação mitocondrial e o tamanho total do DNA celular"
          ],
          answer: 1,
          explanation: "O Paradoxo do Valor C demonstra que o tamanho do genoma não acompanha a complexidade morfofisiológica: salamandras e certas plantas possuem genomas dezenas de vezes maiores que o humano."
        },
        {
          q: "Durante a rápida divisão celular bacteriana a partir de uma única origem circular (oriC), observa-se o efeito de dosagem gênica porque:",
          options: [
            "Ocorre transposição contínua de elementos móveis em direção ao septo de divisão",
            "Os plasmídeos se recombinam na terminação terC duplicando o número de operons",
            "Novas rodadas de replicação iniciam-se em oriC antes do término da anterior, duplicando genes proximais",
            "A DNA polimerase bacteriana desacelera na fita contínua em direção a terC"
          ],
          answer: 2,
          explanation: "Em replicação acelerada, novas forquilhas partem de oriC antes que a divisão anterior acabe, mantendo temporariamente genes próximos a oriC em maior número de cópias do que os próximos a terC."
        },
        {
          q: "Em genomas bacterianos, qual é a principal característica funcional da organização em óperons?",
          visual: 'operon',
          caption: 'Estrutura típica de um óperon procariótico',
          options: [
            "A remoção obrigatória de íntrons por spliceossomos antes do início da tradução",
            "A transcrição de múltiplos genes sob controle do mesmo promotor em um único mRNA policistrônico",
            "A presença exclusiva de promotores bidirecionais que silenciam genes adjacentes",
            "A adição pós-transcricional de pontes de poli-A no nucleoide"
          ],
          answer: 1,
          explanation: "Óperons organizam genes de vias metabólicas comuns sob o mesmo promotor, permitindo transcrição coordenada num único mRNA policistrônico."
        },
        {
          q: "O que caracteriza o 'acoplamento traducional' em transcritos policistrônicos procarióticos?",
          options: [
            "O ribossomo traduz apenas o último cístron do mRNA e degrada os anteriores",
            "A tradução de um cístron proximal pelo ribossomo facilita e favorece a iniciação da tradução no cístron seguinte",
            "Cada cístron necessita de um RNA transportador modificado com cauda poli-A",
            "A tradução só se inicia após a clivagem química das regiões intercistrônicas por endonucleases"
          ],
          answer: 1,
          explanation: "No acoplamento traducional, a proximidade física entre cístrons permite que ribossomos terminando a síntese de um polipeptídeo sejam recrutados quase que imediatamente para o sítio de Shine-Dalgarno seguinte."
        },
        {
          q: "Em bactérias e vírus com genomas compactos, a sobreposição de genes (overlapping genes):",
          options: [
            "Ocorre em ~27% dos genes bacterianos, compartilhando sequências na mesma fita ou em fitas opostas em fases de leitura distintas",
            "É um erro genético letal que sempre provoca a parada imediata da polimerase",
            "Exige a duplicação prévia de todo o nucleoide por transposases",
            "Ocorre exclusivamente no sítio de ligação do peptídeo sinalizador"
          ],
          answer: 0,
          explanation: "Genomas compactos usam sobreposição de fases de leitura (unidirecional, divergente ou convergente) para codificar múltiplos polipeptídeos a partir do mesmo trecho de DNA."
        },
        {
          q: "Como se caracterizam funcionalmente os elementos genéticos móveis?",
          options: [
            "Proteínas de membrana que transportam vesículas citoplasmáticas",
            "Sequências de ácidos nucleicos capazes de mudar de posição no genoma ou de se transferir entre células",
            "Cromossomos supernumerários que não participam da segregação celular",
            "Polímeros estruturais de tubulina responsáveis pela divisão binária"
          ],
          answer: 1,
          explanation: "Elementos genéticos móveis (transposons, plasmídeos, bacteriófagos) são fragmentos que possuem maquinaria ou sinais para se mover e reordenar informação genética."
        },
        {
          q: "Quais são as características moleculares típicas de plasmídeos bacterianos?",
          options: [
            "Moléculas lineares de RNA de fita simples com capsídeo icosaédrico",
            "Moléculas de DNA de fita dupla geralmente circulares, extracromossômicas e de replicação autônoma",
            "Fragmentos de histonas modificadas integradas ao nucleoide central",
            "Vesículas lipídicas que armazenam ribossomos livres"
          ],
          answer: 1,
          explanation: "Plasmídeos são replicons acessórios, com DNA fita dupla circular, conferindo vantagens adaptativas (como resistência a antibióticos ou fatores de virulência)."
        },
        {
          q: "Quais são os três mecanismos canônicos de transferência horizontal de genes (HGT) em procariotos?",
          options: [
            "Conjugação (contato célula-célula), transformação (DNA livre) e transdução (mediada por bacteriófagos)",
            "Mitose assimétrica, meiose redutiva e fecundação externa",
            "Splicing, capeamento e cauda poli-A",
            "Crossover meiótico, translocação e fissão binária"
          ],
          answer: 0,
          explanation: "HGT ocorre por transformação (absorção de fragmentos do meio), conjugação (transferência física via pilus) e transdução (vetorização acidental por bacteriófagos)."
        },
        {
          q: "Como se divide a organização estrutural do genoma nuclear eucariótico?",
          options: [
            "Apenas em DNA circular policistrônico sem qualquer sequência repetitiva",
            "Em DNA de cópia única (genes, íntrons, regiões intergênicas) e DNA repetitivo (genes em tandem, famílias e sequências satélites)",
            "Exclusivamente em ilhas de retrovírus inativos e ribozimas catalíticas",
            "Em DNA de fita simples linear associado a proteossomos"
          ],
          answer: 1,
          explanation: "O genoma eucariótico é dividido entre frações de cópia única (que incluem éxons funcionais e sequências reguladoras) e vastas porções de DNA repetitivo disperso ou em tandem."
        },
        {
          q: "Qual é a composição estrutural e a extensão de DNA associada à partícula central do nucleossomo?",
          visual: 'nucleosome',
          caption: 'Partícula elementar da cromatina',
          options: [
            "Cerca de 147 pb de DNA enrolados ao redor de um octâmero de proteínas histonas",
            "Mais de 5.000 pb ancorados exclusivamente a moléculas de RNA polimerase",
            "Uma sequência curta de 20 pb ligada a receptores de membrana nuclear",
            "Filamentos de actinina conectados por pontes de enxofre"
          ],
          answer: 0,
          explanation: "O nucleossomo consiste em ~147 pares de bases de DNA dando aproximadamente 1,65 voltas sobre o octâmero de histonas (duas cópias de H2A, H2B, H3 e H4)."
        },
        {
          q: "Na hierarquia de compactação do DNA eucariótico, qual é a sequência progressiva correta?",
          options: [
            "Cromossomo metafásico → Nucleossomo → DNA dupla hélice",
            "Dupla hélice (2 nm) → 'Contas em colar' (11 nm) → Fibra de 30 nm → Alças/Scaffold (300-700 nm) → Cromossomo metafásico (1400 nm)",
            "Fibra de 30 nm → Plasmídeo condensado → Nucleoide → Carioteca",
            "Éxon → Transcrito primário → Spliceossomo → Cromômero"
          ],
          answer: 1,
          explanation: "A cromatina se condensa partindo da fita nua (2 nm), passando pelo colar de nucleossomos (11 nm), fibras compactadas (30 nm), alças em arcabouço proteico até o nível máximo no cromossomo mitótico (1400 nm)."
        },
        {
          q: "O que caracteriza a poliploidia observada com frequência em genomas de plantas cultivadas, como o morango (Fragaria x ananassa)?",
          options: [
            "A perda total de cromossomos sexuais funcionais",
            "A presença de múltiplos conjuntos cromossômicos completos (ex.: 8n = octaploide)",
            "A substituição do DNA genômico por fita dupla circular bacteriana",
            "A ausência de transcrição gênica por hipermetilação generalizada"
          ],
          answer: 1,
          explanation: "Poliploidia é a posse de mais de dois conjuntos cromossômicos homólogos completos (como os 8 conjuntos cromossômicos presentes no morango octaploide)."
        },
        {
          q: "A descontinuidade da unidade transcricional em eucariotos caracteriza-se fundamentalmente por:",
          options: [
            "Genes divididos em éxons (regiões maduras) intercalados por íntrons (removidos durante o processamento do RNA)",
            "Genes que compartilham o mesmo promotor sem interrupção de bases",
            "Cístrons sequenciais regulados por um único operador proximal",
            "Sequências de DNA que codificam simultaneamente duas extremidades 5' de poli-A"
          ],
          answer: 0,
          explanation: "Em eucariotos, a unidade transcricional inicial contém íntrons que são removidos e éxons que são retidos na montagem do RNA mensageiro maduro."
        },
        {
          q: "Quais modificações moleculares essenciais transformam o pré-mRNA eucariótico em mRNA maduro competente para tradução citoplasmática?",
          options: [
            "Adição do cap 5', clivagem e poliadenilação na extremidade 3' e splicing (remoção dos íntrons)",
            "Empacotamento em octâmeros de histonas e transposição de retrovírus",
            "Ligação a plasmídeos circulares e oxidação mitocondrial",
            "Fosforilação direta da guanina por DNA polimerases"
          ],
          answer: 0,
          explanation: "O transcrito primário passa por capping na ponta 5', splicing para excisar íntrons e adição de cauda poli-A na ponta 3' antes de ser exportado para o citoplasma."
        },
        {
          q: "Comparando a arquitetura básica dos genes procarióticos e eucarióticos:",
          options: [
            "Procariotos possuem íntrons longos e eucariotos possuem arranjos exclusivos em operons",
            "Procariotos apresentam colinearidade contínua e mRNAs policistrônicos; eucariotos têm íntrons, promotores monocistrônicos e modificações no mRNA",
            "Ambos dependem obrigatoriamente de TATA boxes e fatores basais com enhancer distal",
            "Genes de procariotos sofrem splicing alternativo com auxílio do spliceossomo"
          ],
          answer: 1,
          explanation: "Genes procarióticos são contínuos (colineares com a proteína) e operam em operons; genes eucarióticos são interrompidos por íntrons, transcritos individualmente e requerem processamento complexo."
        },
        {
          q: "Qual é o principal impacto biológico do splicing alternativo no proteoma eucariótico?",
          visual: 'splicing',
          caption: 'Geração de diferentes variantes a partir de um único gene',
          options: [
            "Garante que cada gene produza rigidamente apenas uma única conformação proteica",
            "Permite que um mesmo transcrito primário gere múltiplos mRNAs maduros e isoformas proteicas distintas, superando o número de genes",
            "Inibe a tradução dos ribossomos no retículo endoplasmático rugoso",
            "Converte DNA não codificante em pseudogenes funcionais por mutagênese"
          ],
          answer: 1,
          explanation: "Ao combinar diferentes combinações de éxons, o splicing alternativo possibilita que uma espécie codifique centenas de milhares de isoformas a partir de um número limitado de genes."
        },
        {
          q: "Como se organizam os genes de histonas e de rRNAs classificados como 'repetições codificantes em tandem'?",
          options: [
            "Como sequências repetidas em blocos contíguos ordenados lado a lado no genoma, garantindo alta demanda transcricional",
            "Como cópias dispersas exclusivamente no interior de plasmídeos extracromossômicos",
            "Como pseudogenes truncados sem capacidade de ligação a promotores",
            "Como sequências invertidas que atuam como elementos transponíveis autônomos"
          ],
          answer: 0,
          explanation: "Genes de histonas e rRNAs organizam-se em arranjos contíguos repetidos em tandem para suprir a alta demanda de produtos requerida pela célula durante a divisão."
        },
        {
          q: "Como se diferenciam os microssatélites, minissatélites e macrossatélites pelo tamanho de sua unidade repetitiva?",
          options: [
            "Microssatélites: 1-9 pb; Minissatélites: 10-100 pb; Macrossatélites: > 100 pb",
            "Microssatélites: > 1000 pb; Minissatélites: 500 pb; Macrossatélites: 2 pb",
            "Microssatélites: éxons codificantes; Minissatélites: íntrons; Macrossatélites: promotores",
            "Não há diferença estrutural além do teor estrito de pares de base G-C"
          ],
          answer: 0,
          explanation: "DNA satélite classifica-se pelo tamanho do bloco repetido em microssatélites (1 a 9 pb, ex: STRs), minissatélites (10 a 100 pb, ex: VNTRs) e macrossatélites (> 100 pb)."
        },
        {
          q: "O que fundamenta a elevada taxa de polimorfismo dos microssatélites e sua associação com patologias como as ataxias espinocerebelares?",
          options: [
            "A alta estabilidade mecânica que impede sua replicação pela polimerase",
            "O escorregamento da polimerase (slippage) e crossing-over desigual gerando expansões instáveis de trincas repetidas",
            "A excisão constante catalisada por enzimas de restrição bacterianas",
            "A inserção obrigatória de bacteriófagos de fita simples no sítio de início da tradução"
          ],
          answer: 1,
          explanation: "Repetições simples sofrem deslizamento replicativo e crossing-over desigual com frequência de mutação elevada (~10⁻³); quando ocorrem expansões anormais de trinucleotídeos, deflagram doenças neurodegenerativas."
        },
        {
          q: "Centrômeros e telômeros são regiões cromossômicas essenciais compostas predominantemente por DNA satélite não codificante. Quais são suas respectivas funções?",
          options: [
            "Ambos codificam as subunidades alfa e beta da hemoglobina humana",
            "Centrômeros asseguram a segregação correta dos cromossomos na divisão; telômeros protegem as extremidades contra degradação e fusões",
            "Centrômeros iniciam a transcrição e telômeros abrigam os fatores de splicing alternativo",
            "Centrômeros duplicam o cromossomo mitocondrial e telômeros realizam a tradução cap-independente"
          ],
          answer: 1,
          explanation: "Centrômeros servem de ancoragem ao cinetócoro para segregação meiótica/mitótica; telômeros preservam a estabilidade das pontas cromossômicas contra erosão."
        },
        {
          q: "No genoma humano, qual das opções descreve corretamente os retrotransposons sem repetições terminais longas (sem LTR)?",
          visual: 'piechart',
          caption: 'Composição de retrotransposons humanos',
          options: [
            "LINEs (longos, ~6-7 kb, 21% do genoma, codificam transcriptase reversa) e SINEs (curtos, 100-300 pb, 13% do genoma, não autônomos como Alu)",
            "Exclusivamente bacteriófagos integrados que perfazem menos de 0,01% do total",
            "Transposons de corte e cola que não utilizam qualquer intermediário de RNA",
            "Éxons móveis que formam os canais de sódio e potássio"
          ],
          answer: 0,
          explanation: "Retrotransposons sem LTR compõem mais de um terço do genoma humano: LINEs são elementos autônomos longos e SINEs são elementos curtos dependentes da maquinaria enzimática dos LINEs."
        },
        {
          q: "O que a preservação de blocos sintênicos entre genomas de espécies divergentes (ex.: esponjas, medusas e vertebrados) demonstra?",
          options: [
            "Que as espécies não sofreram mutações pontuais ao longo do tempo",
            "A conservação da ordem e arranjo de grupos de genes ao longo dos cromossomos, atuando como marcador filogenético",
            "A perda irreversível de íntrons em todas as linhagens metazoárias",
            "A síntese artificial de ribossomos em laboratório"
          ],
          answer: 1,
          explanation: "Sintenia é a conservação da ordem relativa de blocos de genes ao longo dos cromossomos entre espécies divergentes, permitindo reconstituir a arquitetura cromossômica de ancestrais comuns."
        },
        {
          q: "De acordo com a teoria endossimbiótica, de quais linhagens procarióticas derivaram as mitocôndrias e os cloroplastos, respectivamente?",
          options: [
            "Mitocôndrias de Archaea metanogênicas e cloroplastos de vírus gigantes de DNA",
            "Mitocôndrias de Alphaproteobacteria e cloroplastos de Cyanobacteria ancestrais",
            "Ambas surgiram exclusivamente de invaginações autogênicas da carioteca hospedeira",
            "Mitocôndrias de fungos ascomicetos e cloroplastos de algas marrons"
          ],
          answer: 1,
          explanation: "Evidências genômicas e bioquímicas mostram que mitocôndrias evoluíram a partir de α-proteobactérias engolfadas e os plastídeos a partir de cianobactérias fotossintetizantes."
        },
        {
          q: "Quais são as características moleculares típicas compartilhadas pelos genomas de mitocôndrias e cloroplastos?",
          options: [
            "Genomas lineares altamente condensados com histonas nucleares em octâmeros",
            "DNA fita dupla, em geral circular, ausência ou raridade de íntrons, organização em operons e múltiplas cópias por organela",
            "Presença constante de cap 5' e caudas poli-A em todos os seus transcritos",
            "Ausência completa de genes para rRNA ou síntese proteica própria"
          ],
          answer: 1,
          explanation: "Organelas conservam traços do genoma bacteriano original: DNA circular fita dupla, cópias múltiplas por organela, ausência de histonas, organização em operons e genomas compactos."
        },
        {
          q: "Qual é a extensão e o conteúdo gênico do genoma mitocondrial humano (mtDNA)?",
          visual: 'mtdna',
          caption: 'Genoma mitocondrial humano circular',
          options: [
            "Cerca de 3,2 bilhões de pares de bases distribuídos em 23 cromossomos lineares",
            "16.569 pares de bases, codificando 13 polipeptídeos da cadeia respiratória, 22 tRNAs e 2 rRNAs",
            "50.000 pb com dezenas de operons de resistência a antimicrobianos",
            "Exclusivamente 3 genes de histonas e regiões teloméricas"
          ],
          answer: 1,
          explanation: "O mtDNA humano possui 16.569 pb e codifica 37 genes essenciais: 13 proteínas de fosforilação oxidativa, 22 tRNAs e 2 rRNAs (12S e 16S)."
        },
        {
          q: "Como se definem os conceitos de 'herança materna' e 'heteroplasmia' no contexto mitocondrial?",
          options: [
            "Herança materna refere-se à transmissão exclusiva de genes nucleares; heteroplasmia à mutação dos centrômeros",
            "O mtDNA é transmitido predominantemente pela linhagem materna; a heteroplasmia é a coexistência de variantes normais e mutadas de mtDNA na mesma célula",
            "Heteroplasmia é a presença de ribossomos bacterianos no retículo endoplasmático",
            "Ambos os conceitos aplicam-se estritamente à segregação mendeliana de genes autossômicos"
          ],
          answer: 1,
          explanation: "Em mamíferos, as mitocôndrias são herdadas quase que exclusivamente via oócito materno; heteroplasmia é o estado onde moléculas de mtDNA selvagens e mutantes coexistem na célula."
        },
        {
          q: "Como a biologia molecular define um vírus?",
          options: [
            "Uma célula acelular independente capaz de produzir ATP por fosforilação oxidativa autônoma",
            "Um agente infeccioso acelular que só se multiplica no interior de células vivas, utilizando a maquinaria de síntese do hospedeiro",
            "Um organismo eucarioto microscópico que possui apenas ribossomos livres",
            "Uma bactéria filamentosa que perdeu a parede celular de peptideoglicano"
          ],
          answer: 1,
          explanation: "Vírus são parasitas intracelulares obrigatórios destituídos de metabolismo energético próprio, necessitando da maquinaria celular hospedeira para replicação."
        },
        {
          q: "Quais são os componentes estruturais básicos presentes em uma partícula viral completa (vírion)?",
          visual: 'virion',
          caption: 'Arquitetura geral de um vírion',
          options: [
            "Uma parede de celulose e grânulos de glicogênio citoplasmático",
            "O genoma de ácido nucleico envolvido por um capsídeo proteico (nucleocapsídeo), às vezes envolto por um envelope lipoproteico",
            "Cromatina condensada com octâmeros de histonas e mitocôndrias anexas",
            "Plasmídeos extracelulares dotados de pili de conjugação"
          ],
          answer: 1,
          explanation: "O vírion básico compreende o ácido nucleico (DNA ou RNA) contido em um capsídeo proteico (nucleocapsídeo), podendo possuir ou não um envelope lipídico membranoso associado."
        },
        {
          q: "Em relação à natureza de seu material genético, por que os vírus exibem a maior diversidade molecular da biosfera?",
          options: [
            "Porque utilizam obrigatoriamente cadeias mistas compostas igualmente de DNA, RNA e aminoácidos",
            "Podem apresentar genomas de DNA ou RNA, de fita simples ou dupla, lineares, circulares ou segmentados, com polaridade positiva ou negativa",
            "Porque todos os vírus possuem cromossomos homólogos diploides organizados em telômeros",
            "Seus genomas contêm necessariamente mais de 100 bilhões de pares de bases"
          ],
          answer: 1,
          explanation: "A diversidade estrutural viral é única: inclui DNA ou RNA de fita simples (ss) ou dupla (ds), conformação linear, circular ou dividida em segmentos autônomos, em sentido positivo ou negativo."
        },
        {
          q: "Qual é a distinção biológica essencial entre o ciclo lítico e o ciclo lisogênico de um bacteriófago?",
          options: [
            "No ciclo lítico há lise e morte celular para liberar viriões; no lisogênico, o DNA viral integra-se ao cromossomo hospedeiro como prófago e replica com ele",
            "No ciclo lítico o genoma viral torna-se um plasmídeo benéfico; no lisogênico a célula é imediatamente destruída",
            "No ciclo lisogênico ocorre transcrição reversa contínua no interior de lisossomos",
            "Ambos os ciclos provocam a destruição imediata da bactéria infectada em menos de um minuto"
          ],
          answer: 0,
          explanation: "No ciclo lítico, o vírus sequestra a célula, replica-se e promove a sua lise. No ciclo lisogênico, o genoma viral integra-se silenciosamente ao nucleoide como prófago, multiplicando-se a cada divisão bacteriana."
        },
        {
          q: "Por que os vírus com genoma de RNA acumulam mutações e evoluem com taxa significativamente mais rápida que os vírus de DNA?",
          options: [
            "Porque são alvos primários de enzimas de restrição bacterianas",
            "Pela alta taxa de erro e ausência de atividade de revisão (proofreading) das RNA polimerases dependentes de RNA aliada à segmentação genômica",
            "Porque seus capsídeos lipídicos se fundem espontaneamente com o genoma do hospedeiro",
            "Devido à ação imediata do complexo spliceossomo nuclear em seus íntrons"
          ],
          answer: 1,
          explanation: "As RNA polimerases virais não possuem mecanismos eficientes de correção de leitura (proofreading), o que gera taxas de erro de até 10⁻⁴ a 10⁻⁵ por base, acelerando rearranjos e evolução de novas linhagens."
        },
        {
          q: "Dois genomas eucarióticos têm o MESMO tamanho (~2 Gb) e número de genes semelhante, mas o Genoma X tem 25% de DNA não codificante e o Genoma Y tem 75%. O que se espera da densidade gênica?",
          options: [
            "A densidade é idêntica, pois depende apenas do tamanho total do genoma",
            "O Genoma Y tem MAIOR densidade, porque o DNA não codificante também codifica proteínas",
            "O Genoma Y tem MENOR densidade gênica: o mesmo número de genes está diluído em mais DNA não codificante",
            "O Genoma X tem menor densidade, pois menos DNA repetitivo significa menos genes"
          ],
          answer: 2,
          explanation: "Com a mesma quantidade de genes distribuída em mais espaço preenchido por sequências não codificantes (75%), a densidade gênica do Genoma Y é significativamente menor."
        },
        {
          q: "Um estudante compara três genomas: uma bactéria, o núcleo de uma célula humana e a mitocôndria dessa mesma célula. Qual alternativa está correta?",
          options: [
            "A mitocôndria tem genoma pequeno e circular lembrando um procarioto",
            "O genoma nuclear humano é circular e haploide, como o bacteriano",
            "A bactéria tem genoma linear e rico em íntrons, ao contrário do núcleo humano",
            "A mitocôndria é diploide e rica em DNA repetitivo, como o núcleo"
          ],
          answer: 0,
          explanation: "Devido à sua ascendência endossimbiótica a partir de alfa-proteobactérias, a mitocôndria mantém um cromossomo circular fita dupla pequeno, compacto e semelhante ao bacteriano."
        },
        {
          q: "As globinas α e β humanas surgiram por duplicação de um gene ancestral seguida de divergência. A globina α humana e a globina α de camundongo divergiram por especiação. Como se classificam, respectivamente, esses dois pares?",
          visual: 'homology',
          caption: 'Classificação evolutiva de homólogos',
          options: [
            "Parálogos; ortólogos",
            "Ortólogos; parálogos",
            "Pseudogenes; ortólogos",
            "Parálogos; xenólogos"
          ],
          answer: 0,
          explanation: "Genes resultantes de duplicação gênica interna são parálogos (globina α e β); genes resultantes de divergência direta por especiação mantendo a função são ortólogos (α humana e α murina)."
        }
      ];
