const graphics = {
      miller: `
        <svg width="420" height="95" viewBox="0 0 420 95">
          <circle cx="70" cy="50" r="30" fill="none" stroke="#58a6ff" stroke-width="2"/>
          <text x="70" y="46" fill="#58a6ff" font-size="9" text-anchor="middle" font-weight="bold">Oceano</text>
          <text x="70" y="58" fill="#8b949e" font-size="8" text-anchor="middle">Calor H₂O</text>
          <path d="M 100 50 L 170 50" stroke="#8b949e" stroke-width="2"/>
          <circle cx="210" cy="50" r="35" fill="none" stroke="#bc8cff" stroke-width="2"/>
          <path d="M 195 40 L 205 50 L 200 55 L 220 65" stroke="#e3b341" stroke-width="2" fill="none"/>
          <text x="210" y="30" fill="#e3b341" font-size="9" text-anchor="middle" font-weight="bold">Descargas</text>
          <text x="210" y="78" fill="#bc8cff" font-size="8" text-anchor="middle">CH₄, NH₃, H₂</text>
          <path d="M 245 50 L 310 50" stroke="#8b949e" stroke-width="2"/>
          <rect x="310" y="32" width="95" height="36" rx="6" fill="#238636" opacity="0.3" stroke="#3fb950" stroke-width="1.5"/>
          <text x="357" y="48" fill="#3fb950" font-size="10" text-anchor="middle" font-weight="bold">Aminoácidos</text>
          <text x="357" y="60" fill="#fff" font-size="8" text-anchor="middle">(Matéria Orgânica)</text>
        </svg>`,
      dogma: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <rect x="20" y="28" width="90" height="32" rx="6" fill="#1f6feb" opacity="0.3" stroke="#58a6ff" stroke-width="1.5"/>
          <text x="65" y="48" fill="#58a6ff" font-size="12" font-weight="bold" text-anchor="middle">DNA</text>
          <path d="M 115 44 L 175 44" stroke="#8b949e" stroke-width="2"/>
          <text x="145" y="36" fill="#8b949e" font-size="9" text-anchor="middle">Transcrição</text>
          <rect x="180" y="28" width="90" height="32" rx="6" fill="#bc8cff" opacity="0.3" stroke="#bc8cff" stroke-width="1.5"/>
          <text x="225" y="48" fill="#bc8cff" font-size="12" font-weight="bold" text-anchor="middle">RNA</text>
          <path d="M 275 44 L 335 44" stroke="#8b949e" stroke-width="2"/>
          <text x="305" y="36" fill="#8b949e" font-size="9" text-anchor="middle">Tradução</text>
          <rect x="340" y="28" width="100" height="32" rx="6" fill="#238636" opacity="0.3" stroke="#3fb950" stroke-width="1.5"/>
          <text x="390" y="48" fill="#3fb950" font-size="12" font-weight="bold" text-anchor="middle">Proteína</text>
        </svg>`,
      coacervate: `
        <svg width="400" height="85" viewBox="0 0 400 85">
          <circle cx="100" cy="42" r="34" fill="#d29922" opacity="0.25" stroke="#d29922" stroke-width="2" stroke-dasharray="3,3"/>
          <circle cx="85" cy="35" r="7" fill="#58a6ff"/>
          <circle cx="110" cy="45" r="9" fill="#bc8cff"/>
          <circle cx="95" cy="55" r="6" fill="#3fb950"/>
          <text x="100" y="82" fill="#d29922" font-size="10" text-anchor="middle">Gotícula de Coacervado</text>
          <path d="M 145 42 L 235 42" stroke="#8b949e" stroke-width="2"/>
          <text x="190" y="34" fill="#8b949e" font-size="9" text-anchor="middle">Troca Química</text>
          <text x="310" y="38" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">Sopa Pré-biótica</text>
          <text x="310" y="52" fill="#8b949e" font-size="9" text-anchor="middle">Sais, Íons e Monômeros</text>
        </svg>`,
      levene: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <circle cx="65" cy="42" r="22" fill="#e3b341" opacity="0.3" stroke="#e3b341" stroke-width="1.5"/>
          <text x="65" y="46" fill="#e3b341" font-size="10" font-weight="bold" text-anchor="middle">Fosfato</text>
          <line x1="87" y1="42" x2="140" y2="42" stroke="#8b949e" stroke-width="2"/>
          <polygon points="175,20 205,32 195,65 155,65 145,32" fill="#58a6ff" opacity="0.3" stroke="#58a6ff" stroke-width="1.5"/>
          <text x="175" y="48" fill="#58a6ff" font-size="9" font-weight="bold" text-anchor="middle">Açúcar</text>
          <line x1="205" y1="35" x2="260" y2="35" stroke="#8b949e" stroke-width="2"/>
          <rect x="260" y="20" width="130" height="36" rx="4" fill="#238636" opacity="0.3" stroke="#3fb950" stroke-width="1.5"/>
          <text x="325" y="42" fill="#3fb950" font-size="10" font-weight="bold" text-anchor="middle">Base Nitrogenada</text>
        </svg>`,
      griffith: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <circle cx="60" cy="35" r="14" fill="#f85149" stroke="#f85149" stroke-width="2"/>
          <text x="60" y="65" fill="#f85149" font-size="9" text-anchor="middle">S morta (calor)</text>
          <text x="120" y="40" fill="#8b949e" font-size="14" text-anchor="middle">+</text>
          <circle cx="170" cy="35" r="14" fill="#3fb950" stroke="#3fb950" stroke-width="2"/>
          <text x="170" y="65" fill="#3fb950" font-size="9" text-anchor="middle">R viva (não letal)</text>
          <text x="230" y="40" fill="#8b949e" font-size="14" text-anchor="middle">→</text>
          <circle cx="290" cy="35" r="15" fill="#f85149"/>
          <text x="350" y="32" fill="#f85149" font-size="10" font-weight="bold">Transformação!</text>
          <text x="350" y="48" fill="#8b949e" font-size="9">Camundongo morre</text>
        </svg>`,
      hershey: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <polygon points="50,15 70,25 70,45 50,55 30,45 30,25" fill="none" stroke="#58a6ff" stroke-width="2"/>
          <circle cx="50" cy="35" r="6" fill="#f85149"/>
          <line x1="50" y1="55" x2="50" y2="70" stroke="#58a6ff" stroke-width="2"/>
          <text x="50" y="82" fill="#8b949e" font-size="8" text-anchor="middle">Fago T2</text>
          <text x="110" y="30" fill="#bc8cff" font-size="10">³⁵S: Capsídeo proteico (fora)</text>
          <text x="110" y="52" fill="#f85149" font-size="10" font-weight="bold">³²P: DNA injetado (dentro)</text>
          <text x="320" y="42" fill="#3fb950" font-size="10" text-anchor="middle">DNA = Material Genético</text>
        </svg>`,
      helix: `
        <svg width="380" height="85" viewBox="0 0 380 85">
          <path d="M 40 15 Q 90 70, 140 15 T 240 15 T 340 15" fill="none" stroke="#58a6ff" stroke-width="3"/>
          <path d="M 40 70 Q 90 15, 140 70 T 240 70 T 340 70" fill="none" stroke="#bc8cff" stroke-width="3"/>
          <line x1="90" y1="35" x2="90" y2="50" stroke="#3fb950" stroke-width="2"/>
          <line x1="190" y1="35" x2="190" y2="50" stroke="#f0883e" stroke-width="2"/>
          <line x1="290" y1="35" x2="290" y2="50" stroke="#3fb950" stroke-width="2"/>
          <text x="190" y="82" fill="#8b949e" font-size="10" text-anchor="middle">Dupla Hélice com Pareamento Complementar (Watson, Crick, Franklin)</text>
        </svg>`,
      crispr: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <line x1="30" y1="35" x2="410" y2="35" stroke="#58a6ff" stroke-width="3"/>
          <line x1="30" y1="50" x2="410" y2="50" stroke="#58a6ff" stroke-width="3"/>
          <rect x="140" y="15" width="130" height="55" rx="12" fill="#238636" opacity="0.35" stroke="#3fb950" stroke-width="2"/>
          <text x="205" y="32" fill="#3fb950" font-size="11" font-weight="bold" text-anchor="middle">Cas9 (Nuclease)</text>
          <path d="M 160 42 Q 190 60, 220 42" stroke="#f85149" stroke-width="2" fill="none"/>
          <text x="205" y="60" fill="#f85149" font-size="9" text-anchor="middle">sgRNA guia</text>
          <text x="320" y="24" fill="#e3b341" font-size="9">Corte sítio-específico</text>
        </svg>`,
      cellular: `
        <svg width="460" height="90" viewBox="0 0 460 90">
          <rect x="20" y="20" width="180" height="55" rx="8" fill="#1f242c" stroke="#3fb950" stroke-width="2"/>
          <text x="110" y="40" fill="#3fb950" font-size="11" font-weight="bold" text-anchor="middle">Procarioto</text>
          <text x="110" y="58" fill="#8b949e" font-size="10" text-anchor="middle">Nucleoide (sem membrana)</text>
          <rect x="260" y="15" width="180" height="65" rx="12" fill="#1f242c" stroke="#58a6ff" stroke-width="2"/>
          <circle cx="350" cy="48" r="20" fill="#21262d" stroke="#58a6ff" stroke-dasharray="2,2"/>
          <text x="350" y="44" fill="#58a6ff" font-size="11" font-weight="bold" text-anchor="middle">Eucarioto</text>
          <text x="350" y="60" fill="#8b949e" font-size="9" text-anchor="middle">Núcleo + Organelas</text>
        </svg>`,
      gene_def: `
        <svg width="460" height="75" viewBox="0 0 460 75">
          <rect x="40" y="25" width="140" height="26" fill="#316dca" rx="4"/>
          <text x="110" y="42" fill="#fff" font-size="11" text-anchor="middle">Gene (DNA)</text>
          <path d="M 190 38 L 240 38" stroke="#8b949e" stroke-width="2"/>
          <rect x="250" y="12" width="170" height="22" fill="#2ea043" rx="4"/>
          <text x="335" y="27" fill="#fff" font-size="10" text-anchor="middle">Polipeptídeo (Proteína)</text>
          <rect x="250" y="42" width="170" height="22" fill="#bc8cff" rx="4"/>
          <text x="335" y="57" fill="#fff" font-size="10" text-anchor="middle">RNA Estável (rRNA, tRNA)</text>
        </svg>`,
      operon: `
        <svg width="480" height="85" viewBox="0 0 480 85">
          <rect x="10" y="30" width="60" height="26" fill="#3fb950" rx="4"/>
          <text x="40" y="47" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Promotor</text>
          <rect x="75" y="30" width="55" height="26" fill="#d29922" rx="4"/>
          <text x="102" y="47" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">Operador</text>
          <rect x="135" y="26" width="90" height="34" fill="#58a6ff" rx="4"/>
          <text x="180" y="47" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">Cístron A</text>
          <rect x="230" y="26" width="90" height="34" fill="#1f6feb" rx="4"/>
          <text x="275" y="47" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">Cístron B</text>
          <rect x="325" y="26" width="90" height="34" fill="#bc8cff" rx="4"/>
          <text x="370" y="47" fill="#fff" font-size="12" text-anchor="middle" font-weight="bold">Cístron C</text>
          <rect x="420" y="30" width="50" height="26" fill="#f85149" rx="4"/>
          <text x="445" y="47" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Term</text>
        </svg>`,
      splicing: `
        <svg width="490" height="90" viewBox="0 0 490 90">
          <text x="10" y="22" fill="#8b949e" font-size="11">Pré-mRNA:</text>
          <rect x="80" y="10" width="50" height="20" fill="#58a6ff" rx="3"/><text x="105" y="24" fill="#fff" font-size="10" text-anchor="middle">Éxon 1</text>
          <line x1="130" y1="20" x2="175" y2="20" stroke="#8b949e" stroke-dasharray="3,3" stroke-width="2"/>
          <rect x="175" y="10" width="50" height="20" fill="#3fb950" rx="3"/><text x="200" y="24" fill="#fff" font-size="10" text-anchor="middle">Éxon 2</text>
          <line x1="225" y1="20" x2="270" y2="20" stroke="#8b949e" stroke-dasharray="3,3" stroke-width="2"/>
          <rect x="270" y="10" width="50" height="20" fill="#f0883e" rx="3"/><text x="295" y="24" fill="#fff" font-size="10" text-anchor="middle">Éxon 3</text>
          <text x="10" y="65" fill="#8b949e" font-size="11">mRNA Final:</text>
          <rect x="80" y="55" width="50" height="20" fill="#58a6ff" rx="3"/><text x="105" y="69" fill="#fff" font-size="10" text-anchor="middle">Éxon 1</text>
          <rect x="130" y="55" width="50" height="20" fill="#f0883e" rx="3"/><text x="155" y="69" fill="#fff" font-size="10" text-anchor="middle">Éxon 3</text>
          <text x="200" y="69" fill="#7ee787" font-size="11">Isoforma sem Éxon 2 (Splicing Alternativo)</text>
        </svg>`,
      nucleosome: `
        <svg width="340" height="85" viewBox="0 0 340 85">
          <circle cx="170" cy="42" r="30" fill="#d29922"/>
          <text x="170" y="40" fill="#fff" font-size="10" text-anchor="middle" font-weight="bold">Octâmero</text>
          <text x="170" y="52" fill="#fff" font-size="9" text-anchor="middle">de Histonas</text>
          <path d="M 80 48 C 130 90, 210 90, 260 48 C 260 20, 200 10, 160 18 C 120 25, 90 35, 80 48" fill="none" stroke="#58a6ff" stroke-width="5"/>
          <text x="170" y="80" fill="#8b949e" font-size="10" text-anchor="middle">~147 pb de DNA superenrolado</text>
        </svg>`,
      homology: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <rect x="180" y="6" width="100" height="22" fill="#bc8cff" rx="4"/>
          <text x="230" y="21" fill="#fff" font-size="11" text-anchor="middle">Gene Ancestral</text>
          <path d="M 210 30 L 130 52" stroke="#8b949e" stroke-width="2"/>
          <path d="M 250 30 L 330 52" stroke="#8b949e" stroke-width="2"/>
          <rect x="70" y="54" width="120" height="24" fill="#3fb950" rx="4"/>
          <text x="130" y="70" fill="#fff" font-size="10" text-anchor="middle">Cópia A (Espécie 1)</text>
          <rect x="270" y="54" width="120" height="24" fill="#3fb950" rx="4"/>
          <text x="330" y="70" fill="#fff" font-size="10" text-anchor="middle">Cópia B (Espécie 2)</text>
          <text x="230" y="48" fill="#58a6ff" font-size="10" text-anchor="middle">Especiação = Ortólogos</text>
        </svg>`,
      piechart: `
        <svg width="280" height="85" viewBox="0 0 280 85">
          <circle cx="50" cy="42" r="32" fill="#30363d"/>
          <path d="M 50 42 L 50 10 A 32 32 0 0 1 54 10 Z" fill="#f85149" stroke="#f85149" stroke-width="2"/>
          <text x="100" y="30" fill="#f85149" font-size="12" font-weight="bold">Éxons: ~1% a 1.5%</text>
          <text x="100" y="50" fill="#8b949e" font-size="11">Íntrons: ~24%</text>
          <text x="100" y="68" fill="#8b949e" font-size="11">Transposons / Repetições: >50%</text>
        </svg>`,
      mtdna: `
        <svg width="300" height="85" viewBox="0 0 300 85">
          <circle cx="150" cy="42" r="30" fill="none" stroke="#f0883e" stroke-width="4"/>
          <text x="150" y="38" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">mtDNA Humano</text>
          <text x="150" y="52" fill="#8b949e" font-size="9" text-anchor="middle">16.569 pb | Circular</text>
        </svg>`,
      virion: `
        <svg width="340" height="85" viewBox="0 0 340 85">
          <polygon points="60,15 90,30 90,65 60,80 30,65 30,30" fill="none" stroke="#58a6ff" stroke-width="2"/>
          <circle cx="60" cy="47" r="12" fill="#f85149"/>
          <text x="60" y="50" fill="#fff" font-size="8" text-anchor="middle">Genoma</text>
          <text x="115" y="48" fill="#58a6ff" font-size="11">Capsídeo Proteico</text>
          <text x="210" y="48" fill="#8b949e" font-size="11">+ Envelope (opcional)</text>
        </svg>`,
      workflow: `
        <svg width="490" height="85" viewBox="0 0 490 85">
          <rect x="10" y="25" width="80" height="34" rx="4" fill="#1f6feb" opacity="0.3" stroke="#58a6ff" stroke-width="1.5"/>
          <text x="50" y="46" fill="#fff" font-size="9" text-anchor="middle">1. Extração</text>
          <path d="M 95 42 L 115 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="120" y="25" width="80" height="34" rx="4" fill="#3fb950" opacity="0.3" stroke="#3fb950" stroke-width="1.5"/>
          <text x="160" y="46" fill="#fff" font-size="9" text-anchor="middle">2. Biblioteca</text>
          <path d="M 205 42 L 225 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="230" y="25" width="90" height="34" rx="4" fill="#bc8cff" opacity="0.3" stroke="#bc8cff" stroke-width="1.5"/>
          <text x="275" y="46" fill="#fff" font-size="9" text-anchor="middle">3. Sequenciação</text>
          <path d="M 325 42 L 345 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="350" y="25" width="60" height="34" rx="4" fill="#e3b341" opacity="0.3" stroke="#e3b341" stroke-width="1.5"/>
          <text x="380" y="46" fill="#fff" font-size="9" text-anchor="middle">4. QC</text>
          <path d="M 415 42 L 430 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="435" y="25" width="50" height="34" rx="4" fill="#f85149" opacity="0.3" stroke="#f85149" stroke-width="1.5"/>
          <text x="460" y="46" fill="#fff" font-size="8" text-anchor="middle">5. Mont.</text>
        </svg>`,
      electropherogram: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <path d="M 20 70 Q 35 15, 50 70" stroke="#3fb950" stroke-width="3" fill="none"/>
          <text x="35" y="82" fill="#3fb950" font-size="11" text-anchor="middle" font-weight="bold">A</text>
          <path d="M 60 70 Q 75 18, 90 70" stroke="#58a6ff" stroke-width="3" fill="none"/>
          <text x="75" y="82" fill="#58a6ff" font-size="11" text-anchor="middle" font-weight="bold">C</text>
          <path d="M 100 70 Q 115 12, 130 70" stroke="#111" stroke-width="3" fill="none"/>
          <text x="115" y="82" fill="#fff" font-size="11" text-anchor="middle" font-weight="bold">G</text>
          <path d="M 140 70 Q 155 16, 170 70" stroke="#f85149" stroke-width="3" fill="none"/>
          <text x="155" y="82" fill="#f85149" font-size="11" text-anchor="middle" font-weight="bold">T</text>
          <text x="310" y="45" fill="#8b949e" font-size="10" text-anchor="middle">Picos altos, isolados e linha de base limpa (Alta Qualidade)</text>
        </svg>`,
      pairedend: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <line x1="20" y1="35" x2="440" y2="35" stroke="#30363d" stroke-width="6"/>
          <rect x="20" y="30" width="90" height="10" fill="#58a6ff" rx="2"/>
          <text x="65" y="55" fill="#58a6ff" font-size="10" text-anchor="middle">Read 1 (5'→3')</text>
          <rect x="350" y="30" width="90" height="10" fill="#bc8cff" rx="2"/>
          <text x="395" y="55" fill="#bc8cff" font-size="10" text-anchor="middle">Read 2 (3'←5')</text>
          <path d="M 115 35 L 345 35" stroke="#e3b341" stroke-width="2" stroke-dasharray="4,4"/>
          <text x="230" y="24" fill="#e3b341" font-size="9" text-anchor="middle">Inner distance conhecida</text>
        </svg>`,
      pyro: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <text x="30" y="46" fill="#fff" font-size="10" text-anchor="middle">PPi</text>
          <path d="M 50 42 L 90 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="95" y="25" width="100" height="34" rx="4" fill="#1f6feb" opacity="0.3" stroke="#58a6ff"/>
          <text x="145" y="46" fill="#58a6ff" font-size="9" text-anchor="middle">ATP Sulfurilase</text>
          <path d="M 200 42 L 235 42" stroke="#8b949e" stroke-width="2"/>
          <text x="250" y="46" fill="#e3b341" font-size="10" font-weight="bold">ATP</text>
          <path d="M 270 42 L 305 42" stroke="#8b949e" stroke-width="2"/>
          <rect x="310" y="25" width="80" height="34" rx="4" fill="#238636" opacity="0.3" stroke="#3fb950"/>
          <text x="350" y="46" fill="#3fb950" font-size="9" text-anchor="middle">Luciferase</text>
          <path d="M 395 42 L 415 42" stroke="#8b949e" stroke-width="2"/>
          <text x="435" y="46" fill="#e3b341" font-size="14">✨ Luz</text>
        </svg>`,
      iontorrent: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <rect x="30" y="15" width="110" height="55" rx="6" fill="#21262d" stroke="#58a6ff" stroke-width="1.5"/>
          <text x="85" y="38" fill="#58a6ff" font-size="10" text-anchor="middle" font-weight="bold">Micropoço</text>
          <text x="85" y="52" fill="#fff" font-size="9" text-anchor="middle">Incorporação dNTP</text>
          <path d="M 145 42 L 205 42" stroke="#8b949e" stroke-width="2"/>
          <text x="175" y="34" fill="#f85149" font-size="12" font-weight="bold">+ H⁺</text>
          <rect x="210" y="15" width="130" height="55" rx="6" fill="#21262d" stroke="#3fb950" stroke-width="1.5"/>
          <text x="275" y="38" fill="#3fb950" font-size="10" text-anchor="middle" font-weight="bold">Sensor ISFET</text>
          <text x="275" y="52" fill="#8b949e" font-size="9" text-anchor="middle">ΔpH → Tensão (mV)</text>
          <text x="390" y="46" fill="#fff" font-size="9" text-anchor="middle">Sem óptica / luz</text>
        </svg>`,
      nanopore: `
        <svg width="440" height="85" viewBox="0 0 440 85">
          <rect x="60" y="15" width="60" height="55" rx="4" fill="#238636" opacity="0.4" stroke="#3fb950" stroke-width="2"/>
          <text x="90" y="48" fill="#fff" font-size="10" font-weight="bold" text-anchor="middle">Poro</text>
          <path d="M 10 42 L 180 42" stroke="#58a6ff" stroke-width="3"/>
          <text x="90" y="10" fill="#58a6ff" font-size="9" text-anchor="middle">Fita Translocada</text>
          <path d="M 210 50 L 230 25 L 250 60 L 270 35 L 290 50" stroke="#e3b341" stroke-width="2" fill="none"/>
          <text x="350" y="38" fill="#e3b341" font-size="10" font-weight="bold">Desvio na Corrente</text>
          <text x="350" y="52" fill="#8b949e" font-size="9">Padrão iônico por base</text>
        </svg>`,
      ddntp: `
        <svg width="400" height="90" viewBox="0 0 400 90">
          <polygon points="60,20 100,20 115,50 80,75 45,50" fill="#1f6feb" opacity="0.3"/>
          <text x="80" y="48" fill="#fff" font-size="11" text-anchor="middle">Desoxirribose</text>
          <text x="80" y="85" fill="#3fb950" font-size="11" font-weight="bold" text-anchor="middle">3'-OH (dNTP)</text>
          <text x="200" y="48" fill="#8b949e" font-size="16" text-anchor="middle">→</text>
          <polygon points="280,20 320,20 335,50 300,75 265,50" fill="#f85149" opacity="0.3"/>
          <text x="300" y="48" fill="#fff" font-size="11" text-anchor="middle">Didesoxi</text>
          <text x="300" y="85" fill="#f85149" font-size="11" font-weight="bold" text-anchor="middle">3'-H (ddNTP - Bloqueio)</text>
        </svg>`,
      bridge: `
        <svg width="440" height="90" viewBox="0 0 440 90">
          <line x1="20" y1="80" x2="420" y2="80" stroke="#30363d" stroke-width="4"/>
          <text x="220" y="88" fill="#8b949e" font-size="9" text-anchor="middle">Superfície da Flow Cell (Primers Fixos)</text>
          <path d="M 80 80 C 80 20, 160 20, 160 80" fill="none" stroke="#58a6ff" stroke-width="3"/>
          <path d="M 260 80 C 260 20, 340 20, 340 80" fill="none" stroke="#bc8cff" stroke-width="3"/>
          <text x="120" y="25" fill="#58a6ff" font-size="10" text-anchor="middle">Ponte Molecular</text>
          <text x="300" y="25" fill="#bc8cff" font-size="10" text-anchor="middle">Formação de Cluster Clonal</text>
        </svg>`,
      debruijn: `
        <svg width="420" height="85" viewBox="0 0 420 85">
          <circle cx="50" cy="42" r="22" fill="#21262d" stroke="#58a6ff" stroke-width="2"/>
          <text x="50" y="46" fill="#fff" font-size="10" text-anchor="middle">ATG</text>
          <line x1="72" y1="42" x2="138" y2="42" stroke="#8b949e" stroke-width="2"/>
          <circle cx="160" cy="42" r="22" fill="#21262d" stroke="#58a6ff" stroke-width="2"/>
          <text x="160" y="46" fill="#fff" font-size="10" text-anchor="middle">TGC</text>
          <line x1="182" y1="42" x2="248" y2="42" stroke="#8b949e" stroke-width="2"/>
          <circle cx="270" cy="42" r="22" fill="#21262d" stroke="#58a6ff" stroke-width="2"/>
          <text x="270" y="46" fill="#fff" font-size="10" text-anchor="middle">GCA</text>
          <text x="350" y="46" fill="#7ee787" font-size="11">k-mers (k=3)</text>
        </svg>`,
      n50_graph: `
        <svg width="460" height="85" viewBox="0 0 460 85">
          <rect x="20" y="15" width="130" height="14" fill="#58a6ff" rx="2"/>
          <rect x="20" y="33" width="100" height="14" fill="#58a6ff" rx="2"/>
          <rect x="20" y="51" width="75" height="14" fill="#3fb950" rx="2"/>
          <text x="160" y="27" fill="#8b949e" font-size="10">Contig 1 (100 kb)</text>
          <text x="130" y="45" fill="#8b949e" font-size="10">Contig 2 (80 kb)</text>
          <text x="105" y="63" fill="#3fb950" font-size="10" font-weight="bold">Contig 3 (N50 = 60 kb)</text>
          <line x1="220" y1="10" x2="220" y2="75" stroke="#f85149" stroke-dasharray="3,3"/>
          <text x="290" y="45" fill="#f85149" font-size="10">50% do Genoma Acumulado</text>
        </svg>`
    };
