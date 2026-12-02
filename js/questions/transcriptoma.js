window.questionDatabase.transcriptoma = [
        {
          q: "Todas as células de um indivíduo carregam o mesmo genoma?",
          options: [
            "Sim, neurônio e linfócito têm a mesma sequência de DNA, a diferença está na expressão.",
            "Não, o genoma muda conforme o tecido.",
            "Sim, mas apenas em células tronco.",
            "Não, células maduras perdem trechos de DNA."
          ],
          answer: 0,
          explanation: "A diferença não está no que está escrito (genoma), mas em que parte é lida, quando e quanto."
        },
        {
          q: "O que caracteriza a genômica funcional?",
          options: [
            "Atribuir função aos elementos do genoma em escala genômica, medindo a atividade dos elementos.",
            "Sequenciar o DNA de diferentes espécies isoladas.",
            "Mapear estruturalmente o catálogo estático de genes.",
            "Estudar apenas as proteínas de uma célula de cada vez."
          ],
          answer: 0,
          explanation: "Mede-se atividade (quais elementos estão em uso em uma célula/condição), não a sequência estrutural estática."
        },
        {
          q: "Sobre a releitura do dogma central como camadas ômicas:",
          options: [
            "A epigenômica e a regulação não são um andar a mais; elas atravessam e decidem o fluxo entre todas as camadas.",
            "A epigenômica atua apenas após a síntese de proteínas.",
            "A transcrição ocorre de forma cega, sem controle epigenético.",
            "A metabolômica dita diretamente a sequência do genoma."
          ],
          answer: 0,
          explanation: "As marcas epigenéticas e a regulação decidem se o DNA vira RNA e se o RNA vira proteína, controlando o fluxo."
        },
        {
          q: "Quantos pontos de controle existem classicamente entre o DNA e a proteína ativa?",
          options: [
            "Nove pontos de controle, sendo os pontos 1 a 6 estudados pelo transcritoma.",
            "Três pontos: transcrição, tradução e degradação.",
            "Cinco pontos, e todos pertencem ao proteoma.",
            "Dez pontos, sendo a maioria exclusividade do genoma estrutural."
          ],
          answer: 0,
          explanation: "Existem 9 pontos. Do 1 ao 6 abordam desde a estrutura da cromatina até a degradação do RNA (transcriptoma)."
        },
        {
          q: "Qual o método padrão atual para medir a acessibilidade da cromatina?",
          options: [
            "ATAC-seq, que utiliza a transposase Tn5 para cortar o DNA exposto.",
            "ChIP-seq para detectar todas as histonas.",
            "Microarranjo hibridizado contra sondas de RNA.",
            "scRNA-seq com depleção ribossomal."
          ],
          answer: 0,
          explanation: "O ATAC-seq insere adaptadores com a Tn5 apenas nas regiões de cromatina aberta (eucromatina), permitindo mapear os sítios expostos."
        },
        {
          q: "Qual a característica dos promotores de RNA-polimerase II no genoma humano?",
          options: [
            "Apenas 10-15% têm TATA box; a maioria é rica em ilhas CpG e usa múltiplos sítios de início.",
            "Todos os promotores codificantes possuem TATA box para ativação.",
            "A TATA box inibe a ligação dos fatores gerais de transcrição.",
            "Os fatores gerais isoladamente garantem toda a especificidade tissular."
          ],
          answer: 0,
          explanation: "Diferente dos livros didáticos antigos, a TATA box é minoria. A especificidade é dada pela combinação de fatores específicos."
        },
        {
          q: "O que define a lógica combinatória da regulação por fatores de transcrição?",
          options: [
            "Um único fator regula muitos genes, e um mesmo gene responde à combinação de vários fatores simultâneos.",
            "Lógica linear: um fator ativa exclusivamente um único gene no genoma.",
            "Um fator atua sempre como ativador forte, sem depender dos parceiros.",
            "Eles substituem a Polimerase no promotor em condições de estresse."
          ],
          answer: 0,
          explanation: "A especificidade vem do contexto: os parceiros co-ligados decidem se aquele fator ativará ou reprimirá aquele gene naquela célula."
        },
        {
          q: "Quais eventos ocorrem de forma acoplada durante a transcrição do RNA?",
          options: [
            "Capping 5', Splicing e Poliadenilação 3'.",
            "Dobramento de proteína, Tradução e Ubiquitinação.",
            "Metilação do DNA, Acetilação e fosforilação.",
            "Adição de promotores, Exon skipping e lise."
          ],
          answer: 0,
          explanation: "O RNA nasce já sendo processado pela maquinaria que viaja acoplada ao CTD fosforilado da RNA-polimerase II."
        },
        {
          q: "Splicing alternativo gera mais proteínas do que os genes anotados. Qual é o evento mais comum em humanos?",
          options: [
            "O \"Exon skipping\" (salto de éxon), respondendo por cerca de 40% dos eventos.",
            "A retenção permanente de íntrons em todos os transcritos adultos.",
            "Sítio 5' alternativo, onde o códon de parada é sempre removido.",
            "Éxons mutuamente exclusivos que dobram o tamanho da fita do DNA."
          ],
          answer: 0,
          explanation: "Mais de 90% dos genes humanos multiéxon sofrem splicing alternativo, sendo o salto de éxon (exon skipping) o mais predominante."
        },
        {
          q: "Qual a relação da metilação do DNA com o corpo do gene e o promotor?",
          options: [
            "No promotor, associa-se a silenciamento; mas no corpo do gene, correlaciona-se com transcrição ativa.",
            "Sempre inativa o gene, independentemente de onde ocorrer na sequência.",
            "No corpo do gene, a metilação bloqueia a ação do ribossomo.",
            "A metilação remove histonas da cromatina irreversivelmente."
          ],
          answer: 0,
          explanation: "A metilação não é apenas \"liga/desliga\". No corpo do gene, ela previne a iniciação espúria e está ligada a transcrição ativa."
        },
        {
          q: "Quais os 3 qualificadores obrigatórios para garantir a reprodutibilidade de um experimento de transcriptoma?",
          options: [
            "Uma amostra definida, um momento específico e uma condição clara.",
            "Um genoma purificado, uma enzima e um sequenciador de nova geração.",
            "RNA mensageiro, RNA ribossomal e proteínas ativas.",
            "O alinhamento bioinformático, o heatmap e o PCA plot."
          ],
          answer: 0,
          explanation: "O transcriptoma é dinâmico (muda em minutos). Sem definir onde, quando e sob que condição, a medida perde sentido e não é comparável."
        },
        {
          q: "Por que a contagem em \"bulk RNA-seq\" pode ser ilusória para entender regulação?",
          options: [
            "Porque o tecido é uma mistura heterogênea; a média esconde que um gene pode mudar apenas em uma subpopulação celular.",
            "Porque os algoritmos descartam todas as leituras de genes fracamente expressos.",
            "Porque o RNA extraído do tecido inteiro degrada instantaneamente.",
            "Porque o bulk RNA-seq apenas consegue ler a sequência do genoma do hospedeiro."
          ],
          answer: 0,
          explanation: "Em bulk, a expressão é a média ponderada de milhares de células; para resolver isso, recorre-se ao scRNA-seq (célula única)."
        },
        {
          q: "Qual é o problema central abordado na Genômica Funcional (Área II) em relação ao genoma?",
          options: [
            "Sequenciar e montar o genoma como um texto estático.",
            "Medir a atividade dos elementos para descobrir o que a sequência genômica faz.",
            "Calcular métricas de qualidade como N50 e BUSCO.",
            "Descobrir a exata sequência de pares de bases das variantes alélicas."
          ],
          answer: 1,
          explanation: "A Área II (Genômica Funcional) busca descobrir o que essa sequência faz usando medidas de atividade, não de sequência."
        },
        {
          q: "Um neurônio, um linfócito e um hepatócito possuem morfologia e funções completamente diferentes. Qual das afirmações abaixo melhor descreve o genoma dessas três células?",
          options: [
            "Elas descartaram partes diferentes do genoma durante o desenvolvimento.",
            "Elas possuem genomas diferentes que se adaptaram à função tecidual.",
            "Todas carregam a mesma sequência de DNA.",
            "O genoma do neurônio é maior para suportar funções complexas."
          ],
          answer: 2,
          explanation: "Células radicalmente diferentes como um neurônio e um linfócito têm a mesma sequência de DNA, mantendo genomas equivalentes."
        },
        {
          q: "Devido à biologia do processamento de RNA, qual entidade substituiu o 'gene' como a unidade natural de medida na transcritômica?",
          options: [
            "O promotor.",
            "O éxon.",
            "A isoforma.",
            "O íntron."
          ],
          answer: 2,
          explanation: "Com aproximadamente 14 transcritos anotados por gene codificante, o gene deixou de ser a unidade natural da medida - a isoforma é."
        },
        {
          q: "A transcrição de genes depende do estado de compactação do DNA. Em qual estado a cromatina encontra-se com nucleossomos compactados, impedindo a leitura?",
          options: [
            "Transcrito primário.",
            "Eucromatina.",
            "Epigenômica.",
            "Heterocromatina."
          ],
          answer: 3,
          explanation: "A estrutura fechada onde nucleossomos estão altamente compactados impede a leitura e caracteriza a Heterocromatina."
        },
        {
          q: "Na interpretação dos dados de um RNA-seq, encontrar um transcrito em alta abundância (alta contagem) comprova que o gene possui uma alta taxa de transcrição?",
          options: [
            "Sim, o RNA-seq mede diretamente a taxa de síntese de RNA em tempo real.",
            "Não, o RNA-seq mede o estado estacionário, e um RNA abundante pode simplesmente ser muito estável e degradar devagar.",
            "Sim, pois genes abundantes nunca são regulados pós-transcricionalmente.",
            "Não, um RNA abundante indica que o fator de transcrição falhou em reprimi-lo."
          ],
          answer: 1,
          explanation: "Sendo uma de suas mensagens fundamentais, um mRNA abundante pode ser um mRNA estável, e não um gene muito transcrito porque o RNA-seq mede estado estacionário, não taxa de transcrição."
        },
        {
          q: "A mesma lesão (deleção na região 15q11-q13) pode gerar síndromes distintas (Prader-Willi ou Angelman). Esse fenômeno ocorre devido ao imprinting, onde a diferença fenotípica é determinada por:",
          options: [
            "Uma mutação de ponto não relacionada na região adjacente.",
            "Uma diferença na marca epigenética baseada na origem parental (materna ou paterna).",
            "Splicing alternativo diferencial do cromossomo 15.",
            "Erros na transcrição reversa."
          ],
          answer: 1,
          explanation: "A síndrome será diferente porque a marca epigenética de origem parental difere, silenciando diferentemente os alelos remanescentes dependendo se a cópia excluída era a materna ou a paterna."
        },
        {
          q: "Ao se extrair RNA total de uma célula, a maior parte da massa recuperada (80-90%) pertence a qual classe genérica de RNA?",
          options: [
            "mRNA.",
            "lncRNA.",
            "rRNA.",
            "miRNA."
          ],
          answer: 2,
          explanation: "A classe ribossomal (rRNA) representa gigantescos 80-90% da massa total de RNA, apesar do foco biomédico recair sobre o modesto mRNA."
        },
        {
          q: "A técnica de microarranjo (microarray) perdeu espaço para o RNA-seq. Qual das opções abaixo é a limitação mais grave do microarranjo apontada no material?",
          options: [
            "Ele gera dados apenas para RNA ribossomal.",
            "Ele é consideravelmente mais lento de processar que o RNA-seq.",
            "Ele satura muito devagar a faixa dinâmica de leitura.",
            "Ele só mede o que já possui sonda fixa na lâmina, não descobrindo transcritos não-anotados."
          ],
          answer: 3,
          explanation: "Diferente da era pós-NGS, o microarranjo só mede o que já está na lâmina – nada de novo, inviabilizando abordagens agnósticas de descoberta genômica."
        },
        {
          q: "Ao se preparar bibliotecas para RNA-seq, qual métrica avaliada via Bioanalyzer indica a qualidade da amostra inicial e atua como fator limitante para todo o processo posterior?",
          options: [
            "Valor de RIN (idealmente >= 7).",
            "Fator de tamanho.",
            "Valor de RPKM.",
            "Log2FC."
          ],
          answer: 0,
          explanation: "O RNA Integrity Number (RIN) necessita alcançar valores >= 7 logo de partida, visto que a qualidade do RNA de partida limita tudo o que vem depois."
        },
        {
          q: "Qual abordagem computacional (in silico) para RNA-seq atribui leituras diretamente a transcritos conhecidos e funciona entre 10 e 100 vezes mais rápido que os algoritmos posicionais clássicos?",
          options: [
            "Alinhamento completo com STAR.",
            "Controle de qualidade com FastQC.",
            "Análise de Variação Genômica.",
            "Pseudoalinhamento (ex: Salmon, kallisto)."
          ],
          answer: 3,
          explanation: "Processos como o Salmon utilizam o pseudoalinhamento, que agrupa reads a transcritos de maneira 10 a 100x mais veloz que alinhadores como o STAR."
        },
        {
          q: "Na normalização de dados transcritômicos, qual medida tornou-se o padrão descritivo moderno por corrigir adequadamente primeiro o comprimento do transcrito e depois a profundidade da biblioteca?",
          options: [
            "CPM.",
            "TPM.",
            "RPKM.",
            "GSEA."
          ],
          answer: 1,
          explanation: "O TPM (Transcripts Per Million) resolve deficiências de normalização porque calcula comprimento e depois profundidade, virando o padrão descritivo primário."
        },
        {
          q: "Segundo os erros clássicos de análise mencionados para testes de expressão diferencial, qual destas condutas inflará consideravelmente seus resultados falsos positivos em um teste genômico amplo?",
          options: [
            "Corrigir os resultados para múltiplos testes adotando metodologias de FDR.",
            "Adicionar um termo corretivo para efeito de lote no modelo estatístico.",
            "Utilizar o p-valor bruto (não ajustado) para determinar significância, gerando achados ao acaso.",
            "Olhar a média base de expressão ao analisar altos valores de Log2FC."
          ],
          answer: 2,
          explanation: "É crucial esquivar-se de usar p bruto em vez de p ajustado, dado que o volume massivo de testes estatísticos permite que 1.000 genes 'significativos' surgem por acaso a p<0,05 em bases imensas."
        },
        {
          q: "Ao examinar um Volcano plot oriundo de análise diferencial, a correta interpretação ontológica para genes que aparecem muito no alto e nas bordas laterais do gráfico é:",
          options: [
            "Constituem achados que já podem ser considerados verdades biológicas absolutas.",
            "Representam artefatos do lote de processamento.",
            "São o fundo não-significativo das amostras bulk.",
            "Constituem uma hipótese gerada, não o resultado final, necessitando de validação biológica."
          ],
          answer: 3,
          explanation: "Um ponto elevado denota um alto limiar provável, contudo visualmente constitui estritamente uma hipótese, não um resultado, aguardando prova real via coerência ou bancada."
        },
        {
          q: "Antes de interpretar testes de expressão diferencial e vias enriquecidas, qual gráfico deve ser revisado primariamente para checar se as amostras estão se separando por efeito de lote em vez de se separarem pelo grupo de tratamento?",
          options: [
            "Gráfico Volcano.",
            "Heat map com agrupamento hierárquico.",
            "PCA (Análise de Componentes Principais).",
            "Plot MA."
          ],
          answer: 2,
          explanation: "Antes de testes diferenciais, deve-se verificar o espaço PCA para validar agrupamento pelo grupo natural e detectar um possível alinhamento pelo lote de processamento."
        },
        {
          q: "Por que um resultado mostrando 'gene reprimido pela metade' em amostras Bulk RNA-seq de tecido pode ser biologicamente dúbio na prática?",
          options: [
            "O RNA-seq bulk tem limite técnico para ler RNA reprimido.",
            "O bulk calcula uma média ponderada; a 'repressão' pode apenas refletir que aquele gene desapareceu completamente em 50% das células analisadas, e permaneceu igual nas demais.",
            "Expressão fracionada requer sondas artificiais de validação para ser confiável.",
            "Os níveis de metilação cancelam a medida exata."
          ],
          answer: 1,
          explanation: "O processo clássico entrega apenas a média ponderada de milhares de células, o que mascara mudanças biológicas expressivas diluídas nos tipos celulares inalterados."
        },
        {
          q: "Nas metodologias de scRNA-seq (célula única), os identificadores únicos moleculares (UMIs) têm o papel primário de:",
          options: [
            "Conceder um código de barras para saber de qual placa a célula veio.",
            "Permitir a contagem de cópias após a extração, inflacionando o transcritoma.",
            "Marcar se o RNA é ribossomal ou mensageiro.",
            "Eliminar duplicatas criadas pelo PCR, permitindo a contagem apenas de moléculas originais presentes na célula."
          ],
          answer: 3,
          explanation: "A função estrita de um UMI em single-cell reside em como ele elimina duplicatas de PCR, quantificando as moléculas originais estritas no cálculo final do software."
        },
        {
          q: "A Transcriptômica Espacial tenta contornar o problema da dissociação inerente ao Single-cell clássico focando fundamentalmente em preservar:",
          options: [
            "A informação da posição morfológica original (a região onde a célula e o RNA estavam no tecido).",
            "A estabilidade exata dos íntrons em todas as fitas de transcrição imaturas.",
            "Os RNAs curtos degradados pelo uso de transposase no tecido bulk.",
            "A taxa enzimática da RNA polimerase sem uso de sondas óticas."
          ],
          answer: 0,
          explanation: "O arranjo espacial foi criado para isolar a informação por REGIÃO, solucionando o gap da perda celular arquitetônica garantindo a preservação da informação de onde a célula estava no estroma do tecido."
        },
        {
          q: "Sobre as ferramentas de enriquecimento funcional aplicadas aos resultados de expressão diferencial, qual é uma diferença metodológica fundamental apontada entre os testes ORA (Sobre-representação) e GSEA (Enriquecimento de Conjuntos de Genes)?",
          options: [
            "ORA exige o ranking completo dos genes, enquanto o GSEA corta a lista por FDR antes da análise.",
            "GSEA detecta deslocamentos coordenados sutis usando o ranking completo sem corte prévio, enquanto ORA aplica um teste hipergeométrico que depende de uma lista previamente cortada (por p-valor e log2FC).",
            "Ambos os métodos dispensam a declaração de um background apropriado, focando apenas nos genes super-expressos.",
            "GSEA é restrito a genes do ciclo celular, enquanto ORA é viesado para conjuntos ribossomais."
          ],
          answer: 1,
          explanation: "O material aponta o ORA baseando-se em uma lista já cortada por p e log2FC aplicando o teste hipergeométrico contra um background, em oposição ao GSEA que usa o ranking completo, sem corte prévio capturando mudanças coordenadas."
        },
        {
          q: "Ao validar os resultados de um RNA-seq usando qRT-PCR (seguindo as diretrizes MIQE), por que a adoção da prática clássica de usar isoladamente genes como GAPDH ou ACTB como controle de normalização pode arruinar o experimento?",
          options: [
            "Porque as químicas de qRT-PCR baseadas em corante intercalante não conseguem se ligar eficientemente ao cDNA da actina.",
            "Porque não existe gene housekeeping universal, e a expressão de GAPDH e ACTB pode variar amplamente dependendo da hipóxia, fase do ciclo ou estado de diferenciação da amostra.",
            "Porque as diretrizes MIQE proíbem o uso de genes estruturais em análises baseadas em sondas específicas.",
            "Porque a transcrição reversa degrada preferencialmente mRNAs muito abundantes."
          ],
          answer: 1,
          explanation: "A premissa central é que não existe gene housekeeping universal, alertando especificamente que o GAPDH e ACTB variam com hipóxia, ciclo e diferenciação, forçando a validação de normalizadores locais."
        },
        {
          q: "Pacotes estatísticos como DESeq2 e edgeR são o padrão-ouro para o teste de expressão diferencial. Para evitar a inflação drástica da taxa de falsos positivos, qual tipo de dado nunca deve ser fornecido como entrada nesses programas?",
          options: [
            "Matrizes com fator de tamanho ajustado (TMM).",
            "Matriz de contagens discretas oriundas do alinhamento completo.",
            "Contagens brutas superdispersas modeladas em binomial negativa.",
            "Valores previamente normalizados pelo comprimento e profundidade, como TPM, RPKM ou FPKM, pois quebram o modelo de variância estatística desenhado para os dados puros."
          ],
          answer: 3,
          explanation: "É uma regra analítica explícita: Nunca rode DESeq2 ou edgeR sobre TPM ou FPKM, pois as ferramentas modelam a variância das contagens brutas e aceitar o valor normalizado quebra o modelo e infla a taxa de falsos positivos."
        },
        {
          q: "O protocolo de extração de RNA dita as classes de moléculas que serão capturadas e enxergadas na biblioteca. Se o objetivo do pesquisador é quantificar transcritos longos não-codificantes (lncRNAs) ou analisar amostras com índice de degradação parcial, qual estratégia deve ser utilizada?",
          options: [
            "Depleção de rRNA (Ribo-depletion).",
            "Seleção direta por cauda poli(A).",
            "Northern blot reverso.",
            "Clonagem de transcritos primários in vitro."
          ],
          answer: 0,
          explanation: "Embora o método poli(A) capture efetivamente os mRNAs maduros de forma econômica, a depleção de rRNA é a escolha técnica necessária porque preserva lncRNA, RNA não poliadenilado e amostras degradadas."
        },
        {
          q: "Durante as etapas in vitro de construção da biblioteca de RNA-seq, duas escolhas técnicas específicas geram artefatos permanentes que necessitam de métricas de controle de qualidade (QC) próprias. O excesso de ciclos de amplificação e a etapa de transcrição reversa com random primers causam, respectivamente:",
          options: [
            "Falhas de poliadenilação e deleção das pontas 5' do transcrito.",
            "Splicing aberrante e degradação antecipada do RIN no Bioanalyzer.",
            "Duplicatas de PCR e viés de composição (associado ao conteúdo GC).",
            "Formação imprecisa de RNA circular (circRNA) e bloqueio da transposase Tn5."
          ],
          answer: 2,
          explanation: "O fluxo de bancada carrega duas cicatrizes inseparáveis do método: duplicatas de PCR por excesso de ciclos e viés de composição promovido pelo random priming e conteúdo GC."
        },
        {
          q: "Na transcriptômica de célula única (scRNA-seq), consórcios internacionais volumosos como o Human Cell Atlas mudaram fundamentalmente o modo como novos pesquisadores processam seus dados experimentais ao fornecerem:",
          options: [
            "Algoritmos fechados capazes de isolar mecanicamente o citoplasma sem necessidade de dissociação enzimática.",
            "Bibliotecas padronizadas que eliminam as etapas de sequenciamento de leitura curta em favor de leituras em tempo real.",
            "Mapas espaciais independentes do UMAP que resolvem falhas de pseudotempo genético em organoides vegetais.",
            "Referências estabelecidas de tipos celulares (atlas de tecidos saudáveis), permitindo que a anotação dos agrupamentos (clusters) recém-descobertos seja feita por projeção direta sobre a referência pública."
          ],
          answer: 3,
          explanation: "Os mega-bancos como o Human Cell Atlas transformam o campo prático ao garantir que as referências de tipo celular passam a existir, habilitando que os novos tipos celulares sejam anotados por projeção sobre o atlas."
        }
      ];
