# Handoff: Module 3 slides (S4–S6), Longevity Medicine course

## What this is
- **Course:** Harvard T.H. Chan School of Public Health, "Longevity Medicine: From Science to Clinical Practice", Module 3.
- **Presenter:** Mahdi Moqri, PhD (Brigham and Women's Hospital / Harvard Medical School). He presents segments S4, S5 and S6.
- **Deck:** a Claude Slides artifact, 18 slides, 16:9. Link: https://claude.ai/artifact/1jEKV55NMx71mEGbYF6zZs. Anyone with the link can view it.
- **Audience:** general. The speaker notes are a spoken script and the slides are background.

- **Source files:** the deck's slide files, in their original format, are in the `Module3_S4-S6_slides/` folder next to this file.

## What I'd like you to check
1. **Story:** does the script work as one story for a general audience? The thread is "one blood sample → how fast you're aging → is any of it ready to use?"
2. **Accuracy:** check every claim and number on the slides against the sources. The list of unverified items is below.
3. **Slides and script:** are they consistent with each other?
4. **Clarity:** do any slides have too much text or jargon for non-specialists?
5. **Mixed signals:** is anything confusing or contradictory? Two examples are the S5 subtitle and the overlap between S8 and S9.

## Rules the deck follows (please keep them)
- **Simple:** little text, about 5 content slides per segment, and figures rather than bullets.
- **Large type:** about 28–30 px minimum on a 1920×1080 canvas.
- **Message titles:** each title states the take-home message.
- **Redrawn figures:** all figures are redrawn, and their source lines say "Redrawn from …". "Moqri" is in bold in every source line that includes him.
- **No outside references:** no references to other modules' numbering or to other faculty.
- **Personal projects:** do not mention the AFAR FAST project.
- **Script voice:** the notes talk directly to the viewer and never point at the slide. Avoid "here", "this slide", "the chart" and "next slide". They also leave out journal names and technical details: no AUC values, platform names, sample sizes or program dollar amounts.
- **Slide 18:** don't say "stop". The checklist says to "move on only when the answer is yes".
- **Colors:**
  - ink #1B2033
  - crimson #A51C30
  - green #1E5E3A (strengths / pass)
  - amber #C9861A (partly)
  - light amber with a dashed outline (in progress)
  - sand #EFEBE4 (not yet)

## Open items
- **"4 species" (slide 4):** the caption says "4 species". The script now names only mice, monkeys and humans, because the presenter asked to drop rats. Either change the caption to "mice to humans" or keep it as it is.
- **S5 subtitle (slide 7):** it reads "…how they are built and where they fail". The segment now ends with a positive Alzheimer's example, so "what they predict" might fit better.
- **Slides 8 and 9 overlap:** both explain how scores are built. One could be cut.
- **Not yet verified:**
  - the gene count for the transcriptome clock (the slide says "Many genes");
  - "152 teams from 28 countries" for the Biomarkers of Aging Challenge (removed from the script, but it may still appear on slide 17);
  - the Biolearn hazard ratios on slide 10.
- **Verified:**
  - MGB polygenic test: launched Sept 2025, 8 conditions.
  - ARPA-H PROSPR: up to $144M, 2026.
  - XPRIZE Healthspan: $101M, through 2030.
  - OMICmAge: Nat Aging 2026, AUCs 0.756 / 0.82 / 0.874 / 0.889.
  - Transcriptome dataset: 11,000+ samples, 25+ tissues, 4 species.
  - Proteomics platforms: Olink vs SomaScan median correlation 0.33.

## Segment flow
- **S4, the omics toolkit (slides 1–6):**
  - the layers;
  - methylation (stable, tracks age, weak for outcomes);
  - RNA (easy to interpret, less stable);
  - ELOVL2 vs SATB1: the best age marker is not the best health marker;
  - proteins (predict outcomes, less standardized).
- **S5, scores (slides 7–12):**
  - polygenic scores and clocks are built the same way;
  - how each is built;
  - clocks trained on mortality predict death better;
  - combining layers improves survival prediction;
  - a disease-specific example: Alzheimer's.
- **S6, is it ready? (slides 13–18):**
  - the 7-step readiness checklist;
  - step 0, FDA intended use;
  - steps 1–2, validity needs replication;
  - open competition;
  - where polygenic scores and aging clocks stand on the checklist.

## Slide by slide (on-screen text, figure description, script)
### Slide 1 (s4-title)
On screen: LONGEVITY MEDICINE · MODULE 3 · S4 | The omics toolkit beyond methylation | Methylation, RNA and proteins: what each measures and what it adds | Mahdi Moqri, PhD | Brigham and Women’s Hospital · Harvard Medical School
Script: Imagine you could take one blood sample and learn how fast you’re aging, not just how old you are. That’s the promise behind biomarkers of aging. To get there, we measure different layers of molecules in the blood: DNA methylation, RNA and proteins. For each one, I’ll ask two simple questions: how well does it track age, and how well does it predict health?

### Slide 2 (s4-1)
On screen: Molecular layers used to measure aging | Genome | DNA variants | Methylome | Methyl marks on DNA | Transcriptome | RNA: which genes are on | Proteome | Plasma proteins | Metabolome | Lipids, amino acids, sugars | This segment | Stable | Changes | quickly
Figure: Five molecular layers from genome to metabolome, shaded from stable to fast-changing; methylome, transcriptome and proteome are covered in this segment
Script: Think of the body as a set of layers. At the top is your DNA, which doesn’t change over your life. Below it are methylation, RNA and proteins. The further down you go, the closer you get to what your body is doing right now. That makes these layers more informative about your current state, but also more sensitive to when and how your blood was drawn. Let’s go through methylation, RNA and proteins one at a time.

### Slide 3 (s4-elovl2)
On screen: Methylome: stable and tracks age, but weak for outcomes | Association with age | 20 | 50 | 80 | Age (years) | Methylation | One DNA site (ELOVL2). 421 blood samples, ages 14 to 94 | A single methylation site can work as a clock | Strengths | + Stable, even in banked samples | + Very strong association with age | + Replicated across tissues and species | Weaknesses | – Hard to interpret | – Weak predictor of aging outcomes | Redrawn from Johansson et al., PLoS ONE 2013; Moqri et al., “What makes biological age epigenetic clocks tick,” Nat Aging 2025
Figure: Methylation at one ELOVL2 site against age
Script: Methylation is a chemical tag on your DNA. It is stable, so it holds up well in stored blood samples, and its link to age has been confirmed again and again, in different people, tissues and species. In fact, a single spot on the DNA, in a gene called ELOVL2, rises almost in a straight line as we age. So one methylation measurement can work as a clock on its own. But there are weaknesses. We often don’t know what a methylation mark actually does, so it’s hard to interpret. And tracking age is not the same as predicting health. Keep that in mind, because it comes back.

### Slide 4 (s4-rna)
On screen: Transcriptome: easy to interpret, but less stable | Association with age | Young | Mid-life | Old | Age, relative to lifespan | Transcriptomic age | Many genes. 11,000+ samples, 25+ tissues, 4 species | Only combining many genes works as a clock | Strengths | + Strong association with age | + Easy to interpret | + Works across tissues and species | Weaknesses | – Less stable | – Less standardized | Redrawn from Tyshkovskiy … Moqri , Gladyshev, Nature 2026
Figure: Multi-species transcriptomic clock: predicted against actual relative age across mouse, rat, macaque and human samples
Script: RNA tells us which genes are switched on, so it’s easy to interpret: we know what most genes do. In our work, we looked at thousands of samples across many tissues in mice, monkeys and humans. Because these species live very different lengths of time, we measure age relative to lifespan. Unlike methylation, no single gene tracks age well. You need to combine many genes, and then the result tracks age across tissues and even across species. The weaknesses: RNA breaks down in stored samples, and it isn’t yet measured in a standard way. So for now, RNA clocks are research tools. And that brings us back to the question of age versus health.

### Slide 5 (s4-2)
On screen: The best marker of age is not the best marker of health | As expected for age | Higher than expected for age | ELOVL2 | Age: strong predictor | Survival: weak predictor | Years of follow-up → | Survival | SATB1 | Age: weak predictor | Survival: strong predictor | Years of follow-up → | Survival | Redrawn from Moqri et al., Nat Commun 2026
Figure: Two simplified survival plots. ELOVL2: strong predictor of age, weak predictor of survival; survival is the same whether methylation is as expected or higher than expected for age. SATB1: weak predictor of age, strong predictor of survival; survival is lower when methylation is higher than expected.
Script: The best marker of age is not necessarily the best marker of health. Take two genes. ELOVL2 is the best single marker of age we know, yet people whose ELOVL2 looks older than expected don’t die any sooner. Another gene, SATB1, is the opposite: it’s a weak marker of age, but people whose SATB1 looks older than expected do die sooner. Proteins, as it turns out, sit on the health side.

### Slide 6 (s4-3)
On screen: Proteome: predicts outcomes, but less standardized | Association with age | 40 | 55 | 70 | Age (years) | Proteomic age | Many proteins. 10,603 people, UK Biobank | Organ-specific protein clocks predict disease in that organ | Strengths | + Strong association with age | + Easy to interpret | + Strong predictor of outcomes | + Accessible: brain proteins in blood | Weaknesses | – More complex (protein modifications) | – Less standardized | Redrawn from Goeminne … Ying, Moqri , Gladyshev, Cell Metabolism 2025; Eldjarn et al., Nature 2023
Figure: Proteomic age against chronological age in the UK Biobank test set
Script: Proteins are the working machinery of the body, so they are easy to interpret. Of the three layers, they are also the strongest predictors of health outcomes. Part of the reason is that they are accessible: proteins made in your brain or liver show up in an ordinary blood draw. So we can build a protein clock for each organ, and each one predicts disease in that organ. The weaknesses: proteins are more complex, because the same protein can be changed after it’s made, and they aren’t measured in a standard way yet. Different lab platforms don’t agree well, so a protein clock only works on the platform it was built on.

### Slide 7 (s5-title)
On screen: LONGEVITY MEDICINE · MODULE 3 · S5 | Predictive scores built from molecular data | Aging clocks and polygenic risk scores: how they are built and where they fail | Mahdi Moqri, PhD | Brigham and Women’s Hospital · Harvard Medical School
Script: So far we’ve talked about what we can measure. Now the question is how we turn all those measurements into a single number you can act on. Two tools do this: genetic risk scores, built from your DNA, and aging clocks, built from your blood.

### Slide 8 (s5-1)
On screen: Clocks and polygenic scores are built the same way | Many proteins | from blood | Many variants | from DNA | Weight and sum | weights from a cohort | Weight and sum | weights from a GWAS | Proteomic age | can change | Polygenic score | fixed for life
Figure: Two pipelines: many variants from DNA, weighted and summed, give a polygenic score; many proteins from blood, weighted and summed, give a proteomic age
Script: A polygenic risk score and a protein clock are built in the same way. You take many small signals, many DNA variants or many proteins, give each one a weight, and add them up into one number. The big difference is that your genetic score is fixed for life, while your protein age can change, and you can measure it again.

### Slide 9 (s5-4)
On screen: How a polygenic score and an omics clock are built | Polygenic | score | 1 Study | genome-wide study | of one disease | 2 Weights | effect of each | DNA variant | 3 Add up | Σ | your variants | × weights | 4 Disease risk | your percentile, | fixed for life | Omics | clock | 1 Study | trained on age or | an aging outcome | 2 Weights | model picks and | weights key proteins | 3 Add up | Σ | your levels | × weights | 4 Biological age | vs actual age; | can change
Figure: How the two are built. Polygenic score: a genome-wide study of one disease gives a weight for each DNA variant; your variants times the weights are added up; the result is your disease-risk percentile, fixed for life. Omics clock: trained on age or an aging outcome in thousands of people with blood samples; a model picks and weights key proteins; your levels times the weights are added up; the result is a biological age compared with actual age, which can change.
Script: Let’s look at how each one is made. A polygenic score is about your risk of one disease. Researchers study that disease in a very large number of people and learn how much each DNA variant matters. Then, for you, they add up your variants with those weights, and you get your risk compared with other people. Since your DNA doesn’t change, that risk is fixed for life. An aging clock starts with blood samples from thousands of people, and a choice: train it to predict age, or to predict an aging outcome such as death or disease. For you, it adds up your levels and gives a biological age. The gap between that and your actual age is what matters, and it can change. And that choice, age or outcome, turns out to matter a lot.

### Slide 10 (s5-3)
On screen: Age accuracy and mortality prediction are different things | Hazard ratio (HR) for death | Horvath · trained on age | 1.50 | Hannum · trained on age | 1.78 | PhenoAge · trained on health | 2.16 | GrimAge2 · trained on death | 2.57 | Per standard deviation of each clock, adjusted for age. HR 1 = no added risk | Mortality clocks are better at predicting diseases of aging | Ying … Moqri , Gladyshev, Nature Aging 2025 (Biolearn)
Script: Remember that ELOVL2 tracks age but not survival. The same is true for whole clocks. When we compared many clocks in the same large group of people, how well a clock guessed age had almost nothing to do with how well it predicted death. The first clocks, trained to guess age, predict death the least. Newer clocks, trained on health outcomes and death, predict it the best. So clocks trained on mortality are better at predicting death and the diseases of aging. If you’re choosing a clock, choose it for the outcome you care about, not for how well it guesses age.

### Slide 11 (s4-5)
On screen: Omics plus clinical data improves survival prediction | 0 | 0 | 0.25 | 0.25 | 0.5 | 0.5 | 0.75 | 0.75 | 1 | 1 | False positive rate | True positive rate | Death within 10 years (AUC) | Age only | 0.76 | GrimAge | 0.82 | OMICmAge | 0.87 | EMRAge | 0.89 | Redrawn from reported AUCs, Chen … Moqri … Lasky-Su, Nat Aging 2026 (OMICmAge)
Figure: ROC curves for death within 10 years: age only AUC 0.76, GrimAge 0.82, OMICmAge 0.87, EMRAge 0.89
Script: Predictions also get better when you combine information. Your age alone already says a lot about your chance of dying in the next ten years. A mortality clock does better, and combining blood measurements with information from your medical record does best. Each layer adds something, and the real question is how much. And if you care about one specific disease, a model built for that disease will beat a general aging clock.

### Slide 12 (s6-3)
On screen: Proteins improve Alzheimer’s prediction | 0 | 0 | 0.25 | 0.25 | 0.5 | 0.5 | 0.75 | 0.75 | 1 | 1 | False positive rate | True positive rate | Alzheimer’s within 15 years (AUC) | Age only | 0.82 | + sex + genes | 0.86 | + proteins | 0.90 | Moqri et al., in preparation (UK Biobank). Funded by Cure Alzheimer’s Fund
Figure: ROC curves for Alzheimer’s disease within 15 years: age only AUC 0.82, adding sex and genes 0.86, adding plasma proteins 0.90
Script: Let me give you an example from our own work on Alzheimer’s disease. Your age alone predicts fairly well whether you’ll develop Alzheimer’s in the next 15 years. Adding sex and genes helps a little; adding blood proteins helps more. With support from Cure Alzheimer’s Fund, we’re now working toward a blood test that combines these proteins with genetics. Whether that kind of gain should change medical care is the question we’ll turn to next.

### Slide 13 (s6-title)
On screen: LONGEVITY MEDICINE · MODULE 3 · S6 | Is any of it ready? | When should a molecular or genetic result change a care plan? | Mahdi Moqri, PhD | Brigham and Women’s Hospital · Harvard Medical School
Script: Which brings us to the question every patient and doctor will ask: is any of this ready to use? How do you decide whether a biomarker of aging or a risk score should change what a doctor does?

### Slide 14 (s6-1)
On screen: A readiness checklist: stop at the first no | 0 | Intended use | 1 | Analytical | validity | 2 | Clinical | validity | 3 | Incremental | value | 4 | One patient’s | result | 5 | Clinical | utility | 6 | Equity | Adapted from Moqri et al., Nat Med 2024; Hlatky et al., Circulation 2009; CDC ACCE model
Figure: Seven steps in order: 0 intended use, 1 analytical validity, 2 clinical validity, 3 incremental value, 4 one patient’s result, 5 clinical utility, 6 equity
Script: There’s no agreed checklist yet for biomarkers of aging, so I adapted the ones used for heart-disease risk markers and genetic tests. Go through it in order, and move on only when the answer is yes. Zero: what decision would this test change, and for whom? One: is the measurement reliable? Two: does it predict real health outcomes in people like the patient? Three: does it add anything beyond age, sex and standard risk factors? Four: can you make sense of one person’s result? Five: does acting on it actually improve health? And six: does it work equally well for everyone? Let’s start with step zero, intended use.

### Slide 15 (s6-fda)
On screen: Step 0: FDA qualification starts with intended use | Biomarkers of aging | Predictive | prognostic | Response | Discovery | Mortality | longevity | Morbidity | healthspan | Age-related | decline | Pharmaco- | dynamic | Surrogate | endpoint | FDA-BEST types | Added for aging in our Cell paper | No biomarker of aging has been qualified yet | Redrawn from Moqri et al., Cell 2023; FDA Biomarker Qualification Program
Figure: Types of biomarkers of aging. FDA-BEST types: predictive or prognostic, and response, which includes pharmacodynamic and surrogate endpoint biomarkers. Added for aging: mortality or longevity, morbidity or healthspan, and age-related decline or vitality under predictive, plus discovery biomarkers.
Script: The FDA approves a biomarker for one intended use: what it measures, in whom, and which decision it informs. Some biomarkers forecast outcomes, and for aging we can split them by what they predict: death, disease, or decline in function. Others show that a treatment changed something, and the strongest of these can stand in for a health outcome in a clinical trial. No biomarker of aging has been approved this way yet. That’s why the very first step is being clear about intended use.

### Slide 16 (s6-5)
On screen: Steps 1–2: validity needs replications across many cohorts | Redrawn from Moqri et al., “Validation of biomarkers of aging,” Nat Med 2024
Script: The next two steps ask: is the measurement reliable, and does it predict real health outcomes in people like the patient? Both need the same results repeated in many different groups of people. This is where most biomarkers of aging fall short: most have been built and tested in a single group. What we need is many biomarkers compared across many groups on the same outcomes. One way to get there is open competition.

### Slide 17 (s6-chal)
On screen: Open competition: new models beat published clocks | 0.5 | 0.6 | 0.7 | 0.8 | 0.9 | 0.84 | 0.82 | 0.81 | 0.81 | 0.81 | 0.80 | 0.79 | 0.79 | 0.79 | 0.78 | Winner | GrimAge2 | PhenoAge | GrimAge1 | C index for death | Competition: proteins | Competition: methylation | Published clocks | 152 teams from 28 countries | Redrawn from Ying … Moqri , Gladyshev, Nature Aging 2026 (Biomarkers of Aging Challenge, phase 2)
Figure: C index for predicting death, top 10 models in the Biomarkers of Aging Challenge. The winning proteomic model reached 0.84; GrimAge2 0.81; PhenoAge 0.79.
Script: We ran an open competition where teams from around the world built models on the same blood samples, and everyone was scored on the same hidden data. When the task was predicting death, the winning model, built from blood proteins, beat the published clocks, including the outcome-trained clocks I mentioned earlier. The field moves fast when everyone is tested the same way. So where do today’s tests stand?

### Slide 18 (s6-4)
On screen: Where two current tests stand on the checklist | Coronary polygenic score | 0 | Intended | use | Pass | 1 | Analytical | validity | Pass | 2 | Clinical | validity | Partly | 3 | Incremental | value | In progress | 4 | One patient’s | result | In progress | 5 | Clinical | utility | In progress | 6 | Equity | Progress: since 2025, Mass General Brigham clinicians can order polygenic scores for 8 heart and metabolic conditions | Aging clocks · intended use: surrogate endpoint for interventions | 0 | Intended | use | Pass | 1 | Analytical | validity | In progress | 2 | Clinical | validity | In progress | 3 | Incremental | value | In progress | 4 | One patient’s | result | 5 | Clinical | utility | 6 | Equity | Progress: ARPA-H’s $144M PROSPR program is building FDA-grade aging endpoints | Progress: the $101M XPRIZE Healthspan is testing interventions on shared biomarkers and function | Pass | Partly | In progress | Not yet | Khera et al. 2018; Elliott et al. 2020; Martin et al. 2019; Mass General Brigham and Broad Institute, 2025; ARPA-H PROSPR, 2026; XPRIZE Healthspan
Figure: Checklist status. Coronary polygenic score: intended use and analytical validity pass, clinical validity partly, incremental value, individual results and clinical utility in progress. Aging clocks, intended as surrogate endpoints for interventions: intended use passes, steps 1 to 3 in progress.
Script: Let’s apply the checklist to two examples. Polygenic scores have gone furthest. Their use is defined, the measurement is very reliable, and they predict disease, though less well in people of non-European ancestry. Whether they add enough to standard risk tools, how to explain one person’s result, and whether acting on it improves health are still being worked out. And there is real progress: doctors at Mass General Brigham can now order a genetic test that reports inherited risk for eight conditions, including heart disease and type 2 diabetes. For aging clocks, the intended use is now clear: a stand-in endpoint, so that trials of treatments don’t have to wait decades for disease or death. Work on reliability, on predicting real outcomes and on what clocks add beyond age is now in progress, backed by a large federal research program and a major prize competition that tests healthy-aging treatments on shared biomarkers. To sum up: until a test clears these steps for people like the patient, treat it as a research tool, and don’t change care because of it.

