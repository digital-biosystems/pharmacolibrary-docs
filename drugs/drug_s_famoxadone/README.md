<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(S)-famoxadone&quot;}]"></div>

# (S)-famoxadone

- **generic name:** (S)-famoxadone
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB07778](https://go.drugbank.com/drugs/DB07778) · **PubChem:** [CID 446845](https://pubchem.ncbi.nlm.nih.gov/compound/446845)
- **molar mass:** 374.3893 g/mol (C22H18N2O4) — DrugBank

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
| 2026-12-17 10:50 | 1:47 | 0/0/0 | 0/0/0 | 0/0/0 | 63,848/2,951 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 28 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `LaMondia_2014.pdf` | LaMondia JA, Fungicide Efficacy Against Calonectria…, Plant disease (2014) | pd | 4 | [10.1094/PDIS-04-13-0373-RE](https://doi.org/10.1094/PDIS-04-13-0373-RE) | [30708594](https://www.ncbi.nlm.nih.gov/pubmed/30708594) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-17 10:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2025 | irrelevant | 0 | 0 | This is a pesticide design/synthesis paper reporting fungicidal EC50 values; famoxadone is only a comparator fungicide, and no pharmacokinetic or disposition parameters are reported. |
| popPK | Chin_2001 | irrelevant | 0 | 0 | This paper studies fungal sensitivity/resistance to trifloxystrobin in banana pathogens; famoxadone is only mentioned as a cross-resistance comparator, with no pharmacokinetic data whatsoever. |
| PGx | Cohen_2021 | not_relevant | 0 | 0 | The paper studies fungicide efficacy against different P. infestans genotypes (pathogen), not a host pharmacogenomic effect on PK/PD parameters of famoxadone in a patient/organism. |
| popPK | Daly_2020 | irrelevant | 0 | 0 | This paper is about a bio-responsive NIR fluorophore conjugate for tumor imaging guided by the EPR effect; famoxadone is not studied and no pharmacokinetic parameters are reported. |
| popPK | Dhanalakshmi_2021 | irrelevant | 0 | 0 | This paper is about artificial neural network-based virtual screening for SARS-CoV-2 furin inhibitors; famoxadone is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Dhanalakshmi_2022 | irrelevant | 0 | 0 | This paper is about SARS-CoV-2 furin inhibitors and drug repurposing; famoxadone is not studied and no pharmacokinetic parameters are reported. |
| popPK | LaMondia_2014 | irrelevant | 0 | 0 | no_text gate: only 87 chars of text extracted (&lt; 400) |
| popPK | Li_2023 | irrelevant | 0 | 0 | Famoxadone is only mentioned as a commercial fungicide comparator; the paper is about novel antifungal compound synthesis and activity, with no pharmacokinetic parameters for famoxadone. |
| popPK | Li_2024 | irrelevant | 0 | 0 | Famoxadone is mentioned only as a comparator fungicide in an antifungal activity study of novel compounds; no pharmacokinetic parameters are reported. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | This is a pesticide synthesis and antifungal activity study (EC50 values against plant pathogens), not a pharmacokinetic study; famoxadone is mentioned only as a comparator fungicide with no PK parameters reported. |
| popPK | Marbán-González_2025 | irrelevant | 0 | 0 | This paper is about structure-activity relationships and focused library design for S. aureus FabI inhibitors; famoxadone is not studied and no pharmacokinetic parameters are reported. |
| popPK | Miao_2024 | irrelevant | 0 | 0 | This is a plant pathology study on famoxadone-resistant mutants of Phytophthora litchii, with no pharmacokinetic parameters for famoxadone in any animal or human. |
| popPK | Pasche_2005 | irrelevant | 0 | 0 | This is a fungicide sensitivity/resistance study on Alternaria solani (a plant pathogen), not a pharmacokinetic study; no disposition parameters are reported. |
| popPK | Sharma_2024 | irrelevant | 0 | 0 | This paper is about data mining of PubChem bioassays for OXPHOS inhibitors against ovarian cancer; famoxadone is not studied pharmacokinetically and no PK parameters are reported. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | Famoxadone is mentioned only as a strobilurin fungicide tested for cross-resistance in a phytopathogen; no pharmacokinetic parameters for famoxadone are reported. |
| popPK | Wheeler_2023 | irrelevant | 0 | 0 | This paper is about macrofilaricidal drug screening for filariasis and has no connection to famoxadone pharmacokinetics or any quantitative PK parameters. |
| popPK | Xiao_2024 | irrelevant | 3 | 2 | The study focuses on stereoselective cytotoxicity (ferroptosis) and metabolic behavior; while bioavailability is mentioned qualitatively (6-fold difference), no quantitative PK parameters (CL, V, t1/2, AUC values) are present in the provided evidence. |
| PGx | Xiao_2024 | not_relevant | 0 | 0 | This paper studies stereoselective enantiomer differences (R- vs S-famoxadone) in toxicity and pharmacokinetics, not pharmacogenomic effects (i.e., no gene variant/genotype/phenotype of the host influencing PK or PD of s_famoxadone). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bs_famoxadone%5D&amp;body=Drug%3A%20s_famoxadone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_s_famoxadone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
