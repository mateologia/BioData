window.questionDatabase.proteomica = [
        /* ================= 11 QUESTÕES ORIGINAIS ================= */
        {
          q: "Qual o papel fundamental da proteômica frente ao transcritoma?",
          options: [
            "Medir a realização em vez da intenção: proteínas são os executores da função, e sua abundância correlaciona-se apenas moderadamente com o mRNA.",
            "Provar que a quantidade de mRNA é sempre idêntica à quantidade de proteína ativa.",
            "Mapear a fita dupla do DNA para prever a estabilidade dos éxons.",
            "Contar apenas as chaperonas responsáveis pelo enovelamento no núcleo."
          ],
          answer: 0,
          explanation: "A correlação (RNA vs Proteína) é moderada devido a viés de tradução, meia-vida, sequestro e modificações pós-traducionais."
        },
        {
          q: "O que caracteriza a estrutura química dos aminoácidos usados pelas células?",
          options: [
            "Eles possuem um carbono alfa quiral ligado a quatro grupos distintos, aparecendo apenas na forma L (com exceção da glicina, aquiral).",
            "Possuem apenas cadeias laterais ácidas e sempre adotam a conformação D na natureza.",
            "São formados por bases nitrogenadas empilhadas por pontes de hidrogênio.",
            "O carbono central é inerte, tornando impossível a formação de polímeros longos."
          ],
          answer: 0,
          explanation: "Os 20 aminoácidos têm estereoquímica L. A glicina é a única exceção aquiral pois tem dois hidrogênios no carbono alfa."
        },
        {
          q: "O que define o Ponto Isoelétrico (pI) de uma proteína?",
          options: [
            "O pH em que a carga elétrica líquida da proteína é zero (forma zwitteriônica máxima).",
            "A temperatura limite onde a proteína perde permanentemente seu dobramento.",
            "O comprimento exato em nanômetros da sua estrutura primária.",
            "O ponto onde a tripsina consegue clivar a cadeia sem restrições."
          ],
          answer: 0,
          explanation: "Abaixo do pI a proteína fica positiva (cátion), acima fica negativa (ânion). Esse princípio é a base da focalização isoelétrica (1D no gel 2D)."
        },
        {
          q: "Por que o dobramento da cadeia proteica é um problema computacional minimamente tratável?",
          options: [
            "Devido à ligação peptídica, que possui caráter parcial de dupla ligação, sendo plana e rígida e restringindo o giro.",
            "Porque as interações hidrofóbicas atraem aleatoriamente todos os átomos para o centro.",
            "Devido à total liberdade de rotação de todos os ângulos do esqueleto covalente.",
            "Porque a tripsina corta a proteína em tamanhos idênticos previsíveis."
          ],
          answer: 0,
          explanation: "A planaridade e rigidez da ligação peptídica reduzem imensamente o espaço de conformações possíveis da cadeia."
        },
        {
          q: "O que é o efeito 'moonlighting' em proteínas?",
          options: [
            "Ocorre quando a mesma cadeia polipeptídica muda de função ao mudar de parceiro, compartimento celular ou modificação.",
            "A destruição total de uma proteína pelas enzimas da lua do proteassoma.",
            "O processo exclusivo de iluminação de proteínas na fluorescência do Western Blot.",
            "Quando o RNA pula o ribossomo e executa a função catalítica sozinho."
          ],
          answer: 0,
          explanation: "Uma proteína não está presa a um 'destino' ou função única. Parceiros, localização e PTMs mudam o papel dela dinamicamente."
        },
        {
          q: "Por que o proteoma humano excede brutalmente o número de genes codificantes anotados (~19.400)?",
          options: [
            "Devido ao splicing alternativo, processamento proteolítico e aos milhões de sítios de modificações pós-traducionais (PTMs) possíveis.",
            "Porque o genoma esconde centenas de milhares de genes em regiões teloméricas mortas.",
            "Porque ribossomos geram sequências aleatórias de aminoácidos sem molde de RNA.",
            "Porque a RNA polimerase introduz mutações propositais durante o alongamento."
          ],
          answer: 0,
          explanation: "Um gene não faz uma proteína, ele faz uma família de 'proteoformas'. Só de sítios de modificações curados, há mais de 2,7 milhões."
        },
        {
          q: "Na técnica de Espectrometria de Massas, o que o analisador mede de forma primária e direta?",
          options: [
            "Mede unicamente a grandeza física da razão massa/carga (m/z) dos íons.",
            "A sequência linear de nucleotídeos da proteína alvo.",
            "A estrutura cristalina tridimensional exata e a cor das cadeias polares.",
            "A quantidade de ligações peptídicas que resistiram ao pulso de laser."
          ],
          answer: 0,
          explanation: "Tudo em proteômica MS (identidade, quantidade, sequência) é uma inferência estatística computacional baseada puramente nos gráficos de m/z."
        },
        {
          q: "Qual o principal 'gargalo' ou desafio analítico na proteômica de misturas complexas, como o plasma sanguíneo?",
          options: [
            "A gigantesca faixa dinâmica (>10 ordens de grandeza), onde proteínas hiper-abundantes como a albumina mascaram os alvos raros.",
            "A ausência total de proteases para picotar a amostra.",
            "A carga elétrica das proteínas do sangue desarmar o espectrômetro.",
            "O fato das proteínas serem invisíveis sob a luz ultravioleta do laser."
          ],
          answer: 0,
          explanation: "A albumina e imunoglobulinas compõem até 75% da massa do plasma. Marcadores tumorais importantes estão milhares de vezes abaixo, sumindo no ruído."
        },
        {
          q: "Como atua a Eletroforese Bidimensional (2D-GE)?",
          options: [
            "Aplica duas propriedades ortogonais: separa primeiro pelo Ponto Isoelétrico (IEF) e depois pela Massa Molecular (SDS-PAGE).",
            "Isola proteínas primeiro pela densidade no ultracentrifugador e depois por afinidade magnética.",
            "Separa primeiro pela carga positiva pura e depois as digere com enzimas no próprio gel.",
            "Filtra os peptídeos por espectrometria de massa antes de aplicar o gel linear."
          ],
          answer: 0,
          explanation: "A combinação do IEF (pI) com o SDS-PAGE (massa) cria um grid visual poderoso onde cada mancha revela uma proteoforma distinta."
        },
        {
          q: "O que descreve a abordagem Bottom-up (Shotgun) dominante na proteômica?",
          options: [
            "Digerir as proteínas complexas com tripsina gerando peptídeos (7-25 resíduos) mais fáceis de analisar no espectrômetro, reconstruindo o resultado por inferência computacional.",
            "Analisar as proteínas intactas colossais sem nenhuma quebra, mantendo as isoformas originais completas no vácuo (Top-down).",
            "Hibridizar a amostra em lâminas (microarranjos) contendo milhões de anticorpos fluorescentes.",
            "Sequenciar diretamente o núcleo da célula com nanotecnologia e ignorar as proteínas citoplasmáticas."
          ],
          answer: 0,
          explanation: "A tripsina quebra após Arginina (R) e Lisina (K). Analisar os peptídeos curtos gerados é incrivelmente mais eficiente para o hardware atual."
        },
        {
          q: "O que a fragmentação MS2 revela durante a análise de peptídeos?",
          options: [
            "Gera as séries de íons b e y quebrando a ligação peptídica; a distância (diferença de massa) entre os picos determina a sequência de aminoácidos.",
            "O ponto exato onde a proteína estava operando dentro do retículo endoplasmático.",
            "A cor e as dobras hidrofóbicas da molécula mãe.",
            "Transforma o peptídeo de volta em nucleotídeos de DNA originais."
          ],
          answer: 0,
          explanation: "O espectro MS2 é a 'impressão digital' sequencial. Cada diferença de massa entre picos adjacentes de uma série reflete a perda de um resíduo específico."
        },
        
        /* ================= 25 NOVAS QUESTÕES (SIMULADO COMPLEMENTAR) ================= */
        {
          q: "No preparo de amostras proteômicas (Shotgun), qual é a finalidade de tratar as proteínas com DTT (Ditiotreitol) seguido de Iodoacetamida (IAA)?",
          options: [
            "O DTT reduz (quebra) as pontes dissulfeto e o IAA alquila as cisteínas, impedindo que as pontes se formem novamente.",
            "O DTT atua como protease clivando o terminal amino, e o IAA adiciona carga positiva para o espectrômetro.",
            "Servem para isolar apenas as proteínas do núcleo, degradando proteínas citoplasmáticas.",
            "O DTT estabiliza o enovelamento tridimensional, enquanto o IAA previne a oxidação do triptofano."
          ],
          answer: 0,
          explanation: "Quebrar as pontes dissulfeto (com DTT) e bloquear as cisteínas permanentemente (com IAA) é crucial para desenovelar a proteína totalmente e permitir o acesso da tripsina."
        },
        {
          q: "A protease Tripsina é a enzima de escolha na proteômica 'bottom-up'. Qual é a sua especificidade de clivagem?",
          options: [
            "Cliva a cadeia peptídica no terminal carboxila (C-terminal) de resíduos de Arginina (R) e Lisina (K), exceto se seguidos de Prolina (P).",
            "Cliva especificamente no terminal amino de resíduos hidrofóbicos como Leucina e Valina.",
            "Fragmenta o esqueleto peptídico aleatoriamente para gerar peptídeos de tamanhos homogêneos.",
            "Cliva exclusivamente proteínas que apresentam glicosilação na asparagina."
          ],
          answer: 0,
          explanation: "A Tripsina tem clivagem altamente previsível (após R e K). Isso gera peptídeos com carga positiva na cauda (útil no espectrômetro), exceto se houver um impedimento estérico por uma Prolina adjacente."
        },
        {
          q: "No contexto da espectrometria de massas para proteínas, quais são os dois principais métodos de ionização branda que permitiram a análise de macromoléculas biológicas (Nobel de 2002)?",
          options: [
            "ESI (Electrospray Ionization) e MALDI (Matrix-Assisted Laser Desorption/Ionization).",
            "PCR (Polymerase Chain Reaction) e RMN (Ressonância Magnética Nuclear).",
            "Cristalografia de Raios X e Eletroforese Capilar.",
            "Espectroscopia de Infravermelho e Cromatografia Gasosa."
          ],
          answer: 0,
          explanation: "ESI ioniza moléculas a partir de um líquido (ideal para acoplar ao LC - Cromatografia Líquida) e MALDI utiliza pulsos de laser sobre uma matriz sólida. Ambos não destroem as proteínas no processo."
        },
        {
          q: "Qual analisador de massa revolucionou a proteômica moderna ao aprisionar íons ao redor de um eletrodo central (fuso), oferecendo altíssima resolução e exatidão de massa sem depender de ímãs supercondutores gigantes?",
          options: [
            "Orbitrap.",
            "Time-of-Flight (TOF).",
            "Quadrupolo.",
            "Ion Trap Linear (LIT)."
          ],
          answer: 0,
          explanation: "O Orbitrap analisa a frequência de oscilação harmônica dos íons rodando em torno do eixo central. Ele democratizou o acesso a medições de altíssima precisão (High-Resolution Mass Spectrometry)."
        },
        {
          q: "Na proteômica quantitativa baseada em marcação isotópica in vivo, como funciona a técnica SILAC (Stable Isotope Labeling by Amino acids in Cell culture)?",
          options: [
            "Células em cultura são alimentadas com aminoácidos essenciais (geralmente Lisina e Arginina) contendo isótopos pesados (ex: 13C, 15N), incorporando o 'marcador' durante a síntese proteica natural.",
            "Envolve a adição de corantes fluorescentes na amostra logo após a lise celular para medição por luz ultravioleta.",
            "Consiste em reagir os peptídeos digeridos com tags isobáricas químicas no tubo de ensaio.",
            "Usa radiação ionizante para criar quebras nas proteínas dependendo da sua meia-vida."
          ],
          answer: 0,
          explanation: "SILAC é uma marcação metabólica (in vivo). Como a amostra inteira absorve aminoácidos 'pesados', podemos misturar as condições (Leve vs Pesada) logo no início, reduzindo muito os erros técnicos de pipetagem."
        },
        {
          q: "Ferramentas como iTRAQ e TMT são marcadores ISOBÁRICOS utilizados para quantificação. Qual é o princípio analítico central dessas tags químicas?",
          options: [
            "No espectro primário (MS1), os peptídeos de amostras diferentes aparecem como um único pico (mesma massa total); a quantificação só ocorre quando a tag quebra no MS2, liberando íons repórteres de massas diferentes.",
            "Elas colorem os peptídeos de vermelho e azul para separação no gel de poliacrilamida.",
            "Fazem com que os peptídeos percam a sua carga elétrica, facilitando a medição por densitometria.",
            "Elas modificam apenas as proteínas mutadas, ignorando as proteínas de tipo selvagem."
          ],
          answer: 0,
          explanation: "Isobárico significa 'mesma massa'. Isso mantém o MS1 limpo. Quando fragmentados no MS2, a tag se parte revelando íons de baixo peso (repórteres) que indicam exatamente de qual tubo aquele peptídeo veio."
        },
        {
          q: "Qual é a principal limitação ou desafio associado à Quantificação Label-Free (sem marcação isotópica) em proteômica?",
          options: [
            "Sofre com variações técnicas de corrida para corrida (reprodutibilidade LC-MS), exigindo algoritmos rigorosos de alinhamento de tempo de retenção e robusta padronização experimental.",
            "Exige equipamentos que operam a zero absoluto, consumindo volumes massivos de hélio líquido.",
            "Só consegue quantificar proteínas ribossomais e histonas.",
            "A amostra precisa estar viva no momento da injeção no espectrômetro."
          ],
          answer: 0,
          explanation: "Como no Label-Free as amostras não são misturadas (rodam em injeções separadas), qualquer oscilação no equipamento entre as corridas gera ruído que pode ser confundido com variação biológica real."
        },
        {
          q: "No contexto da bioinformática proteômica, para que serve a estratégia de 'Target-Decoy' (banco de dados reverso)?",
          options: [
            "Para estimar a Taxa de Falsa Descoberta (FDR), buscando espectros contra proteínas invertidas/aleatórias para saber quantos achados são ruído estocástico.",
            "Para traduzir reversamente peptídeos em cadeias de DNA e encontrar mutações não anotadas.",
            "Para prever o dobramento secundário usando inteligência artificial.",
            "Para alinhar as sequências unicamente com os genes de organismos modelo como C. elegans."
          ],
          answer: 0,
          explanation: "O motor de busca sempre tentará associar o espectro MS2 a um peptídeo, mesmo que seja lixo. Adicionando uma base falsa ('decoy'), o software pode calcular a taxa de erro e cortar os achados para garantir confiança (geralmente FDR < 1%)."
        },
        {
          q: "O que distingue a estratégia DDA (Data-Dependent Acquisition) da DIA (Data-Independent Acquisition, como SWATH)?",
          options: [
            "No DDA o equipamento escolhe ativamente só os íons mais intensos para fragmentar (viés para proteínas abundantes); no DIA a máquina fragmenta sequencialmente janelas largas, adquirindo MS2 de TODOS os íons simultaneamente.",
            "O DDA é focado apenas na análise do DNA intacto, e o DIA é focado em lipídios.",
            "O DDA foi descontinuado na década de 90 porque queimava a amostra, enquanto o DIA usa lasers a frio.",
            "O DIA requer que a proteína esteja enovelada ativamente durante o MS, enquanto o DDA só funciona em peptídeos lineares."
          ],
          answer: 0,
          explanation: "A transição de DDA para DIA é a grande revolução recente da proteômica: resolve o problema dos 'missing values' garantindo que o MS2 cubra o espectro inteiro, mesmo dos íons de baixa abundância."
        },
        {
          q: "Para investigar modificações pós-traducionais (PTMs) reversíveis ligadas à sinalização em cascatas de quinases (Fosfoproteômica), qual etapa é obrigatoriamente adicionada ao protocolo?",
          options: [
            "O enriquecimento prévio das amostras usando afinidade metálica (ex: IMAC, TiO2) para pescar os fosfopeptídeos, que são escassos e ionizam mal.",
            "O aquecimento da amostra a 100ºC em ácido clorídrico durante 24 horas.",
            "A adição de DNA polimerases para amplificar as proteínas fosforiladas.",
            "A passagem da amostra por um sequenciador de Sanger para ler as adeninas."
          ],
          answer: 0,
          explanation: "A fosforilação ocorre em baixa estequiometria (nem toda molécula é fosforilada) e o grupo fosfato é muito negativo, suprimindo o sinal no MS. Se não 'pescar' o subproteoma fosforilado, ele some perante o excesso de peptídeos não modificados."
        },
        {
          q: "O gel tradicional 2D possui problemas de reprodutibilidade limitantes. Como a técnica de 2D-DIGE (Difference Gel Electrophoresis) contornou esse problema analítico?",
          options: [
            "Marcando amostras diferentes com corantes fluorescentes distintos (Cy2, Cy3, Cy5) e correndo-as juntas no MESMO gel, eliminando a variação técnica entre géis.",
            "Tornando os géis 100 vezes maiores para caber todas as proteínas individualmente.",
            "Substituindo a eletricidade por um campo magnético gerado por ressonância.",
            "Usando tripsina líquida para derreter as proteínas antes da passagem pelo gel."
          ],
          answer: 0,
          explanation: "No 2D-DIGE (multiplexação fluorescente), o controle e o tratamento partilham o mesmo trajeto de poliacrilamida, tornando a comparação quantitativa exata via software de análise de imagem."
        },
        {
          q: "Qual é o grande trunfo da Proteômica Top-down (proteína intacta) quando comparada ao Bottom-up, e por que não é tão usada em larga escala?",
          options: [
            "Trunfo: Enxerga a proteoforma exata (combinatória de PTMs e splicing) de forma integral. Desvantagem: Extrema dificuldade técnica em ionizar e fragmentar macromoléculas intactas no MS.",
            "Trunfo: É 100 vezes mais barata e usa equipamentos de laboratórios didáticos. Desvantagem: Não lê PTMs.",
            "Trunfo: Funciona em tecidos fixados em formol antigo. Desvantagem: Produz arquivos de dados pequenos demais.",
            "Trunfo: Mede a velocidade da tradução ribossomal ao vivo. Desvantagem: Oculta as sequências de nucleotídeos."
          ],
          answer: 0,
          explanation: "No Bottom-up perdemos o 'contexto' (a tripsina corta tudo, quebra as ligações entre PTMs distantes na mesma cadeia). O Top-down preserva a proteoforma inteira, mas demanda MS caríssimos, software não tão maduro e preparo complexo."
        },
        {
          q: "No estudo de interatômica, a técnica clássica do Sistema Duplo Híbrido em Levedura (Y2H) tem como objetivo biológico descobrir o quê?",
          options: [
            "Interações físicas diretas proteína-proteína, reconstituindo artificialmente um fator de transcrição (como GAL4) para acionar um gene repórter vivo.",
            "A velocidade pela qual um príon patogênico se dobra na placa de Petri.",
            "As mutações de resistência a antibióticos no genoma mitocondrial do fungo.",
            "Se o DNA do plasmídeo consegue ser traduzido sem o uso do retículo endoplasmático."
          ],
          answer: 0,
          explanation: "O Y2H usa a modularidade dos fatores de transcrição (domínio de ligação ao DNA separado do domínio de ativação). Ao fundir a 'Isca' num domínio e a 'Presa' no outro, a interação física os une e ativa o gene (ex: cor ou sobrevivência)."
        },
        {
          q: "A Co-imunoprecipitação acoplada a Espectrometria de Massas (Co-IP MS / AP-MS) é uma técnica de afinidade amplamente utilizada. O que ela revela que o Yeast Two-Hybrid (Y2H) frequentemente não consegue?",
          options: [
            "Identifica complexos proteicos inteiros no contexto fisiológico (in vivo), puxando não só interatores diretos, mas também os parceiros indiretos na mesma maquinaria.",
            "Sequencia a proteína letra por letra, do terminal C ao terminal N.",
            "Mede a voltagem exata que a proteína gera na membrana neuronal.",
            "Garante a estrutura terciária estática no momento exato em que a célula entrou em mitose."
          ],
          answer: 0,
          explanation: "Com um anticorpo contra a proteína 'isca' no tubo, puxa-se tudo o que está grudado nela (o complexo inteiro) a partir de um lisado real, incluindo cofatores não previstos. Y2H mede apenas interações par a par binárias."
        },
        {
          q: "Historicamente, o Peptide Mass Fingerprinting (PMF) foi muito usado antes da popularização do MS/MS. No PMF, a proteína é identificada usando apenas:",
          options: [
            "O padrão (lista de massas no MS1) dos peptídeos gerados pela tripsina, cruzado contra a clivagem teórica de um banco de dados.",
            "O padrão de cores gerado no azul de Coomassie após a desnaturação em calor.",
            "A medição exata do tempo de retenção num cromatógrafo a gás.",
            "A fragmentação MS2 profunda para sequenciar cada resíduo de aminoácido sequencialmente."
          ],
          answer: 0,
          explanation: "No PMF, pega-se um spot puro de um gel 2D, digere-se e joga-se no MALDI-TOF. A 'impressão digital' das massas é comparada a um banco teórico. É inútil em misturas (shotgun) pois as massas de proteínas diferentes se misturam."
        },
        {
          q: "Quais interações governam primariamente a formação da estrutura secundária das proteínas (hélices alfa e folhas beta)?",
          options: [
            "Pontes de hidrogênio formadas exclusivamente entre os grupos amina e carbonila (esqueleto peptídico).",
            "Atração eletrostática forte entre resíduos de arginina e glutamato das cadeias laterais.",
            "Pontes dissulfeto formadas covalentemente entre metioninas.",
            "Repulsão hidrofóbica e hidrólise da camada de solvatação extracelular."
          ],
          answer: 0,
          explanation: "Estrutura primária = ligação peptídica. Secundária = pontes de H do esqueleto (backbone). Terciária = interações das cadeias laterais (R) determinando a forma 3D global."
        },
        {
          q: "Termodinamicamente, qual é a principal força motriz que força as proteínas globulares solúveis a se enovelarem espontaneamente em ambiente aquoso?",
          options: [
            "O Efeito Hidrofóbico: os aminoácidos apolares se escondem no interior da proteína para maximizar a entropia da água ao seu redor.",
            "A adição contínua de moléculas de ATP sobre as cisteínas superficiais.",
            "A atração gravitacional entre as massas dos anéis aromáticos pesados.",
            "A ação magnética dos íons de ferro no interior do núcleo citoplasmático."
          ],
          answer: 0,
          explanation: "A água odeia moléculas hidrofóbicas e organiza-se rigidamente ao redor delas (baixa entropia). O enovelamento enterra o núcleo hidrofóbico, liberando a água (aumentando a entropia global do sistema) e tornando o processo espontâneo."
        },
        {
          q: "No contexto da sinalização para degradação proteica (turnover) via sistema ubiquitina-proteassoma, qual é o 'código' bioquímico que condena uma proteína à destruição celular?",
          options: [
            "A ligação covalente de uma cadeia de poliubiquitina (ligada usualmente à Lisina 48) no alvo, reconhecida pelo proteassoma 26S.",
            "A clivagem de peptídeos sinais curtos nas extremidades por ação exclusiva do spliceossomo.",
            "O excesso da adição de fosfato pela quinase na serina central do domínio motor.",
            "A desaminação espontânea do carbono alfa da proteína desdobrada."
          ],
          answer: 0,
          explanation: "A proteína não morre por acaso. A cascata E1, E2 e E3-ligase transfere as moléculas de Ubiquitina construindo uma cauda que funciona como um 'código de barras' de destruição lido pelo maquinário do proteassoma."
        },
        {
          q: "Muitas proteínas secretadas no plasma são alvos terapêuticos. Como a maquinaria celular sabe que uma cadeia polipeptídica nascente deve ser encaminhada para a via secretória (retículo endoplasmático)?",
          options: [
            "Através da presença de um 'peptídeo sinal' N-terminal hidrofóbico (sinal de endereçamento), reconhecido pela partícula SRP enquanto o ribossomo traduz.",
            "O mRNA dessas proteínas foge do núcleo e penetra passivamente no Golgi sem passar pelos ribossomos.",
            "As proteínas maduras vagam pelo citosol até encontrar o poro da membrana celular externa.",
            "Elas possuem uma cauda poli-A de aminoácidos estruturais que atrai vesículas de clatrina."
          ],
          answer: 0,
          explanation: "O destino citológico é impresso na sequência. O peptídeo sinal funciona como o 'CEP' da proteína, pausando a tradução citosólica e empurrando o ribossomo para o RER."
        },
        {
          q: "Qual dos 20 aminoácidos proteinogênicos padrão desempenha um papel crítico na estabilidade de proteínas extracelulares devido à sua capacidade de formar ligações covalentes cruzadas (pontes dissulfeto)?",
          options: [
            "Cisteína (C).",
            "Triptofano (W).",
            "Metionina (M).",
            "Prolina (P)."
          ],
          answer: 0,
          explanation: "Embora metionina tenha enxofre, apenas o grupo sulfidrila (-SH) livre da Cisteína consegue oxidar para criar pontes dissulfeto, sendo a chave da estrutura de anticorpos e insulina, por exemplo."
        },
        {
          q: "Um microarranjo de proteínas (Protein Microarray) permite uma análise paralela de altíssima escala funcional. Para qual aplicação essa tecnologia é perfeitamente vocacionada?",
          options: [
            "Identificar centenas de interações sorológicas (ex: testar soro de paciente contra milhares de antígenos virais imobilizados no chip simultaneamente).",
            "Desvendar a massa exata e a sequência MS2 desconhecida de proteínas tumorais de tecido grosso.",
            "Cortar e colar DNA plasmideal a partir de bibliotecas metagenômicas do solo.",
            "Extrair apenas proteínas estruturais (como colágeno) de ossos fossilizados."
          ],
          answer: 0,
          explanation: "No microarray, as proteínas são impressas na lâmina vítrea de forma arranjada. Passa-se uma amostra clínica por cima e mede-se (por fluorescência) quem interagiu com quem, permitindo mapeamento veloz de anticorpos ou substratos de quinases."
        },
        {
          q: "A identificação de uma proteína crucial no MS em um artigo científico quase sempre exige a chamada 'validação ortogonal' antes de publicação em revistas de alto impacto. Qual técnica clássica costuma cumprir esse papel?",
          options: [
            "Western Blot (Immunoblotting) ou ELISA utilizando anticorpos específicos para alvo identificado.",
            "Sequenciamento de Sanger do DNA mitocondrial.",
            "PCR em Tempo Real (qPCR) das regiões promotoras intrônicas.",
            "Microscopia Eletrônica de Varredura focada em vírus endógenos."
          ],
          answer: 0,
          explanation: "Para provar que a proteômica Discovery (shotgun/MS) não errou na predição de um biomarcador, a comunidade cobra a prova imunológica com Western Blot (ou ensaios direcionados MRM/PRM) demonstrando que a alteração de nível no tecido é fisicamente real."
        },
        {
          q: "Na área da bioinformática proteômica, algoritmos heurísticos históricos criaram a base da identificação peptídica cruzando espectros experimentais (MS2) com espectros teóricos. Quais os nomes dos dois motores de busca mais clássicos do campo?",
          options: [
            "SEQUEST e Mascot.",
            "BLAST e ClustalW.",
            "Bowtie2 e BWA.",
            "Cell Ranger e Seurat."
          ],
          answer: 0,
          explanation: "O SEQUEST (Yates, 1994) e o Mascot (Perkins, 1999) fundaram a era moderna da proteômica de busca em bancos de dados por correlação cruzada e pontuação probabilística, respetivamente. Ferramentas modernas genômicas (como BWA, Cell Ranger) não analisam MS."
        },
        {
          q: "Por que a comunidade de proteômica clínica considera a análise do plasma sanguíneo humano não apenas um gargalo monstruoso, mas, ao mesmo tempo, o 'Santo Graal' da descoberta de biomarcadores?",
          options: [
            "Porque o sangue irriga todos os tecidos e recolhe ativamente proteínas secretadas e produtos de necrose celular de qualquer órgão do corpo (atuando como sumidouro diagnóstico não-invasivo).",
            "Porque o sangue não possui variação dinâmica e expressa perfeitamente todas as isoformas em iguais concentrações equimolares.",
            "Porque o plasma humano contém 90% do seu peso em DNA livre, facilitando a montagem computacional.",
            "Porque a falta de fibrina faz dele o único tecido viável para espectrômetros antigos baseados em TOF."
          ],
          answer: 0,
          explanation: "O sangue é uma janela biológica. Se um fígado tem câncer, proteínas anômalas caem na corrente sanguínea. Se descobrirmos essas agulhas num palheiro (no meio da albumina), cria-se um teste diagnóstico barato, de rastreio sistêmico, via simples coleta de veia periférica."
        },
        {
          q: "Em genômica, focamos primariamente na síntese. Contudo, em biologia de sistemas proteômicos, a regulação dinâmica celular depende de um fator vital adicional: o turnover proteico. O que isso significa?",
          options: [
            "As proteínas têm taxas de degradação (meias-vidas) que diferem brutalmente (de minutos para fatores de transcrição a anos para o cristalino ocular), o que molda a resposta adaptativa sem alterar o mRNA.",
            "Refere-se ao momento em que as proteínas perdem sua funcionalidade enzimática devido ao giro estrutural D-aminoácido.",
            "Indica que todas as proteínas da célula são invariavelmente recicladas a cada 12 horas, garantindo estoques limpos de aminoácidos.",
            "É o giro que o ribossomo realiza no mRNA durante a terminação."
          ],
          answer: 0,
          explanation: "A concentração proteica real (steady-state) não depende apenas da síntese, depende fortemente da degradação. Uma resposta veloz e agressiva de controle exige que a proteína se degrade tão rápido quanto foi feita."
        }
      ];
