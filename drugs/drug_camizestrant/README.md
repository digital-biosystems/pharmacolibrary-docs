<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L02B&quot;,&quot;href&quot;:&quot;atc/L02B.md&quot;},{&quot;label&quot;:&quot;camizestrant&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Camizestrant_IrurzunArana2023_reference&quot;,&quot;label&quot;:&quot;IrurzunArana_2023_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_camizestrant/Camizestrant_IrurzunArana2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# camizestrant

- **generic name:** camizestrant
- **ATC codes:** `L02BA05`
- **DrugBank:** [DB19218](https://go.drugbank.com/drugs/DB19218) · **PubChem:** none
- **molar mass:** 476.524 g/mol (C24H28F4N6) — DrugBank

## About

Camizestrant is an oral anti-estrogen drug used to treat breast cancer. It is administered as an oral medication. The drug has received approval in the European Union and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q124721211](https://www.wikidata.org/wiki/Q124721211), [Wikipedia](https://en.wikipedia.org/wiki/Camizestrant?oldid=1383698527) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| camizestrant | parent | 476.524 | C24H28F4N6 | DrugBank | — | IrurzunArana_2023_PAGE, Richardson_2025 |

## Start here

> **IrurzunArana_2023_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> post-menopausal women with ER+/HER2- advanced breast cancer. [Run it in the simulator](drugs/drug_camizestrant/Camizestrant_IrurzunArana2023_reference.md?tab=Simulation) · [record](drugs/drug_camizestrant/Camizestrant_IrurzunArana2023_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [IrurzunArana_2023_PAGE_reference](drugs/drug_camizestrant/Camizestrant_IrurzunArana2023_reference.md) | ▶ model + simulator | 2-compartment, oral | 5 | Itziar Irurzun-Arana et al., Population PK modelling of camizestrant…, PAGE (2023) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3</sub> | [Richardson_2025_nlmixr2lib](drugs/drug_camizestrant/Camizestrant_Richardson2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Richardson (2025) | — |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=camizestrant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| distribution | mammary gland | `ABCG2` inhibitor | not captured |
| distribution | placenta | `ABCB1` inhibitor/substrate | not captured |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |
| metabolism | brain | `CYP2D6` inhibitor | not captured |
| metabolism | kidney | `CYP3A5` inhibitor/substrate, `UGT2B7` inhibitor | not captured |
| metabolism | liver | `CYP1A2` inducer, `CYP2B6` inducer/inhibitor, `CYP2C19` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor, `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `SLCO1B1` inhibitor, `UGT1A1` inhibitor, `UGT1A4` substrate, `UGT2B7` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `CYP3A5` inhibitor/substrate, `UGT1A1` inhibitor, `UGT2B7` inhibitor | not captured |
| excretion | kidney | `ABCB1` inhibitor/substrate | not captured |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | not captured |

<sub>Actors without a tissue in the table: ESR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:12 | 0:21 | 2/0/0 | 0/0/0 | 0/0/0 | 8,355/3,807 | einfracz / qwen3.8-27b | 6 | 0/0 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `IrurzunArana_2023_PAGE.pdf` | Itziar Irurzun-Arana et al., Population PK modelling of camizestrant…, PAGE (2023) | popPK | 10 |  |  | The evidence provides explicit numeric values for population PK parameters (CL, Vc, Vp, Q, KA) for camizestrant. |

<sub>queue written 2026-12-07 08:12 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Richardson_2024_PAGE | irrelevant | 2 | 0 | The paper is a methodological study demonstrating an automated modeling tool, using camizestrant as one of several test datasets, but it does not report specific quantitative PK parameter values (e.g., CL, V) for camizestrant in the text provided. |
| popPK | Voulgarelis_2025_PAGE | irrelevant | 2 | 0 | The paper describes a translational PK/PD model using preclinical mouse data and referencing a separate human popPK model, but it does not report quantitative disposition parameters (CL, V, ka) for camizestrant in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcamizestrant%5D&amp;body=Drug%3A%20camizestrant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_camizestrant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:12 UTC</sub>
