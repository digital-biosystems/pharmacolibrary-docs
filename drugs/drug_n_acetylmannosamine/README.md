<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N-acetylmannosamine&quot;}]"></div>

# N-acetylmannosamine

- **generic name:** N-acetylmannosamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12536](https://go.drugbank.com/drugs/DB12536) · **PubChem:** [CID 65150](https://pubchem.ncbi.nlm.nih.gov/compound/65150)
- **molar mass:** 221.2078 g/mol (C8H15NO6) — DrugBank
- **groups:** investigational

## About

**Description.** N-acetylmannosamine is under investigation for the other of GNE Myopathy.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12536">DrugBank DB12536</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ManNAc | parent | 221.208 | C8H15NO6 | DrugBank | [65150](https://pubchem.ncbi.nlm.nih.gov/compound/65150) | VanWart_2017_ACoP |
| n-acetylmannosamine | parent | 221.208 | C8H15NO6 | DrugBank | [65150](https://pubchem.ncbi.nlm.nih.gov/compound/65150) | VanWart_2021 |
| Neu5Ac | metabolite | 309.271 | C11H19NO9 | PubChem | [439197](https://pubchem.ncbi.nlm.nih.gov/compound/439197) | VanWart_2017_ACoP |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl, Vd</sub> | [VanWart_2017_ACoP_reference](drugs/drug_n_acetylmannosamine/NAcetylmannosamine_VanWart2017_reference.md) | held back | 1-compartment, oral | 2 | Scott Van Wart et al., Semi-Mechanistic Pharmacokinetic Model… (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states precursor1, central_neu5ac</sub> | [VanWart_2021_nlmixr2lib](drugs/drug_n_acetylmannosamine/NAcetylmannosamine_VanWart2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | VanWart (2021) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 03:36 | 0:32 | 2/0/0 | 0/0/0 | 0/0/0 | 13,775/3,880 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 13 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `VanWart_2017_ACoP.pdf` | Scott Van Wart et al., Semi-Mechanistic Pharmacokinetic Model… (2017) | popPK | 10 |  |  | The paper reports a population PK model for ManNAc in human subjects with specific numeric values for CL/F (645 L/hr), V/F (526 L), and initial concentrations in the text. |

<sub>queue written 2026-12-08 03:36 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bn_acetylmannosamine%5D&amp;body=Drug%3A%20n_acetylmannosamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_n_acetylmannosamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 03:36 UTC</sub>
