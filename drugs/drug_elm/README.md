<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Elm&quot;}]"></div>

# Elm

- **generic name:** Elm
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14258](https://go.drugbank.com/drugs/DB14258) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Elm">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Bonate_2013_ddQTc](drugs/drug_elm/pd_Bonate_2013_ddQTc.md) | double-delta time-matched placebo controlled QTc ← parent and metabolite · direct linear effect | — | Bonate PL, The effects of active metabolites on pa…, Journal of pharmacokinetics… (2013) | [10.1007/s10928-012-9292-y](https://doi.org/10.1007/s10928-012-9292-y) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 15:26 | 8:51 | 0/0/0 | 1/0/0 | 0/0/0 | 261,055/7,856 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 58 matched, 47 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bonate_2013.pdf` | Bonate PL, The effects of active metabolites on pa…, Journal of pharmacokinetics… (2013) | pd | 4 | [10.1007/s10928-012-9292-y](https://doi.org/10.1007/s10928-012-9292-y) | [23288469](https://www.ncbi.nlm.nih.gov/pubmed/23288469) | metadata signals extractable PD data (concentration-effect) |
| `Singh_2024.pdf` | Singh N et al., Impact of Substrate Disinfection on Yie…, International journal of me… (2024) | pd | 4 | [10.1615/IntJMedMushrooms.2024052836](https://doi.org/10.1615/IntJMedMushrooms.2024052836) | [38523451](https://www.ncbi.nlm.nih.gov/pubmed/38523451) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 15:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Biller_2021 | irrelevant | 0 | 0 | The paper investigates cerebral edema using MRI in healthy subjects and does not contain any pharmacokinetic data for elm. |
| popPK | Bonate_2013 | irrelevant | 0 | 0 | The paper is a Monte Carlo simulation study on concentration-QTc modeling and does not report pharmacokinetic parameters (CL, V, etc.) for the drug elm; "K(elm)" appears to be a variable name for an elimination rate constant in a general simulation context, not a specific drug PK study. |
| popPK | Bravo_2026 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of odronextamab (a bispecific antibody), not the drug elm (elagolix), despite the study IDs being ELM-1 and ELM-2. |
| popPK | Brouwer-Visser_2024 | irrelevant | 0 | 0 | The paper is a biomarker analysis of odronextamab (a bispecific antibody) in lymphoma patients, not a pharmacokinetic study of the drug elm (or oxymatine). |
| popPK | Cicinelli_2026 | irrelevant | 0 | 0 | The paper is an ophthalmology study on macular neovascularization and does not involve the drug elm or pharmacokinetic parameters. |
| popPK | Conner_2020 | irrelevant | 0 | 0 | The paper is a neurobehavioral study on Parkinson's disease in rats using an "Episodic-Like Memory" (ELM) task, not a pharmacokinetic study of the drug elm. |
| popPK | Cook_2016 | irrelevant | 0 | 0 | This is a general review of disease progression modeling concepts with no data for the specific drug "elm" or any quantitative PK parameters. |
| popPK | Dakhlaoui_2023 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and biological activities of pine essential oils, not the pharmacokinetics of the drug elm (elmahres is a place name in the study). |
| popPK | Deh-Pahni_2026 | irrelevant | 0 | 0 | The study analyzes the functional response of a parasitoid wasp to an insect pest of elm trees, containing no pharmacokinetic data for the drug elm. |
| popPK | Dobson_2021 | irrelevant | 0 | 0 | The paper is a bioinformatics study on protein localization prediction and does not report pharmacokinetic parameters for the drug elm. |
| popPK | Elrashid_2019 | irrelevant | 0 | 0 | The paper is an in vitro dental study on the marginal fit of ceramic crowns, not a pharmacokinetic study of the drug elm. |
| popPK | Feo_2026 | irrelevant | 0 | 0 | The paper is a clinical ophthalmology study on pediatric uveitis outcomes and contains no pharmacokinetic data for the drug elm. |
| popPK | Fountzilas_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for ceritinib, not for the drug elm. |
| popPK | Gandhi_2024 | irrelevant | 0 | 0 | The paper describes a bispecific antibody (HMB-001) for bleeding disorders and does not study the pharmacokinetics of elm. |
| popPK | Gholivand_2022 | irrelevant | 0 | 0 | The paper is a chemical synthesis and biological activity study where 'elm' refers to the elm leaf beetle, not a drug, and it reports toxicity/IC50 values rather than pharmacokinetic parameters for a drug. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | The study concerns wastewater treatment and uses "ELM" as an abbreviation for Extreme Learning Machine, not the drug elm. |
| popPK | Gupta_2026 | irrelevant | 0 | 0 | The paper is a review of EEG biomarkers for neurodegenerative diseases and contains no pharmacokinetic data for elm. |
| PGx | Islam_2022 | not_relevant | 0 | 0 | The paper investigates plant transcriptomics and resistance to fungal infection in American Elm, not human pharmacogenomics of a drug. |
| PGx | Khatri_2020 | not_relevant | 0 | 0 | The paper focuses on using biomarkers like APOE e4 to classify Alzheimer's disease and MCI using machine learning, not on pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the drug elmorelumab (elm). |
| popPK | Khinkis_2009 | irrelevant | 0 | 0 | The paper describes D-optimal design theory for indirect pharmacodynamic models and does not report specific pharmacokinetic parameters for the drug elm. |
| popPK | Kropp_2023 | irrelevant | 0 | 0 | The study focuses on retinal organ culture models for oxidative stress and does not involve the drug elm or any pharmacokinetic analysis. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper concerns radiation therapy physics (MLC modeling) where "ELM" stands for Enhanced Leaf Model, not the drug elm. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The drug 'elm' in the title refers to everolimus (mTOR antagonist) in the context of a mechanistic cancer study involving genistein, not the plant elm (Ulmus) or its pharmacokinetics; no PK parameters are reported. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is a machine learning study for origin identification of the herb Scutellariae radix (using "ELM" as a classifier algorithm name), not a pharmacokinetic study of a drug named "elm". |
| PGx | Misra_2023 | not_relevant | 0 | 0 | The paper reports on a plant genetics study in chickpeas, not human pharmacogenomics or drug effects. |
| popPK | Mohammed_2023 | irrelevant | 0 | 0 | The paper is an in vitro study on the antimicrobial and antiviral properties of compounds from the Indian Elm Tree (Holoptelea integrifolia), not a pharmacokinetic study of the drug Elm. |
| PGx | Mohammed_2026 | not_relevant | 0 | 0 | The paper investigates the pathophysiology of cystoid macular edema in retinitis pigmentosa and does not mention the drug elm or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Nagórka_2026 | irrelevant | 0 | 0 | The paper is a study on Escherichia coli biophysics and pathogenesis, not a pharmacokinetic study of the drug elm. |
| PGx | Nigg_2022 | not_relevant | 0 | 0 | The paper focuses on the pathogenicity of a fungus on elm trees, not pharmacogenomics or PK/PD parameters for the drug 'elm'. |
| popPK | Pattnaik_2026 | irrelevant | 0 | 0 | The paper studies neural mechanisms of feeding behavior in mice and does not contain pharmacokinetic data for the drug elm. |
| popPK | Roy_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study regarding the pharmacodynamics of doxorubicin in rat brain tumors and does not contain pharmacokinetic parameters for the drug elm. |
| popPK | Saghir_2020 | irrelevant | 0 | 0 | The paper is a review regarding the efficacy of chloroquine and hydroxychloroquine in COVID-19 treatment, with no mention of the drug 'elm' or its pharmacokinetic parameters. |
| popPK | Saghir_2021 | irrelevant | 0 | 0 | The paper is a review on Chloroquine/Hydroxychloroquine for COVID-19 and does not contain any pharmacokinetic data for the drug elm. |
| popPK | Sathe_2021 | irrelevant | 0 | 0 | The study focuses on phenytoin, levetiracetam, and valproic acid; elm is not the subject drug. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The paper focuses on pediatric pharmacovigilance signal concordance and does not report pharmacokinetic parameters for the drug elm. |
| popPK | Singh_2024 | irrelevant | 0 | 0 | The paper discusses the cultivation and drying of the elm oyster mushroom (Hypsizygus ulmarius), which is a fungal organism, not a pharmacokinetic study of a drug named elm. |
| popPK | Welf_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics/pharmacodynamics of the bispecific antibody odronextamab, not the drug 'elm'. |
| popPK | Xia_2008 | irrelevant | 0 | 0 | The paper investigates the vasoactive effects of Morus alba (elm) extracts in an in vitro rat aorta model, reporting no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper focuses on using Extreme Learning Machines (a classification algorithm, not the drug elm) to predict diabetic foot risk and does not involve pharmacogenomics or the drug elm. |
| PGx | Zhao_2024 | not_relevant | 0 | 0 | The paper investigates the metabolic activation and cytotoxicity of the natural product elemicin (ELM) compared to myristicin, focusing on molecular structure-activity relationships rather than human gene variants affecting pharmacokinetics or pharmacodynamics. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | Østergaard_2011 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of Factor IX (a clotting factor), not the drug elm. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belm%5D&amp;body=Drug%3A%20elm%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elm%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
