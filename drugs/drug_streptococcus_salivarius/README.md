<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Streptococcus salivarius&quot;}]"></div>

# Streptococcus salivarius

- **generic name:** Streptococcus salivarius
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19274](https://go.drugbank.com/drugs/DB19274) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Streptococcus_salivarius">Wikipedia</a></small></p>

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
| 2026-12-13 00:20 | 3:58 | 0/0/0 | 0/0/0 | 0/0/0 | 144,496/5,021 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 38 matched, 30 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Abbe_1983.pdf` | Abbe K et al., Purification and properties of pyruvate…, Infection and immunity (1983) | pd | 4 | [10.1128/iai.39.3.1007-1014.1983](https://doi.org/10.1128/iai.39.3.1007-1014.1983) | [6840832](https://www.ncbi.nlm.nih.gov/pubmed/6840832) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-13 00:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbe_1983 | irrelevant | 0 | 0 | The paper is a biochemistry study on the purification and kinetic properties of pyruvate kinase in bacteria, not a pharmacokinetic study of Streptococcus salivarius as a drug. |
| popPK | Bardají_2016 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial study assessing the antibacterial properties of Copaifera reticulata oleoresin against various bacteria, including *Streptococcus salivarius*, and contains no pharmacokinetic data for *Streptococcus salivarius*. |
| popPK | Bolos_2026 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the efficacy of a probiotic intervention on halitosis symptoms and bacterial markers, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Bondareva_2023 | irrelevant | 0 | 0 | The paper is an immunology study on molecular mimicry and antibody cross-reactivity, not a pharmacokinetic study of Streptococcus salivarius as a drug. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper examines evolutionary relationships between human dysregulated genes and oral microbiota (including Streptococcus salivarius), but does not report a pharmacogenomic effect on the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Forouzanfar_2022 | irrelevant | 0 | 0 | The study is an in-vitro antimicrobial assay measuring MIC/MBC values for bacteria, not a pharmacokinetic study of streptococcus_salivarius as a drug. |
| popPK | Gao_2016 | irrelevant | 0 | 0 | The paper discusses Streptococcus salivarius as a potential cariogenic bacterial species in saliva, not as a drug with pharmacokinetic parameters. |
| popPK | Gomez-Ramirez_2021 | irrelevant | 0 | 0 | The paper is a systematic review on gastric dysbiosis and Helicobacter pylori, containing no pharmacokinetic data for streptococcus_salivarius. |
| popPK | Haas-Lude_2014 | irrelevant | 0 | 0 | The paper is a clinical case report on the treatment of ventriculitis and cysts caused by Streptococcus salivarius, containing no pharmacokinetic parameters or disposition data. |
| popPK | Jauréguiberry_2005 | irrelevant | 0 | 0 | The paper is a retrospective clinical study on the presentation of leptospirosis and contains no pharmacokinetic data for streptococcus_salivarius. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The study investigates the metabolism of sulfasalazine, and Streptococcus salivarius is used as a probiotic treatment agent, not the subject drug for PK analysis. |
| PGx | Mercenier_1990 | not_relevant | 0 | 0 | The paper describes the general molecular genetics and metabolic pathways of Streptococcus thermophilus, not pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Mohamed_2026 | irrelevant | 0 | 0 | The paper is a pharmacokinetic study of tacrolimus (TAC), not streptococcus_salivarius, which is not mentioned as the subject drug. |
| popPK | Morita_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug meropenem, not for the pathogen Streptococcus salivarius. |
| popPK | Muñoz_2024 | irrelevant | 0 | 0 | The paper focuses on the mechanism and efficacy of the antibiotic lolamicin against Gram-negative bacteria in mice, with no pharmacokinetic analysis of Streptococcus salivarius or any quantitative PK parameters for a drug subject. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators and does not contain pharmacokinetic data for Streptococcus salivarius. |
| popPK | Onofrio_1981 | irrelevant | 0 | 0 | This is an immunology study measuring bacterial clearance rates from murine lungs, not a pharmacokinetic study of the drug streptococcus_salivarius. |
| popPK | Ravix_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperacillin in pediatric patients, not streptococcus_salivarius (which is a bacterial species, not a drug). |
| popPK | Schärer_2023 | irrelevant | 0 | 0 | The study is an in-vitro assay for anthelminthic drug activity on Trichuris muris eggs, where Streptococcus salivarius is used as a biological agent (negative control for hatching induction), not as a drug subject to pharmacokinetic analysis. |
| popPK | Shi_2025 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of *Streptococcus salivarius* K12 lozenges on otitis media outcomes (tympanograms, microbiota), not a pharmacokinetic study of drug disposition. |
| popPK | Tanhaieian_2020 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial study evaluating the MIC/MBC of herbal extracts and a peptide on bacteria, including *Streptococcus salivarius* as a test organism, and does not contain any pharmacokinetic data for the drug *Streptococcus salivarius*. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates the influence of gut microbiota (including Streptococcus salivarius) on the pharmacokinetics of tacrolimus, making the drug of interest tacrolimus, not Streptococcus salivarius. |
| popPK | Wen_2026 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of engineered bacterial vesicles on ulcer healing and does not report any pharmacokinetic parameters (CL, V, etc.) for Streptococcus salivarius. |
| PGx | Wu_2022 | not_relevant | 0 | 0 | The paper studies gut microbiota dynamics in hypothyroidism and does not report pharmacokinetic or pharmacodynamic parameters of a drug influenced by genetic variants. |
| popPK | Yenuganti_2021 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and gene expression analysis of a probiotic strain, containing no pharmacokinetic parameters. |
| PGx | Yu_2026 | not_relevant | 0 | 0 | The paper studies microbial starter cultures and their metabolic stability, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals influenced by a human gene variant. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study is an in vitro investigation of the antibacterial activity of bedaquiline against oral bacteria (including Streptococcus salivarius), not a pharmacokinetic study of the bacteria as a drug subject. |
| popPK | van_2004 | irrelevant | 0 | 0 | The paper describes the biochemical and molecular characterization of a levansucrase enzyme from Lactobacillus reuteri, not the pharmacokinetics of Streptococcus salivarius. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bstreptococcus_salivarius%5D&amp;body=Drug%3A%20streptococcus_salivarius%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_streptococcus_salivarius%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
