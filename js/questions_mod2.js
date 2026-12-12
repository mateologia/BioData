export const questionsMod2 = [
    // ==========================================
    // BLOCO A: SINGLE-CELL RNA-SEQ (AULA 8)
    // ==========================================
    {
        question: "Quais são as principais diferenças entre o bulk RNA-seq e o scRNA-seq, e por que o scRNA-seq apresenta tantos valores zero na matriz de contagem?",
        options: [
            "O scRNA-seq calcula a média transcricional do tecido e detecta cerca de 10.000 genes por célula, reduzindo os valores zero.",
            "O scRNA-seq revela a heterogeneidade celular ao distinguir tipos específicos, mas detecta menos genes (200 a 6.000) e apresenta muitos zeros (dropouts) pela baixa quantidade de RNA individual.",
            "O bulk RNA-seq isola cada célula em gotículas para medir subpopulações raras, enquanto o scRNA-seq sequencia apenas DNA genômico.",
            "Os muitos zeros no scRNA-seq ocorrem exclusivamente por falhas na montagem do genoma de referência, já que cada célula possui o mesmo volume de RNA de uma amostra bulk."
        ],
        answer: 1,
        justification: "Enquanto o bulk RNA-seq fornece apenas uma expressão média da amostra (detectando cerca de 10.000 genes com poucos zeros e sem distinguir subpopulações), o scRNA-seq analisa células individualmente, revelando a heterogeneidade celular (200 a 6.000 genes detectados por célula) e exibindo alta frequência de zeros (dropouts) devido à baixíssima quantidade de RNA inicial de cada célula."
    },
    {
        question: "Qual é a principal diferença técnica, de escala e de custo entre as metodologias 10x Genomics e Smart-seq2 utilizadas em scRNA-seq?",
        options: [
            "O Smart-seq2 utiliza microfluídica para sequenciar até 100.000 células com UMIs, enquanto o 10x Genomics cobre o transcrito inteiro em placas de 96 poços.",
            "Ambas as metodologias oferecem cobertura full-length e utilizam UMIs, diferenciando-se apenas pelo custo por célula.",
            "O 10x Genomics sequencia apenas as extremidades 3' ou 5' com UMIs em alta escala (100 a 100.000 células) e baixo custo, enquanto o Smart-seq2 cobre o transcrito inteiro sem UMIs em menor escala (96 a 384 células) e maior custo.",
            "O 10x Genomics permite analisar isoformas completas por marcar todo o mRNA, ao passo que o Smart-seq2 captura apenas a cauda poli-A terminal."
        ],
        answer: 2,
        justification: "A plataforma 10x Genomics (baseada em microfluídica) utiliza UMIs e marca apenas as extremidades 3' ou 5', permitindo processar de 100 a 100.000 células a um custo reduzido (2 a 4 dólares/célula), mas perdendo informações de isoformas. Já o Smart-seq2 realiza cobertura do transcrito inteiro (full-length) sem UMIs, atendendo de 96 a 384 células com custo mais elevado (28 a 69 dólares/célula)."
    },
    {
        question: "No preparo de bibliotecas de scRNA-seq (como na plataforma 10x Genomics), o que são os UMIs e o código de célula (cell barcode) e para que servem?",
        options: [
            "O cell barcode identifica de qual célula cada transcrito se originou, enquanto o UMI marca cada molécula individual de RNA/cDNA antes da amplificação para remover vieses de PCR e quantificar a expressão com maior acurácia.",
            "O UMI identifica a espécie do organismo sequenciado, enquanto o cell barcode corrige erros de pareamento de bases durante o alinhamento ao genoma.",
            "O cell barcode marca cada cópia gerada após a amplificação por PCR, enquanto o UMI separa células vivas de células mortas antes da lise celular.",
            "Ambos são adaptadores adicionados apenas após o sequenciamento para converter matrizes esparsas em arquivos .h5ad."
        ],
        answer: 0,
        justification: "O cell barcode identifica a célula de origem de cada transcrito capturado na gotícula. Já o UMI (Unique Molecular Identifier, de 4 a 10 pb) é adicionado durante a formação do cDNA para etiquetar cada molécula individual antes da amplificação, eliminando o ruído de duplicação por PCR e tornando a estimativa de expressão gênica mais precisa."
    },
    {
        question: "O que medem as métricas nCount_RNA, nFeature_RNA e percent.mt no Seurat, e como elas são utilizadas durante o controle de qualidade (QC) e filtragem?",
        options: [
            "nCount_RNA mede genes mitocondriais, nFeature_RNA mede isoformas e percent.mt indica a taxa de duplicação por PCR, mantendo-se apenas células com percent.mt acima de 50%.",
            "nCount_RNA e nFeature_RNA quantificam apenas transcritos nucleares não codificantes, enquanto percent.mt identifica células em divisão mitótica ativa que devem ser priorizadas.",
            "nFeature_RNA representa o total de moléculas de cDNA e nCount_RNA o número de clusters; valores extremos de ambos são mantidos para aumentar a variância do PCA.",
            "nCount_RNA mede o total de moléculas (UMIs), nFeature_RNA mede o número de genes distintos e percent.mt mede a proporção de transcritos mitocondriais; filtram-se células com poucos genes/contagens (vazias/mortas), excesso de contagens (doublets) e alto percent.mt (células rompidas)."
        ],
        answer: 3,
        justification: "No controle de qualidade, nCount_RNA indica o número total de moléculas (UMIs) e nFeature_RNA indica o número de genes únicos detectados na célula: valores muito baixos sugerem gotículas vazias ou células mortas, enquanto valores muito altos apontam para doublets. Já percent.mt mede a fração de leituras mitocondriais, cuja elevação sinaliza células com membrana rompida que perderam RNA citoplasmático."
    },
    {
        question: "Qual é a sequência correta das etapas do fluxo padrão de análise no Seurat, e qual é a diferença funcional entre PCA e UMAP?",
        options: [
            "Count matrix, UMAP, PCA, normalização e QC; o PCA serve apenas para visualização 2D final, enquanto o UMAP realiza a regressão linear dos dados brutos.",
            "Count matrix, QC e filtragem, normalização, seleção de genes altamente variáveis, scaling, PCA, clustering e UMAP; o PCA faz redução linear para capturar variância e embasar o clustering, enquanto o UMAP faz redução não-linear para visualização.",
            "Normalização, scaling, alinhamento de leituras, UMAP e filtragem; ambos são métodos lineares idênticos que diferem apenas na escala de cores.",
            "Count matrix, scaling, remoção de UMIs, clustering e PCA; o UMAP substitui a normalização ao eliminar efeitos de lote diretamente na matriz bruta."
        ],
        answer: 1,
        justification: "O pipeline padrão do Seurat segue a ordem: Count matrix -> QC e filtragem -> Normalização -> Genes altamente variáveis -> Scaling -> PCA -> Clustering -> UMAP. O PCA realiza redução linear de dimensionalidade para sintetizar a variância principal e servir de base para a clusterização, enquanto o UMAP aplica redução não-linear para projetar e visualizar os agrupamentos em 2D."
    },
    {
        question: "Quando é necessário integrar dados em análises single-cell e como se diferenciam as integrações horizontal, vertical e diagonal?",
        options: [
            "Integra-se apenas quando há uma única amostra; a horizontal usa células como âncoras, a vertical usa genes como âncoras e a diagonal combina apenas dados de bulk RNA-seq.",
            "A integração é usada exclusivamente para remover genes mitocondriais; todas as três modalidades exigem que as mesmas células e os mesmos genes sejam medidos simultaneamente.",
            "É necessária ao combinar múltiplos datasets de scRNA-seq (como tratado e controle) ou dados multiômicos; a horizontal usa features (genes) como âncoras, a vertical usa as mesmas células como âncoras e a diagonal ocorre sem âncoras diretas (células e features distintas).",
            "A integração diagonal usa genes como âncoras entre pacientes distintos, enquanto a horizontal alinha dados de ATAC-seq e RNA-seq obtidos da mesma célula."
        ],
        answer: 2,
        justification: "A integração é indicada para unir múltiplos conjuntos de scRNA-seq (ex.: amostras tratadas vs. controle) ou modalidades multiômicas (ex.: scRNA-seq + scATAC-seq). Na integração horizontal, os genes compartilhados (features) atuam como âncoras entre células de amostras distintas; na vertical, as próprias células medidas em múltiplas ômicas servem como âncoras; e na diagonal não há âncoras diretas, pois tanto células quanto features são distintas."
    },
    {
        question: "O que é o efeito de lote (batch effect), por que ele atrapalha a comparação entre condições experimentais e como um bom desenho experimental evita o problema?",
        options: [
            "São variações técnicas não-biológicas entre corridas ou preparos que separam células por lote em vez de tipo celular, confundindo a análise; evita-se balanceando e processando condições diferentes juntas no mesmo lote.",
            "É a perda natural de transcritos mitocondriais durante o UMAP que impede o cálculo do PCA; evita-se aumentando o parâmetro exhaustiveness do alinhamento.",
            "Refere-se à diferença biológica real entre células tumorais e saudáveis; evita-se processando todas as amostras controle em um mês e todas as tratadas no mês seguinte.",
            "É o excesso de células capturadas em uma única gotícula (doublet); evita-se substituindo o sequenciamento single-cell por bulk RNA-seq."
        ],
        answer: 0,
        justification: "O efeito de lote corresponde a variações técnicas não-biológicas (dias diferentes, reagentes, operadores ou corridas de sequenciamento) que fazem as células agruparem-se por lote no UMAP, mascarando ou confundindo diferenças biológicas reais entre condições (como controle vs. estimulado). Um bom desenho experimental evita esse viés processando amostras de diferentes condições em paralelo dentro dos mesmos lotes."
    },
    {
        question: "Após gerar os clusters no Seurat, qual é o procedimento utilizado para descobrir e anotar o tipo celular correspondente a cada agrupamento?",
        options: [
            "Ordenando os clusters pelo número total de UMIs, pois cada tipo celular possui uma contagem exata e fixa de transcritos.",
            "Observando apenas as coordenadas geométricas do UMAP, já que linfócitos T sempre aparecem no quadrante superior esquerdo.",
            "Calculando a porcentagem de genes mitocondriais de cada grupo, visto que células imunes não possuem mitocôndrias.",
            "Identificando os genes diferencialmente mais expressos em cada cluster e comparando-os (por heatmaps ou sobreposição no UMAP) com marcadores canônicos conhecidos da literatura."
        ],
        answer: 3,
        justification: "A anotação dos clusters é realizada identificando os genes mais expressos diferencialmente em cada grupo (visualizados em heatmaps ou projetados sobre o UMAP, como CD3E, CD14, MS4A1 e GNLY) e comparando-os com marcadores canônicos estabelecidos na literatura para atribuir cada identidade celular."
    },

    // ==========================================
    // BLOCO B: DOCKING MOLECULAR (AULA 11)
    // ==========================================
    {
        question: "O que é o atracamento molecular (molecular docking) e quais são os dois problemas fundamentais que essa técnica computacional busca resolver?",
        options: [
            "É uma técnica experimental de cristalografia que determina a sequência primária de aminoácidos e o ponto isoelétrico de enzimas.",
            "É um método computacional que prediz a geometria e a energia de ligação entre ligante e receptor, resolvendo dois problemas: (1) conformação/orientação do ligante no sítio e (2) predição da afinidade (energia livre de ligação).",
            "É uma simulação de trajetória temporal em solvente explícito focada em calcular o dobramento de proteínas a partir do zero (ab initio) e a taxa de transcrição gênica.",
            "É um algoritmo de alinhamento múltiplo de sequências que resolve a filogenia de receptores virais e a quantificação de mRNA por UMI."
        ],
        answer: 1,
        justification: "O atracamento molecular (molecular docking) é um método computacional que busca predizer a geometria e a energia de ligação entre um ligante e uma proteína receptora, dividindo-se em dois problemas centrais: (1) investigar e predizer a conformação e orientação do ligante no sítio de complexação e (2) predizer a afinidade do complexo (energia livre de ligação)."
    },
    {
        question: "Em relação aos modelos de reconhecimento molecular que fundamentam o docking, como se diferenciam os modelos chave-fechadura, encaixe induzido e seleção conformacional?",
        options: [
            "No chave-fechadura o receptor muda de forma após a catálise; no encaixe induzido ambos são totalmente rígidos; na seleção conformacional o ligante degrada o sítio ativo.",
            "Os três modelos assumem que o receptor é estático, diferenciando-se apenas pelo tipo de ligação covalente formada com o substrato.",
            "No chave-fechadura ambos são rígidos e complementares; no encaixe induzido a ligação molda conformacionalmente o receptor; na seleção conformacional o ligante reconhece e estabiliza uma conformação pré-existente dentre várias em equilíbrio.",
            "Na seleção conformacional o ligante força uma conformação inédita no receptor rígido, enquanto no chave-fechadura o sítio ativo só se forma na presença de ATP."
        ],
        answer: 2,
        justification: "No modelo chave-fechadura (Emil Fischer, 1894), receptor e ligante possuem formas rígidas e complementares. No encaixe induzido, a interação com o ligante promove rearranjos conformacionais no receptor para ajustar o sítio. Já na seleção conformacional, o receptor alterna dinamicamente entre várias conformações em equilíbrio e o ligante se liga seletivamente à forma complementar pré-existente."
    },
    {
        question: "Quais são as quatro classes principais de funções de avaliação (scoring functions) utilizadas no atracamento molecular receptor-ligante?",
        options: [
            "Baseadas em campo de força (force-field-based), empíricas (empirical), estatísticas/baseadas em conhecimento (knowledge-based/statistical) e de aprendizado de máquina (machine learning).",
            "Lineares (PCA), não-lineares (UMAP), hierárquicas (UPGMA) e probabilísticas (Hidden Markov Models).",
            "Termodinâmicas puras, cristalográficas, espectrométricas e de alinhamento local (BLAST).",
            "Baseadas em UMI, baseadas em grid box, baseadas em RMSD e baseadas em solvatação implícita."
        ],
        answer: 0,
        justification: "As funções de avaliação classificam-se em quatro grupos principais: baseadas em campo de força (mecânica molecular, ex.: AutoDock4), empíricas (equação ponderada calibrada com dados experimentais, ex.: GlideScore), estatísticas ou baseadas em conhecimento (potenciais derivados de estruturas 3D reais, ex.: DrugScore) e de aprendizado de máquina (modelos como RF, SVM e redes neurais, ex.: RF-Score)."
    },
    {
        question: "Na preparação de entrada para o docking (como no fluxo com Meeko e AutoDock Vina), quais informações e arquivos são gerados para o receptor e o ligante, e o que define a caixa de busca?",
        options: [
            "Apenas arquivos FASTA sem coordenadas 3D, sendo a caixa de busca definida pelo peso molecular do ligante em daltons.",
            "Matrizes esparsas .mtx para o receptor e arquivos .h5ad para o ligante, enquanto a caixa de busca é definida pela temperatura e pressão do sistema.",
            "Estruturas desprotonadas em formato .sdf sem cargas atômicas, com a caixa de busca definida exclusivamente pelo número de resíduos hidrofóbicos da proteína.",
            "Estruturas 3D protonadas e convertidas para .pdbqt (contendo coordenadas, cargas e tipos atômicos); a caixa de busca é definida pelas coordenadas do centro (center_x, y, z) e pelas dimensões nos três eixos (size_x, y, z) englobando o sítio de ligação."
        ],
        answer: 3,
        justification: "Receptor e ligante passam por protonação/ajuste químico (ex.: reduce2.py e scrub.py) e são convertidos em arquivos .pdbqt (via mk_prepare_receptor.py e mk_prepare_ligand.py), contendo coordenadas 3D, cargas e tipos atômicos (além de ligações rotacionáveis do ligante). A caixa de busca (grid box) é definida pelas coordenadas do centro e pelas dimensões nos eixos X, Y e Z ao redor do sítio de ligação."
    },
    {
        question: "No AutoDock Vina, o que representa o parâmetro exhaustiveness e quais são as consequências de definir uma caixa de busca grande demais ou pequena demais?",
        options: [
            "Representa a energia livre de ligação em kcal/mol; uma caixa grande demais impede qualquer movimento do ligante, enquanto uma caixa pequena demais gera falsos positivos fora da proteína.",
            "É uma medida do esforço computacional da busca (maior valor aumenta acurácia e tempo); uma caixa grande demais eleva o custo computacional e favorece ligações inespecíficas (falsos positivos), enquanto uma pequena demais pode excluir parte do sítio e restringir a pose.",
            "Define o número de átomos de hidrogênio adicionados ao ligante; o tamanho da caixa de busca não interfere no resultado porque o Vina explora toda a superfície da proteína automaticamente.",
            "Indica a resolução cristalográfica do arquivo PDB; caixas pequenas demais aumentam exponencialmente o tempo de cálculo por concentrarem muitos mapas de afinidade."
        ],
        answer: 1,
        justification: "O exhaustiveness mede o esforço computacional da busca conformacional (valores maiores aumentam a acurácia e o tempo de execução). Uma caixa de busca grande demais expande excessivamente o espaço amostral, elevando o tempo de cálculo e o risco de atracamento em sítios irrelevantes; já uma caixa pequena demais pode cortar o sítio ativo e impedir que o ligante assuma sua conformação correta."
    },
    {
        question: "Qual é a diferença operacional entre o docking rígido e o docking flexível, e por que os mapas de afinidade (quando utilizados) são gerados apenas para a porção rígida do receptor?",
        options: [
            "No docking rígido o ligante não possui ligações rotacionáveis, enquanto no flexível toda a cadeia principal da proteína é dobrada; mapas de afinidade são restritos à parte rígida por limitação de memória RAM.",
            "No docking flexível apenas o solvente se move ao redor da proteína estática; os mapas de afinidade ignoram resíduos flexíveis porque eles não realizam interações eletrostáticas.",
            "No docking rígido todo o receptor permanece fixo, enquanto no flexível cadeias laterais selecionadas do sítio se movem junto ao ligante; mapas de afinidade são estáticos e exigem coordenadas atômicas fixas, não podendo representar resíduos que se movem.",
            "A única diferença é o uso da função vinardo no docking flexível; mapas de afinidade são gerados apenas para o ligante pois o receptor nunca muda de conformação."
        ],
        answer: 2,
        justification: "No docking rígido, todo o receptor permanece estacionário enquanto apenas o ligante é flexível; no docking flexível, cadeias laterais específicas do receptor (separadas em um arquivo _flex.pdbqt) movimentam-se junto com o ligante. Os mapas de afinidade (gerados pelo autogrid4) são grades estáticas de potencial energético e só podem representar a porção rígida porque as coordenadas dos resíduos flexíveis mudam durante o cálculo."
    },
    {
        question: "Como interpretar os resultados de um docking (binding energy, RMSD e poses), o que a técnica não captura e de que maneira a dinâmica molecular e os experimentos de bancada a complementam?",
        options: [
            "Valores mais negativos de binding energy indicam maior afinidade predita, o RMSD mede o desvio em ångströms em relação ao ligante experimental de referência e as poses são as conformações geradas; como o docking não captura a evolução temporal completa da proteína e do solvente, a dinâmica molecular avalia a estabilidade ao longo do tempo e a bancada valida fisicamente a ligação.",
            "Valores mais positivos de binding energy indicam maior estabilidade, o RMSD mede a energia eletrostática do complexo e as poses são diferentes ligantes testados; a dinâmica molecular substitui a bancada por calcular mapas de afinidade estáticos.",
            "O RMSD deve ser maximizado para provar que o ligante explorou fora da caixa de busca, enquanto a binding energy indica apenas o volume da cavidade; o docking já captura plenamente a solvatação explícita, dispensando ensaios experimentais.",
            "As poses representam apenas as cadeias laterais do receptor, o RMSD corresponde ao parâmetro exhaustiveness e a binding energy mede a temperatura de desnaturação; a dinâmica molecular serve exclusivamente para converter arquivos PDB em PDBQT."
        ],
        answer: 0,
        justification: "Na análise do docking, as poses representam as múltiplas conformações geradas para o ligante no sítio; valores menores (mais negativos) de binding energy indicam maior afinidade predita; e o RMSD (em ångströms) mede a distância estrutural até o 'ligante verdadeiro' de referência. Como o docking avalia estados pontuais com receptor rígido (ou poucos resíduos flexíveis) sem solvatação explícita contínua, a dinâmica molecular complementa avaliando a estabilidade do complexo ao longo do tempo, e os ensaios de bancada fornecem a validação experimental definitiva."
    }
];