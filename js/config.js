const ACHIEVEMENTS_DEF = [
      { id: "historiador", title: "Historiador", desc: "Gabarite o modo Introdução à Genômica.", icon: "📜" },
      { id: "biologo", title: "Biólogo", desc: "Gabarite o modo Estrutura e Organização de Genomas.", icon: "🧬" },
      { id: "tecnico", title: "Técnico", desc: "Gabarite o modo Ferramentas de Obtenção e Avaliação.", icon: "🔬" },
      { id: "transcriptoma_master", title: "Mestre do RNA", desc: "Gabarite o modo Transcriptômica.", icon: "🧶" },
      { id: "proteomica_master", title: "Especialista em Proteínas", desc: "Gabarite o modo Proteômica.", icon: "🧪" },
      { id: "sistemas_master", title: "Pensador Sistêmico", desc: "Gabarite o modo Biologia de Sistemas.", icon: "🌐" },
      { id: "metagenomica_master", title: "Explorador Microbiano", desc: "Gabarite o modo Metagenômica.", icon: "🦠" },
      { id: "evolucao_master", title: "Evolucionista Molecular", desc: "Gabarite o modo Evolução de Genomas.", icon: "🌿" },
      { id: "comparativa_master", title: "Sintenista", desc: "Gabarite o modo Genômica Comparativa.", icon: "⚖️" },
      { id: "etica_master", title: "Guardião do Genoma", desc: "Gabarite o modo Projeto Genoma Humano e Ética.", icon: "🏛️" },
      { id: "pangenoma", title: "PANGENOMA", desc: "Mestre Supremo: gabarite todos os 10 modos do Pangenoma!", icon: "👑" },
      { id: "velocista", title: "Velocista", desc: "Responda corretamente a uma questão em menos de 5 segundos.", icon: "⚡" },
      { id: "super_combo", title: "SUPER COMBO", desc: "Acerte 5 questões consecutivas sem errar nenhuma.", icon: "🔥" },
      { id: "inicio_jornada", title: "Início da Jornada", desc: "Responda à sua primeira questão em qualquer modo de jogo.", icon: "🌱" }
    ];

const MODES_CONFIG = {
    intro: { title: "1. Introdução à Genômica", ach: "historiador" },
    estrutura: { title: "2. Estrutura e Organização de Genomas", ach: "biologo" },
    ferramentas: { title: "3. Ferramentas de Obtenção e Avaliação", ach: "tecnico" },
    transcriptoma: { title: "4. Transcriptômica", ach: "transcriptoma_master" },
    proteomica: { title: "5. Proteômica", ach: "proteomica_master" },
    sistemas: { title: "6. Biologia de Sistemas", ach: "sistemas_master" },
    metagenomica: { title: "7. Metagenômica", ach: "metagenomica_master" },
    evolucaoGenomas: { title: "8. Evolução de Genomas", ach: "evolucao_master" },
    genomicaComparativa: { title: "9. Genômica Comparativa", ach: "comparativa_master" },
    projetoGenomaHumanoEtica: { title: "10. Projeto Genoma Humano e Ética", ach: "etica_master" }
  };
