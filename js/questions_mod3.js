export const questionsMod3 = [
    // ==========================================
    // BLOCO A: INTERPRETAÇÃO DE CÓDIGO — DOCKING
    // ==========================================
    {
        type: "code",
        question: "Qual é a sequência correta de ações executadas pelo pipeline de docking molecular abaixo?",
        code: `mk_prepare_receptor.py -i 1iep_receptorH.pdb -o 1iep_receptor -p -v --box_size 20 20 20 --box_center 15.190 53.903 16.917
mk_prepare_ligand.py -i 1iep_ligand.sdf -o 1iep_ligand.pdbqt
vina --receptor 1iep_receptor.pdbqt --ligand 1iep_ligand.pdbqt --config 1iep_receptor.box.txt --exhaustiveness 32 --out 1iep_ligand_vina_out.pdbqt
mk_export.py 1iep_ligand_vina_out.pdbqt -s 1iep_ligand_vina_out.sdf`,
        image: null,
        options: [
            "Converter o ligante para PDBQT, gerar o receptor rígido com caixa de busca, calcular o atracamento molecular e exportar as poses para SDF.",
            "Gerar o receptor rígido com caixa de busca, converter o ligante para PDBQT, calcular o atracamento molecular e exportar as poses para SDF.",
            "Gerar mapas de afinidade estáticos, alinhar o ligante por dinâmica molecular, filtrar resíduos flexíveis e exportar para PDBQT.",
            "Protonar o ligante em formato SDF, calcular a energia livre do receptor isolado, gerar grades do AutoGrid e visualizar no PyMOL."
        ],
        answer: 1,
        justification: "O passo 1 prepara o receptor rígido (.pdbqt) e o arquivo da caixa (.box.txt); o passo 2 converte o ligante para .pdbqt; o passo 3 executa o docking rígido no AutoDock Vina com exaustividade 32; e o passo 4 exporta as poses geradas de .pdbqt para .sdf para visualização estrutural."
    },
    {
        type: "code",
        question: "No comando de preparação do receptor abaixo, qual é a função específica das flags -p, -v, -g e -f?",
        code: `mk_prepare_receptor.py -i 1fpu_receptorH.pdb -o 1fpu_receptor -p -v -g --box_size 20 20 20 --box_center 15.190 53.903 16.917 -f A:315 -a`,
        image: null,
        options: [
            "A flag -p gera o arquivo de caixa do Vina, -v cria a grade do AutoGrid, -g salva o receptor em PDBQT e -f define o ligante flexível.",
            "A flag -p exporta as poses em SDF, -v executa a busca conformacional, -g define o centro da caixa e -f indica o campo de força.",
            "A flag -p gera o receptor em PDBQT, -v cria o arquivo de caixa do Vina, -g gera o arquivo GPF do AutoGrid e -f define resíduos flexíveis.",
            "A flag -p protona o ligante inicial, -v calcula o RMSD de referência, -g especifica a exaustividade e -f une receptor e ligante."
        ],
        answer: 2,
        justification: "No Meeko (mk_prepare_receptor.py), -p escreve a estrutura preparada em .pdbqt, -v gera o arquivo .box.txt com as dimensões e o centro da caixa para o Vina, -g gera o arquivo .gpf exigido pelo autogrid4 e -f A:315 separa o resíduo 315 da cadeia A como porção flexível."
    },
    {
        type: "code",
        question: "Ao comparar as duas execuções do AutoDock Vina abaixo, por que o Comando A utiliza --maps e dispensa --receptor e --config, enquanto o Comando B exige ambos?",
        code: `# Comando A
vina --ligand 1iep_ligand.pdbqt --maps 1iep_receptor --scoring ad4 --exhaustiveness 32 --out out1.pdbqt

# Comando B
vina --receptor 1iep_receptor.pdbqt --ligand 1iep_ligand.pdbqt --config 1iep_receptor.box.txt --scoring vinardo --exhaustiveness 32 --out out2.pdbqt`,
        image: null,
        options: [
            "Porque o campo de força ad4 exige mapas de afinidade pré-calculados pelo autogrid4, enquanto vina e vinardo calculam interações diretamente.",
            "Porque o motor vina padrão só funciona em docking flexível, enquanto o modo ad4 é exclusivo para simulações de docking totalmente rígido.",
            "Porque o arquivo .box.txt contém os mapas eletrostáticos do AutoGrid4, dispensando o arquivo PDBQT do receptor nas rodadas com vinardo.",
            "Porque a flag --maps substitui o arquivo do ligante na memória, enquanto --receptor e --config servem apenas para exportar resultados."
        ],
        answer: 0,
        justification: "Quando se utiliza a função de avaliação do AutoDock4 (--scoring ad4), é necessário gerar previamente os mapas de grade com o autogrid4 e passá-los via --maps. Já as funções vina e vinardo dispensam mapas de afinidade prévios e leem diretamente o receptor (.pdbqt) e a caixa (.box.txt)."
    },
    {
        type: "code",
        question: "O que o fluxo de docking flexível abaixo realiza em relação à estrutura do receptor e ao cálculo das grades de afinidade?",
        code: `autogrid4 -p 1fpu_receptor_rigid.gpf -l 1fpu_receptor_rigid.glg
vina --receptor 1fpu_receptor_rigid.pdbqt --flex 1fpu_receptor_flex.pdbqt --ligand 1iep_ligand.pdbqt --config 1fpu_receptor.box.txt --exhaustiveness 32 --out 1fpu_ligand_flex_vina_out.pdbqt`,
        image: null,
        options: [
            "Separa a cadeia lateral A:315 em um arquivo flexível próprio, calcula mapas apenas para a porção rígida e exige passar ambos ao Vina.",
            "Mantém toda a proteína estacionária durante a busca, gera mapas de afinidade para o ligante móvel e dispensa o arquivo de caixa.",
            "Torna todas as ligações peptídicas do receptor rotacionáveis, calcula mapas para os resíduos móveis e ignora o arquivo do ligante.",
            "Converte o receptor rígido diretamente para o formato SDF, calcula a dinâmica do solvente e bloqueia o movimento da cadeia A:315."
        ],
        answer: 0,
        justification: "No docking flexível, o receptor é dividido em uma parte rígida (_rigid.pdbqt) e outra flexível (_flex.pdbqt, contendo o resíduo Thr315). O autogrid4 gera mapas estáticos apenas para a porção rígida (pois resíduos móveis mudam de coordenadas), e o Vina recebe tanto --receptor quanto --flex."
    },

    // ==========================================
    // BLOCO B: INTERPRETAÇÃO DE GRÁFICOS — SCRNA-SEQ
    // ==========================================
    {
        type: "plot",
        question: "Analisando os gráficos de violino dos dados brutos sem controle de qualidade, o que indicam as longas caudas superiores acima de 6.000 em nFeature_RNA e próximas de 60.000 em nCount_RNA?",
        code: null,
        image: "assets/plots/violin_sem_QC.png",
        options: [
            "Presença de células com membrana rompida que perderam RNA citoplasmático e concentraram apenas transcritos mitocondriais.",
            "Acúmulo de gotículas vazias que capturaram exclusivamente fragmentos livres de RNA ambiental antes da transcrição reversa.",
            "Presença de prováveis doublets com o conteúdo transcricional somado de duas ou mais células encapsuladas na mesma gotícula.",
            "Efeito esperado da normalização logarítmica aplicada antes da remoção de genes ribossomais altamente expressos."
        ],
        answer: 2,
        justification: "Nos gráficos de violino brutos do Seurat, pontos muito acima da distribuição principal em nFeature_RNA e nCount_RNA representam prováveis doublets (duas ou mais células capturadas juntas), enquanto o acúmulo na base próxima a zero indica gotículas vazias ou células mortas."
    },
    {
        type: "plot",
        question: "Comparando este gráfico de violino pós-filtragem com os dados brutos, qual efeito técnico o controle de qualidade produziu nas distribuições de nFeature_RNA e nCount_RNA?",
        code: null,
        image: "assets/plots/violino_com_QC.png",
        options: [
            "Removeu as caudas extremas superiores e inferiores, padronizando a faixa de genes e contagens válidas nas três condições.",
            "Aumentou artificialmente a contagem de transcritos nas amostras de Pseudomonas para igualar a mediana do grupo Controle.",
            "Eliminou completamente a variabilidade biológica entre as condições clínicas ao aplicar o escalonamento linear nos dados.",
            "Excluiu todas as células que apresentavam menos de 4.000 genes detectados, restringindo a análise apenas a células em mitose."
        ],
        answer: 0,
        justification: "Ao aplicar os cortes de qualidade (500 a 5.000 genes, mais de 800 contagens e menos de 10% de RNA mitocondrial), os outliers superiores (doublets) e inferiores (células vazias/mortas) são removidos, deixando as distribuições limpas e comparáveis entre Controle, COVID e Pseudomonas."
    },
    {
        type: "plot",
        question: "Na projeção de Análise de Componentes Principais (PCA), como deve ser interpretada a longa cauda de células que se estende para valores negativos de PC_1 e elevados de PC_2?",
        code: null,
        image: "assets/plots/PCA.png",
        options: [
            "Representa a principal fonte de variância linear associada à resposta inflamatória nas condições COVID-19 e Pseudomonas.",
            "Indica um efeito de lote técnico severo que isolou completamente as células do grupo Controle das amostras infectadas.",
            "Reflete a projeção não-linear final utilizada para definir diretamente as fronteiras discretas dos 21 clusters celulares.",
            "Demonstra que as células da condição Controle possuem maior diversidade transcricional do que os grupos com infecção."
        ],
        answer: 0,
        justification: "O PCA projeta linearmente os eixos de maior variância dos dados. Enquanto as células Controle permanecem concentradas na base direita, as condições infectadas (COVID-19 e Pseudomonas) estendem-se ao longo de PC_1 negativo e PC_2 positivo, refletindo um forte programa transcricional inflamatório."
    },
    {
        type: "plot",
        question: "Ao comparar lado a lado os dois gráficos UMAP (Clusters Celulares vs. Condição Clínica), qual conclusão biológica é sustentada pela distribuição espacial das células?",
        code: null,
        image: "assets/plots/UMAP_Clusters_Condicao.png",
        options: [
            "Todas as condições clínicas ocupam exatamente os mesmos clusters na mesma proporção, indicando ausência de resposta à infecção.",
            "A distância geométrica entre a ilha superior esquerda e o bloco inferior direito mede exatamente a diferença de expressão em log2.",
            "Cada cluster numerado corresponde exclusivamente a um único paciente, impedindo a comparação de tipos celulares entre os grupos.",
            "O grupo Controle concentra-se no núcleo mieloide, enquanto COVID-19 e Pseudomonas enriquecem subpopulações específicas distintas."
        ],
        answer: 3,
        justification: "Cruzar o UMAP de clusters com o UMAP colorido por condição clínica revela o enriquecimento diferencial de estados celulares: o Controle predomina no núcleo mieloide (Cluster 0), enquanto COVID-19 e Pseudomonas dominam regiões e ilhas específicas associadas às respostas antiviral e bacteriana."
    },
    {
        type: "plot",
        question: "No FeaturePlot do marcador CD68 sobreposto ao UMAP, qual é o critério visual correto para identificar a linhagem de macrófagos alveolares e células mieloides?",
        code: null,
        image: "assets/plots/featureplot_cd68.png",
        options: [
            "Localizar os agrupamentos pintados em cinza claro no topo esquerdo, pois representam células com expressão basal estabilizada.",
            "Observar a intensidade da cor roxa nos pontos individuais, que delimita o grande compartimento celular na região inferior direita.",
            "Medir a área total ocupada por cada ilha no plano cartesiano, já que populações mieloides sempre possuem maior diâmetro visual.",
            "Contar o número de células isoladas nas bordas externas do gráfico, onde se concentram os transcritos de alta abundância."
        ],
        answer: 1,
        justification: "No FeaturePlot, cada ponto é uma célula colorida conforme o nível de expressão do gene selecionado. A escala mostra que o roxo intenso (níveis 3 a 4) concentra-se no bloco inferior direito, identificando os macrófagos/células mieloides CD68+, enquanto as ilhas em cinza são populações CD68- (linfócitos e células epiteliais)."
    },
    {
        type: "plot",
        question: "Na leitura do DotPlot do Seurat, como o tamanho do círculo e a intensidade da cor azul codificam informações distintas para o gene CD68 no grupo Controle?",
        code: null,
        image: "assets/plots/DOTPLOT.png",
        options: [
            "O diâmetro grande indica alta expressão média por célula, enquanto o azul escuro indica que cerca de 80% das células são negativas.",
            "Ambos os atributos medem o valor de p ajustado do teste diferencial, variando conforme o número total de UMIs da amostra.",
            "O diâmetro grande indica que cerca de 80% das células expressam o gene, enquanto o azul escuro indica elevada expressão média.",
            "O tamanho do ponto representa a quantidade de isoformas detectadas, enquanto a cor indica o percentual de RNA mitocondrial."
        ],
        answer: 2,
        justification: "O DotPlot condensa duas métricas simultaneamente: o diâmetro do ponto (Percent Expressed) mostra a proporção de células positivas naquela identidade (~80% no Controle), e a cor (Average Expression) indica a expressão média escalonada (azul máximo)."
    },

    // ==========================================
    // BLOCO C: INTERPRETAÇÃO DE GRÁFICOS — DOCKING
    // ==========================================
    {
        type: "plot",
        question: "Analisando o gráfico de barras da frequência da pose de menor RMSD no ranking energético, o que explica o desempenho da condição 'Vina | Lig. Flexível'?",
        code: null,
        image: "assets/plots/bar_ranking.png",
        options: [
            "A amostragem encontrou poses precisas em todas as repetições, mas a função de escore só as ranqueou em Top 1 em 2 de 5 vezes.",
            "O algoritmo não conseguiu amostrar nenhuma conformação próxima ao cristal, falhando em todas as 10 poses das 5 repetições.",
            "Travar as ligações rotacionáveis do ligante reduziu a consistência do Top 1 de 5 repetições para apenas 2 repetições válidas.",
            "A inclusão do resíduo Tyr258 flexível piorou o ranqueamento energético do Vina, derrubando a taxa de acerto no Top 5."
        ],
        answer: 0,
        justification: "As barras mostram que no Top 10 cumulativo a pose de menor RMSD apareceu em 5/5 repetições, provando que o algoritmo de busca amostrou a conformação correta. Porém, no Top 1 ela apareceu em apenas 2/5 repetições, indicando que o aumento dos graus de liberdade dificultou o ranqueamento energético pela função Vina."
    },
    {
        type: "plot",
        question: "No gráfico de dispersão de Energia de Ligação versus RMSD, por que não se deve concluir que o Vina foi superior ao Vinardo apenas pelos valores mais negativos no eixo Y?",
        code: null,
        image: "assets/plots/funnel_plot.png",
        options: [
            "Porque valores menos negativos no eixo Y representam maior afinidade termodinâmica quando o RMSD fica abaixo de 2,0 ångströms.",
            "Porque os pontos situados à direita da linha tracejada vermelha possuem maior precisão geométrica em relação ao ligante cristalográfico.",
            "Porque o eixo Y mede o desvio estrutural médio dos átomos pesados, enquanto o eixo X representa a energia livre de solvatação.",
            "Porque cada função de avaliação utiliza pesos empíricos próprios, gerando escalas energéticas distintas não comparáveis diretamente."
        ],
        answer: 3,
        justification: "Funções de pontuação diferentes (como Vina e Vinardo) calibram seus termos energéticos com pesos distintos. Por isso, um escore de -10 kcal/mol no Vina e -7 kcal/mol no Vinardo refletem escalas próprias e não devem ser comparados em valor absoluto; o critério válido de comparação estrutural é o posicionamento à esquerda do corte de RMSD <= 2,0 Å."
    },
    {
        type: "plot",
        question: "No boxplot que compara 'Pose Top 1' e 'Pose de Menor RMSD', o que significa a sobreposição quase total entre as duas caixas nas condições com Vinardo flexível e Tyr258 flexível?",
        code: null,
        image: "assets/plots/box_plot.png",
        options: [
            "Indica divergência entre energia e geometria, pois a conformação mais estável ficou acima do critério de sucesso de 2,0 ångströms.",
            "Indica convergência entre energia e geometria, pois a pose de melhor energia coincide com a conformação mais próxima do cristal.",
            "Indica que o ligante foi mantido completamente rígido sem torções livres, impedindo qualquer variação conformacional nas repetições.",
            "Indica que todas as 10 poses geradas pelo algoritmo apresentaram exatamente a mesma energia livre e o mesmo desvio estrutural."
        ],
        answer: 1,
        justification: "Quando a caixa da 'Pose Top 1' (ranqueada pela energia) e a caixa da 'Pose de Menor RMSD' (melhor geometria entre os 10 modos) se sobrepõem, significa que a função de escore atribuiu a melhor energia exatamente à pose estruturalmente mais fiel ao cristal, além de ambas estarem bem abaixo do limite de 2,0 Å."
    },
    {
        type: "plot",
        question: "Na visualização 3D do docking rígido no bolsão de PqsR (7QAV), qual evidência estrutural confirma o sucesso do re-docking com RMSD de 0,602 ångströms?",
        code: null,
        image: "assets/plots/fig3d_sobreposicao_melhor_pose.png",
        options: [
            "O deslocamento completo do anel ciclopropilfenil para fora da cavidade hidrofóbica, evitando contato com o resíduo Tyr258.",
            "A rotação de 180 graus do núcleo central de tiazol em relação ao cristal, demonstrando que o sítio ativo aceita modos invertidos.",
            "A sobreposição quase átomo a átomo da pose predita sobre o ligante cristalográfico, preservando os três grupos farmacofóricos.",
            "A formação de uma ligação covalente irreversível entre a extremidade piridin-4-amina e a cadeia principal da proteína receptora."
        ],
        answer: 2,
        justification: "Um RMSD sub-ångström (0,602 Å) na inspeção 3D traduz-se na coincidência quase perfeita entre os átomos da pose predita (laranja) e os do ligante experimental co-cristalizado (cinza escuro), reproduzindo as interações nos três sub-sítios farmacofóricos da cavidade."
    },
    {
        type: "plot",
        question: "Na visualização 3D com ligante e resíduo Tyr258 flexíveis, por que a cadeia lateral da Tyr258 em ciano permanece praticamente alinhada à posição cristalográfica em magenta?",
        code: null,
        image: "assets/plots/fig3d_tyr258_flexivel.png",
        options: [
            "Porque a estrutura 7QAV já está na conformação holo ligada, mantendo a orientação paralela necessária ao empilhamento pi-pi.",
            "Porque o comando de docking flexível bloqueia automaticamente os ângulos diedros de resíduos aromáticos em estruturas cristalinas.",
            "Porque os mapas de afinidade estáticos do AutoGrid impedem que cadeias laterais selecionadas alterem suas coordenadas no espaço.",
            "Porque o ligante flexível perdeu todas as interações hidrofóbicas no sub-bolsão, deixando de exercer força sobre o resíduo Tyr258."
        ],
        answer: 0,
        justification: "Como a estrutura PDB 7QAV foi cristalizada complexada ao inibidor (estado holo), a cadeia lateral da Tyr258 já está na geometria ideal para o empilhamento aromático pi-pi. O protocolo flexível reproduz essa orientação sem distorções artificiais, validando o modelo para testar análogos mais volumosos em cross-docking."
    }
];