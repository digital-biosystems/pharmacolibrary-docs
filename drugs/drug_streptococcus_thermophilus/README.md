<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Streptococcus thermophilus&quot;}]"></div>

# Streptococcus thermophilus

- **generic name:** Streptococcus thermophilus
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16548](https://go.drugbank.com/drugs/DB16548) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Streptococcus_thermophilus">Wikipedia</a></small></p>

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
| 2026-12-13 04:53 | 18:06 | 0/0/0 | 0/0/0 | 0/0/0 | 548,816/42,682 | einfracz / qwen3.8-27b | 16 | 1/15 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 56 matched, 48 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Al-Otaibi_2016.pdf` | Al-Otaibi MM et al., Mold-Ripened Soft Cheeses Fortified wit…, Pakistan journal of biologi… (2016) | pd | 4 | [10.3923/pjbs.2016.11.25](https://doi.org/10.3923/pjbs.2016.11.25) | [26930796](https://www.ncbi.nlm.nih.gov/pubmed/26930796) | metadata signals extractable PD data (IC50) |
| `Jiménez-Pulido_2026.pdf` | Jiménez-Pulido IJ et al., Development of Functional Dairy Yoghurt…, Molecules (Basel, Switzerla… (2026) | pd | 4 | [10.3390/molecules31234296](https://doi.org/10.3390/molecules31234296) | [43176728](https://www.ncbi.nlm.nih.gov/pubmed/43176728) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 04:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Otaibi_2016 | irrelevant | 0 | 0 | The paper is a food science study on cheese production and microbial growth, not a pharmacokinetic study for Streptococcus thermophilus as a drug. |
| popPK | Angulo_2011 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating probiotic-induced immune cell apoptosis, not a pharmacokinetic study of Streptococcus thermophilus. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of dietary supplements in pregnancy and contains no pharmacokinetic data or mentions of streptococcus_thermophilus. |
| popPK | Asoudeh-Fard_2026 | irrelevant | 0 | 0 | The paper reports in vitro cytotoxicity (IC50) and gene expression data for a probiotic strain, not pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Asoudeh-Fard_2026_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Streptococcus thermophilus as a chemosensitizer for docetaxel in breast cancer cells, containing no pharmacokinetic parameters. |
| popPK | Bodana_1990 | irrelevant | 0 | 0 | The study investigates antimutagenic activity of fermented milk extracts, not the pharmacokinetics of the bacteria itself. |
| popPK | Branson_2011 | irrelevant | 0 | 0 | no_text gate: only 39 chars of text extracted (&lt; 400) |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper is a microbiology/food science study on the cryoprotective effects of peptides on Streptococcus thermophilus, not a pharmacokinetic study. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment (QPS list update) for microorganisms, not a pharmacokinetic study, and contains no PK parameters for Streptococcus thermophilus. |
| popPK | Fontaine_2013 | irrelevant | 0 | 0 | The study investigates the genetic regulation of competence in bacteria, not the pharmacokinetic disposition of a drug. |
| popPK | Foster_2019 | irrelevant | 0 | 0 | The paper is a mechanistic study of CRISPR-Cas system immunity and ribonuclease activity, not a pharmacokinetic study, and Streptococcus thermophilus is a bacterial host for the genetic components rather than a drug subject to PK analysis. |
| popPK | Golmakani_2021 | irrelevant | 0 | 0 | The paper investigates the physicochemical and microbiological properties of yogurt, specifically the survival of the *Streptococcus thermophilus* bacterial culture in a dairy product, rather than the pharmacokinetics of a drug named "streptococcus_thermophilus." |
| popPK | Gomes_2026 | irrelevant | 0 | 0 | The paper is a neuroprotective study in rats where Streptococcus thermophilus is a paraprobiotic component, not a pharmacokinetic study measuring drug disposition parameters. |
| popPK | Hajifaraji_2018 | irrelevant | 0 | 0 | The study is a clinical trial measuring inflammatory and oxidative stress biomarkers, not a pharmacokinetic study reporting disposition parameters for Streptococcus thermophilus. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The study is a food science investigation into the digestibility and texture of fermented brown rice, not a pharmacokinetic study of *Streptococcus thermophilus* as a drug. |
| PGx | Jans_2012 | not_relevant | 0 | 0 | The paper describes the comparative genomics and lactose metabolism of bacterial species, not the effect of host gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Jans_2013 | not_relevant | 0 | 0 | The paper studies the microbiology and prevalence of Streptococcus species in dairy products and contains no data on pharmacogenomics, drug PK, or PD. |
| popPK | Jiménez-Pulido_2026 | irrelevant | 0 | 0 | no_text gate: only 148 chars of text extracted (&lt; 400) |
| popPK | Klerk_2025 | irrelevant | 0 | 0 | The paper investigates probiotic effects on necrotizing enterocolitis and epigenetics, not the pharmacokinetics of the drug Streptococcus thermophilus. |
| popPK | Koller_2008 | irrelevant | 0 | 0 | The paper investigates the effect of Streptococcus thermophilus on DNA damage in cell lines, which is a microbiome/probiotic interaction study, not a pharmacokinetic study of the drug itself. |
| popPK | Krawczyk-Łebek_2024 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of chalcones against Streptococcus thermophilus as a bacterial strain, not the pharmacokinetics of a drug named streptococcus_thermophilus. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The paper investigates the bioconversion of procyanidins by probiotic bacteria, using *Streptococcus thermophilus* as a biological agent rather than as a drug subject for pharmacokinetic analysis. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on probiotic extracellular vesicles and macrophage immunometabolism, containing no pharmacokinetic data for Streptococcus thermophilus. |
| popPK | Lyu_2025 | irrelevant | 0 | 0 | The paper is a microbiome/metabolic study on the effects of glucocorticoids in humans and does not contain pharmacokinetic parameters for Streptococcus thermophilus. |
| popPK | Madsen_2001 | irrelevant | 0 | 0 | The paper is a review of probiotics in gastrointestinal disease and does not report any quantitative pharmacokinetic parameters for Streptococcus thermophilus. |
| popPK | Marteau_1997 | irrelevant | 0 | 0 | The paper investigates the survival of lactic acid bacteria (including Streptococcus thermophilus) in a gastrointestinal model, not the pharmacokinetics (disposition parameters like CL, V, etc.) of Streptococcus thermophilus as a drug. |
| PGx | Mercenier_1990 | not_relevant | 0 | 0 | The paper reviews the general molecular genetics and metabolism of *Streptococcus thermophilus* and contains no information regarding human pharmacogenomics or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Michels_2021 | irrelevant | 0 | 0 | The study is an in vitro immunology investigation of macrophage responses to paraprobiotics, not a pharmacokinetic study. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation exposure and does not involve streptococcus_thermophilus or its pharmacokinetics. |
| popPK | Parker_2014 | irrelevant | 0 | 0 | The paper is a mechanistic study on the thermodynamics of a peptide transporter in Streptococcus thermophilus, not a pharmacokinetic study of a drug administered to an organism. |
| popPK | Perdigon_1987 | irrelevant | 0 | 0 | The paper is an immunological study in mice examining the effect of probiotics on immune function, not a pharmacokinetic study of Streptococcus thermophilus as a drug. |
| popPK | Rigo-Adrover_2019 | irrelevant | 0 | 0 | The study evaluates the protective effect of a fermented milk containing *Streptococcus thermophilus* against rotavirus infection, not the pharmacokinetics of the bacterium as a drug. |
| popPK | Roberts_2020 | irrelevant | 0 | 0 | The paper is a review on CRISPR-Cas systems in bacteria and contains no pharmacokinetic data or quantitative disposition parameters for Streptococcus thermophilus. |
| popPK | Sakr_2025 | irrelevant | 0 | 0 | The paper is a food science study on functional properties of fermented camel milk; Streptococcus thermophilus is used as a fermentation starter culture, not as a pharmacokinetic subject. |
| popPK | Savard_2011 | irrelevant | 0 | 0 | This is a clinical trial investigating fecal bacterial counts and probiotic effects; Streptococcus thermophilus is merely a starter culture component, not a drug being evaluated for pharmacokinetics. |
| popPK | Shakerian_2015 | irrelevant | 0 | 0 | The study focuses on the proteolytic and ACE-inhibitory activities of yogurt strains, not the pharmacokinetics of *Streptococcus thermophilus*. |
| PGx | Shen_2026 | not_relevant | 0 | 0 | The paper investigates the association between gut microbial pathways (specifically those involving Streptococcus thermophilus) and preeclampsia risk via Mendelian Randomization, not the effect of gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Singla_2019 | irrelevant | 0 | 0 | The paper is a systematic review on natural product inhibitors of Candida biofilms, and while it mentions Streptococcus thermophilus B as a biofilm inhibitor, it contains no pharmacokinetic parameters (CL, V, etc.) for the organism as a drug. |
| popPK | Stasiłowicz-Krzemień_2024 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and probiotic effects of a cannabis extract on Streptococcus thermophilus (a microorganism), not the pharmacokinetics of the drug Streptococcus thermophilus. |
| popPK | Ulmer_2023 | irrelevant | 0 | 0 | The study investigates microbial fermentation kinetics and metabolic fluxes in a bioreactor, not the pharmacokinetics of a drug in a biological subject. |
| popPK | Utaida_2025 | irrelevant | 0 | 0 | The paper is a food science study on the production of soy milk yoghurt using Streptococcus thermophilus as a fermentation starter culture, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Veenhoff_1999 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of the lactose transport protein in Streptococcus thermophilus, not a pharmacokinetic study of the drug streptococcus_thermophilus. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is a food science study analyzing the effect of *Streptococcus thermophilus* fermentation on plant metabolites, not a pharmacokinetic study of the organism as a drug. |
| popPK | Wen_2023 | irrelevant | 0 | 0 | The paper studies the in-vitro biotransformation of plant polyphenols by the bacterium Streptococcus thermophilus, not the pharmacokinetics of a drug called streptococcus_thermophilus. |
| PGx | Xiong_2019 | not_relevant | 0 | 0 | The paper discusses genomic and phenotypic analyses of exopolysaccharide biosynthesis in the bacterium Streptococcus thermophilus, not the pharmacogenomics of a drug treatment in humans. |
| popPK | Young_2012 | irrelevant | 0 | 0 | The paper is a shotgun proteomics study of Streptococcus thermophilus infected with phage 2972, reporting protein expression levels and CRISPR/Cas protein abundances, not pharmacokinetic parameters (CL, V, ka, etc.) for a drug. |
| popPK | Youssef_2019 | irrelevant | 0 | 0 | The paper reports on a probiotic mixture containing Streptococcus thermophilus for the treatment of hepatorenal syndrome in rats, providing no pharmacokinetic parameters for the organism as a drug. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper studies microbial physiology and genetics of starter cultures, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals influenced by host gene variants. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstreptococcus_thermophilus%5D&amp;body=Drug%3A%20streptococcus_thermophilus%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_streptococcus_thermophilus%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
