// ============================================================
//  PUBLICATIONS DATA  —  _data/publications.js
//
//  To add a paper:
//  1. Copy an entry and fill in the fields.
//  2. year: used for sorting (most recent first).
//  3. links: include any of { article, preprint, pubmed, pdf, github }
// ============================================================

const PUBLICATIONS = [
  {
    title: "An open agentic AI co-scientist for clinical and biomedical discovery",
    authors: "Roberts KF, Abrams ZB, Cappelletti L, Moqri M, Heugel N, Caufield JH, et al.",
    venue: "Nature Medicine, 2026",
    year: 2026,
    links: { article: "https://doi.org/10.1038/s41591-026-04808-6" }
  },
  {
    title: "Integration of proteomic aging clocks in a phase 2a clinical trial supports simultaneous geroprotective assessment",
    authors: "Zhavoronkov A, Galkin F, Chen S, Ren F, Aliper A, Durymanov M, … Moqri M, et al.",
    venue: "Nature Biotechnology, 2026",
    year: 2026,
    links: { article: "https://doi.org/10.1038/s41587-026-03286-y" }
  },
  {
    title: "Immune aging biomarkers for clinical trials",
    authors: "Cipriano A, Justice J, Poganik JR, Moqri M, Abudayyeh OO, Gootenberg J, et al.",
    venue: "Nature Medicine, 2026",
    year: 2026,
    links: { article: "https://doi.org/10.1038/s41591-026-04493-5" }
  },
  {
    title: "Blood-based proteomic signature of amyloidosis: identification of novel regulators of amyloid load",
    authors: "Chen Y, Duggan MR, Timsina J, Xu Y, Western D, Gong K, … Moqri M, et al.",
    venue: "Alzheimer’s & Dementia, 2026",
    year: 2026,
    links: { article: "https://doi.org/10.1002/alz.71611" }
  },
  {
    title: "An open competition for biomarkers of aging",
    authors: "Ying K, Paulson S, Reinhard J, Träuble J, Jokiel S, Lermer R, … Moqri M, et al.",
    venue: "Nature Aging, 2026",
    year: 2026,
    links: { article: "https://doi.org/10.1038/s43587-026-01139-6" }
  },
  {
    title: "Meta-analysis of DNA methylation aging signatures in 17 human tissues",
    authors: "Jacques M, Seale K, Voisin S, Lysenko A, Grolaux R, Jones-Freeman B, Poganik JR, Moqri M, et al.",
    venue: "Nature Aging, 2026",
    year: 2026,
    links: { article: "https://www.nature.com/articles/s43587-026-01164-5" }
  },
  {
    title: "Universal transcriptomic hallmarks of mammalian ageing and mortality",
    authors: "Tyshkovskiy A, Kholdina D, Davitadze M, Moliere A, Tongu Y, Eames A, Moqri M, et al.",
    venue: "Nature, 2026",
    year: 2026,
    links: { article: "https://www.nature.com/articles/s41586-026-10542-3" }
  },
  {
    title: "OMICmAge quantifies biological age by integrating multi-omics with electronic medical records",
    authors: "Chen Q, Dwaraka VB, Carreras-Gallo N, Armstrong JF, Sehgal R, Moqri M, et al.",
    venue: "Nature Aging, 2026",
    year: 2026,
    links: { article: "https://www.nature.com/articles/s43587-026-01073-7" }
  },
  {
    title: "Integrative epigenetics and transcriptomics identify aging genes in human blood",
    authors: "Moqri M, Ying K, Poganik JR, Herzog C, Chen Q, Emamifar M, et al.",
    venue: "Nature Communications, 2026",
    year: 2026,
    links: { article: "https://www.nature.com/articles/s41467-025-67369-1" }
  },
  {
    title: "APOE-stratified proteomic and metabolomic analysis reveals mitochondrial dysfunction, inflammation and lipid dysregulation in Alzheimer’s disease",
    authors: "Li F, Chen Y, Western D, Ali M, Liu M, Gong K, … Moqri M, et al.",
    venue: "Advanced Science, 2026",
    year: 2026,
    links: { article: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/advs.202513872" }
  },
  {
    title: "The right person, the right treatment, at the right time in Alzheimer’s disease: insights from the 2025 Brain Aging Symposium",
    authors: "De Magalhaes CG, Moldakozhayev A, Lopez MV, Bowman GL, Chhatwal JP, Moqri M, et al.",
    venue: "Aging Cell, 2026",
    year: 2026,
    links: { article: "https://onlinelibrary.wiley.com/doi/10.1111/acel.70351" }
  },
  {
    title: "Measuring cell type resolved aging through long-read sequencing",
    authors: "Wu Y, Stevens H, Eames A, Moqri M, Gladyshev VN",
    venue: "bioRxiv, 2026",
    year: 2026,
    links: { preprint: "https://doi.org/10.64898/2026.11.22.768438" }
  },
  {
    title: "Systemic control and inter-organ communication of ovarian aging",
    authors: "Iqbal S, Tyshkovskiy A, Zhang B, Zhang S, Molière A, Ying K, … Moqri M, et al.",
    venue: "bioRxiv, 2026",
    year: 2026,
    links: { preprint: "https://doi.org/10.64898/2026.10.11.758357" }
  },
  {
    title: "A world model simulates the latent dynamics of human health",
    authors: "Wang Z, Zhang O, Wang J, Jiang Y, Ma ZC, Guo M, … Moqri M, et al.",
    venue: "medRxiv, 2026",
    year: 2026,
    links: { preprint: "https://doi.org/10.64898/2026.09.19.26363460" }
  },
  {
    title: "Recommendations for biomarker data collection in clinical trials by longevity biotechnology companies",
    authors: "Herzog CMS, Poganik JR, Boekstein N, Fortney K, Peyer JG, Mellon J, Moqri M, et al.",
    venue: "npj Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s41514-025-00313-1" }
  },
  {
    title: "An unbiased comparison of 14 epigenetic clocks in relation to 174 incident disease outcomes",
    authors: "Mavrommatis C, Belsky DW, Ying K, Moqri M, Campbell A, Richmond A, et al.",
    venue: "Nature Communications, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s41467-025-66106-y" }
  },
  {
    title: "Epigenetic age predictors for non-invasive assessment of human skin",
    authors: "Menendez Vazquez A, Katsanos D, Vasile M, Graham A, Dyster V, Moqri M, et al.",
    venue: "npj Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s41514-025-00314-0" }
  },
  {
    title: "A unified framework for systematic curation and evaluation of aging biomarkers",
    authors: "Ying K, Paulson S, Eames A, Tyshkovskiy A, Li S, Eynon N, Jacques M, Moqri M, et al.",
    venue: "Nature Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s43587-025-00987-y" }
  },
  {
    title: "Profiling epigenetic aging at cell-type resolution through long-read sequencing",
    authors: "Eames A, Moqri M, Poganik JR, Gladyshev VN",
    venue: "Aging Cell, 2025",
    year: 2025,
    links: { article: "https://onlinelibrary.wiley.com/doi/full/10.1111/acel.70084" }
  },
  {
    title: "Biomarkers of Aging-NIA Joint Symposium 2024: new insights into aging biomarkers",
    authors: "Herzog C, Poganik JR, Barzilai N, Basisty N, Beerman I, Belsky DW, Moqri M, et al.",
    venue: "Aging Cell, 2025",
    year: 2025,
    links: { article: "https://onlinelibrary.wiley.com/doi/10.1111/acel.70124" }
  },
  {
    title: "Digital biomarkers of ageing for monitoring physiological systems in community-dwelling adults",
    authors: "Lu JK, Wang W, Mahadzir MDA, Poganik JR, Moqri M, Herzog C, Verdin E, et al.",
    venue: "The Lancet Healthy Longevity, 2025",
    year: 2025,
    links: { pubmed: "https://pubmed.ncbi.nlm.nih.gov/40517785/" }
  },
  {
    title: "Invigorating discovery and clinical translation of aging biomarkers",
    authors: "Jacques E, Herzog C, Ying K, Tomusiak A, Kasamoto J, Sehgal R, Moqri M, et al.",
    venue: "Nature Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s43587-025-00838-w" }
  },
  {
    title: "What makes biological age epigenetic clocks tick",
    authors: "Moqri M, Poganik JR, Horvath S, Gladyshev VN",
    venue: "Nature Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s43587-025-00833-1" }
  },
  {
    title: "Plasma protein-based organ-specific aging and mortality models unveil diseases as accelerated aging of organismal systems",
    authors: "Goeminne LJE, Vladimirova A, Eames A, Tyshkovskiy A, Argentieri MA, Moqri M, et al.",
    venue: "Cell Metabolism, 2025",
    year: 2025,
    links: { pubmed: "https://pubmed.ncbi.nlm.nih.gov/39488213/" }
  },
  {
    title: "Balancing the promise and risks of geroscience interventions",
    authors: "Cohen AA, Beard JR, Ferrucci L, Fulop T, Gladyshev VN, Moqri M, et al.",
    venue: "Nature Aging, 2025",
    year: 2025,
    links: { article: "https://www.nature.com/articles/s43587-024-00788-9" }
  },
  {
    title: "Disagreement on foundational principles of biological aging",
    authors: "Gladyshev VN, Anderson B, Barlit H, Barre B, Beck S, Behrouz B, Moqri M, et al.",
    venue: "PNAS Nexus, 2024",
    year: 2024,
    links: { pubmed: "https://pubmed.ncbi.nlm.nih.gov/39660064/" }
  },
  {
    title: "MethylGPT: a foundation model for the DNA methylome",
    authors: "Ying K, Song J, Cui H, Zhang Y, Li S, Chen X, Liu H, Eames A, Moqri M, et al.",
    venue: "bioRxiv, 2024",
    year: 2024,
    links: { preprint: "https://www.biorxiv.org/content/10.1101/2024.10.30.621013v2" }
  },
  {
    title: "High-dimensional ageome representations of biological aging across functional modules",
    authors: "Ying K, Tyshkovskiy A, Chen Q, Latorre-Crespo E, Zhang B, Liu H, … Moqri M, et al.",
    venue: "bioRxiv, 2024",
    year: 2024,
    links: { preprint: "https://doi.org/10.1101/2024.09.17.613599" }
  },
  {
    title: "Depletion of loss-of-function germline mutations in centenarians reveals longevity genes",
    authors: "Ying K, Castro JP, Shindyapina AV, Tyshkovskiy A, Moqri M, et al.",
    venue: "Nature Communications, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s41467-024-52967-2" }
  },
  {
    title: "Challenges and recommendations for the translation of biomarkers of aging",
    authors: "Biomarkers of Aging Consortium, Herzog CMS, Goeminne LJE, Moqri M, et al.",
    venue: "Nature Aging, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s43587-024-00683-3" }
  },
  {
    title: "Transcriptional and epigenetic characterization of a new in vitro platform to model the formation of human pharyngeal endoderm",
    authors: "Cipriano A, Colantoni A, Calicchio A, Fiorentino J, Gomes D, Moqri M, et al.",
    venue: "Genome Biology, 2024",
    year: 2024,
    links: { article: "https://link.springer.com/article/10.1186/s13059-024-03354-z" }
  },
  {
    title: "PRC2-AgeIndex as a universal biomarker of aging and rejuvenation",
    authors: "Moqri M, Cipriano A, Simpson DJ, Rasouli S, Murty T, de Jong TA, et al.",
    venue: "Nature Communications, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s41467-024-50098-2" }
  },
  {
    title: "Nature of epigenetic aging from a single-cell perspective",
    authors: "Tarkhov AE, Lindstrom-Vautrin T, Zhang S, Ying K, Moqri M, Zhang B, et al.",
    venue: "Nature Aging, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s43587-024-00616-0" }
  },
  {
    title: "Validation of biomarkers of aging",
    authors: "Moqri M, Herzog C, Poganik JR, Ying K, Justice JN, Belsky DW, et al.",
    venue: "Nature Medicine, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s41591-023-02784-9" }
  },
  {
    title: "Causality-enriched epigenetic age uncouples damage and adaptation",
    authors: "Ying K, Liu H, Tarkhov AE, Sadler MC, Lu AT, Moqri M, Horvath S, et al.",
    venue: "Nature Aging, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s43587-023-00557-0" }
  },
  {
    title: "Mechanisms, pathways and strategies for rejuvenation through epigenetic reprogramming",
    authors: "Cipriano A, Moqri M, Maybury-Lewis SY, Rogers-Hammond R, et al.",
    venue: "Nature Aging, 2024",
    year: 2024,
    links: { article: "https://www.nature.com/articles/s43587-023-00539-2" }
  },
  {
    title: "Biomarkers of aging for the identification and evaluation of longevity interventions",
    authors: "Moqri M, Herzog C, Poganik JR, Justice J, Belsky DW, Higgins-Chen A, et al.",
    venue: "Cell, 2023",
    year: 2023,
    links: { article: "https://www.cell.com/cell/fulltext/S0092-8674(23)00857-7" }
  },
  {
    title: "Dynamic lipidome alterations associated with human health, disease and ageing",
    authors: "Hornburg D, Wu S, Moqri M, Zhou X, Contrepois K, Bararpour N, et al.",
    venue: "Nature Metabolism, 2023",
    year: 2023,
    links: { article: "https://www.nature.com/articles/s42255-023-00880-1" }
  },
  {
    title: "Organ-specific aging and the risk of chronic diseases",
    authors: "Moqri M, Snyder M",
    venue: "Nature Medicine, 2023",
    year: 2023,
    links: { article: "https://www.nature.com/articles/s41591-023-02338-z" }
  },
  {
    title: "Autonomous AI agents discover aging interventions from millions of molecular profiles",
    authors: "Ying K, Tyshkovskiy A, Moldakozhayev A, Wang H, De Magalhães CG, Iqbal S, … Moqri M, et al.",
    venue: "bioRxiv, 2023 (updated 2025)",
    year: 2023,
    links: { preprint: "https://doi.org/10.1101/2023.02.28.530532" }
  },
  {
    title: "Epigenetic profiling and incidence of disrupted development point to gastrulation as aging ground zero in Xenopus laevis",
    authors: "Zhang B, Tarkhov AE, Ratzan W, Ying K, Moqri M, Poganik JR, Barre B, et al.",
    venue: "bioRxiv, 2022",
    year: 2022,
    links: { preprint: "https://www.biorxiv.org/content/10.1101/2022.08.02.502559v1" }
  },
  {
    title: "E-CatBoost: an efficient machine learning framework for predicting ICU mortality using the eICU Collaborative Research Database",
    authors: "Safaei N, Safaei B, Seyedekrami S, Talafidaryani M, Masoud A, Wang S, Moqri M, et al.",
    venue: "PLOS ONE, 2022",
    year: 2022,
    links: { article: "https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0262895" }
  }
];
