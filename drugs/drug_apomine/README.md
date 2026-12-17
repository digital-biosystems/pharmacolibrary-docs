<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Apomine&quot;}]"></div>

# Apomine

- **generic name:** Apomine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12276](https://go.drugbank.com/drugs/DB12276) · **PubChem:** [CID 176405](https://pubchem.ncbi.nlm.nih.gov/compound/176405)
- **molar mass:** 562.665 g/mol (C28H52O7P2) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| apomine | parent | 562.665 | C28H52O7P2 | DrugBank | [176405](https://pubchem.ncbi.nlm.nih.gov/compound/176405) | Bonate_2004 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Bonate_2004_nlmixr2lib](drugs/drug_apomine/Apomine_Bonate2004_nlmixr2lib.md) | — | nonlinear / manual (no model) | 5 | Bonate PL et al., Population pharmacokinetics of APOMINE:…, British journal of clinical… (2004) | [10.1111/j.1365-2125.2004.02111.x](https://doi.org/10.1111/j.1365-2125.2004.02111.x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:25 | 2:06 | 1/0/0 | 0/0/0 | 0/0/0 | 33,743/8,347 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bonate_2004.pdf` | Bonate PL et al., Population pharmacokinetics of APOMINE:…, British journal of clinical… (2004) | popPK | 10 | [10.1111/j.1365-2125.2004.02111.x](https://doi.org/10.1111/j.1365-2125.2004.02111.x) | [15255796](https://pubmed.ncbi.nlm.nih.gov/15255796) | The paper reports a population pharmacokinetic model for apomine with specific numeric values for clearance, volume of distribution, and half-life in the abstract. |
| `Alberts_2001.pdf` | Alberts DS et al., Phase I pharmacokinetic trial and corre…, Clinical cancer research :… (2001) | popPK | 8 |  | [11350890](https://pubmed.ncbi.nlm.nih.gov/11350890) | The study reports quantitative PK parameters (Cmax, AUC, t1/2) for apomine in humans, but lacks specific clearance (CL) or volume (V) values. |

<sub>queue written 2026-12-15 17:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Bonate_2004 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics of apomine but does not investigate or report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bapomine%5D&amp;body=Drug%3A%20apomine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_apomine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
