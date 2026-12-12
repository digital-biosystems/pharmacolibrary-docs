<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;1,2-dichlorobenzene&quot;}]"></div>

# 1,2-dichlorobenzene

- **generic name:** 1,2-dichlorobenzene
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13963](https://go.drugbank.com/drugs/DB13963) · **PubChem:** none
- **molar mass:** 147.002 g/mol (C6H4Cl2) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** 1,2-Dichlorobenzene, also named ortho-dichlorobenzene, is an organic compound. It is a non-polar colorless liquid that is miscible in most organic solvents. This derivative of benzene differs from the parent compound by the presence of two adjacent chlorine atoms. 1,2-dichlorobenzene is used as a precursor for agrochemicals, as a solvent for fullerenes, as an insecticide and as an agent to remove carbon-based contamination from metal.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB13963">DrugBank DB13963</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=12_dichlorobenzene).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2E1` substrate | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 23:16 | 3:09 | 0/0/0 | 0/0/0 | 0/0/0 | 79,980/3,605 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 66 matched, 29 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hissink_1997.pdf` | Hissink AM et al., A physiologically based pharmacokinetic…, Toxicology and applied phar… (1997) | popPK | 8 | [10.1006/taap.1997.8184](https://doi.org/10.1006/taap.1997.8184) | [9266803](https://pubmed.ncbi.nlm.nih.gov/9266803) | The paper reports a PB-PK model for 1,2-dichlorobenzene in rats, but the abstract only provides qualitative toxicity predictions (e.g., GSH depletion %) and does not contain explicit numeric PK parameter values (CL, V, Q, ka) or detailed model coefficients. |
| `Zhang_2016.pdf` | Zhang S et al., The effect of natural organic matter on…, Journal of hazardous materi… (2016) | pd | 4 | [10.1016/j.jhazmat.2016.03.017](https://doi.org/10.1016/j.jhazmat.2016.03.017) | [26989981](https://www.ncbi.nlm.nih.gov/pubmed/26989981) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 23:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmed_2012 | irrelevant | 0 | 0 | The study investigates miconazole nitrate, which is a different drug from 12-dichlorobenzene. |
| popPK | Balza_2026 | irrelevant | 0 | 0 | The paper is a review of microneedle platforms for alopecia treatment and does not involve the drug 12-dichlorobenzene. |
| PGx | Bogaards_1995 | not_relevant | 0 | 0 | The paper describes in vitro enzyme selectivity and metabolism pathways but does not report pharmacogenomic variants or their impact on PK/PD parameters in a clinical or patient population context. |
| popPK | Ceballos-Ramirez_2026 | irrelevant | 0 | 0 | The paper describes ecotoxicological tests (growth and reproduction) in Daphnia magna, not a pharmacokinetic study with quantitative disposition parameters for 1,2-dichlorobenzene. |
| popPK | Feng_2015 | irrelevant | 0 | 0 | The paper reports on the abiotic degradation of 3,4-dichloroaniline where 1,2-dichlorobenzene is merely an identified intermediate, not a study of its pharmacokinetics. |
| popPK | Hernandez-Leyva_2026 | irrelevant | 0 | 0 | The paper is a microbiome/breath volatilome study and does not report pharmacokinetic parameters for 1,2-dichlorobenzene. |
| popPK | Hissink_1997 | relevant | 8 | 1 | The paper reports a PB-PK model for 1,2-dichlorobenzene in rats, but the abstract only provides qualitative toxicity predictions (e.g., GSH depletion %) and does not contain explicit numeric PK parameter values (CL, V, Q, ka) or detailed model coefficients. |
| popPK | Kadyrov_2025 | irrelevant | 0 | 0 | The paper describes a clinical chemistry atlas of toxicity in rats, focusing on organ-specific toxicity markers (e.g., bilirubin, AST) rather than the pharmacokinetic parameters (CL, V, etc.) of 1,2-dichlorobenzene. |
| popPK | Kramer_2010 | irrelevant | 0 | 0 | The study is an in vitro mechanistic/methodological development for dosing consistency in cell assays, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Mejdrová_2023 | irrelevant | 0 | 0 | The paper reports on the discovery of CAR agonists and their activity, not the pharmacokinetics of 1,2-dichlorobenzene. |
| popPK | Ran_2004 | irrelevant | 0 | 0 | The study investigates sorption and desorption mechanisms of 1,2-dichlorobenzene on kerogen in an environmental context, not pharmacokinetics. |
| popPK | Spell_1998 | irrelevant | 0 | 0 | The study is an analytical method development for clonazepam where 1,2-dichlorobenzene is used only as an internal standard, containing no pharmacokinetic data for 1,2-dichlorobenzene. |
| popPK | Su_2026 | irrelevant | 0 | 0 | The study focuses on the discovery of inhibitors for bacterial methionyl-tRNA synthetase (AZD8186 and MRS-9) and does not involve the pharmacokinetics of 1,2-dichlorobenzene. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The study is an ecotoxicology/bioaccumulation experiment in algae, not a pharmacokinetic study for humans or animals, and does not report PK parameters like CL or V. |
| popPK | Ziagova_2010 | irrelevant | 0 | 0 | This is a microbiological biodegradation study, not a pharmacokinetic study. |
| popPK | unknown_1985 | irrelevant | 0 | 0 | The paper is a chronic toxicity and carcinogenicity study in rats and mice, reporting histopathological and survival data, but contains no pharmacokinetic parameters (CL, V, t1/2) for 1,2-dichlorobenzene. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B12_dichlorobenzene%5D&amp;body=Drug%3A%2012_dichlorobenzene%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_12_dichlorobenzene%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
