export const questionsMod2 = [
    // ==========================================
    // BLOCO A: SINGLE-CELL RNA-SEQ (AULA 8)
    // ==========================================
    {
        question: "Quais são as principais diferenças entre o bulk RNA-seq e o scRNA-seq, e por que o scRNA-seq apresenta tantos zeros na matriz?",
        options: [
            "O scRNA-seq mede a expressão média da amostra total e detecta cerca de 10.000 genes por célula, mas gera muitos zeros devido à alta profundidade de leitura.",
            "O scRNA-seq revela a heterogeneidade entre tipos celulares e detecta de 200 a 6.000 genes, gerando muitos zeros pela baixa quantidade inicial de RNA.",
            "O bulk RNA-seq isola subpopulações raras em gotículas e detecta de 200 a 6.000 genes, enquanto o scRNA-seq apresenta poucos zeros por sequenciar DNA.",
            "O scRNA-seq distingue linhagens celulares usando pools teciduais e detecta 10.000 genes, mas acumula zeros pela degradação proposital do cDNA na PCR."
        ],
        answer: 1,
        justification: "Enquanto o bulk RNA-seq calcula uma expressão média de todas as células misturadas (detectando cerca de 10.000 genes com poucos zeros, mas sem distinguir tipos celulares), o scRNA-seq analisa células individualmente, revelando a heterogeneidade celular (200 a 6.000 genes detectados) e gerando muitos zeros (dropouts) pela quantidade diminuta de RNA em cada célula."
    },
    {
        question: "Quais são as principais diferenças técnicas, de escala e de custo entre as metodologias 10x Genomics e Smart-seq2?",
        options: [
            "O Smart-seq2 captura apenas extremidades 3' com UMIs em até 100.000 células a baixo custo, enquanto o 10x Genomics cobre transcritos inteiros sem UMIs.",
            "Ambas as técnicas cobrem o transcrito inteiro e empregam UMIs, mas o 10x Genomics custa até 69 dólares por célula e processa no máximo 384 células.",
            "O 10x Genomics marca extremidades 3' ou 5' com UMIs em até 100.000 células a baixo custo, enquanto o Smart-seq2 cobre o transcrito inteiro sem UMIs.",
            "O 10x Genomics analisa isoformas completas em placas de 96 poços sem UMIs, enquanto o Smart-seq2 utiliza microfluídica para sequenciar milhões de células."
        ],
        answer: 2,
        justification: "O 10x Genomics (baseado em microfluídica) utiliza UMIs e cobre apenas as extremidades 3' ou 5', permitindo sequenciar de 100 a 100.000 células por 2 a 4 dólares/célula (sem informações de isoformas completas). Já o Smart-seq2 realiza cobertura do transcrito inteiro (full-length) sem UMIs, processando de 96 a 384 células a um custo de 28 a 69 dólares/célula."
    },
    {
        question: "No preparo de bibliotecas de scRNA-seq, o que são os UMIs e o código de célula e para que cada um serve?",
        options: [
            "O código de célula identifica de qual célula veio o transcrito, enquanto o UMI marca cada molécula individual de cDNA para remover ruídos de amplificação.",
            "O UMI identifica a célula de origem de cada leitura, enquanto o código de célula etiqueta moléculas duplicadas após a PCR para corrigir erros de leitura.",
            "O código de célula distingue isoformas alternativas do transcrito, enquanto o UMI separa células viáveis de células mortas antes da captura em gotículas.",
            "O UMI determina a posição espacial da célula no tecido intacto, enquanto o código de célula normaliza a contagem bruta de genes mitocondriais na matriz."
        ],
        answer: 0,
        justification: "O código de célula (cell barcode) identifica de qual célula cada transcrito se originou. Já o UMI (Unique Molecular Identifier, de 4 a 10 pb) é adicionado durante a formação do cDNA para marcar cada molécula individual capturada antes da PCR, eliminando vieses de amplificação e estimando a expressão de forma mais acurada."
    },
    {
        question: "O que medem nCount_RNA, nFeature_RNA e percent.mt no Seurat, e como essas métricas orientam o controle de qualidade?",
        options: [
            "Medem o número de genes únicos, o total de UMIs e a fração mitocondrial; filtram-se valores baixos como doublets, valores altos como gotículas vazias e baixo percent.mt como células rompidas.",
            "Medem o total de UMIs, o número de genes únicos e a fração mitocondrial; filtram-se valores baixos como células rompidas, valores altos como gotículas vazias e alto percent.mt como doublets.",
            "Medem o total de UMIs, o número de genes únicos e a fração mitocondrial; filtram-se valores baixos como gotículas vazias ou mortas, valores altos como doublets e alto percent.mt como células rompidas.",
            "Medem o total de UMIs, a fração mitocondrial e o número de genes únicos; filtram-se valores altos como células mortas, valores baixos como doublets e alto percent.mt como gotículas vazias."
        ],
        answer: 2,
        justification: "nCount_RNA mede o total de moléculas (UMIs), nFeature_RNA mede o número de genes distintos detectados e percent.mt mede a porcentagem de leituras mitocondriais. Na filtragem, descartam-se células com contagens e genes muito baixos (gotículas vazias ou células mortas), muito altos (doublets) e com percent.mt elevado (células rompidas que perderam RNA citoplasmático)."
    },
    {
        question: "Qual é a ordem correta das etapas do fluxo de análise no Seurat, e qual é a diferença entre PCA e UMAP?",
        options: [
            "Matriz, PCA, normalização, UMAP, scaling e clustering; o PCA projeta clusters em 2D e o UMAP realiza a redução linear da variância gênica.",
            "Matriz, QC, normalização, genes variáveis, scaling, PCA, clustering e UMAP; o PCA faz redução linear para clustering e o UMAP faz projeção não-linear.",
            "QC, scaling, matriz, UMAP, genes variáveis, normalização e PCA; ambos aplicam redução linear idêntica para agrupar células por expressão média.",
            "Normalização, matriz, clustering, QC, PCA, UMAP e scaling; o UMAP calcula componentes principais lineares e o PCA remove efeitos de lote técnicos."
        ],
        answer: 1,
        justification: "O fluxo do Seurat segue: Count matrix -> QC e filtragem -> Normalização -> Genes altamente variáveis -> Scaling -> PCA -> Clustering -> UMAP. O PCA executa redução linear de dimensionalidade para capturar os eixos principais de variância e embasar o clustering, enquanto o UMAP realiza redução não-linear para visualização bidimensional dos agrupamentos."
    },
    {
        question: "Quando é necessário integrar dados em scRNA-seq, e como se diferenciam as integrações horizontal, vertical e diagonal?",
        options: [
            "Ao analisar uma única amostra; a horizontal usa células como âncoras, a vertical usa genes como âncoras e a diagonal combina apenas dados bulk.",
            "Ao remover células mortas; a horizontal alinha coordenadas UMAP, a vertical normaliza contagens e a diagonal exige as mesmas células e genes.",
            "Ao unir múltiplos datasets ou multiômica; a horizontal ancora por genes, a vertical ancora pelas mesmas células e a diagonal ocorre sem âncoras.",
            "Ao sequenciar isoformas longas; a diagonal ancora por genes compartilhados, enquanto a horizontal e a vertical exigem amostras do mesmo paciente."
        ],
        answer: 2,
        justification: "Integra-se ao combinar múltiplos conjuntos de scRNA-seq (ex.: tratado vs. controle) ou modalidades multiômicas (ex.: scRNA-seq e scATAC-seq). A integração horizontal usa genes compartilhados (features) como âncoras entre células diferentes; a vertical usa as mesmas células medidas em múltiplas ômicas como âncoras; e a diagonal ocorre sem âncoras diretas (células e features distintas)."
    },
    {
        question: "O que é o efeito de lote, por que ele atrapalha a comparação entre condições e como um bom desenho experimental evita esse problema?",
        options: [
            "São variações técnicas não-biológicas que agrupam células por experimento em vez de tipo celular; evita-se processando condições diferentes no mesmo lote.",
            "É a perda aleatória de transcritos pouco expressos durante a captura em gotículas; evita-se aumentando o número de ciclos de amplificação por PCR.",
            "São diferenças transcricionais reais entre tecidos saudáveis e tumorais; evita-se sequenciando cada condição biológica em corridas e meses separados.",
            "É o encapsulamento simultâneo de duas células na mesma gotícula de óleo; evita-se aplicando filtros rigorosos de percentual mitocondrial no Seurat."
        ],
        answer: 0,
        justification: "O efeito de lote (batch effect) consiste em variações técnicas não-biológicas entre corridas, dias ou reagentes que fazem as células separarem-se por lote no UMAP em vez de tipo celular, confundindo a comparação entre condições. Um bom desenho experimental evita esse viés processando amostras de diferentes condições juntas nos mesmos lotes."
    },
    {
        question: "Após a obtenção dos clusters no fluxo do Seurat, como se descobre o tipo celular correspondente a cada agrupamento?",
        options: [
            "Ordenando os clusters pela contagem total de UMIs, já que cada linhagem celular apresenta um número fixo e exclusivo de transcritos.",
            "Avaliando a posição espacial dos pontos nos eixos do UMAP, pois populações linfoides ocupam sempre a região superior do gráfico.",
            "Calculando a razão entre genes nucleares e mitocondriais, visto que células mieloides não expressam transcritos mitocondriais.",
            "Identificando os genes diferencialmente mais expressos em cada cluster e comparando-os com marcadores canônicos conhecidos na literatura."
        ],
        answer: 3,
        justification: "Descobre-se a identidade celular de cada cluster identificando os genes mais expressos diferencialmente em cada grupo (analisados via heatmaps ou sobreposição de expressão no UMAP, como CD3E, CD14, MS4A1 e GNLY) e comparando-os com marcadores canônicos descritos na literatura."
    },

    // ==========================================
    // BLOCO B: DOCKING MOLECULAR (AULA 11)
    // ==========================================
    {
        question: "O que é o atracamento molecular e quais são os dois problemas principais que essa técnica busca resolver?",
        options: [
            "É um método experimental de difração de raios X que determina a estrutura primária do receptor e a taxa de degradação enzimática do ligante.",
            "É um método computacional que prediz a conformação e orientação do ligante no sítio de ligação, além de estimar a energia livre de ligação.",
            "É uma simulação de dinâmica em solvente explícito que calcula o dobramento completo da proteína e a velocidade de difusão celular do fármaco.",
            "É um algoritmo de alinhamento estrutural que identifica homologia evolutiva entre receptores e quantifica a expressão diferencial de ligantes."
        ],
        answer: 1,
        justification: "O atracamento molecular (molecular docking) é um método computacional que prediz a geometria e a energia de ligação entre um ligante e uma proteína, dividindo-se em dois problemas: (1) investigar e predizer a conformação e orientação do ligante no sítio de complexação e (2) predizer a afinidade do complexo receptor-ligante (energia livre de ligação)."
    },
    {
        question: "Como se diferenciam os modelos de reconhecimento molecular chave-fechadura, encaixe induzido e seleção conformacional?",
        options: [
            "No chave-fechadura o receptor altera sua estrutura; no encaixe induzido ambos são rígidos; na seleção conformacional o ligante cliva o sítio ativo.",
            "Os três modelos consideram o receptor totalmente estático, variando apenas quanto ao tipo de interação eletrostática formada com o ligante.",
            "No chave-fechadura ambos são rígidos; no encaixe induzido a ligação molda o receptor; na seleção conformacional o ligante estabiliza uma forma pré-existente.",
            "Na seleção conformacional o ligante força uma conformação inédita no receptor rígido, enquanto no chave-fechadura o sítio depende de hidrólise de ATP."
        ],
        answer: 2,
        justification: "No modelo chave-fechadura (Emil Fischer, 1894), receptor e ligante são estruturas rígidas e complementares. No encaixe induzido, a interação do ligante induz mudanças conformacionais no receptor para ajustar o sítio. Na seleção conformacional, o receptor oscila entre múltiplas conformações em equilíbrio e o ligante se liga seletivamente a uma forma complementar pré-existente."
    },
    {
        question: "Quais são as quatro classes principais de funções de avaliação utilizadas no atracamento molecular receptor-ligante?",
        options: [
            "Baseadas em campo de força, empíricas, estatísticas ou baseadas em conhecimento e de aprendizado de máquina.",
            "Baseadas em componentes principais, projeção não-linear, agrupamento hierárquico e modelos ocultos de Markov.",
            "Baseadas em alinhamento local, filogenia molecular, montagem de novo e predição de estrutura secundária.",
            "Baseadas em solvatação explícita, cristalografia de raios X, ressonância magnética e espectrometria de massas."
        ],
        answer: 0,
        justification: "As funções de avaliação (scoring functions) classificam-se em quatro grupos: baseadas em campo de força (ex.: AutoDock4), empíricas (ex.: GlideScore), estatísticas ou baseadas em conhecimento (ex.: DrugScore) e de aprendizado de máquina (ex.: RF-Score e NNScore)."
    },
    {
        question: "Quais informações e arquivos são necessários para preparar o receptor e o ligante, e o que define a caixa de busca?",
        options: [
            "Sequências FASTA sem coordenadas 3D em formato .txt, com a caixa de busca definida automaticamente pelo peso molecular total do ligante.",
            "Matrizes esparsas .mtx com contagens atômicas brutas, com a caixa de busca definida pela temperatura e pressão da simulação molecular.",
            "Estruturas desprotonadas em formato .sdf sem cargas parciais, com a caixa de busca definida pelo número total de ligações peptídicas.",
            "Estruturas 3D protonadas em formato .pdbqt com cargas e tipos atômicos, com a caixa definida pelas coordenadas do centro e dimensões X, Y e Z."
        ],
        answer: 3,
        justification: "Receptor e ligante precisam de estruturas 3D protonadas (ex.: via reduce2.py e scrub.py) e convertidas para o formato .pdbqt (via Meeko), contendo coordenadas, cargas e tipos atômicos (além de ângulos torsionais no ligante). A caixa de busca é definida pelas coordenadas do centro (center_x, y, z) e pelas dimensões nos três eixos (size_x, y, z) ao redor do sítio de ligação."
    },
    {
        question: "O que representa o parâmetro exhaustiveness no docking, e o que ocorre quando a caixa de busca é grande demais ou pequena demais?",
        options: [
            "Representa a energia livre de ligação; caixas grandes impedem a rotação do ligante e caixas pequenas geram falsos positivos fora do receptor.",
            "Mede o esforço computacional da busca; caixas grandes elevam o tempo e ligações inespecíficas, enquanto caixas pequenas podem cortar o sítio ativo.",
            "Indica a resolução cristalográfica do PDB; o tamanho da caixa não afeta o cálculo porque o algoritmo explora toda a superfície proteica.",
            "Define o número de átomos polares do ligante; caixas pequenas aumentam o tempo de execução por concentrarem excessivos mapas de afinidade."
        ],
        answer: 1,
        justification: "O exhaustiveness mede o esforço computacional da busca conformacional (valores maiores aumentam a acurácia e o tempo de execução). Uma caixa de busca grande demais aumenta o custo computacional e favorece poses em sítios inespecíficos; já uma caixa pequena demais pode excluir parte do sítio de ligação e restringir artificialmente o encaixe."
    },
    {
        question: "Qual é a diferença entre docking rígido e flexível, e por que os mapas de afinidade são gerados apenas para a parte rígida do receptor?",
        options: [
            "No rígido o ligante não possui ligações rotacionáveis e no flexível toda a proteína se dobra; os mapas ignoram resíduos flexíveis por falta de memória.",
            "No flexível apenas as moléculas de água se movimentam ao redor da proteína estática; os mapas ignoram resíduos flexíveis por serem apolares.",
            "No rígido o receptor fica fixo e no flexível cadeias laterais selecionadas se movem; mapas são estáticos e exigem coordenadas atômicas fixas.",
            "No flexível apenas a função vinardo pode ser utilizada; os mapas são calculados somente para o ligante porque o receptor permanece inalterado."
        ],
        answer: 2,
        justification: "No docking rígido, todo o receptor permanece fixo enquanto apenas o ligante é flexível; no docking flexível, cadeias laterais selecionadas do sítio (como a Thr315 em um arquivo _flex.pdbqt) movimentam-se junto com o ligante. Os mapas de afinidade do AutoDock4 (gerados pelo autogrid4) são grades estáticas e só podem representar a porção rígida porque as coordenadas dos resíduos flexíveis mudam durante o docking."
    },
    {
        question: "Como interpretar binding energy, RMSD e poses no docking, o que a técnica não captura e como dinâmica molecular e bancada complementam?",
        options: [
            "Energia mais negativa indica maior afinidade, RMSD mede o desvio do ligante real e poses são conformações; dinâmica avalia estabilidade e bancada valida.",
            "Energia mais positiva indica maior afinidade, RMSD mede cargas eletrostáticas e poses são ligantes distintos; dinâmica substitui ensaios de bancada.",
            "RMSD alto garante melhor encaixe geométrico, energia mede o volume da caixa e poses são cadeias laterais; dinâmica gera mapas de afinidade estáticos.",
            "Poses representam o esforço computacional, RMSD indica a temperatura de desnaturação e energia mede solvatação; dinâmica converte arquivos para PDBQT."
        ],
        answer: 0,
        justification: "Na análise do docking, poses são as múltiplas conformações geradas para o ligante; valores menores (mais negativos) de binding energy indicam maior afinidade predita; e o RMSD (em ångströms) mede o desvio em relação ao ligante experimental de referência. Como o docking não captura a evolução temporal completa da proteína nem a solvatação explícita, a dinâmica molecular avalia a estabilidade do complexo ao longo do tempo e os experimentos de bancada validam fisicamente a interação."
    }
];
