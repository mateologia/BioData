export const guideData = [
    {
        id: 1,
        title: "1. PCA (Principal Component Analysis)",
        tag: "scRNA-seq / Geral",
        category: "scrna",
        description: "Reduz a dimensionalidade dos dados, mostrando padrões de agrupamento e separação entre amostras. Pontos próximos apresentam características semelhantes, enquanto pontos distantes indicam maior diferença. PC1 e PC2 representam as principais fontes de variação."
    },
    {
        id: 2,
        title: "2. UMAP",
        tag: "scRNA-seq",
        category: "scrna",
        description: "Representa dados multidimensionais em duas dimensões, facilitando a visualização de agrupamentos. Pontos próximos indicam perfis semelhantes, enquanto grupos separados sugerem populações ou padrões distintos. A distância global entre grupos deve ser interpretada com cautela."
    },
    {
        id: 3,
        title: "3. Heatmap (Mapa de calor)",
        tag: "Expressão / Geral",
        category: "scrna",
        description: "Representa a intensidade dos valores por cores. Cores semelhantes indicam padrões de expressão ou abundância semelhantes, enquanto cores contrastantes indicam diferenças. Permite identificar agrupamentos e padrões entre amostras e variáveis."
    },
    {
        id: 4,
        title: "4. Violin Plot",
        tag: "Controle de Qualidade",
        category: "scrna",
        description: "Mostra a distribuição dos valores de uma variável, combinando características de densidade e boxplot. A largura indica onde há maior concentração de observações. Permite comparar distribuição, dispersão e possíveis diferenças entre grupos."
    },
    {
        id: 5,
        title: "5. Feature Plot",
        tag: "scRNA-seq",
        category: "scrna",
        description: "Mostra a distribuição espacial de uma característica ou gene em uma projeção celular, como UMAP. A intensidade da cor representa o nível de expressão. Permite identificar em quais regiões ou grupos celulares determinada característica está mais presente."
    },
    {
        id: 6,
        title: "6. Dot Plot",
        tag: "scRNA-seq",
        category: "scrna",
        description: "Compara a expressão de genes entre diferentes grupos celulares. O tamanho dos pontos representa a proporção de células que expressam o gene, enquanto a cor representa o nível médio de expressão. Permite identificar genes característicos de cada grupo."
    },
    {
        id: 7,
        title: "7. RMSD (Root Mean Square Deviation)",
        tag: "Docking / Estrutural",
        category: "docking",
        description: "Mede a diferença estrutural entre duas conformações de uma molécula, geralmente proteínas. Valores menores indicam maior semelhança estrutural, enquanto valores maiores indicam maior desvio. É utilizado para avaliar estabilidade e mudanças conformacionais."
    },
    {
        id: 8,
        title: "8. Funnel Plot (Gráfico de funil)",
        tag: "Docking / Meta-análise",
        category: "docking",
        description: "Avalia a distribuição dos resultados de estudos em relação à precisão ou tamanho amostral. Uma distribuição aproximadamente simétrica sugere menor evidência de viés de publicação, enquanto assimetrias podem indicar viés ou heterogeneidade entre estudos."
    },
    {
        id: 9,
        title: "9. Box Plot (Diagrama de caixa)",
        tag: "Docking / Geral",
        category: "docking",
        description: "Mostra a mediana, os quartis e a dispersão dos dados. A caixa representa os 50% centrais das observações, enquanto os pontos externos podem indicar valores discrepantes (outliers). Permite comparar rapidamente distribuições entre grupos."
    }
];