<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;ezetimibe&quot;}]"></div>

# ezetimibe

- **generic name:** ezetimibe
- **ATC codes:** `C10AX09`, `C10BA02`, `C10BA05`, `C10BA06`, `C10BA10`, `C10BA11`, `C10BA12`, `C10BA13`
- **DrugBank:** [DB00973](https://go.drugbank.com/drugs/DB00973) · **PubChem:** [CID 150311](https://pubchem.ncbi.nlm.nih.gov/compound/150311)
- **molar mass:** 409.4252 g/mol (C24H21F2NO3) — DrugBank
- **groups:** approved, investigational

## About

Ezetimibe is a lipid-regulating agent used to treat high blood cholesterol and other lipid abnormalities. It is administered orally in tablet or capsule forms. It is available as a generic medication and is widely used in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q417997](https://www.wikidata.org/wiki/Q417997), [Wikipedia](https://en.wikipedia.org/wiki/Ezetimibe?oldid=1363003390) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ezetimibe | parent | 409.425 | C24H21F2NO3 | DrugBank | [150311](https://pubchem.ncbi.nlm.nih.gov/compound/150311) | Vargo_2014 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [Vargo_2014_nlmixr2lib_statins_mbma](drugs/drug_ezetimibe/Ezetimibe_Vargo2014_nlmixr2lib_statins_mbma.md) | — | nonlinear / manual (no model) | 0 | Vargo (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ezetimibe).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCC2` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | kidney | `UGT2B7` substrate | DrugBank actor |
| metabolism | liver | `CYP2C8` inhibitor, `CYP3A4` inhibitor, `SLCO1B1` substrate, `UGT1A1` substrate, `UGT1A3` substrate, `UGT2B15` substrate, `UGT2B7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor, `UGT1A1` substrate, `UGT2B7` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate, `ABCC2` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCB11` substrate, `ABCC2` substrate, `ABCC3` substrate, `ABCG2` substrate | DrugBank actor |
| excretion | small intestine | `ABCC3` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ANPEP (other), NPC1L1 (inhibitor), SOAT1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 08:39 | 0:00 | 1/0/0 | 0/0/0 | 0/0/0 | 1,045/82 | einfracz / qwen3.8-27b | 6 | 0/0 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 53 matched, 10 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ezzet_2001_PAGE.pdf` | F. Ezzet et al., Assessing the Magnitude of Enterohepati…, PAGE (2001) | popPK | 5 |  |  | The paper is a population PK study of ezetimibe in humans, but the only specific numeric values provided are the percent recycled and CVs; the actual clearance (CL) and volume (V) parameter estimates are not reported in the evidence. |

<sub>queue written 2026-12-08 08:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ezzet_2001_PAGE | relevant | 5 | 1 | The paper is a population PK study of ezetimibe in humans, but the only specific numeric values provided are the percent recycled and CVs; the actual clearance (CL) and volume (V) parameter estimates are not reported in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bezetimibe%5D&amp;body=Drug%3A%20ezetimibe%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ezetimibe%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
