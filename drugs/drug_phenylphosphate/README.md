<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Phenylphosphate&quot;}]"></div>

# Phenylphosphate

- **generic name:** Phenylphosphate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03298](https://go.drugbank.com/drugs/DB03298) · **PubChem:** [CID 12793](https://pubchem.ncbi.nlm.nih.gov/compound/12793)
- **molar mass:** 174.0911 g/mol (C6H7O4P) — DrugBank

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
| 2026-12-15 15:47 | 3:16 | 0/0/0 | 0/0/0 | 0/0/0 | 82,421/2,976 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 21 matched, 22 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shi_2024.pdf` | Shi H et al., Developmental toxicity of an emerging o…, The Science of the total en… (2024) | pd | 4 | [10.1016/j.scitotenv.2024.175645](https://doi.org/10.1016/j.scitotenv.2024.175645) | [39173757](https://www.ncbi.nlm.nih.gov/pubmed/39173757) | metadata signals extractable PD data (EC50) |
| `Zhao_1999.pdf` | Zhao XJ et al., An in vitro study on the metabolism and…, Drug metabolism and disposi… (1999) | pd | 4 |  | [10383920](https://www.ncbi.nlm.nih.gov/pubmed/10383920) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 15:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bjerrum_1983 | irrelevant | 0 | 0 | The paper describes an immunoassay method where para-nitrophenyl-phosphate is used as a chromogenic substrate, not as a drug subject to pharmacokinetic analysis. |
| popPK | Castro-Suárez_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nimotuzumab, not phenylphosphate (which is only mentioned as a reagent in the assay). |
| popPK | DCruz_1999 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro/in-vivo activity of a specific zidovudine derivative (WHI-07), not the pharmacokinetics of the drug phenylphosphate. |
| popPK | DCruz_2000 | irrelevant | 0 | 0 | The paper is a toxicity study of a zidovudine derivative (WHI-07) and does not report pharmacokinetic parameters for phenylphosphate. |
| popPK | DCruz_2000_2 | irrelevant | 0 | 0 | The study is a toxicity assessment of a zidovudine derivative (WHI-05) and does not report pharmacokinetic parameters for phenylphosphate. |
| popPK | Hastedt_2003 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on channel inhibition and does not report pharmacokinetic parameters for phenylphosphate. |
| popPK | Jia_2022 | irrelevant | 0 | 0 | The paper is an environmental toxicology study identifying contaminants in house dust and measuring their receptor binding activity (IC50), not a pharmacokinetic study of phenylphosphate. |
| popPK | Lange_2002 | irrelevant | 0 | 0 | The paper describes X-ray crystallographic structures of protein-inhibitor complexes and does not report pharmacokinetic parameters for phenylphosphate. |
| popPK | McGuigan_1998 | irrelevant | 0 | 0 | The paper focuses on the synthesis and in-vitro antiviral activity of phosphate ester prodrugs of netivudine, not the pharmacokinetics of phenylphosphate. |
| popPK | Mills_2012 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological evaluation of InsP3R antagonists, not the pharmacokinetics of phenylphosphate. |
| popPK | Shi_2024 | irrelevant | 0 | 0 | The study focuses on the developmental toxicity of organophosphate esters (BEHPP and EHDPP) in zebrafish, not the pharmacokinetics of phenylphosphate. |
| popPK | Taylor_1998 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic inhibition of PTP1B by phosphonic acid derivatives, not the pharmacokinetics of the drug phenylphosphate. |
| popPK | Van_2016 | irrelevant | 0 | 0 | The study focuses on the biotransformation of aryl phosphate flame retardants (TPHP and EHDPHP) in vitro, not the pharmacokinetics of the drug phenylphosphate. |
| popPK | Venkatachalam_1998 | irrelevant | 0 | 0 | The paper studies the anti-HIV activity and metabolism of d4T-phenyl phosphate derivatives, not the pharmacokinetics of the drug phenylphosphate. |
| popPK | Zhao_1999 | irrelevant | 0 | 0 | The study is an in vitro investigation of rokitamycin metabolism, and phenylphosphate (bis-nitro-phenylphosphate) is used only as an esterase inhibitor, not as the subject drug for PK parameter estimation. |
| PGx | Zhao_1999 | not_relevant | 0 | 0 | The study investigates the metabolism of rokitamycin and does not report any pharmacogenomic effects on the PK/PD of phenylphosphate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenylphosphate%5D&amp;body=Drug%3A%20phenylphosphate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phenylphosphate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
