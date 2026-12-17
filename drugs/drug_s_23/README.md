<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;S-23&quot;}]"></div>

# S-23

- **generic name:** S-23
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB07419](https://go.drugbank.com/drugs/DB07419) · **PubChem:** [CID 24892822](https://pubchem.ncbi.nlm.nih.gov/compound/24892822)
- **molar mass:** 416.754 g/mol (C18H13ClF4N2O3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/S-23_%28drug%29">Wikipedia</a></small></p>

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
| 2026-12-17 12:28 | 3:39 | 0/0/0 | 0/0/0 | 0/0/0 | 89,261/6,640 | einfracz / qwen4.0-35b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 24 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hutler_2013.pdf` | Hutler Wolkowicz IR et al., Lethal and sublethal toxicity of the in…, Journal of hazardous materi… (2013) | pd | 5 | [10.1016/j.jhazmat.2013.10.018](https://doi.org/10.1016/j.jhazmat.2013.10.018) | [24231313](https://www.ncbi.nlm.nih.gov/pubmed/24231313) | metadata signals extractable PD data (EC50) |
| `Giannola_2008.pdf` | Giannola LI et al., Ocular gelling microspheres: in vitro p…, Journal of ocular pharmacol… (2008) | pd | 4 | [10.1089/jop.2007.0113](https://doi.org/10.1089/jop.2007.0113) | [18355132](https://www.ncbi.nlm.nih.gov/pubmed/18355132) | metadata signals extractable PD data (turnovermodel) |
| `Negron_2014.pdf` | Negron L et al., Ovine forestomach matrix biomaterial is…, International wound journal (2014) | pd | 4 | [10.1111/j.1742-481X.2012.01106.x](https://doi.org/10.1111/j.1742-481X.2012.01106.x) | [23116239](https://www.ncbi.nlm.nih.gov/pubmed/23116239) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-17 12:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akita_2001 | irrelevant | 0 | 0 | This paper studies taurocholate (a bile acid) disposition in Mrp2-deficient rats; s_23 is not mentioned or studied anywhere in the evidence. |
| popPK | Bassett_2026 | irrelevant | 0 | 0 | This paper is about nitrogen isotope chronologies in Swedish boreal forests and ecosystem oligotrophication; it has nothing to do with pharmacokinetics or any drug. |
| popPK | Couffignal_2019 | irrelevant | 0 | 0 | The study is about sustained-release lithium, not s_23; no PK parameters for s_23 are reported. |
| popPK | Giannola_2008 | irrelevant | 0 | 0 | This is an in vitro ocular drug delivery study of norfloxacin microspheres, not a pharmacokinetic study of s_23; no PK parameters are reported. |
| popPK | He_1993 | irrelevant | 0 | 0 | This is a structure-activity relationship (SAR) and receptor binding study, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Hutler_2013 | irrelevant | 0 | 0 | This paper studies epichlorohydrin toxicity in amphibian embryos; s_23 is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Kaptein_2011 | irrelevant | 0 | 0 | This is a medicinal chemistry drug discovery paper focused on MK2 inhibitor design and potency; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for s_23. |
| popPK | Kottenberg-Assenmacher_2009 | irrelevant | 0 | 0 | This paper is about hemodynamics (critical closing pressure, vascular resistance models) and does not involve any pharmacokinetic study or drug disposition parameters for s_23. |
| popPK | Leonard_2023 | irrelevant | 0 | 0 | This paper is about bolus clearance ratio in dysphagia (swallowing study), not pharmacokinetics of any drug; no PK parameters or drug named s_23 are present. |
| popPK | Lin_2010 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on xanthine oxidase inhibition and ROS/cell death in urothelial and bladder cancer cell lines; no pharmacokinetic parameters or compartmental modeling are reported for any drug. |
| PGx | Mallick_2012 | not_relevant | 2 | 1 | This is a molecular epidemiology/surveillance study of pfcrt and pfmdr1 mutation frequencies in P. falciparum isolates; it does not report a pharmacogenomic effect on a PK or PD parameter of chloroquine (no fitted effect size linking genotype to a PK/PD measure). |
| popPK | Negron_2014 | irrelevant | 0 | 0 | This paper is about ovine forestomach matrix biomaterial inhibiting MMPs and neutrophil elastase; it has no pharmacokinetic study and no relation to drug s_23. |
| popPK | Rew_2012 | irrelevant | 0 | 0 | This is a medicinal chemistry paper focused on synthesis and in vitro SAR of 11β-HSD1 inhibitors; no pharmacokinetic disposition parameters are reported for s_23. |
| popPK | Schmidt_1989 | irrelevant | 0 | 0 | This paper studies osteocalcin, alkaline phosphatase, and parathyroid hormone levels after renal transplantation; no pharmacokinetic parameters for any drug are reported. |
| popPK | Smith_2000 | irrelevant | 0 | 0 | The study concerns warfarin enantiomers in cats; s_23 is not the subject drug and no PK parameters for s_23 are reported. |
| popPK | Straub_1994 | irrelevant | 0 | 0 | This study examines digoxin-like immunoreactive factor (DLIF) and diabetic complications, not pharmacokinetics of any drug called s_23; no PK parameters are reported. |
| popPK | Thilmany_2026 | irrelevant | 0 | 0 | This is an in vitro proteomics study examining protein expression changes in neural progenitor cells treated with S-23; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported or referenced. |
| popPK | Tătaru_2025 | irrelevant | 2 | 1 | The study concerns metformin and a synthetic sulfonamide (S) in diabetic rats; s_23 is not identified as the subject drug, and no full PK parameter set (CL, V, Q, ka, t½) is reported for it. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of propranolol's effects on sodium channels, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka) are reported for any drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_23%5D&amp;body=Drug%3A%20s_23%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_s_23%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
