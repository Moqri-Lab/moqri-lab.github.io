# Module 3 (S4–S6) speaker script

## S4 · The omics toolkit

### S4-0 (slide 1): The omics toolkit beyond methylation

Imagine you could take one blood sample and learn how fast you’re aging, not just how old you are. That’s the promise behind biomarkers of aging. To get there, we measure different layers of molecules in the blood: DNA methylation, RNA and proteins. For each one, I’ll ask two simple questions: how well does it track age, and how well does it predict health?

### S4-1 (slide 2): Molecular layers used to measure aging

Think of the body as a set of layers. At the top is your DNA, which doesn’t change over your life. Below it are methylation, RNA and proteins. The further down you go, the closer you get to what your body is doing right now. That makes these layers more informative about your current state, but also more sensitive to when and how your blood was drawn. Let’s go through methylation, RNA and proteins one at a time.

### S4-2 (slide 3): Methylome: stable and tracks age, but weak for outcomes

Methylation is a chemical tag on your DNA. It is stable, so it holds up well in stored blood samples, and its link to age has been confirmed again and again, in different people, tissues and species. In fact, a single spot on the DNA, in a gene called ELOVL2, rises almost in a straight line as we age. So one methylation measurement can work as a clock on its own. But there are weaknesses. We often don’t know what a methylation mark actually does, so it’s hard to interpret. And tracking age is not the same as predicting health. Keep that in mind, because it comes back.

### S4-3 (slide 4): Transcriptome: easy to interpret, but less stable

RNA tells us which genes are switched on, so it’s easy to interpret: we know what most genes do. In our work, we looked at thousands of samples across many tissues in mice, monkeys and humans. Because these species live very different lengths of time, we measure age relative to lifespan. Unlike methylation, no single gene tracks age well. You need to combine many genes, and then the result tracks age across tissues and even across species. The weaknesses: RNA breaks down in stored samples, and it isn’t yet measured in a standard way. So for now, RNA clocks are research tools. And that brings us back to the question of age versus health.

### S4-4 (slide 5): The best marker of age is not the best marker of health

The best marker of age is not necessarily the best marker of health. Take two genes. ELOVL2 is the best single marker of age we know, yet people whose ELOVL2 looks older than expected don’t die any sooner. Another gene, SATB1, is the opposite: it’s a weak marker of age, but people whose SATB1 looks older than expected do die sooner. Proteins, as it turns out, sit on the health side.

### S4-5 (slide 6): Proteome: predicts outcomes, but less standardized

Proteins are the working machinery of the body, so they are easy to interpret. Of the three layers, they are also the strongest predictors of health outcomes. Part of the reason is that they are accessible: proteins made in your brain or liver show up in an ordinary blood draw. So we can build a protein clock for each organ, and each one predicts disease in that organ. The weaknesses: proteins are more complex, because the same protein can be changed after it’s made, and they aren’t measured in a standard way yet. Different lab platforms don’t agree well, so a protein clock only works on the platform it was built on.

## S5 · Predictive scores

### S5-0 (slide 7): Predictive scores built from molecular data

So far we’ve talked about what we can measure. Now the question is how we turn all those measurements into a single number you can act on. Two tools do this: genetic risk scores, built from your DNA, and aging clocks, built from your blood.

### S5-1 (slide 8): Clocks and polygenic scores are built the same way

A polygenic risk score and a protein clock are built in the same way. You take many small signals, many DNA variants or many proteins, give each one a weight, and add them up into one number. The big difference is that your genetic score is fixed for life, while your protein age can change, and you can measure it again.

### S5-2 (slide 9): How a polygenic score and an omics clock are built

Let’s look at how each one is made. A polygenic score is about your risk of one disease. Researchers study that disease in a very large number of people and learn how much each DNA variant matters. Then, for you, they add up your variants with those weights, and you get your risk compared with other people. Since your DNA doesn’t change, that risk is fixed for life. An aging clock starts with blood samples from thousands of people, and a choice: train it to predict age, or to predict an aging outcome such as death or disease. For you, it adds up your levels and gives a biological age. The gap between that and your actual age is what matters, and it can change. And that choice, age or outcome, turns out to matter a lot.

### S5-3 (slide 10): Age accuracy and mortality prediction are different things

Remember that ELOVL2 tracks age but not survival. The same is true for whole clocks. When we compared many clocks in the same large group of people, how well a clock guessed age had almost nothing to do with how well it predicted death. The first clocks, trained to guess age, predict death the least. Newer clocks, trained on health outcomes and death, predict it the best. So clocks trained on mortality are better at predicting death and the diseases of aging. If you’re choosing a clock, choose it for the outcome you care about, not for how well it guesses age.

### S5-4 (slide 11): Omics plus clinical data improves survival prediction

Predictions also get better when you combine information. Your age alone already says a lot about your chance of dying in the next ten years. A mortality clock does better, and combining blood measurements with information from your medical record does best. Each layer adds something, and the real question is how much. And if you care about one specific disease, a model built for that disease will beat a general aging clock.

### S5-5 (slide 12): Proteins improve Alzheimer’s prediction

Let me give you an example from our own work on Alzheimer’s disease. Your age alone predicts fairly well whether you’ll develop Alzheimer’s in the next 15 years. Adding sex and genes helps a little; adding blood proteins helps more. With support from Cure Alzheimer’s Fund, we’re now working toward a blood test that combines these proteins with genetics. Whether that kind of gain should change medical care is the question we’ll turn to next.

## S6 · Is any of it ready?

### S6-0 (slide 13): Is any of it ready?

Which brings us to the question every patient and doctor will ask: is any of this ready to use? How do you decide whether a biomarker of aging or a risk score should change what a doctor does?

### S6-1 (slide 14): A readiness checklist: stop at the first no

There’s no agreed checklist yet for biomarkers of aging, so I adapted the ones used for heart-disease risk markers and genetic tests. Go through it in order, and move on only when the answer is yes. Zero: what decision would this test change, and for whom? One: is the measurement reliable? Two: does it predict real health outcomes in people like the patient? Three: does it add anything beyond age, sex and standard risk factors? Four: can you make sense of one person’s result? Five: does acting on it actually improve health? And six: does it work equally well for everyone? Let’s start with step zero, intended use.

### S6-2 (slide 15): Step 0: FDA qualification starts with intended use

The FDA approves a biomarker for one intended use: what it measures, in whom, and which decision it informs. Some biomarkers forecast outcomes, and for aging we can split them by what they predict: death, disease, or decline in function. Others show that a treatment changed something, and the strongest of these can stand in for a health outcome in a clinical trial. No biomarker of aging has been approved this way yet. That’s why the very first step is being clear about intended use.

### S6-3 (slide 16): Steps 1–2: validity needs replication across many groups

The next two steps ask: is the measurement reliable, and does it predict real health outcomes in people like the patient? Both need the same results repeated in many different groups of people. This is where most biomarkers of aging fall short: most have been built and tested in a single group. What we need is many biomarkers compared across many groups on the same outcomes. One way to get there is open competition.

### S6-4 (slide 17): Open competition: new models beat published clocks

We ran an open competition where teams from around the world built models on the same blood samples, and everyone was scored on the same hidden data. When the task was predicting death, the winning model, built from blood proteins, beat the published clocks, including the outcome-trained clocks I mentioned earlier. The field moves fast when everyone is tested the same way. So where do today’s tests stand?

### S6-5 (slide 18): Where two current tests stand on the checklist

Let’s apply the checklist to two examples. Polygenic scores have gone furthest. Their use is defined, the measurement is very reliable, and they predict disease, though less well in people of non-European ancestry. Whether they add enough to standard risk tools, how to explain one person’s result, and whether acting on it improves health are still being worked out. And there is real progress: doctors at Mass General Brigham can now order a genetic test that reports inherited risk for eight conditions, including heart disease and type 2 diabetes. For aging clocks, the intended use is now clear: a stand-in endpoint, so that trials of treatments don’t have to wait decades for disease or death. Work on reliability, on predicting real outcomes and on what clocks add beyond age is now in progress, backed by a large federal research program and a major prize competition that tests healthy-aging treatments on shared biomarkers. To sum up: until a test clears these steps for people like the patient, treat it as a research tool, and don’t change care because of it.
