window.questionDatabase.sistemas = [
        /* ================= 11 QUESTÕES ORIGINAIS ================= */
        {
          q: "Qual o problema da abordagem puramente reducionista (deletar um gene e ver o que acontece) em biologia de sistemas?",
          options: [
            "O sistema costuma ser robusto. A ausência de fenótipo ao deletar não prova inutilidade do gene, revela a ação de vias redundantes e feedbacks.",
            "A biologia reducionista garante sempre uma resposta binária simples e irrefutável sobre o destino da proteína.",
            "Mutantes de deleção morrem imediatamente em 100% dos testes, inviabilizando experimentos.",
            "Em eucariotos, a falta de qualquer gene dissolve imediatamente a parede celular externa."
          ],
          answer: 0,
          explanation: "Em leveduras, a imensa maioria das deleções singulares não gera fenótipos em condições ideais devido à robustez distribuída (compensação)."
        },
        {
          q: "No contexto de sistemas, qual a definição que distingue 'Complicado' de 'Complexo'?",
          options: [
            "Um sistema complexo possui componentes não lineares e adaptativos, gerando propriedades emergentes que não podem ser previstas dissecando as partes isoladamente.",
            "Um sistema complexo é apenas um sistema complicado que usa energia elétrica.",
            "Ambos são sinônimos perfeitos na engenharia e biologia computacional moderna.",
            "Um sistema complicado não pode ser consertado, enquanto o complexo obedece a regras de montagem linear."
          ],
          answer: 0,
          explanation: "Um avião é complicado (montar as peças resolve). Uma célula é complexa (peças adaptam seu comportamento conforme a rede inteira)."
        },
        {
          q: "O que define as Propriedades de Tipo II (Propriedades Emergentes)?",
          options: [
            "São o produto das interações; funções ou comportamentos que existem no sistema todo mas não em nenhuma das peças separadas (ex: ritmo circadiano).",
            "A soma matemática isolada da massa de cada componente, refletindo a inércia do indivíduo.",
            "Propriedades secretadas no espaço extracelular que não interagem com o núcleo.",
            "Apenas a cor e a textura dos tecidos biológicos expostos ao ar atmosférico."
          ],
          answer: 0,
          explanation: "Tipo I é soma. Tipo II (emergente) é interação. O comportamento do conjunto transcende as capacidades isoladas dos componentes."
        },
        {
          q: "Em teoria dos grafos aplicada à biologia, o que significa 'Intermediação' (Betweenness) de um nó?",
          options: [
            "Quantos caminhos mínimos da rede passam por aquele nó, destacando-o como um 'gargalo' crítico na conexão entre módulos distintos.",
            "A quantidade total de ramificações (arestas) que o nó tem ligadas diretamente ao centro do núcleo.",
            "O nível máximo de expressão gênica que o nó atinge antes de degradar.",
            "A medida da distância física em micrômetros entre a proteína e a membrana celular."
          ],
          answer: 0,
          explanation: "Nós com alta intermediação conectam sub-redes isoladas. Eles controlam o fluxo de informação cruzada na célula."
        },
        {
          q: "O que difere as redes regulatórias das redes simples de interação proteína-proteína (PPI)?",
          options: [
            "A rede regulatória exige direcionamento das arestas (quem manda em quem), mostrando o fluxo da informação (fator -> gene).",
            "A PPI exige gráficos tridimensionais, enquanto a regulatória é montada num modelo linear de texto puro.",
            "Redes regulatórias só aceitam metabólitos (carboidratos e lipídios), descartando dados ômicos.",
            "As arestas em PPI são sempre irreversíveis e autodestrutivas."
          ],
          answer: 0,
          explanation: "Em PPI, a aresta diz apenas 'eles encostam'. Numa rede regulatória, a direção é a própria biologia causal: A expressa B."
        },
        {
          q: "O que a aresta de 'Coexpressão' indica e qual é a armadilha na sua interpretação?",
          options: [
            "Ela mede correlação matemática. O erro comum é assumir que indica obrigatoriamente interação física ou causa direta.",
            "Prova cientificamente que um gene engoliu o outro na evolução.",
            "Mostra que os produtos dos genes co-cristalizaram na mesma estrutura terciária.",
            "Garante que se você deletar o nó A, o nó B imediatamente parará seu ciclo celular."
          ],
          answer: 0,
          explanation: "Correlacionar não é causar. Dois genes podem coexpressar por responderem juntos a um hormônio comum, sem interagir entre si."
        },
        {
          q: "Como opera a modelagem Top-down (de cima para baixo)?",
          options: [
            "Parte do ruído e da imensidão de dados ômicos para descobrir padrões e sub-redes sem hipóteses estritas prévias; entrega bons candidatos, mas peca no detalhe do mecanismo.",
            "Seleciona 3 enzimas hiperestudadas e constrói modelos diferenciais com taxa de reação molecular precisa (bottom-up).",
            "Foca apenas em microscopia óptica avançada para ver o fluxo em tempo real.",
            "É uma técnica exclusiva de cirurgiões para analisar dissecções anatômicas maciças."
          ],
          answer: 0,
          explanation: "O Top-down é descritivo e estatístico, desenhando o mapa macro. O Bottom-up foca no mecanicismo exato de poucos nós."
        },
        {
          q: "O que é vital entender sobre a arquitetura da Gene Ontology (Ontologia Gênica)?",
          options: [
            "É um grafo direcionado redundante. Anotar um gene num termo específico automaticamente o espalha por todos os 'termos pais' acima na hierarquia.",
            "É uma lista alfabética simples no formato Excel que deleta redundâncias automaticamente.",
            "Foi desenhada para garantir que cada gene receba no máximo uma única tag exclusiva de função.",
            "Os nós do grafo ontológico bloqueiam qualquer interpretação humana visual."
          ],
          answer: 0,
          explanation: "Por usar lógica de conjuntos (is_a, part_of), termos profundos acarretam os termos gerais. 40 'enriquecimentos' estatísticos podem significar a mesma resposta em bloco."
        },
        {
          q: "Qual o papel fundamental da 'medida do grau do nó (k)' em redes biológicas?",
          options: [
            "Quantificar conexões. Nós de grau elevadíssimo (hubs) são frequentemente essenciais à viabilidade celular.",
            "Definir a temperatura ideal de hibridização do DNA alvo no chip.",
            "Revelar o tamanho molecular do metabólito associado ao peso da rede.",
            "Contar as repetições de aminoácidos aromáticos na cadeia isolada do citoplasma."
          ],
          answer: 0,
          explanation: "A topologia de rede mostra que retirar nós periféricos causa pouco dano, mas nocautear os 'Hubs' fortemente conectados fragmenta o sistema."
        },
        {
          q: "No marcante artigo sobre o Interatoma do SARS-CoV-2 (2020), qual foi o foco da triagem farmacológica?",
          options: [
            "Focou nas proteínas da célula humana ('drogáveis') recrutadas e sequestradas pelas proteínas do vírus, testando fármacos hospedeiro-dirigidos.",
            "Desenvolveu supercomputadores apenas para simular a hidratação do envelope lipídico viral.",
            "Almejou criar vacinas mutacionais que deletavam os ribossomos da faringe.",
            "Desenhou compostos químicos que cortassem precisamente a cauda poli-A do vírus no plasma."
          ],
          answer: 0,
          explanation: "Ao invés de buscar alvo nas parcas proteínas virais, eles mapearam a extensa rede humana que o vírus precisa para operar, usando bloqueadores já existentes."
        },
        {
          q: "Como o estudo de coexpressão em cérebros com Alzheimer (2013) aplicou o fluxo ideal de biologia de sistemas?",
          options: [
            "Achou o módulo hiperativo (ômica top-down), inferiu o gene TYROBP como regulador mestre pela topologia da rede, e testou a hipótese in vivo com sucesso.",
            "Deletou todos os genes cerebrais de uma só vez, medindo qual camundongo sobrevivia à cirurgia radical.",
            "Aplicou apenas Bottom-up cinético, estudando uma molécula isolada de Tau por 10 anos.",
            "Usou redes de transporte logístico da biologia industrial para entregar vacinas experimentais."
          ],
          answer: 0,
          explanation: "Esse é o roteiro completo: Medir os cérebros (ômica) -> Modelar os módulos/rede bayesiana -> Prever TYROBP -> Validar em modelo biológico (Teste)."
        },
        
        /* ================= 25 NOVAS QUESTÕES (SIMULADO COMPLEMENTAR) ================= */
        {
          q: "A maioria das redes biológicas (como interatomas e metabólicas) exibe uma topologia 'livre de escala' (scale-free). O que isso caracteriza matematicamente?",
          options: [
            "A distribuição dos graus dos nós segue uma lei de potência, significando que a vasta maioria dos nós tem poucas conexões, enquanto um pequeno número (hubs) é altamente conectado.",
            "Todos os nós possuem exatamente o mesmo número de conexões (k), formando uma malha cristalina perfeita.",
            "A rede não possui nenhum padrão matemático, distribuindo as conexões de forma puramente aleatória (Gaussiana).",
            "Significa que a rede não pode ser medida em escalas físicas (nanômetros), apenas em unidades lógicas."
          ],
          answer: 0,
          explanation: "Redes livres de escala são dominadas por hubs. Isso as torna extremamente robustas a mutações aleatórias (pois a chance de acertar um hub é pequena), mas muito vulneráveis a ataques direcionados aos hubs."
        },
        {
          q: "Na biologia de sistemas, o conceito de 'Letalidade Sintética' é uma prova elegante da robustez da rede. Como ele se define?",
          options: [
            "A mutação isolada no gene A ou no gene B é tolerada, mas a perda simultânea de ambos resulta em morte celular, revelando vias compensatórias.",
            "A introdução de um gene de uma espécie sintética letal em uma bactéria hospedeira inofensiva.",
            "O fenômeno onde excesso de ATP bloqueia a síntese letal de proteínas ribossomais.",
            "Quando duas proteínas estruturais formam cristais no citoplasma causando apoptose mecânica."
          ],
          answer: 0,
          explanation: "A letalidade sintética revela redundância (propriedade emergente de resiliência). Se a Via A cai, a Via B assume. Destruir as duas mata o sistema. É uma estratégia promissora para o tratamento do câncer (ex: inibidores de PARP em tumores BRCA mutados)."
        },
        {
          q: "O princípio de 'Culpa por Associação' (Guilt by Association) é vastamente utilizado em análises de redes de coexpressão. Qual é a sua premissa fundamental?",
          options: [
            "Genes que se agrupam no mesmo módulo de expressão coordenada tendem a compartilhar a mesma função biológica ou pertencer à mesma via regulatória.",
            "Proteínas que induzem apoptose sempre destroem os genes adjacentes fisicamente no mesmo cromossomo.",
            "Genes não codificantes assumem a função proteica de seus vizinhos espaciais no retículo endoplasmático.",
            "Qualquer gene superexpresso em tecido tumoral é obrigatoriamente um oncogene letal."
          ],
          answer: 0,
          explanation: "Se o Gene X (função desconhecida) liga e desliga perfeitamente em sincronia com Genes A, B e C (da via de glicólise), infere-se, por culpa de sua associação com eles na rede, que o Gene X também participa do metabolismo glicolítico."
        },
        {
          q: "Ferramentas clássicas de biologia de sistemas como o WGCNA (Weighted Gene Co-expression Network Analysis) agrupam genes em 'módulos'. Como a ferramenta resume a atividade de um módulo de 500 genes para correlacioná-lo com traços fenotípicos (ex: resposta a um remédio)?",
          options: [
            "Calculando o 'Eigengene', que atua como o primeiro componente principal e representa o perfil de expressão resumido daquele módulo inteiro.",
            "Deletando 499 genes aleatoriamente e usando o último como representante isolado da via.",
            "Somando mecanicamente os tamanhos em quilobases de todos os genes do módulo.",
            "Atribuindo um valor booleano fixo (1 ou 0) para o módulo baseando-se apenas na metilação de suas histonas."
          ],
          answer: 0,
          explanation: "O Eigengene (do alemão 'próprio gene') é uma construção matemática (PCA) que sintetiza o comportamento geral do módulo. Assim, em vez de cruzar 20.000 genes com a doença, você cruza apenas 10 ou 20 Eigengenes (módulos)."
        },
        {
          q: "Diferente das redes de coexpressão de Pearson que mostram correlação simétrica bidirecional, as Redes Bayesianas são construídas na biologia de sistemas com que objetivo superior?",
          options: [
            "Inferir a direcionalidade e a probabilidade condicional de causalidade (ex: Gene A regula Gene B), montando grafos direcionados baseados em probabilidades.",
            "Impedir o uso de inteligência artificial na determinação de alvos proteômicos.",
            "Anular completamente o background não-codificante das amostras de sangue periférico.",
            "Medir fisicamente as ligações iônicas entre dois nucleotídeos paralelos de DNA."
          ],
          answer: 0,
          explanation: "Redes Bayesianas modelam dependências condicionais (se A expressa, quão provável é B expressar por causa de A?). Isso confere direção às setas (causalidade inferida estatisticamente), algo impossível em simples correlações (onde A e B podem apenas responder a um terceiro fator C)."
        },
        {
          q: "Na análise de redes biológicas, o que a métrica 'Coeficiente de Aglomeração' (Clustering Coefficient) quantifica em relação a um nó específico?",
          options: [
            "Mede a probabilidade de que os 'amigos' desse nó também sejam 'amigos' entre si, indicando a tendência de formação de cliques (módulos densos).",
            "Mede a velocidade em milissegundos com que as proteínas se juntam no aparato de Golgi.",
            "Calcula quantos RNAs mensageiros falharam ao sair do poro nuclear de forma aglomerada.",
            "A quantidade de calorias consumida pelo nó durante a replicação da dupla hélice."
          ],
          answer: 0,
          explanation: "O coeficiente de aglomeração avalia a densidade local. Redes biológicas têm coeficientes de aglomeração altíssimos quando comparadas a redes aleatórias, pois genes trabalham em vias altamente compartimentadas e conectadas internamente."
        },
        {
          q: "As 'Redes de Mundo Pequeno' (Small-world networks) são uma propriedade fascinante do interatoma celular. O que caracteriza o comportamento de mundo pequeno?",
          options: [
            "Alto grau de aglomeração local combinada a 'Caminhos Mais Curtos' globais, permitindo que a informação flua de um lado a outro da rede em pouquíssimos passos.",
            "O confinamento restrito das proteínas às organelas de origem, impedindo a comunicação cruzada (cross-talk).",
            "A exclusividade do tamanho celular em procariontes menores que 1 micrômetro.",
            "O fenômeno onde plasmídeos perdem progressivamente seu DNA até tornarem-se microRNAs."
          ],
          answer: 0,
          explanation: "Assim como na teoria dos 'Seis Graus de Separação' humana, uma perturbação no núcleo pode sinalizar a membrana rapidamente porque a arquitetura de 'Mundo Pequeno' garante atalhos sistêmicos através dos hubs."
        },
        {
          q: "Em circuitos de regulação gênica (Network Motifs), o 'Motivo de Alimentação Adiante' (Feed-forward loop - FFL) é incrivelmente comum. Qual é a sua utilidade clássica na biologia celular?",
          options: [
            "Agir como um filtro retardado para ruídos (ignorar picos curtos de estímulo) ou acelerar o tempo de resposta a um sinal contínuo.",
            "Assegurar a degradação irreversível do retículo endoplasmático após o primeiro uso.",
            "Sintetizar glicose a partir de oxigênio durante privação metabólica letal.",
            "Impedir que qualquer gene seja expresso mais de uma vez ao longo da vida da célula."
          ],
          answer: 0,
          explanation: "No FFL tipo 1 coerente (A ativa B; A e B ativam C), o sinal 'A' deve estar ligado tempo suficiente para a proteína 'B' acumular e, juntos, ativarem 'C'. Se 'A' for só um ruído passageiro (falso sinal), 'C' não dispara. É uma defesa fantástica do sistema."
        },
        {
          q: "Considerando a dinâmica celular regulada por 'Loops de Feedback', qual é a diferença fenotípica crítica gerada por um Feedback Negativo em contraposição a um Feedback Positivo?",
          options: [
            "Feedback Negativo gera homeostase e estabilidade (ou oscilação como relógios biológicos); Feedback Positivo gera amplificação e bistabilidade (decisões do tipo 'tudo ou nada', ex: diferenciação).",
            "Feedback Positivo destrói a fita dupla de DNA, enquanto o Negativo a repara enzimaticamente.",
            "O Positivo ocorre exclusivamente no núcleo celular, e o Negativo unicamente na membrana citoplasmática externa.",
            "Não há diferença matemática; ambos conduzem invariavelmente ao silenciamento progressivo de toda a cromatina eucariótica."
          ],
          answer: 0,
          explanation: "Feedback negativo (A ativa B, B inibe A) mantém os níveis controlados em torno de um limite (ex: insulina/glicose). Feedback positivo (A ativa B, B ativa mais A) leva o sistema a um novo estado fixo irreversível (ex: especialização de uma célula-tronco)."
        },
        {
          q: "Na ontologia gênica (Gene Ontology - GO), a árvore é categorizada em três domínios principais e independentes que definem a biologia de qualquer gene. Quais são eles?",
          options: [
            "Processo Biológico (BP), Função Molecular (MF) e Componente Celular (CC).",
            "Transcrição Básica (BT), Tradução Tardia (LT) e Degradação Acelerada (AD).",
            "Epigenoma Metilado (ME), Exoma Codificante (CE) e Promotor Distal (DP).",
            "Citoplasma Aquoso (AC), Matriz Mitocondrial (MM) e Núcleo Central (CN)."
          ],
          answer: 0,
          explanation: "Esses 3 eixos são o padrão mundial. Função Molecular (o que a proteína faz sozinha, ex: catálise); Processo Biológico (qual programa maior ela integra, ex: divisão celular); Componente Celular (onde ela está na célula, ex: mitocôndria)."
        },
        {
          q: "Por que as análises de Enriquecimento Funcional (como GSEA ou ORA) devem sempre aplicar a Correção de Múltiplos Testes (como o método FDR de Benjamini-Hochberg)?",
          options: [
            "Porque ao testar milhares de vias (GO terms) simultaneamente com p<0,05, centenas de vias aparecerão como estatisticamente 'significativas' por puro acaso estatístico.",
            "Para forçar o algoritmo computacional a alinhar os transcritos contra o genoma de referência primata.",
            "Porque os genes super-expressos e sub-expressos cancelam-se na soma matemática vetorial.",
            "Para aumentar a precisão dos espectrômetros de massa de segunda geração nas análises de plasma."
          ],
          answer: 0,
          explanation: "O p-valor de 0,05 aceita 5% de chance de erro. Se você testar 10.000 categorias ontológicas, 500 darão 'falso positivo'. O método FDR (False Discovery Rate) ajusta as penalidades matemáticas para salvar a análise de ser engolida por ruído aleatório."
        },
        {
          q: "O paradigma da 'Medicina de Redes' (Network Medicine) reinterpreta o conceito de doença humana não como um gene isolado quebrado, mas como:",
          options: [
            "Uma perturbação de 'módulos de doença' dentro do interatoma global, onde múltiplas proteínas interconectadas perdem sua regulação coletiva sistêmica.",
            "Uma deficiência nutricional isolada tratável com doses maciças de polimerase sintética injeções intravenosas.",
            "Erros randômicos que ocorrem exclusivamente nas mitocôndrias durante a senescência natural do hospedeiro.",
            "Apenas uma anomalia de carga elétrica transitória nas membranas dos eritrócitos maduros."
          ],
          answer: 0,
          explanation: "A Network Medicine postula que produtos de genes mutados causadores de uma mesma doença (ex: asma) não estão espalhados aleatoriamente; eles co-habitam sub-redes conectadas (Disease Modules). A doença emerge quando essa vizinhança entra em colapso."
        },
        {
          q: "Em integração multiômica, os métodos focados em 'Redução de Dimensionalidade', como MOFA (Multi-Omics Factor Analysis), são primordiais. Qual problema biológico estatístico eles tentam resolver?",
          options: [
            "A 'Maldição da Dimensionalidade' (p >> n): lidar com milhões de variáveis (genes, proteínas, metabólitos) extraídas de um número reduzido de amostras (pacientes).",
            "A falha mecânica de pipetagem em placas de 96 poços gerando volumes distorcidos.",
            "A falta de reagentes de biologia molecular em países em desenvolvimento (corte de custos operacionais).",
            "A quebra espontânea da fibra de cromatina de 30nm sob a ação de forças centrífugas pesadas."
          ],
          answer: 0,
          explanation: "Quando você cruza RNA, Proteína e Metilação de 50 pacientes, você tem 100.000 medições contra 50 indivíduos. Ferramentas como MOFA condensam esse oceano de variáveis em poucos fatores latentes (eixos de variação biológica) que descrevem o sistema."
        },
        {
          q: "A modelagem do tipo 'Bottom-up' (de baixo para cima) em sistemas metabólicos emprega com frequência Equações Diferenciais Ordinárias (ODEs) e cinética enzimática. Qual é a sua maior fraqueza prática?",
          options: [
            "Ela requer o conhecimento mecanicista profundo da via e a medição exata de parâmetros cinéticos (Vmax, Km) para todas as enzimas, algo impraticável para o genoma inteiro.",
            "Ela não pode ser aplicada a tecidos vegetais fotossintéticos devida à interferência térmica da luz.",
            "Ela só aceita números inteiros, falhando ao modelar concentrações moleculares decrescentes.",
            "Ela subentende que os modelos de rede de transcrição ignoram o DNA nuclear por completo."
          ],
          answer: 0,
          explanation: "Para rodar um modelo bottom-up cinético preciso (ex: modelo de simulação do coração virtual), você precisa conhecer como cada peça se comporta sob várias pressões. Isso é maravilhoso e preciso para sistemas pequenos/isolados, mas inescalável para a célula inteira atual."
        },
        {
          q: "Para contornar o problema dos parâmetros enzimáticos exatos requeridos pelo modelo ODE, uma alternativa altamente usada em redes regulatórias globais é a Modelagem Booleana. Nela, o estado de um gene é tratado como:",
          options: [
            "Variáveis binárias puras de 0 (desligado/inativo) e 1 (ligado/ativo), atualizadas por regras de lógica (AND, OR, NOT).",
            "Um gradiente infinito de números quânticos reais modelados exclusivamente em arquiteturas de nuvem supercondutora.",
            "Uma estrutura física tangível que se deforma sob a ação de vetores de velocidade de splicing diferencial.",
            "Um bloco passivo que não pode influenciar outros nós em hipótese alguma durante o mesmo ciclo temporal."
          ],
          answer: 0,
          explanation: "Na modelagem Booleana, simplificamos brutalmente a realidade contínua. Exemplo: 'O Gene C só está ON (1) se A estiver ON (1) AND B estiver OFF (0)'. Com essa simplificação algébrica, os computadores conseguem prever o comportamento global de milhares de genes sem cinética química."
        },
        {
          q: "Na bioinformática aplicada, o que representa o conceito de 'Hubs Dis-assortative' comumente visto na topologia do interatoma proteico humano?",
          options: [
            "A tendência marcante de proteínas muito conectadas (hubs) evitarem se ligar diretamente entre si, ligando-se preferencialmente a nós de baixo grau periféricos (criando uma estrutura em 'estrela radial').",
            "A capacidade dos hubs de se replicarem de forma independente do DNA polimerase em tempos de estresse térmico.",
            "A característica onde um hub de proteína recusa a interação com qualquer molécula que já possua grupo fosfato.",
            "A obrigação matemática onde todos os hubs devem ter obrigatoriamente um número ímpar de arestas conectadas."
          ],
          answer: 0,
          explanation: "Na biologia, grandes centros de controle (hubs) geralmente não formam painéis densos entre si; eles controlam 'raios' de subordinados (nós locais) para compartimentalizar o dano (se um hub travar, os outros não são imediatamente puxados para a falha direta)."
        },
        {
          q: "As análises de topologia frequentemente identificam 'Módulos Funcionais' usando algoritmos de clustering nos grafos. Do ponto de vista da modularidade, o que qualifica uma estrutura biológica como um módulo?",
          options: [
            "Um subgrupo de nós com interações internas densamente empacotadas (fortes) e conectividade esparsa (fraca) com os nós do resto da grande rede global.",
            "Um segmento contínuo de DNA genômico linear com ausência absoluta de íntrons em eucariontes.",
            "A membrana lipídica que reveste vacúolos e peroxissomos inibindo o trânsito intracelular de proteínas quinases.",
            "A soma absoluta dos pesos isotópicos das cadeias laterais aromáticas de um canal iônico de transmembrana."
          ],
          answer: 0,
          explanation: "Biologia opera por compartimentação (módulos). Um módulo em um grafo é matematicamente visível quando há muitas arestas conectando o Grupo A entre si, mas quase nenhuma aresta conectando o Grupo A ao Grupo B."
        },
        {
          q: "A Perturbação Biológica Sistêmica dita que: 'Você nunca compreenderá o sistema em estado de repouso absoluto'. Por que isso é um axioma da Biologia de Sistemas?",
          options: [
            "A arquitetura regulatória, buffers e redundâncias da célula só se tornam expostos à medida analítica quando a célula é empurrada para fora do seu estado estacionário (via drogas, deleções ou estresse).",
            "A membrana celular oculta passivamente o código de barras de proteínas imunes apenas quando o animal está dormindo profundamente.",
            "Técnicas de eletroforese requerem que a célula continue viva e nadando livremente ao longo do gel de agar.",
            "DNA parado (em repouso) não emite a radiação gama requerida pelos sensores do sequenciador de segunda geração."
          ],
          answer: 0,
          explanation: "Observar um transcriptoma sem estímulo descreve 'o que é'. Aplicar um pulso hormonal e colher amostras a cada 10 minutos revela 'quem liga quem' e 'quem desliga o quê'. A perturbação ativa a rede (dinâmica)."
        },
        {
          q: "Diferente das análises isoladas genômicas ou proteômicas, a integração focada no conceito de 'Ruído Biológico' (Biological Noise) aponta que as flutuações estocásticas na expressão gênica:",
          options: [
            "Não são apenas falhas técnicas dos equipamentos, mas processos intrínsecos valiosos (aleatoriedade) explorados pela evolução para gerar diversidade fenotípica em populações clonais.",
            "Acontecem exclusivamente devido a variações térmicas nas salas de sequenciamento desreguladas.",
            "Devem ser silenciadas pela inserção de retrovírus de calibração padronizados no tecido hepático do paciente.",
            "Causam falhas catastróficas instantâneas porque qualquer oscilação minúscula rompe o envelope nuclear eucarionte."
          ],
          answer: 0,
          explanation: "Duas bactérias com o mesmo DNA (clones) no mesmo tubo de ensaio expressam níveis de proteínas ligeiramente distintos (ruído estocástico intrínseco e extrínseco). Em tempos de estresse, a bactéria cujo ruído lhe deu 'a mais' de certa enzima pode ser a única a sobreviver (aposta evolutiva)."
        },
        {
          q: "O 'Cross-talk' (conversa cruzada) entre vias de sinalização invalida grande parte dos diagramas moleculares dos livros didáticos (como KEGG simplificados). Por quê?",
          options: [
            "Porque as cascatas de sinalização (ex: MAPK, PI3K) não operam como trilhos paralelos fechados; elas se interceptam agressivamente criando nós compartilhados complexos de processamento de decisão.",
            "Porque as vias de transporte celular apagam os fatores de transcrição antes de encostarem na TATA box.",
            "Porque vias opostas secretam anticorpos que precipitam organelas adversárias no fundo da placa de Petri.",
            "Porque os diagramas antigos supunham falsamente que a energia celular provinha da radiação ultravioleta."
          ],
          answer: 0,
          explanation: "Um livro costuma desenhar a via A-B-C operando em um canto, e X-Y-Z em outro. Na célula, a proteína 'B' pode inibir a 'Y', e 'Z' pode ativar 'A'. Essa interseção (cross-talk) é a essência da complexidade que demanda a modelagem de grafos inteiros em biologia de sistemas."
        },
        {
          q: "O método estatístico ARACNE (Algorithm for the Reconstruction of Accurate Cellular Networks) aplica a teoria da informação mútua para deduzir redes transcricionais. Qual erro ele soluciona de forma brilhante aplicando o Teorema de Desigualdade de Dados?",
          options: [
            "Ele elimina interações indiretas falsas; se A regula B e B regula C, ele detecta e corta a correlação espúria visível entre A e C, restando apenas os alvos diretos genuínos.",
            "Ele preenche buracos (missing values) no DNA não codificante inventando letras aleatórias ponderadas pela média da amostra.",
            "Calcula o peso exato de cada célula viva no tubo para ajustar a emissão de luz fluorescente verde do cromóforo.",
            "Reverte mutações frameshift no mRNA antes de este alcançar os sítios P do maquinário ribossomal."
          ],
          answer: 0,
          explanation: "Se A faz B subir, e B faz C subir. A estatística básica (Pearson) dirá que A e C estão altamente correlacionados e tentará desenhar uma linha entre eles. ARACNE (Teoria da Informação) avalia trigramas e percebe que A não fala com C sem B, cortando a aresta A-C falsa."
        },
        {
          q: "Quando dizemos que os nós (proteínas ou genes) e as arestas de uma rede têm 'Pesos' (Weights) atribuídos, ao que nos referimos biológica ou estatisticamente?",
          options: [
            "O peso pode refletir a força real e física da interação, ou o nível de confiança estatística de que aquela aresta seja biologicamente verdadeira baseada nos dados integrados.",
            "Refere-se estritamente à massa molar atômica do aminoácido contido no terminal C do polipeptídeo envolvido.",
            "Corresponde à quantidade de gravidade (força G) exercida pelas mitocôndrias durante a rotação nos rotores ultracentrífugos de laboratório.",
            "Indica quantos dias aquele experimento demorou para ser analisado pelos bioinformatas no computador."
          ],
          answer: 0,
          explanation: "Redes binárias dizem apenas 1 (interage) ou 0 (não interage). Redes com pesos (weighted) expressam tons de cinza: a aresta tem peso 0.9 (alta confiança experimental) ou peso 0.2 (correlação fraca), aumentando a acurácia dos modelos topológicos preditivos."
        },
        {
          q: "No clássico paradigma das redes de coexpressão e doenças, a 'Assortatividade por Doença' demonstrou qual padrão surpreendente na topologia global do interatoma humano (ex: Goh et al., 2007)?",
          options: [
            "Produtos gênicos relacionados a uma mesma patologia têm uma alta propensão a interagirem fisicamente e a formarem vizinhanças (módulos) no interior da rede celular.",
            "Doenças diferentes jamais compartilham a mesma mutação genômica estrutural de forma randômica.",
            "Vírus pandêmicos conectam-se unicamente às proteínas menos importantes da célula, evitando intencionalmente as áreas centrais das cascatas regulatórias.",
            "Genes associados ao câncer espalham-se o máximo possível pela rede para anular a formação local de complexos terciários aberrantes."
          ],
          answer: 0,
          explanation: "Os genes das doenças não estão dispersos aleatoriamente na rede (como poeira num quarto). Eles formam clústeres. Consequentemente, mutações vizinhas causam doenças similares (fenótipos parecidos), pilar da Network Medicine moderna."
        },
        {
          q: "A Engenharia Reversa (Reverse Engineering) de redes genéticas é o 'Santo Graal' computacional da Biologia de Sistemas. Qual é a meta central desta abordagem técnica?",
          options: [
            "Deduzir todo o diagrama regulatório subjacente de influências causais e ativações a partir unicamente de tabelas brutas estáticas (ou séries temporais) de abundância molecular global (ex: milhares de RNA-seqs).",
            "Clonar artificialmente fragmentos de mamífero e inseri-los linearmente numa Escherichia coli mutante (transgênica de retorno).",
            "Aplicar métodos físicos de cristalização reversível nas enzimas ativas presentes no espaço peritubular dos rins de laboratório animal.",
            "Traduzir o código fonte escrito em linguagem Python pelo pesquisador de volta para dados sequenciados em linguagem binária 1 e 0 nativos do processador de silicone."
          ],
          answer: 0,
          explanation: "Você tem 1.000 fotos de RNA-seq (a expressão de 20.000 genes). A engenharia reversa usa algoritmos severos de machine learning e matemática bayesiana para inferir retroativamente: 'Dado esses dados malucos, a única arquitetura que os gerou é esta rede X que controla Y'."
        },
        {
          q: "As Análises de Vias (Pathway Analysis) baseadas puramente em diagramas como os de KEGG enfrentam uma limitação epistemológica profunda em biologia de sistemas. Qual limitação é essa?",
          options: [
            "Vias isoladas são invenções ou convenções arbitrárias humanas focadas num fenótipo histórico. Na realidade da célula viva não há fronteiras físicas, o metabolismo é uma enorme teia integrada global contínua.",
            "Células humanas não possuem de forma alguma a via da glicólise ou da apoptose conservadas da evolução dos primatas e anfíbios terrestres originais.",
            "O banco de dados KEGG exige que a biologia seja expressada em três dimensões puras imersas em nitrogênio líquido nativo congelado antes do uso.",
            "Análises focadas em vias detectam automaticamente as variantes alternativas dos cromossomos exógenos circulares em anel do plasma do paciente e corrompem a via."
          ],
          answer: 0,
          explanation: "Sistemas são holísticos. Nós desenhamos a 'Via de Insulina' com caixinhas separadas para ajudar nosso cérebro humano a estudar, mas para a célula essa fronteira não existe, é tudo uma sopa gigante onde o citrato da energia afeta a metilação do DNA que afeta a expressão local."
        }
      ];
