<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus fermentum&quot;}]"></div>

# Lactobacillus fermentum

- **generic name:** Lactobacillus fermentum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16542](https://go.drugbank.com/drugs/DB16542) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_fermentum">Wikipedia</a></small></p>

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
| 2026-12-13 14:55 | 13:54 | 0/0/0 | 0/0/0 | 0/0/0 | 548,260/11,286 | einfracz / qwen3.8-27b | 16 | 0/16 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 65 matched, 56 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Aydın_2025.pdf` | Aydın B, Exploring the Multifaceted Health Benef…, Chemistry & biodiversity (2025) | pd | 4 | [10.1002/cbdv.202402588](https://doi.org/10.1002/cbdv.202402588) | [39665338](https://www.ncbi.nlm.nih.gov/pubmed/39665338) | metadata signals extractable PD data (IC50) |
| `Dinh_2025.pdf` | Dinh D et al., Chemical composition and antimicrobial…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2023.2265530](https://doi.org/10.1080/14786419.2023.2265530) | [37820037](https://www.ncbi.nlm.nih.gov/pubmed/37820037) | metadata signals extractable PD data (IC50) |
| `Hamad_2020.pdf` | Hamad GM et al., Commercial probiotic cell-free supernat…, Anaerobe (2020) | pd | 4 | [10.1016/j.anaerobe.2020.102181](https://doi.org/10.1016/j.anaerobe.2020.102181) | [32092413](https://www.ncbi.nlm.nih.gov/pubmed/32092413) | metadata signals extractable PD data (IC50) |
| `Song_2021.pdf` | Song J et al., Isolation and identification of novel a…, Food chemistry (2021) | pd | 4 | [10.1016/j.foodchem.2021.129097](https://doi.org/10.1016/j.foodchem.2021.129097) | [33515941](https://www.ncbi.nlm.nih.gov/pubmed/33515941) | metadata signals extractable PD data (IC50) |
| `Vu_2025.pdf` | Vu Luu P et al., Testusterol, a new sterol of the sponge…, Natural product research (2025) | pd | 4 | [10.1080/14786419.2024.2340757](https://doi.org/10.1080/14786419.2024.2340757) | [38600838](https://www.ncbi.nlm.nih.gov/pubmed/38600838) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 14:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of probiotic effects on inflammatory bowel disease in mice, focusing on clinical outcomes like colon length and cytokines, not the pharmacokinetic parameters of Lactobacillus fermentum. |
| popPK | Ali_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial activity of L. fermentum against H. pylori and does not report any pharmacokinetic parameters. |
| popPK | Amamra_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial efficacy of Lactobacillus strains in a UTI model, not the pharmacokinetic disposition parameters (CL, V, etc.) of the bacteria. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of dietary supplements in pregnancy and does not report pharmacokinetic parameters for Lactobacillus fermentum. |
| popPK | Asoudeh-Fard_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the anti-proliferative and apoptotic effects of Lactobacillus fermentum on HeLa cells, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Asoudeh-Fard_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of apoptosis and gene expression, containing no pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus fermentum. |
| popPK | Asoudeh-Fard_2025_2 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of cytotoxicity and gene expression, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Aydın_2025 | irrelevant | 0 | 0 | no_text gate: only 148 chars of text extracted (&lt; 400) |
| popPK | Carneiro_2024 | irrelevant | 0 | 0 | The study is a microbiome analysis of gut bacteria in rats and does not report pharmacokinetic parameters (CL, V, etc.) for L. fermentum. |
| popPK | Cheng_2022 | irrelevant | 0 | 0 | The study focuses on the preservation and viability of Lactobacillus fermentum cells using lyoprotectants, not on the pharmacokinetic disposition of the drug in a host organism. |
| popPK | Diep_2023 | irrelevant | 0 | 0 | The study investigates essential oils from Zanthoxylum acanthopodium, and L. fermentum is only mentioned as a bacterial strain used for antimicrobial testing, not as a drug subject to pharmacokinetic analysis. |
| popPK | Dinh_2025 | irrelevant | 0 | 0 | no_text gate: only 127 chars of text extracted (&lt; 400) |
| popPK | Elahi_2005 | irrelevant | 0 | 0 | The study investigates the immunological effect of Lactobacillus fermentum on Candida clearance in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the bacteria itself. |
| popPK | Fangous_2021 | irrelevant | 0 | 0 | The study is an immunological/efficacy trial in mice evaluating the protective effect of Lactobacillus against Pseudomonas pneumonia, not a pharmacokinetic study of Lactobacillus fermentum. |
| PGx | Gaur_2020 | not_relevant | 0 | 0 | The paper describes the metabolism of phenolic acids by Lactobacillus fermentum, not the pharmacokinetics or pharmacodynamics of a drug administered to a host. |
| popPK | Hamad_2020 | irrelevant | 0 | 0 | The study is an in vitro/food safety investigation of probiotic supernatants' antimicrobial activity, not a pharmacokinetic study of Lactobacillus fermentum. |
| popPK | He_2022 | irrelevant | 0 | 0 | The study focuses on lactate metabolism in goats, and Lactobacillus fermentum is only mentioned as a microbial species whose population changed, not as a drug subject to pharmacokinetic analysis. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The study investigates the physicochemical and biological properties of longan polysaccharides modified by Lactobacillus fermentum fermentation, not the pharmacokinetics of Lactobacillus fermentum itself. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal formulations for vaginal disorders and does not report pharmacokinetic parameters (CL, V, etc.) for Lactobacillus fermentum. |
| popPK | Ilomuanya_2022 | irrelevant | 0 | 0 | The study focuses on the formulation and optimization of suppositories for bacterial vaginosis, reporting disintegration times and weights rather than pharmacokinetic parameters for Lactobacillus fermentum. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-plant bioactive synergy and antimicrobial mechanisms, containing no pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus fermentum. |
| popPK | Kato_1983 | irrelevant | 0 | 0 | The study investigates the immunological effects (macrophage activation) of Lactobacillus casei and L. fermentum, not their pharmacokinetic disposition parameters. |
| popPK | Khasenbekova_2013 | irrelevant | 0 | 0 | The study is a preclinical efficacy trial in rats measuring inflammatory markers and clinical outcomes, not a pharmacokinetic study reporting disposition parameters for L. fermentum. |
| popPK | Le_2023 | irrelevant | 0 | 0 | The paper is a study on the bioactivities of β-mangostin derivatives, where Lactobacillus fermentum is used only as a test organism for antimicrobial susceptibility, not as the subject drug for pharmacokinetic analysis. |
| popPK | Le_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro antimicrobial study of plant essential oils, where Lactobacillus fermentum is used only as a test organism (probiotic control) and not as the subject drug for pharmacokinetic analysis. |
| PGx | Lee_2013 | not_relevant | 0 | 0 | The paper investigates herb-drug interactions and fermentation effects on CYP enzymes, not pharmacogenomic effects on the PK/PD of Lactobacillus fermentum. |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The study investigates the immunological and metabolic effects of probiotics in H. pylori-infected mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of Lactobacillus fermentum. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper is a food science study on fermentation and antioxidant capacity, not a pharmacokinetic study of Lactobacillus fermentum as a drug. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy and biodistribution of a probiotic formulation in a disease model, not on the pharmacokinetic parameters (CL, V, ka) of the organism. |
| popPK | Maldonado-Lobón_2015 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a probiotic on bacterial load and pain scores, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Manitchotpisit_2014 | irrelevant | 0 | 0 | The paper studies liamocins from Aureobasidium pullulans and mentions Lactobacillus fermentum only as a non-inhibited bacterial strain in an antimicrobial assay, not as a drug subject to PK analysis. |
| popPK | Modi_2013 | irrelevant | 0 | 0 | The paper is an in-vitro study on anti-HIV plant extracts where Lactobacillus fermentum is used only as a safety probe for viability, not as the subject drug for pharmacokinetic analysis. |
| popPK | Mohamed_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tacrolimus, and *Limosilactobacillus fermentum* is only a microbiome covariate, not the subject drug. |
| popPK | Nguyen_2017 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of a food supplement on IBS in mice and does not report any pharmacokinetic parameters for lactobacillus fermentum. |
| popPK | Panigrahi_2008 | irrelevant | 0 | 0 | The study investigates the colonization of Lactobacillus plantarum in neonates and does not report pharmacokinetic parameters for Lactobacillus fermentum. |
| popPK | Parakkasi_2026 | irrelevant | 0 | 0 | The study focuses on the genomic potential and in-vitro antioxidant activity of metabolites produced by Limosilactobacillus fermentum, not on the pharmacokinetic parameters of the organism itself. |
| popPK | Song_2021 | irrelevant | 0 | 0 | The study focuses on the isolation and identification of antibacterial peptides produced by Lactobacillus fermentum, not on the pharmacokinetics of the organism itself. |
| popPK | Stasiłowicz-Krzemień_2024 | irrelevant | 0 | 0 | The paper studies the antimicrobial and immunomodulatory effects of Cannabis sativa extract on various bacteria, including Lactobacillus fermentum, but does not report pharmacokinetic parameters for Lactobacillus fermentum. |
| popPK | Talamond_2006 | irrelevant | 0 | 0 | The paper describes the in-vitro enzymatic mechanism of alpha-amylase from Lactobacillus fermentum, not the pharmacokinetics of the organism or drug. |
| popPK | Valerio_2016 | irrelevant | 0 | 0 | The study investigates the antifungal activity and metabolic production of lactic acid bacteria in vitro, not the pharmacokinetics of lactobacillus_fermentum as a drug. |
| popPK | Vesa_2000 | irrelevant | 2 | 0 | The study reports survival rates and colony-forming unit (cfu) counts in the gastrointestinal tract rather than standard quantitative pharmacokinetic parameters (CL, V, ka) for a systemic drug, and no numeric PK parameter values are present in the evidence. |
| popPK | Vu_2025 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Wang_2008 | irrelevant | 0 | 0 | The paper describes the production of ACE-inhibitory peptides via fermentation using Lactobacillus fermentum as a tool organism, not a pharmacokinetic study of the bacterium itself. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper focuses on the extraction, characterization, and biological activity of exopolysaccharides from Lactobacillus fermentum, not on the pharmacokinetics of the organism itself. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates the effects of apple juice fermented with Lactobacillus fermentum on diabetic mice, not the pharmacokinetics of Lactobacillus fermentum itself. |
| popPK | Wayah_2018 | irrelevant | 0 | 0 | The paper characterizes a bacteriocin produced by Lactobacillus fermentum and its antimicrobial properties, containing no pharmacokinetic data for the organism itself. |
| popPK | Westfall_2019 | irrelevant | 0 | 0 | The study is a mechanistic investigation of developmental growth in Drosophila and does not report pharmacokinetic parameters for Lactobacillus fermentum. |
| popPK | Yan_2022 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the anti-obesity effects of a herbal extract fermented by Lactobacillus fermentum, not a pharmacokinetic study of the bacterium itself. |
| popPK | Yan_2023 | irrelevant | 0 | 0 | The paper is a food science study on the fermentation of a plant beverage by Lactobacillus fermentum, reporting physicochemical and antioxidant properties, not pharmacokinetic parameters. |
| popPK | Yenuganti_2021 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of anticancer effects and gene expression, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Yi_2020 | irrelevant | 0 | 0 | The study investigates the metabolic effects of Lactobacillus fermentum on lipid levels in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the bacteria itself. |
| popPK | Yoon_2020 | irrelevant | 0 | 0 | The study investigates the metabolic effects of Lactobacillus fermentum on obesity in mice and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the organism. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of probiotic effects on lipid metabolism and inflammation, not a pharmacokinetic study, and reports no PK parameters for Lactobacillus fermentum. |
| PGx | Zhao_2021 | not_relevant | 0 | 0 | The paper describes the development of a culture medium for isolating Lactobacillus fermentum and analyzes bacterial resistance genes, but it does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The paper is a food science study on tomato juice fermentation using Lactobacillus fermentum as a probiotic strain, not a pharmacokinetic study of the bacterium as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_fermentum%5D&amp;body=Drug%3A%20lactobacillus_fermentum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_fermentum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
