<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;OSI-930&quot;}]"></div>

# OSI-930

- **generic name:** OSI-930
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05913](https://go.drugbank.com/drugs/DB05913) · **PubChem:** [CID 9868037](https://pubchem.ncbi.nlm.nih.gov/compound/9868037)
- **molar mass:** 443.44 g/mol (C22H16F3N3O2S) — DrugBank

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=osi_930).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FLT1 (inhibitor), FLT4 (inhibitor), KDR (inhibitor), KIT (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:01 | 1:39 | 0/0/0 | 0/0/0 | 0/0/0 | 91,772/783 | einfracz / qwen4.0-35b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 18 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Heikkinen_2025.pdf` | Heikkinen AT et al., Physiologically based pharmacokinetic m…, Drug metabolism and disposi… (2025) | popPK | 7 | [10.1016/j.dmd.2025.100113](https://doi.org/10.1016/j.dmd.2025.100113) | [40683226](https://pubmed.ncbi.nlm.nih.gov/40683226) | OSI-930 is the subject of a human PBPK model with AO-mediated clearance, but no numeric disposition parameter values are provided in the evidence. |
| `Yap_2013.pdf` | Yap TA et al., First-in-human phase I trial of two sch…, Clinical cancer research :… (2013) | popPK | 7 | [10.1158/1078-0432.CCR-12-2258](https://doi.org/10.1158/1078-0432.CCR-12-2258) | [23403628](https://pubmed.ncbi.nlm.nih.gov/23403628) | First-in-human phase I PK study of OSI-930, but the evidence only states exposure increased with dose with no numeric disposition parameter values provided. |

<sub>queue written 2026-12-16 13:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fairhurst_2016 | irrelevant | 1 | 0 | This is a medicinal chemistry paper about IGF-1R inhibitors; osi_930 is not the subject drug and no quantitative PK parameters are reported. |
| popPK | He_2025 | irrelevant | 0 | 0 | This is a computational drug-repositioning transcriptomics study with no pharmacokinetic data or osi_930 disposition parameters. |
| popPK | Heikkinen_2025 | relevant | 7 | 1 | OSI-930 is the subject of a human PBPK model with AO-mediated clearance, but no numeric disposition parameter values are provided in the evidence. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | This is a cervical cancer lncRNA prognostic study; OSI-930 appears only in predicted drug-sensitivity IC50 comparisons, with no pharmacokinetic parameters. |
| PGx | Kuang_2012 | not_relevant | 0 | 0 | The paper describes OSI-930 analogues reversing ABCG2-mediated multidrug resistance via transporter inhibition, not a gene variant/genotype/phenotype effect on a PK or PD parameter of OSI-930. |
| popPK | Macaulay_2016 | irrelevant | 0 | 0 | This is a preclinical efficacy study of osimertinib (AZD9291) in cell lines and xenograft models reporting tumor growth inhibition, not pharmacokinetic disposition parameters. |
| popPK | Macpherson_2013 | irrelevant | 4 | 1 | Phase 1 human study mentions PK profiling and a two-fold OSI-930 exposure increase, but no quantitative disposition parameters (CL, V, Q, ka, or compartmental model) are provided in the evidence. |
| popPK | Mudududdla_2015 | irrelevant | 0 | 0 | In-vitro SAR/cytotoxicity study of OSI-930 analogues with no pharmacokinetic disposition parameters reported. |
| PGx | Mudududdla_2015 | not_relevant | 0 | 0 | The paper describes OSI-930 analogs inhibiting P-gp efflux pumps and VEGFR, but does not report how a gene variant, genotype, or phenotype changes a PK/PD parameter of OSI-930. |
| popPK | Patel_2011 | irrelevant | 0 | 0 | In-vitro SAR and kinase/ABCG2 inhibition study of OSI-930 analogues with no pharmacokinetic disposition parameters. |
| PGx | Patel_2011 | not_relevant | 0 | 0 | This paper describes structure-activity relationship studies of OSI-930 analogues on kinase and ABCG2 inhibition, not pharmacogenomic effects of gene variants on PK/PD parameters. |
| popPK | Poondru_2016 | irrelevant | 0 | 0 | The paper studies linsitinib (an IGF-1R/IR inhibitor), not osi_930; osi_930 is not mentioned anywhere in the evidence. |
| popPK | Stroehlein_2021 | irrelevant | 0 | 0 | This is a living systematic review of vitamin D supplementation for COVID-19 treatment, with no pharmacokinetic study or quantitative disposition parameters for osi_930. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | The quantitative PK values (CL, Vss, AUC, t1/2) are for NCK in rats; OSI-930 is only a co-administered TKI comparator with no PK parameters reported. |
| popPK | Yap_2013 | relevant | 7 | 1 | First-in-human phase I PK study of OSI-930, but the evidence only states exposure increased with dose with no numeric disposition parameter values provided. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bosi_930%5D&amp;body=Drug%3A%20osi_930%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_osi_930%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
