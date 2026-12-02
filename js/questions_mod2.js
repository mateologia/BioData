export const questionsMod2 = [
    // ==========================================
    // BLOCO A: SINGLE-CELL RNA-SEQ (AULA 8)
    // ==========================================
    {
        question: "Qual é a principal vantagem analítica do single-cell RNA-seq (scRNA-seq) em comparação ao bulk RNA-seq convencional?",
        options: [
            "Detecta cerca de 10.000 genes por amostra com ausência quase total de valores zero na matriz.",
            "Quantifica a heterogeneidade celular ao identificar perfis transcricionais de tipos celulares específicos.",
            "Elimina a necessidade de etapas de normalização e redução de dimensionalidade nos pipelines.",
            "Realiza o sequenciamento direto da fita de DNA genômico sem precisar converter RNA em cDNA."
        ],
        answer: 1,
        justification: "Enquanto o bulk RNA-seq calcula uma média de expressão de todas as células misturadas (mascarando subpopulações), o scRNA-seq isola células individualmente, permitindo revelar a heterogeneidade celular e distinguir tipos celulares específicos dentro de um tecido."
    },
    {
        question: "Em comparação com matrizes de bulk RNA-seq, como se caracteriza a matriz de contagem gerada por um experimento de scRNA-seq?",
        options: [
            "É uma matriz densa com ~10.000 genes detectados por célula e raríssimos valores zero.",
            "É uma matriz esparsa com cerca de 200 a 6.000 genes detectados por célula e muitos 'zeros' (dropouts).",
            "Possui apenas valores contínuos normalizados em TPM, nunca contagens inteiras de moléculas.",
            "Organiza obrigatoriamente as células nas linhas e os cromossomos nas colunas."
        ],
        answer: 1,
        justification: "Devido à baixa quantidade de RNA capturada em uma única célula, o scRNA-seq detecta tipicamente entre 200 e 6.000 genes por célula e gera uma matriz altamente esparsa repleta de 'zeros' (fenômeno conhecido como dropouts)."
    },
    {
        question: "Considerando o panorama de tecnologias single-cell (Stuart & Satija, 2019), quais ferramentas são voltadas para inferência de trajetória (pseudotime)?",
        options: [
            "CITE-seq, REAP-seq e FACS.",
            "scBS-seq, snmC-seq e sci-MET.",
            "Monocle, Wishbone, Velocyto e Diffusion.",
            "MERFISH, smFISH e STARmap."
        ],
        answer: 2,
        justification: "Ferramentas como Monocle, Wishbone, Velocyto e Diffusion ordenam células ao longo de processos dinâmicos contínuos (como diferenciação celular) calculando o pseudotime; CITE-seq mede proteínas de superfície, scBS-seq mede metilação e MERFISH mede posição espacial."
    },
    {
        question: "Qual técnica de isolamento celular utiliza microfluídica em gotículas (nanodroplets) para encapsular células individuais com beads barcoded, sendo a base da plataforma 10x Genomics?",
        options: [
            "Microdissecção a laser (LCM) acoplada a placas de 96 poços.",
            "Particionamento microfluídico em emulsão óleo-água (câmara de reação single-cell).",
            "Enriquecimento magnético exclusivo com anticorpos anti-EpCAM.",
            "Pipetagem capilar manual sob microscópio óptico invertido."
        ],
        answer: 1,
        justification: "Plataformas de alta escala como a 10x Genomics utilizam sistemas de microfluídica que encapsulam células individuais junto com enzimas e beads contendo barcodes em nanogotículas de óleo (oil in well), permitindo processar de 100 a 100.000 células."
    },
    {
        question: "Ao comparar as metodologias 10x Genomics e Smart-seq2, qual afirmação descreve corretamente suas diferenças técnicas?",
        options: [
            "10x Genomics cobre o transcrito inteiro (full-length) a baixo custo, enquanto Smart-seq2 marca apenas a extremidade 3'.",
            "Smart-seq2 oferece cobertura do transcrito inteiro (full-length) sem UMIs nativos, com maior custo por célula e menor escala (96 a 384 células).",
            "Ambas as tecnologias utilizam UMIs e custam entre 2 e 4 dólares por célula para até 100.000 células.",
            "Smart-seq2 é exclusivo para sequenciamento de cromatina acessível (scATAC-seq) e não captura mRNA."
        ],
        answer: 1,
        justification: "A tecnologia 10x Genomics captura apenas as extremidades 3' ou 5' com UMIs a baixo custo (US$ 2–4/célula) para milhares de células, enquanto o Smart-seq2 sequencia o transcrito inteiro (full-length) sem UMIs, custando mais caro (US$ 28–69/célula) e escalando para dezenas/centenas de células."
    },
    {
        question: "Qual é a função biológica e computacional dos UMIs (Unique Molecular Identifiers) adicionados durante a síntese de cDNA no scRNA-seq?",
        options: [
            "Identificar de qual paciente ou tecido a biópsia foi extraída antes do sequenciamento.",
            "Marcar cada molécula individual de RNA capturada antes da amplificação por PCR, removendo vieses de amplificação.",
            "Substituir a cauda poli-A para permitir a captura de RNAs ribossomais bacterianos.",
            "Forçar o alinhamento exclusivo contra regiões intrônicas do genoma humano."
        ],
        answer: 1,
        justification: "Os UMIs (sequências de 4 a 10 pb) identificam cada molécula original individual de RNA/cDNA capturada. Assim, múltiplas cópias geradas durante a amplificação por PCR que compartilham o mesmo UMI e mesmo barcode celular são colapsadas em uma única contagem real, removendo ruído técnico."
    },
    {
        question: "Na estrutura de captura de uma bead da 10x Genomics (GEM-X Single Cell 3'), qual componente identifica de qual célula veio o transcrito e qual identifica a molécula específica?",
        options: [
            "O Poly(dT)VN identifica a célula, enquanto o TruSeq Read 1 identifica a molécula.",
            "O 10x Barcode identifica a célula de origem, enquanto o UMI identifica cada molécula individual capturada.",
            "O UMI identifica a célula de origem, enquanto o 10x Barcode identifica o cromossomo.",
            "A Capture Sequence 1 identifica a célula e o Nextera Read 1 identifica o gene."
        ],
        answer: 1,
        justification: "Todas as sondas de uma mesma gel bead compartilham o mesmo '10x Barcode' (identificando a célula encapsulada naquela gotícula), mas cada sonda individual possui uma sequência 'UMI' diferente para marcar cada molécula de transcrito capturada."
    },
    {
        question: "Qual é uma desvantagem direta das metodologias baseadas em captura terminal (3' ou 5') com UMIs, como a 10x Genomics?",
        options: [
            "Impossibilidade de processar mais do que 96 células por corrida experimental.",
            "Perda de informação sobre isoformas de splicing alternativo ao longo do corpo do transcrito.",
            "Incapacidade de distinguir células diferentes dentro de uma mesma amostra tumoral.",
            "Aumento exponencial de duplicatas de PCR que não podem ser filtradas."
        ],
        answer: 1,
        justification: "Como apenas a extremidade 3' ou 5' do transcrito é marcada e sequenciada na abordagem padrão da 10x Genomics, perde-se a resolução sobre éxons internos e isoformas de splicing alternativo."
    },
    {
        question: "Sobre os formatos de arquivo utilizados para armazenar matrizes esparsas de single-cell, qual associação entre formato e extensão está correta?",
        options: [
            "AnnData Object (.rds) e R Data Format (.h5ad).",
            "10x hdf5 (.hdf5), R Data Format (.rds), AnnData Object (.h5ad) e Market Exchange Format (.mtx).",
            "Loom (.mtx) e Text based Market Exchange Format (.loom).",
            "AnnData Object (.bam) e 10x hdf5 (.vcf)."
        ],
        answer: 1,
        justification: "Os formatos padrão do ecossistema single-cell são: 10x hdf5 (.hdf5), R Data Format usado pelo Seurat (.rds), AnnData Object usado pelo Scanpy em Python (.h5ad), Loom (.loom) e Market Exchange Format (.mtx)."
    },
    {
        question: "Qual é a sequência lógica padrão de etapas na análise de dados de scRNA-seq utilizando o pacote Seurat?",
        options: [
            "UMAP -> PCA -> Clustering -> Normalização -> QC e filtragem -> Count matrix.",
            "Count matrix -> QC e filtragem -> Normalização -> Genes altamente variáveis -> Scaling -> PCA -> Clustering -> UMAP.",
            "Scaling -> Count matrix -> UMAP -> Genes altamente variáveis -> QC e filtragem -> PCA.",
            "PCA -> Normalização -> Count matrix -> Scaling -> UMAP -> QC e filtragem."
        ],
        answer: 1,
        justification: "O fluxo padrão no Seurat parte da matriz de contagens (Count matrix), passa pelo controle de qualidade (QC e filtragem), normalização, seleção de genes altamente variáveis (HVGs), escalonamento (Scaling), redução linear (PCA), agrupamento (Clustering) e visualização não-linear (UMAP)."
    },
    {
        question: "Em quais situações principais deve-se aplicar a etapa de 'integração de dados' (data integration) no Seurat?",
        options: [
            "Apenas quando se deseja converter um arquivo .rds do R para um arquivo .h5ad do Python.",
            "Quando há múltiplos datasets de scRNA-seq (ex: tratado vs. controle, lotes diferentes) ou dados multiômicos (ex: scRNA-seq + ATAC-seq).",
            "Exclusivamente para remover reads com baixa qualidade Phred antes do alinhamento.",
            "Somente quando o experimento foi realizado utilizando Bulk RNA-seq sem réplicas."
        ],
        answer: 1,
        justification: "A integração alinha populações celulares equivalentes entre diferentes condições experimentais/lotes (ex: CTRL e STIM) removendo efeitos de lote (batch effects), ou integra modalidades distintas (multiômica, como transcriptoma e acessibilidade de cromatina)."
    },
    {
        question: "De acordo com a classificação de Argelaguet et al. (2021), como funciona a 'integração horizontal' de dados single-cell?",
        options: [
            "Usa células como âncoras para integrar diferentes modalidades ômicas medidas na mesma célula.",
            "Usa features (genes em comum) como âncoras para integrar diferentes grupos de células de datasets distintos.",
            "Não utiliza âncoras nem células em comum, projetando matrizes totalmente disjuntas.",
            "Combina exclusivamente dados de microscopia espacial com espectrometria de massas."
        ],
        answer: 1,
        justification: "Na integração horizontal, diferentes conjuntos de células (ex: amostras ou lotes diferentes) são medidos usando o mesmo conjunto de features (genes), que servem como âncoras para alinhar os datasets."
    },
    {
        question: "Qual característica define a 'integração vertical' e a 'integração diagonal' na análise multiômica single-cell?",
        options: [
            "Ambas utilizam exclusivamente genes como âncoras e exigem que as células sejam de espécies diferentes.",
            "A integração vertical usa as mesmas células como âncoras (multiômica na mesma célula), enquanto a diagonal integra células e features distintos sem âncoras diretas.",
            "A integração vertical é feita apenas em bulk RNA-seq e a diagonal apenas em sequenciamento Sanger.",
            "A integração diagonal usa células como âncoras e a vertical não utiliza nenhum tipo de âncora."
        ],
        answer: 1,
        justification: "Na integração vertical, múltiplas modalidades (ex: RNA e ATAC) são perfiladas simultaneamente nas mesmas células (células atuam como âncoras). Na integração diagonal, tanto as células quanto as features diferem entre os experimentos, exigindo métodos sem âncoras diretas."
    },
    {
        question: "Após gerar os clusters no UMAP sem identificação biológica, como os pesquisadores realizam a anotação (assignment) dos tipos celulares?",
        options: [
            "Ordenando os clusters alfabeticamente pelo número do cromossomo mais expresso.",
            "Inspecionando a expressão diferencial de genes marcadores canônicos (ex: MS4A1 para células B, CD3E para células T, CD14 para monócitos) em heatmaps e FeaturePlots.",
            "Selecionando apenas as células com maior percentual de RNA mitocondrial.",
            "Agrupando todas as células em um único cluster médio para simular um bulk RNA-seq."
        ],
        answer: 1,
        justification: "A identidade biológica de cada cluster é atribuída avaliando genes diferencialmente expressos e sobrepondo marcadores conhecidos no UMAP (como MS4A1 para linfócitos B, CD3E/CD8A para células T, GNLY para NK, CD14/LYZ para monócitos e PPBP para plaquetas)."
    },
    {
        question: "Ao baixar dados públicos de scRNA-seq no NCBI GEO (como o estudo GSE180665 de hepatoblastoma) para análise no Seurat, qual conjunto de arquivos processados é comumente utilizado?",
        options: [
            "Arquivos brutos de imagem TIFF gerados pelo microscópio do sequenciador.",
            "Arquivos de matriz filtrada (filtered_feature_bc_matrix) contendo barcodes, features e matriz esparsa.",
            "Apenas arquivos FASTA contendo o genoma de referência humano sem anotações.",
            "Arquivos de coordenadas estruturais .pdbqt prontos para atracamento molecular."
        ],
        answer: 1,
        justification: "Os repositórios GEO disponibilizam os pacotes 'filtered_feature_bc_matrix' (contendo barcodes.tsv, features.tsv e matrix.mtx já filtrados para células válidas), que são lidos diretamente por funções como Read10X() no Seurat."
    },

    // ==========================================
    // BLOCO B: DOCKING MOLECULAR (AULA 11)
    // ==========================================
    {
        question: "Qual é o objetivo central do método computacional de atracamento molecular (molecular docking)?",
        options: [
            "Simular a trajetória temporal completa de uma proteína em solvente explícito por microssegundos.",
            "Predizer a geometria (conformação/orientação) e a energia de ligação entre um ligante e uma macromolécula receptora.",
            "Quantificar a expressão diferencial de transcritos em células tumorais isoladas.",
            "Montar genomas bacterianos de novo a partir de leituras curtas Illumina."
        ],
        answer: 1,
        justification: "O docking molecular busca resolver dois problemas principais: (1) investigar e predizer a conformação e orientação espacial de um ligante no sítio de ligação do receptor e (2) estimar a afinidade (energia livre de ligação) do complexo formado."
    },
    {
        question: "Como se diferenciam os três modelos históricos e bioquímicos de reconhecimento molecular que fundamentam o docking?",
        options: [
            "Chave-fechadura assume encaixe rígido complementar; encaixe induzido propõe mudança conformacional provocada pela ligação; seleção conformacional propõe que o ligante estabiliza uma conformação pré-existente na população.",
            "Chave-fechadura aplica-se apenas a ligações covalentes irreversíveis; encaixe induzido aplica-se apenas a íons metálicos.",
            "Seleção conformacional afirma que proteínas são estruturas estáticas sem mobilidade térmica.",
            "Todos os três modelos afirmam que nem o receptor nem o ligante alteram sua geometria."
        ],
        answer: 0,
        justification: "O modelo chave-fechadura (Emil Fischer, 1894) trata receptor e ligante como complementares rígidos; o encaixe induzido (induced fit) considera que a interação induz ajustes conformacionais; e a seleção conformacional propõe que a proteína alterna entre estados pré-existentes e o ligante seleciona/estabiliza o de maior afinidade."
    },
    {
        question: "Quais são as quatro classes principais de funções de avaliação (scoring functions) utilizadas no docking molecular?",
        options: [
            "Baseadas em campo de força, empíricas, estatísticas (knowledge-based) e aprendizado de máquina (machine learning).",
            "Lineares, logarítmicas, bayesianas e de alinhamento local.",
            "Sequenciais, pareadas, de novo e baseadas em homologia.",
            "Rígidas, semi-flexíveis, covalentes e hidratadas."
        ],
        answer: 0,
        justification: "As funções de scoring dividem-se em: (1) Campo de força (mecânica molecular: vdW, eletrostática), (2) Empíricas (soma ponderada calibrada em dados experimentais), (3) Estatísticas/Knowledge-based (frequência de distâncias atômicas em estruturas 3D reais) e (4) Machine Learning (RF-Score, NNScore)."
    },
    {
        question: "Sobre os tipos de funções de scoring, qual exemplo corresponde corretamente à sua respectiva classe?",
        options: [
            "AutoDock4 é baseado em Machine Learning; RF-Score é baseado em Campo de Força.",
            "AutoDock4/DOCK são baseados em campo de força; ChemScore/GlideScore são empíricas; DrugScore/PMF são estatísticas; RF-Score/NNScore usam machine learning.",
            "GlideScore é puramente estatística e PMF é baseada exclusivamente em redes neurais profundas.",
            "DrugScore calcula apenas interações eletrostáticas via mecânica quântica ab initio."
        ],
        answer: 1,
        justification: "AutoDock4 e DOCK calculam energia física via campo de força; ChemScore e GlideScore usam equações empíricas calibradas; DrugScore e PMF baseiam-se em potenciais estatísticos observados no PDB; e RF-Score/NNScore aplicam algoritmos de aprendizado de máquina."
    },
    {
        question: "No workflow moderno de preparação de estruturas para o AutoDock Vina (usando Scrubber, Reduce2 e Meeko), qual é o papel dos scripts scrub.py e reduce2.py?",
        options: [
            "Converter arquivos FASTQ em BAM e indexar o genoma de referência.",
            "scrub.py protona, tautomeriza e enumera conjugados ácido/base do ligante; reduce2.py protona o receptor, ajusta cadeias laterais e otimiza ligações de hidrogênio.",
            "Ambos servem exclusivamente para renderizar imagens 3D finais no PyMOL.",
            "scrub.py calcula o RMSD final e reduce2.py executa o algoritmo genético do AutoDock4."
        ],
        answer: 1,
        justification: "Na etapa de pré-processamento, o scrub.py prepara a química do ligante (estados de protonação/tautômeros a partir de SMILES/SDF) e o reduce2.py adiciona hidrogênios e otimiza a rede de ligações de hidrogênio da proteína receptora."
    },
    {
        question: "Qual formato de arquivo é gerado pelos scripts mk_prepare_ligand.py e mk_prepare_receptor.py (do pacote Meeko) para servir de entrada ao AutoDock Vina?",
        options: [
            "Arquivos .FASTQ e .SAM.",
            "Arquivos .PDBQT (contendo coordenadas, cargas parciais e tipos atômicos do AutoDock).",
            "Arquivos .HDF5 e .MTX.",
            "Arquivos .GFF3 e .BED."
        ],
        answer: 1,
        justification: "Tanto o ligante quanto o receptor precisam ser convertidos para o formato .PDBQT (Protein Data Bank, Partial Charge (Q), & Atom Type (T)), que armazena as informações estruturais e físico-químicas exigidas pelo motor do Vina."
    },
    {
        question: "No comando 'mk_prepare_receptor.py -i 1iep_receptorH.pdb -o 1iep_receptor -p -v --box_size 20 20 20 --box_center 15.190 53.903 16.917', o que os parâmetros --box_size e --box_center definem?",
        options: [
            "O tamanho do arquivo de saída em megabytes e o número de núcleos de CPU utilizados.",
            "As dimensões (20x20x20 Å) e as coordenadas centrais (x, y, z) do espaço de busca (grid box) no sítio de ligação.",
            "A resolução cristalográfica da proteína e a temperatura da simulação em Kelvin.",
            "O número máximo de conformações geradas e o corte de energia livre em kcal/mol."
        ],
        answer: 1,
        justification: "Esses parâmetros delimitam a caixa tridimensional de busca (grid box) centrada no sítio ativo da proteína (coordenadas 15.190, 53.903, 16.917 com 20 Å de aresta), restringindo onde o algoritmo testará as poses do ligante."
    },
    {
        question: "Quando é obrigatório gerar mapas de afinidade prévios com o programa autogrid4 (a partir de um arquivo .gpf) antes de rodar o AutoDock Vina?",
        options: [
            "Sempre que se utiliza a função de scoring padrão 'vina'.",
            "Apenas quando se opta por utilizar a função de scoring do AutoDock4 (--scoring ad4).",
            "Somente quando o ligante possui menos de 10 átomos pesados.",
            "Nunca, pois o autogrid4 foi completamente descontinuado e é incompatível com o Vina."
        ],
        answer: 1,
        justification: "As funções de scoring 'vina' e 'vinardo' calculam os potenciais dinamicamente em tempo de execução sem precisar de mapas pré-calculados. Já a função '--scoring ad4' exige a geração prévia do arquivo .gpf (via flag -g) e a execução do autogrid4 para criar os arquivos .map."
    },
    {
        question: "O que o parâmetro --exhaustiveness (ex: --exhaustiveness 32) controla durante a execução do AutoDock Vina?",
        options: [
            "O nível de esforço computacional na busca conformacional: valores maiores aumentam a chance de encontrar o mínimo global, mas elevam o tempo de execução.",
            "A quantidade de moléculas de água explícitas adicionadas ao redor do ligante.",
            "O número de vezes que o arquivo .pdbqt será compactado após o término do cálculo.",
            "A rigidez das ligações covalentes do anel aromático do ligante."
        ],
        answer: 0,
        justification: "O parâmetro exhaustiveness determina a intensidade da busca estocástica no espaço conformacional. Aumentá-lo melhora a reprodutibilidade e a acurácia na busca pela melhor pose, ao custo de maior tempo de processamento."
    },
    {
        question: "Por que após rodar o AutoDock Vina utilizamos o comando 'mk_export.py' nos arquivos de saída .pdbqt?",
        options: [
            "Para calcular o p-valor ajustado por Benjamini-Hochberg de cada pose.",
            "Para converter as poses atracadas de volta ao formato .SDF, preservando os scores de ligação nas propriedades e garantindo visualização correta em softwares como ChimeraX ou PyMOL.",
            "Para apagar todas as conformações que tiveram energia negativa.",
            "Para transformar o ligante em um resíduo rígido da proteína receptora."
        ],
        answer: 1,
        justification: "O mk_export.py converte a saída .pdbqt do Vina para o formato estrutural padrão .SDF (Structure Data File), mantendo as múltiplas poses ranqueadas e seus respectivos valores de afinidade/energia para inspeção visual."
    },
    {
        question: "Como devemos interpretar os valores de energia de ligação (binding energy, em kcal/mol) e de RMSD na análise de um experimento de re-docking?",
        options: [
            "Quanto mais positiva a energia e maior o RMSD (> 10 Å), melhor foi o atracamento.",
            "Quanto mais negativa a energia de ligação (menor valor), maior a afinidade predita; e um baixo RMSD (geralmente < 2.0 Å) indica que a pose predita reproduziu fielmente a estrutura experimental.",
            "Energia de ligação próxima a zero indica ligação covalente irreversível.",
            "O RMSD mede a massa molecular do ligante em Daltons, não tendo relação com coordenadas espaciais."
        ],
        answer: 1,
        justification: "Energias livres de ligação mais negativas representam interações termodinamicamente mais favoráveis (maior afinidade). No re-docking (atracar o ligante de volta no seu próprio cristal), o RMSD mede o desvio espacial em Ångströms em relação à pose cristalográfica real."
    },
    {
        question: "Qual é a diferença conceitual entre um procedimento de 're-docking' e um procedimento de 'cross-docking'?",
        options: [
            "Re-docking atraca um ligante de volta na estrutura do receptor co-cristalizado com ele mesmo (ex: imatinib no PDB 1IEP); cross-docking atraca o ligante em uma estrutura diferente do receptor (ex: imatinib no PDB 1FPU).",
            "Re-docking é feito sem computador e cross-docking usa dois computadores em paralelo.",
            "Re-docking trata toda a proteína como flexível e cross-docking proíbe qualquer flexibilidade.",
            "Cross-docking só pode ser realizado entre proteínas de espécies diferentes."
        ],
        answer: 0,
        justification: "O re-docking valida o protocolo recolocando o ligante na própria conformação cristalográfica do receptor com o qual foi resolvido (1IEP). O cross-docking simula um cenário mais realista, atracando o ligante em outra estrutura do mesmo receptor (1FPU) que pode ter cadeias laterais em posições distintas."
    },
    {
        question: "Ao preparar um receptor para 'docking flexível' no Meeko (ex: tratando o resíduo Thr315 do PDB 1FPU como flexível com '-f A:315'), o que ocorre com os arquivos gerados?",
        options: [
            "O resíduo Thr315 é deletado da proteína para abrir espaço físico para o ligante.",
            "O receptor é dividido em dois arquivos .pdbqt separados: um para a porção rígida (1fpu_receptor_rigid.pdbqt) e outro para a cadeia lateral flexível (1fpu_receptor_flex.pdbqt).",
            "Toda a cadeia polipeptídica do receptor torna-se totalmente flexível durante o cálculo.",
            "O ligante é fundido covalentemente ao resíduo Thr315 antes do cálculo."
        ],
        answer: 1,
        justification: "No docking flexível, o Meeko separa a estrutura do receptor em duas partes: a matriz rígida (receptor_rigid.pdbqt) e os resíduos selecionados cujas cadeias laterais terão graus de liberdade rotacional durante a busca (receptor_flex.pdbqt)."
    },
    {
        question: "No docking flexível utilizando a função de scoring 'ad4', por que os mapas de afinidade do autogrid4 são calculados exclusivamente para a porção rígida do receptor?",
        options: [
            "Porque o autogrid4 não reconhece átomos de treonina ou serina.",
            "Porque resíduos flexíveis mudam suas coordenadas tridimensionais durante o docking, não podendo ser representados por mapas de afinidade estáticos pré-calculados.",
            "Porque a porção flexível não interage energeticamente com o ligante.",
            "Porque o arquivo .gpf suporta no máximo 100 átomos no total."
        ],
        answer: 1,
        justification: "Mapas de afinidade são grades espaciais fixas; como as cadeias laterais flexíveis se movem durante a otimização, suas interações com o ligante e com a porção rígida precisam ser calculadas dinamicamente pelo Vina, enquanto apenas a parte rígida usa os mapas estáticos."
    },
    {
        question: "Qual diferença observamos no arquivo .SDF exportado após um docking flexível em comparação ao docking rígido?",
        options: [
            "O arquivo .SDF deixa de exibir os valores de energia de ligação.",
            "Além das múltiplas conformações preditas para o ligante, o arquivo exportado passa a conter também as diferentes conformações assumidas pelo resíduo flexível do receptor (ex: Thr315).",
            "Apenas uma única pose rígida é salva no arquivo final.",
            "As coordenadas do ligante são convertidas para sequências de aminoácidos FASTA."
        ],
        answer: 1,
        justification: "Como a cadeia lateral do resíduo selecionado (como a Thr315) movimentou-se para acomodar o ligante em cada pose, o arquivo .SDF exportado registra tanto a conformação do ligante quanto a orientação correspondente da cadeia lateral flexível."
    }
];