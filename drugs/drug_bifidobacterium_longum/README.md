<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bifidobacterium longum&quot;}]"></div>

# Bifidobacterium longum

- **generic name:** Bifidobacterium longum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19248](https://go.drugbank.com/drugs/DB19248) · **PubChem:** none
- **groups:** approved, investigational

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bifidobacterium_longum">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 16:33 | 18:54 | 0/0/0 | 0/0/0 | 0/0/0 | 949,433/37,020 | einfracz / qwen3.8-27b | 38 | 31/7 | 38/0 | 0 |

## Coverage

- **PubMed hits:** 519 matched, 210 returned
- **screened:** 36  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mays_2021.pdf` | Mays ZJS et al., A quantitative model for metabolic inte…, Biotechnology progress (2021) | pd | 5 | [10.1002/btpr.3125](https://doi.org/10.1002/btpr.3125) | [33426814](https://www.ncbi.nlm.nih.gov/pubmed/33426814) | metadata signals extractable PD data (PK-PD) |
| `Naghdi_2026.pdf` | Naghdi N et al., Probiotic potential and partial charact…, Microbial pathogenesis (2026) | pd | 4 | [10.1016/j.micpath.2025.108168](https://doi.org/10.1016/j.micpath.2025.108168) | [41224157](https://www.ncbi.nlm.nih.gov/pubmed/41224157) | metadata signals extractable PD data (EC50) |
| `Satia_2021.pdf` | Satia I et al., Limosilactobacillus reuteri DSM-17938 f…, Clinical and experimental a… (2021) | pd | 4 | [10.1111/cea.13976](https://doi.org/10.1111/cea.13976) | [34192396](https://www.ncbi.nlm.nih.gov/pubmed/34192396) | metadata signals extractable PD data (Emax) |
| `Zhang_2025.pdf` | Zhang J et al., Design and Optimization of a Two-Compon…, ACS synthetic biology (2025) | pd | 4 | [10.1021/acssynbio.4c00778](https://doi.org/10.1021/acssynbio.4c00778) | [39788875](https://www.ncbi.nlm.nih.gov/pubmed/39788875) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-11 16:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdhul_2015 | irrelevant | 0 | 0 | The paper describes the bacteriocinogenic potential of Bacillus coagulans, which is unrelated to the pharmacokinetics of Bifidobacterium longum. |
| popPK | Abedi_2024 | irrelevant | 0 | 0 | The study investigates the in-vitro cytotoxic activity of *Lentilactobacillus buchneri* supernatant on cancer cells and does not report pharmacokinetic parameters for *bifidobacterium_longum*. |
| popPK | Ahn_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of probiotic effects on inflammatory markers in an IBD model, not a pharmacokinetic study of bifidobacterium_longum. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of anti-inflammatory dietary supplements in pregnancy and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Barbosa_2026 | irrelevant | 0 | 0 | This is a poultry welfare study evaluating leg health in broilers, containing no pharmacokinetic data for bifidobacterium_longum. |
| popPK | Ben_2022 | irrelevant | 0 | 0 | The study focuses on the protective effects of Kefir (a fermented milk product) against aflatoxin B1 toxicity in Nile tilapia, and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Bergmann_2021 | irrelevant | 0 | 0 | The paper is a clinical study on the efficacy of a probiotic supplement (containing Bifidobacterium lactis, not longum) for allergic rhinitis symptoms and does not report any pharmacokinetic parameters. |
| popPK | Bujaldón_2026 | irrelevant | 0 | 0 | The study investigates the microbiome effects of L. reuteri (a different probiotic) on periodontitis and contains no pharmacokinetic data for Bifidobacterium longum. |
| PGx | Cang_2024 | not_relevant | 0 | 0 | The paper reports pharmacological and metabolic effects of a Bacteroides fragilis probiotic strain (SNBF-1), not the pharmacokinetic or pharmacodynamic profile of Bifidobacterium longum, and it does not investigate pharmacogenomic variants affecting these parameters. |
| PGx | Chang_2020 | not_relevant | 0 | 0 | The paper studies probiotics/sulforaphane on H. pylori eradication and does not concern bifidobacterium_longum or its PK/PD parameters. |
| popPK | Chaudhary_2021 | irrelevant | 0 | 0 | The paper describes a database of bioactive peptides from fermented foods and contains no pharmacokinetic data for *Bifidobacterium longum*. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The paper focuses on the transmission dynamics and epidemiology of Escherichia coli in cattle, not the pharmacokinetics of bifidobacterium_longum. |
| popPK | Choi_2019 | irrelevant | 0 | 0 | The paper studies gut microbial diversity (16S rRNA sequencing) in mice and mentions Bacteroides, not bifidobacterium_longum pharmacokinetics. |
| PGx | Dahlhausen_2020 | not_relevant | 0 | 0 | The paper characterizes the genome of a koala symbiont (Lonepinella koalarum) and is unrelated to bifidobacterium_longum or human pharmacogenomics. |
| popPK | Dang_2025 | irrelevant | 0 | 0 | The study focuses on gut microbiome signatures predicting 5-ASA efficacy in ulcerative colitis, not the pharmacokinetics of bifidobacterium_longum. |
| PGx | Daniel_2017 | not_relevant | 0 | 0 | The paper investigates gut microbiome changes in colon cancer models and does not report pharmacokinetic or pharmacodynamic parameters for *Bifidobacterium longum*. |
| popPK | DeVito_2026 | irrelevant | 0 | 0 | The paper focuses on a general model for living biotherapeutics (specifically choline metabolism/TMAU) and does not report PK parameters for bifidobacterium_longum. |
| popPK | De_2026 | irrelevant | 0 | 0 | This is a systematic review of bacteriocin MICs and food safety applications, containing no pharmacokinetic data for bifidobacterium_longum. |
| PGx | Di_2021 | not_relevant | 0 | 0 | The paper describes a probiotic strain's inherent antibiotic resistance mutation (rpoB) and clinical efficacy, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the probiotic organism itself. |
| PGx | Ding_2025 | not_relevant | 0 | 0 | The paper focuses on gut microbial genetic variation (E. coli strains) influencing host reproduction, not the pharmacokinetics or pharmacodynamics of the drug bifidobacterium_longum. |
| PGx | Duan_2026 | not_relevant | 0 | 0 | The paper studies the effect of a probiotic (Heyndrickxia coagulans) on hyperuricemia in rats and does not report a pharmacogenomic effect on the PK or PD of bifidobacterium_longum. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory safety assessment (QPS list update) for microbiological agents and does not contain any pharmacokinetic data or parameters for *Bifidobacterium longum*. |
| popPK | El-Maradny_2025 | irrelevant | 0 | 0 | The paper focuses on the antioxidant and prebiotic properties of mushroom polysaccharides and Lactobacillus strains, with no pharmacokinetic data for Bifidobacterium longum. |
| popPK | Elmetwalli_2024 | irrelevant | 0 | 0 | The paper studies silver nanoparticles derived from Lactobacillus acidophilus in an in vitro cancer model, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | Ferguson_2007 | not_relevant | 0 | 0 | The paper discusses general nutrigenomics and gut health but does not report specific pharmacogenomic effects on PK/PD parameters for Bifidobacterium longum. |
| popPK | Florez_2025 | irrelevant | 0 | 0 | The study investigates Lacticaseibacillus paracasei (a probiotic/postbiotic), not bifidobacterium_longum, and focuses on amino acid absorption rather than the PK of the bacterium itself. |
| PGx | Ford_2025 | not_relevant | 0 | 0 | The paper is a general review of intestinal microbiota and drug metabolism, and it does not report any specific pharmacogenomic effect on a PK or PD parameter for bifidobacterium_longum. |
| popPK | Forssten_2020 | irrelevant | 0 | 0 | The study is an in vitro simulated gastrointestinal passage and fermentation experiment measuring bacterial recovery and metabolites, not a pharmacokinetic study with disposition parameters for the specific strain B. longum. |
| popPK | Freijy_2022 | irrelevant | 0 | 0 | The paper is a randomized controlled trial examining the effects of probiotics on mental health outcomes, and does not report pharmacokinetic parameters for Bifidobacterium longum. |
| PGx | Fu_2025 | not_relevant | 0 | 0 | The paper investigates Akkermansia muciniphila, not Bifidobacterium longum, and reports no pharmacogenomic effects on PK/PD parameters. |
| popPK | Gama-Franceschi_2026 | irrelevant | 0 | 0 | The paper describes bioluminescence imaging technology (PrismaLuc) and does not involve the drug bifidobacterium_longum or report any pharmacokinetic parameters. |
| popPK | Gao_2020 | irrelevant | 0 | 0 | The study evaluates the efficacy of a herbal extract (Ganjiangdazao) in rats and does not report pharmacokinetic parameters for *Bifidobacterium longum* (which is only mentioned in the context of a probiotic group or general microflora). |
| popPK | Garcia-Mauriño_2025 | irrelevant | 0 | 0 | This is an observational microbiome study investigating the association between gut bacteria and respiratory infections, not a pharmacokinetic study reporting quantitative disposition parameters for bifidobacterium_longum. |
| popPK | Gholipour_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating probiotics for sperm parameters and does not report pharmacokinetic parameters for Bifidobacterium longum. |
| popPK | Gianotti_2010 | irrelevant | 0 | 0 | The study is a clinical trial investigating probiotic adherence and immune modulation, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for Bifidobacterium longum. |
| PGx | Goh_2009 | not_relevant | 0 | 0 | The paper concerns a gene replacement system in Lactobacillus acidophilus, not pharmacogenomics or pharmacokinetics of bifidobacterium_longum. |
| popPK | González-Correa_2025 | irrelevant | 0 | 0 | The study focuses on the antihypertensive effects of the probiotic Limosilactobacillus fermentum (not Bifidobacterium longum) and the drug hydrochlorothiazide, with no PK parameters for Bifidobacterium longum reported. |
| popPK | Goryanin_2025 | irrelevant | 0 | 0 | The study focuses on the gut microbiome and metabolome of asthma patients, not the pharmacokinetics of bifidobacterium_longum as a drug. |
| popPK | Grospiron_2026 | irrelevant | 0 | 0 | The study focuses on performance and physiological outcomes of in-ovo probiotics in broiler chickens and does not report any pharmacokinetic parameters for Bifidobacterium longum. |
| popPK | Gu_2023 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of *Lactobacillus paracasei* in mice and does not report pharmacokinetic parameters for *Bifidobacterium longum*. |
| popPK | Gustin_2025 | irrelevant | 0 | 0 | The paper investigates gastrointestinal microbiome signatures and parasite levels in malaria infection, containing no pharmacokinetic or pharmacodynamic data for bifidobacterium_longum as a drug. |
| popPK | Hajifaraji_2018 | irrelevant | 0 | 0 | The study evaluates inflammatory and oxidative stress biomarkers in humans and does not report any pharmacokinetic parameters for Bifidobacterium longum. |
| PGx | Han_2026 | not_relevant | 0 | 0 | The paper describes directed evolution of a probiotic strain in a mouse model, not a pharmacogenomic effect on the PK/PD of a drug in humans. |
| popPK | He_2010 | irrelevant | 0 | 0 | The study evaluates the functional properties (antioxidant/antimicrobial activity) of Codonopsis lanceolata fermented with Bifidobacterium longum, not the pharmacokinetics of Bifidobacterium longum itself. |
| popPK | He_2011 | irrelevant | 0 | 0 | The paper focuses on the effects of probiotic fermentation on the biological and pharmacological activities of Codonopsis lanceolata extracts, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | He_2025 | not_relevant | 0 | 0 | The paper studies the probiotic Limosilactobacillus fermentum M5e and its effects on hyperuricemia; it does not study Bifidobacterium longum as a drug, nor does it report pharmacogenomic effects on PK/PD parameters. |
| popPK | He_2026 | irrelevant | 0 | 0 | The paper is a microbiome study examining the association between ambient particles and gut bacteria, not a pharmacokinetic study of Bifidobacterium longum as a drug. |
| popPK | Hernandez-Leyva_2026 | irrelevant | 0 | 0 | The study focuses on breath volatile organic compounds (VOCs) and microbiome diagnostics, not the pharmacokinetics of bifidobacterium_longum. |
| popPK | Hoen_2015 | irrelevant | 0 | 0 | The study investigates microbial ecology and respiratory outcomes in cystic fibrosis infants, containing no pharmacokinetic data for *Bifidobacterium longum*. |
| PGx | Huang_2020 | not_relevant | 0 | 0 | The paper focuses on genotyping Lactobacillus acidophilus strains for identification, not on human pharmacogenomics or bifidobacterium_longum pharmacokinetics/dynamics. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The paper studies the effects of nanoparticles on Lactobacillus casei, not the pharmacokinetics of bifidobacterium_longum. |
| PGx | Hussain_2024 | not_relevant | 0 | 0 | The paper studies a probiotic strain (Limosilactobacillus reuteri), not a pharmacogenomic effect on the PK/PD of Bifidobacterium longum. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a general review of vaginal formulations and does not report specific pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Indrio_2019 | irrelevant | 0 | 0 | The paper is a narrative review discussing the etiology and treatment of infantile colic with probiotics generally, containing no quantitative pharmacokinetic parameters or specific data for *Bifidobacterium longum*. |
| PGx | Iwańczak_2014 | not_relevant | 0 | 0 | The paper reviews H. pylori infection in pediatrics and does not report pharmacogenomic effects on the PK/PD of bifidobacterium_longum. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on antimicrobial synergy and gut health mechanisms, containing no original quantitative pharmacokinetic parameter data for bifidobacterium_longum. |
| popPK | Jagłowska_2026 | irrelevant | 0 | 0 | The study is a clinical trial of probiotic effects on exercise performance and inflammation, containing no pharmacokinetic parameters (CL, V, ka, etc.) for *Bifidobacterium longum*. |
| popPK | Jana_2026 | irrelevant | 0 | 0 | The paper reports on an antifungal metabolite from Phytobacter sp. and has no relation to bifidobacterium_longum pharmacokinetics. |
| popPK | Jimenez-Trigos_2022 | irrelevant | 0 | 0 | The study focuses on antimicrobial properties of L. salivarius isolated from dogs, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | Jourová_2017 | not_relevant | 0 | 0 | The paper investigates the effect of gut microbiota on host CYP450 expression, not the pharmacokinetics or pharmacodynamics of bifidobacterium_longum. |
| popPK | Kaczmarczyk_2022 | irrelevant | 0 | 0 | The study is a randomized controlled trial investigating the effect of a multi-strain probiotic on gut microbiota and metabolic parameters, not a pharmacokinetic study measuring disposition parameters for Bifidobacterium longum. |
| popPK | Kamugisha_2021 | irrelevant | 0 | 0 | The paper reports anthropometric data (weight and MUAC gain velocities) for children with severe acute malnutrition, not pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Kaur_2019 | irrelevant | 0 | 0 | The study is a dermatological formulation evaluation involving *Lactobacillus rhamnosus*, not *Bifidobacterium longum*, and does not report pharmacokinetic parameters. |
| PGx | Khawlah_2026 | not_relevant | 0 | 0 | The paper is a review on probiotics for hyperuricemia and does not report pharmacogenomic effects on the PK/PD of *Bifidobacterium longum*. |
| PGx | Kibet_2024 | not_relevant | 0 | 0 | The paper analyzes the gut microbiota of wood-boring beetle larvae and does not involve pharmacogenomics or pharmacokinetic/pharmacodynamic parameters for bifidobacterium_longum. |
| PGx | Kocijancic_2016 | not_relevant | 0 | 0 | The study investigates the cancer therapeutic efficacy and tumor targeting ability of the E. coli probiotic Symbioflor-2 in murine models, and does not report pharmacogenomic effects on PK or PD parameters of Bifidobacterium longum. |
| popPK | Koirala_2020 | irrelevant | 0 | 0 | The study focuses on the vaginal microbiota and Lactobacillus probiotics, mentioning Bifidobacterium longum only as a minor taxon in baseline sequencing data without any pharmacokinetic analysis or parameters for B. longum. |
| popPK | Kroker_2025 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic modulation of microglial activity in Parkinson's disease and does not report quantitative pharmacokinetic parameters for bifidobacterium_longum. |
| PGx | Kryuchko_2017 | not_relevant | 0 | 0 | The paper discusses lactase gene polymorphisms and probiotic therapy for gastrointestinal disorders, but does not report pharmacogenomic effects on the PK/PD of bifidobacterium_longum. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | This is a sports medicine study on exercise performance and oxidative stress using a multi-strain probiotic (SLAB51), not a pharmacokinetic study of *Bifidobacterium longum* disposition. |
| popPK | Lehtoranta_2014 | irrelevant | 0 | 0 | The paper is a review of probiotics in respiratory infections and contains no pharmacokinetic data or quantitative disposition parameters for *Bifidobacterium longum*. |
| popPK | Leiva-Castro_2025 | irrelevant | 0 | 0 | The paper is a systematic review of nutraceuticals in rheumatoid arthritis and does not contain original quantitative pharmacokinetic parameters for bifidobacterium_longum. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper studies probiotics in rats and does not report pharmacogenomic effects on the PK/PD of bifidobacterium_longum. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper investigates the immunological effects (Treg induction) of DNA oligodeoxynucleotides derived from *Bifidobacterium longum*, not the pharmacokinetic parameters of the bacterium itself. |
| popPK | Li_2025_2 | irrelevant | 0 | 0 | The study is a clinical trial evaluating metabolic and microbiota changes, containing no pharmacokinetic parameters (CL, V, t1/2) for the probiotic. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on the immunometabolic effects of probiotic extracellular vesicles and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| PGx | Li_2026_2 | not_relevant | 0 | 0 | The paper studies alginate and Pediococcus acidilactici in hyperuricemia, not the pharmacokinetics or pharmacodynamics of Bifidobacterium longum, nor does it report any pharmacogenomic interactions. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper is a review regarding the microbiome and brain metastasis in lung cancer and contains no pharmacokinetic data or parameters for Bifidobacterium longum. |
| popPK | Lin_2025 | irrelevant | 0 | 0 | The paper is a epidemiological study on cheese/yogurt intake and sleep in children, containing no pharmacokinetic data for Bifidobacterium longum. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The study investigates the effect of probiotics on GI symptoms and microbiome composition in humans, containing no pharmacokinetic parameters for Bifidobacterium longum. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper studies the isolation and characterization of a fungal polysaccharide (TSPS-1) and its in vitro effects on Bifidobacterium longum growth; it does not report the pharmacokinetic parameters of B. longum itself. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper discusses the engineering of an enzyme (tagatose 4-epimerase) for sugar production and does not mention bifidobacterium_longum or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a clinical trial investigating exercise performance and gut microbiota changes, not a pharmacokinetic study of bifidobacterium_longum. |
| PGx | Lu_2021 | not_relevant | 0 | 0 | The paper discusses the genomic analysis of Bifidobacterium bifidum as an organism, not the pharmacogenomic effects on a drug or B. longum. |
| popPK | Luo_2026 | irrelevant | 0 | 0 | The study investigates metabolic indices (insulin resistance markers) in schizophrenia patients, not the pharmacokinetic parameters (CL, V, etc.) of Bifidobacterium longum. |
| popPK | Mahendrarajan_2026 | irrelevant | 0 | 0 | The study investigates antimicrobial peptides from Lactobacillus acidophilus against Streptococcus mutans using in vitro and in silico methods; it does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Marashi_2024 | irrelevant | 0 | 0 | This is a systematic review regarding gut microbiota modulation in gastric cancer, not a pharmacokinetic study of *Bifidobacterium longum* as a drug. |
| popPK | Marosvölgyi_2024 | irrelevant | 0 | 0 | The paper investigates fecal fatty acid composition in rats and does not contain pharmacokinetic parameters for Bifidobacterium_longum. |
| popPK | Martoni_2023 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of Lactiplantibacillus plantarum, not bifidobacterium_longum, and contains no pharmacokinetic parameters. |
| popPK | Martínez-López_2024 | irrelevant | 0 | 0 | This is a systematic review of non-pharmacological interventions for Alzheimer's disease and does not report any pharmacokinetic parameters for Bifidobacterium longum. |
| popPK | Mays_2020 | irrelevant | 0 | 0 | The paper describes an in vitro assay for mucus adhesion of probiotics (Lactococcus lactis and Escherichia coli) and does not report pharmacokinetic parameters for Bifidobacterium longum. |
| popPK | Mays_2021 | irrelevant | 0 | 0 | The paper discusses a general mathematical model (ALT-CAT) for living therapeutics using a different microbe case study (for PKU) and does not report pharmacokinetic parameters for Bifidobacterium longum. |
| PGx | Moawad_2023 | not_relevant | 0 | 0 | The paper discusses the efficacy of *Bifidobacterium* as a probiotic in celiac disease but does not report any pharmacogenomic effects (gene variants) on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Moawad_2025 | irrelevant | 0 | 0 | The paper is a study on cobalt oxide nanoparticles where bifidobacterium_longum is used only as a probiotic strain in antimicrobial susceptibility testing, not as a pharmacokinetic subject. |
| popPK | Morales-Torres_2023 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the psychobiotic effects of Bifidobacterium longum on mental health outcomes, containing no pharmacokinetic data or disposition parameters. |
| popPK | Morineau_2026 | irrelevant | 0 | 0 | The study investigates gut microbiome dynamics in patients treated with ibrutinib and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Mysonhimer_2024 | irrelevant | 0 | 0 | The study focuses on the probiotic *Bifidobacterium animalis* (not *B. longum*) and measures fecal abundance and transit time, not pharmacokinetic disposition parameters. |
| popPK | Naghdi_2026 | irrelevant | 0 | 0 | The paper focuses on lactic acid bacteria (Leuconostoc, Lacticaseibacillus) and exopolysaccharides, not bifidobacterium_longum pharmacokinetics. |
| PGx | Nakae_2016 | not_relevant | 0 | 0 | The paper focuses on *Lactobacillus gasseri* in functional dyspepsia and does not involve *Bifidobacterium longum* or pharmacogenomic analysis. |
| popPK | Nguyen_2026 | irrelevant | 0 | 0 | The study investigates engineered Escherichia coli for arsenite sequestration, not the pharmacokinetics of bifidobacterium_longum. |
| popPK | Nuzhat_2023 | irrelevant | 0 | 0 | The paper is a clinical trial assessing weight gain in infants with malnutrition using Bifidobacterium infantis as a probiotic; it does not report pharmacokinetic parameters (CL, V, ka) for Bifidobacterium longum. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation exposure and does not contain pharmacokinetic data for bifidobacterium_longum. |
| popPK | Ohara_2018 | irrelevant | 0 | 0 | The study evaluates probiotic effects on fecal microbiota and short-chain fatty acid production, not the pharmacokinetic parameters (CL, V, etc.) of bifidobacterium_longum. |
| popPK | Ouwehand_2017 | irrelevant | 0 | 0 | This is a review article discussing dose-response relationships of various probiotics in human studies and does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for Bifidobacterium longum. |
| popPK | Padhi_2025 | irrelevant | 0 | 0 | The study investigates a genetically engineered E. coli (EcN) for L-DOPA synthesis, not the pharmacokinetics of the bacterium *Bifidobacterium longum*. |
| popPK | Pakbin_2022 | irrelevant | 0 | 0 | The paper investigates the anticancer properties of Saccharomyces boulardii supernatant, not the pharmacokinetics of Bifidobacterium longum. |
| popPK | Pakbin_2024 | irrelevant | 0 | 0 | The study focuses on the anticancer properties of Saccharomyces boulardii metabolites in colon cancer cells and does not involve bifidobacterium_longum or its pharmacokinetics. |
| popPK | Pan_2022 | irrelevant | 0 | 0 | The study investigates Pediococcus pentosaceus, not Bifidobacterium longum, and focuses on neuroprotective effects rather than pharmacokinetics. |
| PGx | Poonyam_2019 | not_relevant | 0 | 0 | The paper studies H. pylori eradication therapy and does not report pharmacokinetic or pharmacodynamic parameters of Bifidobacterium longum. |
| popPK | Pourramezan_2020 | irrelevant | 0 | 0 | The paper focuses on Lactobacillus hilgardii and in vitro anticancer assays, not bifidobacterium_longum pharmacokinetics. |
| popPK | Prazdnova_2026 | irrelevant | 0 | 0 | The study investigates molecular docking of Bacillus lipopeptides to receptors and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Pyne_2015 | irrelevant | 0 | 0 | The paper is a review of clinical and physiological effects of probiotics in athletes and does not report quantitative pharmacokinetic parameters for bifidobacterium_longum. |
| PGx | Qi_2022 | not_relevant | 0 | 0 | The paper studies tryptophan metabolism and T2D risk in humans, and while it mentions Bifidobacterium, it does not involve the administration of B. longum as a drug or report pharmacokinetic/pharmacodynamic parameters of that organism. |
| popPK | Ramírez-Cota_2021 | irrelevant | 0 | 0 | The study focuses on the ethanol tolerance and growth kinetics of the yeast *Saccharomyces boulardii*, not the pharmacokinetics of *Bifidobacterium longum*. |
| popPK | Rath_2026 | irrelevant | 0 | 0 | The study is a microbiome analysis of probiotic supplementation, not a pharmacokinetic study, and reports no PK parameters for Bifidobacterium longum. |
| PGx | Ren_2024 | not_relevant | 0 | 0 | The study examines the effects of a Pediococcus postbiotic on uric acid levels in mice and does not involve the pharmacogenomics of Bifidobacterium longum. |
| popPK | Resciniti_2026 | irrelevant | 0 | 0 | The study investigates the effect of a probiotic (Lactiplantibacillus/Lacticaseibacillus) on bone density and does not report any pharmacokinetic parameters for *Bifidobacterium longum*. |
| popPK | Romano_2026 | irrelevant | 0 | 0 | The study investigates the effect of proton pump inhibitors on dog microbiota and biomarkers, not the pharmacokinetics of *Bifidobacterium longum*. |
| popPK | Rosen_2019 | irrelevant | 0 | 0 | The study investigates Lactobacillus plantarum 299v as a probiotic co-administered with iron, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | Röth_2019 | not_relevant | 0 | 0 | The paper discusses Lactobacillus reuteri folate metabolism, not pharmacogenomics of Bifidobacterium longum. |
| PGx | Sabzehali_2026 | not_relevant | 0 | 0 | The paper focuses on Yersinia infection and IBD, not the pharmacokinetics or pharmacodynamics of bifidobacterium_longum. |
| popPK | Sahu_2026 | irrelevant | 0 | 0 | The paper is a review of Candida albicans oral candidiasis and does not contain pharmacokinetic data for bifidobacterium_longum. |
| PGx | Samarra_2025 | not_relevant | 0 | 0 | The study investigates bacterial HMO metabolism and antibiotic resistance profiles, not the pharmacogenomics of a drug acting on Bifidobacterium longum. |
| popPK | Sarma_2026 | irrelevant | 0 | 0 | The paper is a review of microbiome metabolites and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Satia_2021 | irrelevant | 0 | 0 | The study investigates Limosilactobacillus reuteri, not Bifidobacterium longum, and focuses on cough symptoms rather than pharmacokinetic parameters. |
| popPK | Saxelin_1995 | irrelevant | 0 | 0 | The study investigates Lactobacillus GG, not bifidobacterium_longum, and focuses on fecal recovery rather than pharmacokinetic parameters. |
| popPK | Schwartz_2026 | irrelevant | 0 | 0 | The study focuses on the immunological and mortality outcomes of antibiotic treatment in mice, not on the pharmacokinetic parameters of bifidobacterium_longum. |
| popPK | Setayesh_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials assessing glycemic outcomes (FBG, HbA1c) from probiotic supplementation, not a pharmacokinetic study measuring disposition parameters for Bifidobacterium longum. |
| popPK | Sewunet_2026 | irrelevant | 0 | 0 | The study investigates the effect of the drug glasmacinal on gut microbiota composition and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Shahzaib_2024 | irrelevant | 0 | 0 | The paper describes a database of gut microbial genes linked to chemoresistance and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Shan_2024 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory properties of hemp seeds fermented with Lactiplantibacillus plantarum, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | Shen_2023 | not_relevant | 0 | 0 | The paper analyzes gut microbiota diversity in insect larvae and does not report any pharmacogenomic effects on PK/PD parameters of bifidobacterium_longum. |
| popPK | Shi_2025 | irrelevant | 0 | 0 | The study evaluates Streptococcus salivarius K12, not Bifidobacterium longum, and reports clinical efficacy/safety rather than pharmacokinetic parameters. |
| popPK | Shu_2025 | irrelevant | 0 | 0 | The paper is a review on zein carrier design for probiotics and does not contain pharmacokinetic parameter data for bifidobacterium_longum. |
| popPK | Sinha_2026 | irrelevant | 0 | 0 | The study is a clinical trial on the efficacy of probiotics for depression, reporting psychiatric and quality-of-life outcomes rather than pharmacokinetic parameters like clearance or volume for Bifidobacterium longum. |
| popPK | Slanzon_2022 | irrelevant | 0 | 0 | The study is a microbiome analysis of dairy calves and mentions Bifidobacterium longum only as part of the microbial composition, not as a drug with pharmacokinetic parameters. |
| popPK | Solito_2021 | irrelevant | 0 | 0 | The study investigates Bifidobacterium breve as a probiotic for metabolic outcomes, not Bifidobacterium longum pharmacokinetics. |
| PGx | Song_2026 | not_relevant | 0 | 0 | The paper studies the probiotic effect of *Lactiplantibacillus plantarum* on hyperuricemia, not the pharmacogenomics of *Bifidobacterium longum*. |
| popPK | Stancu_2026 | irrelevant | 0 | 0 | The study investigates EEG reactivity in rat offspring following gestational exposure to antibiotics and probiotics, not the pharmacokinetics of *bifidobacterium_longum*. |
| popPK | Stany_2024 | irrelevant | 0 | 0 | The paper investigates the anticancer potential of a protein from Trichosporon asahii in vitro and does not involve bifidobacterium_longum or any pharmacokinetic parameters. |
| PGx | Stevens_2019 | not_relevant | 0 | 0 | The paper describes an ex vivo intestinal model and its validation with drugs and probiotics, but it does not report a pharmacogenomic effect of a gene variant on the PK/PD of bifidobacterium_longum. |
| PGx | Su_2019 | not_relevant | 0 | 0 | The paper studies host susceptibility to a fungal pathogen mediated by Lactobacillus plantarum, not the pharmacokinetics or pharmacodynamics of Bifidobacterium longum. |
| PGx | Szutowska_2021 | not_relevant | 0 | 0 | The paper discusses lactic acid bacteria fermentation of kale juice and does not involve bifidobacterium_longum or pharmacogenomics. |
| PGx | Tabardillo_2025 | not_relevant | 0 | 0 | The study investigates gut microbiota composition in sea cucumbers and contains no data on pharmacogenomics or pharmacokinetics/pharmacodynamics of bifidobacterium_longum. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, resveratrol, etc.) in breast cancer and does not contain pharmacokinetic data for bifidobacterium_longum. |
| PGx | Tankou_2018 | not_relevant | 0 | 0 | The paper investigates the clinical effects of a probiotic on immune function and microbiome composition in MS patients, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of Bifidobacterium_longum. |
| popPK | Tarik_2026 | irrelevant | 0 | 0 | The study investigates the effect of Lactiplantibacillus plantarum (not Bifidobacterium longum) on iron status markers, not the pharmacokinetics of Bifidobacterium longum. |
| PGx | Tersigni_2024 | not_relevant | 0 | 0 | The paper reports the therapeutic effect of a probiotic on inflammatory markers in patients with specific HLA genotypes, but does not assess pharmacokinetic or pharmacodynamic parameters of the probiotic itself in a pharmacogenomic context (i.e., it does not show how genotype changes the PK/PD of the drug). |
| popPK | Thakur_2026 | irrelevant | 0 | 0 | The study evaluates antimicrobial effects of probiotics on dental biofilm and does not report pharmacokinetic parameters (CL, V, ka, etc.) for bifidobacterium_longum. |
| popPK | Todorov_2008 | irrelevant | 0 | 0 | The study evaluates the probiotic properties (pH survival, bacteriocin production) of strains isolated from boza, with no pharmacokinetic parameters reported. |
| popPK | Tremblay_2021 | irrelevant | 0 | 0 | The study assesses probiotic persistence and microbiota composition (16S sequencing/qPCR) rather than pharmacokinetic parameters (CL, Vd, etc.). |
| popPK | Tsai_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on drink consumption and puberty, containing no pharmacokinetic data for bifidobacterium_longum. |
| popPK | Veciana-Galindo_2026 | irrelevant | 0 | 0 | The study investigates Lactiplantibacillus pentosus, not Bifidobacterium longum, and focuses on metabolic/immunomodulatory effects rather than pharmacokinetic parameters. |
| PGx | Voaides_2022 | not_relevant | 0 | 0 | The paper studies Lactobacillus strains for vegetable juice fermentation, not the pharmacogenomics of bifidobacterium_longum. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome's role in breast cancer biology and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Waller_2011 | irrelevant | 0 | 0 | The study investigates gut transit time and GI symptoms (pharmacodynamics/effect), not pharmacokinetic parameters (CL, V, ka, t1/2) for the probiotic strain. |
| PGx | Wang_2024 | not_relevant | 0 | 0 | The paper describes microbiome persistence in mouse models rather than the pharmacokinetics or pharmacodynamics of a drug in human subjects. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | This is a pharmacovigilance study analyzing adverse event reports from the FAERS database, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | This is an in vitro and clinical study examining the immunological effects of probiotic metabolites (specifically Lactobacillus rhamnosus GG and sodium butyrate) on NLRP3 inflammation; it does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the clinical outcomes of probiotic nutrition in laryngeal cancer patients, not a pharmacokinetic study of *Bifidobacterium longum*. |
| popPK | Westaway_2022 | irrelevant | 0 | 0 | The study is a microbiome analysis of gut flora in preterm infants and does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Westaway_2022_2 | irrelevant | 0 | 0 | The study is a microbiome analysis examining gut bacterial abundance (using 16S/metagenomics) rather than pharmacokinetic disposition parameters for bifidobacterium_longum. |
| popPK | Wiącek_2025 | irrelevant | 0 | 0 | This study investigates fecal metabolomic profiles and gastrointestinal symptoms, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Wolff_2019 | irrelevant | 0 | 0 | The study investigates Lactobacillus species in a clinical trial regarding urinary microbiome, not the pharmacokinetics of Bifidobacterium_longum. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | The paper characterizes an enzyme (sortase A) in *Lactobacillus acidophilus*, which is a different organism than the target drug *bifidobacterium_longum*, and it does not report pharmacokinetic parameters. |
| PGx | Wu_2022 | not_relevant | 0 | 0 | The paper studies gut microbiota dynamics in subclinical hypothyroidism and mentions Bifidobacterium longum abundance, but does not report pharmacokinetic or pharmacodynamic parameters of the bacterium as a drug affected by gene variants. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper studies a fermented beverage (FH03FS) for metabolic conditions, not the drug bifidobacterium_longum, and does not report PK parameters for it. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper is a review on probiotic encapsulation and does not report pharmacokinetic parameters (CL, V, ka) for Bifidobacterium longum. |
| PGx | Xiao_2025 | not_relevant | 0 | 0 | The paper studies the effect of a herbal extract on hyperuricemia and microbiota composition in mice, reporting no gene variants, pharmacogenomic interactions, or PK/PD parameters for bifidobacterium_longum. |
| PGx | Xie_2026 | not_relevant | 0 | 0 | The paper focuses on genome editing in *Lacticaseibacillus rhamnosus* for dairy fermentation and does not involve *Bifidobacterium longum* or pharmacogenomics. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper studies fucoidan's neuroprotective effects in a Parkinson's disease model and mentions gut microbiota changes, but it does not report pharmacokinetic parameters for bifidobacterium_longum. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a letter to the editor discussing microbiome-mechanistic interactions in mucositis, not a pharmacokinetic study, and contains no data on bifidobacterium_longum. |
| PGx | Yasir_2022 | not_relevant | 0 | 0 | The paper analyzes bacterial communities in fermented vegetables and does not investigate pharmacogenomic effects on the PK/PD of a drug or bifidobacterium_longum. |
| popPK | Ye_2025 | irrelevant | 0 | 0 | The paper analyzes transcriptomic data from a study on Lactobacillus pentosus B240, not Bifidobacterium longum, and contains no pharmacokinetic parameters. |
| popPK | Yoon_2023 | irrelevant | 0 | 0 | The paper studies Prevotella histicola (not bifidobacterium_longum) and reports sleep outcomes rather than any pharmacokinetic parameters. |
| PGx | You_2026 | not_relevant | 0 | 0 | The study investigates the probiotic effects of Enterococcus hirae on ulcerative colitis and does not involve bifidobacterium_longum or pharmacogenomic effects on its PK/PD. |
| PGx | Yuan_2026 | not_relevant | 0 | 0 | The paper investigates the interaction between bacteriophages and a Lactiplantibacillus probiotic extract against Pseudomonas kielensis, with no focus on bifidobacterium_longum or pharmacogenomic effects on PK/PD parameters. |
| popPK | Zahirović_2022 | irrelevant | 0 | 0 | The study investigates *Lactococcus lactis* (a different bacterial species) for IL-6 binding and does not report pharmacokinetic parameters for *Bifidobacterium longum*. |
| PGx | Zhang_2024 | not_relevant | 0 | 0 | The paper studies Lactobacillus johnsonii, not Bifidobacterium longum, and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study describes a biosensor for TMAO detection in E. coli and does not report pharmacokinetic parameters for Bifidobacterium longum. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper is a review on the use of probiotics (like Bifidobacterium) to treat hyperuricemia and does not report pharmacogenomic effects on the PK/PD of the probiotic itself. |
| PGx | Zhao_2025 | not_relevant | 0 | 0 | The paper focuses on the probiotic effects of Lactiplantibacillus plantarum, not a pharmacogenomic effect on bifidobacterium_longum. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper is a study on the therapeutic efficacy of Bifidobacterium longum for constipation in rats (dosing, motility, microbiome) and does not report pharmacokinetic parameters like clearance, volume of distribution, or compartmental models. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The study focuses on an engineered *Escherichia coli* Nissle 1917 strain secreting a nanobody, and does not report pharmacokinetic parameters for *Bifidobacterium longum*. |
| PGx | van_2013 | not_relevant | 0 | 0 | The paper investigates Lactobacillus plantarum, not Bifidobacterium longum. |
| popPK | van_2020 | irrelevant | 0 | 0 | The study investigates vaginal microbiota composition and BV recurrence rates in response to probiotics, reporting no pharmacokinetic parameters (clearance, volume, half-life) for bifidobacterium_longum or any other drug. |
| popPK | Ünsal_2018 | irrelevant | 0 | 0 | The paper is a physiological study on exercise and probiotic effects on oxidative stress in rats, containing no pharmacokinetic parameters for *Bifidobacterium longum*. |
| PGx | Đanić_2023 | not_relevant | 0 | 0 | The paper describes microbiome interactions (simvastatin bioaccumulation) and does not report pharmacogenomic effects (gene variants) on PK/PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifidobacterium_longum%5D&amp;body=Drug%3A%20bifidobacterium_longum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bifidobacterium_longum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
