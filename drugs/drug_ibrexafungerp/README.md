<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J02A&quot;,&quot;href&quot;:&quot;atc/J02A.md&quot;},{&quot;label&quot;:&quot;ibrexafungerp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ibrexafungerp_Wang2025_reference&quot;,&quot;label&quot;:&quot;Wang_2025_PAGE_3_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ibrexafungerp/Ibrexafungerp_Wang2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# ibrexafungerp

- **generic name:** ibrexafungerp
- **ATC codes:** `J02AX07`
- **DrugBank:** [DB12471](https://go.drugbank.com/drugs/DB12471) · **PubChem:** [CID 46871657](https://pubchem.ncbi.nlm.nih.gov/compound/46871657)
- **molar mass:** 730.051 g/mol (C44H67N5O4) — DrugBank
- **groups:** approved

## About

Ibrexafungerp is an antifungal medication used to treat vaginal yeast infections. It is administered as an oral tablet. An intravenous formulation is being tested in clinical trials. The drug is authorised for medical use in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27273787](https://www.wikidata.org/wiki/Q27273787), [Wikipedia](https://en.wikipedia.org/wiki/Ibrexafungerp?oldid=1328963319) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ibrexafungerp | parent | 730.051 | C44H67N5O4 | DrugBank | [46871657](https://pubchem.ncbi.nlm.nih.gov/compound/46871657) | Wang_2025_PAGE_3 |

## Start here

> **Wang_2025_PAGE_3_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> healthy volunteers. [Run it in the simulator](drugs/drug_ibrexafungerp/Ibrexafungerp_Wang2025_reference.md?tab=Simulation) · [record](drugs/drug_ibrexafungerp/Ibrexafungerp_Wang2025_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Wang_2025_PAGE_3_reference](drugs/drug_ibrexafungerp/Ibrexafungerp_Wang2025_reference.md) | ▶ model + simulator | 2-compartment, IV | 6 | Qianwen Wang et al., Population Pharmacokinetics Modelling o…, PAGE (2025) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ibrexafungerp).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate/transporter | DrugBank actor |
| distribution | blood | `ALB` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate/transporter | DrugBank actor |
| distribution | placenta | `ABCB1` substrate/transporter | DrugBank actor |
| distribution | testis | `ABCB1` substrate/transporter | DrugBank actor |
| metabolism | liver | `CYP2C8` inhibitor, `CYP3A4` inhibitor/substrate, `SLCO1B3` inhibitor, `SULT1A1` substrate, `UGT1A1` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `SULT1A1` substrate, `UGT1A1` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate/transporter | DrugBank actor |
| excretion | liver | `ABCB1` substrate/transporter | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 02:27 | 0:21 | 1/0/0 | 0/0/0 | 0/0/0 | 11,359/3,332 | einfracz / qwen3.8-27b | 2 | 0/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wang_2025_PAGE_3.pdf` | Qianwen Wang et al., Population Pharmacokinetics Modelling o…, PAGE (2025) | popPK | 10 |  |  | The evidence contains explicit quantitative population pharmacokinetic parameters (CL, V2, Q, V3, MTT, F1) for ibrexafungerp in healthy human volunteers. |

<sub>queue written 2026-12-07 02:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Spec_2019 | relevant | 9 | 2 | The paper describes a population pharmacokinetic analysis for ibrexafungerp, but the abstract only reports the predicted proportion of patients achieving target exposure and dose recommendations, without providing specific numeric values for clearance, volume, or other PK parameters which are likely in the full text or supplementary materials not fully detailed in the evidence. |
| popPK | Yang_2026_PAGE | relevant | 8 | 2 | The paper describes a PBPK model for ibrexafungerp validated with clinical PK data, but specific quantitative parameter values (CL, V, etc.) are not explicitly listed in the provided evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bibrexafungerp%5D&amp;body=Drug%3A%20ibrexafungerp%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ibrexafungerp%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 02:26 UTC</sub>
