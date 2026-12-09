<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R05D&quot;,&quot;href&quot;:&quot;atc/R05D.md&quot;},{&quot;label&quot;:&quot;gefapixant&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Gefapixant_Chawla2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chawla_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_gefapixant/Gefapixant_Chawla2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# gefapixant

- **generic name:** gefapixant
- **ATC codes:** `R05DB29`
- **DrugBank:** [DB15097](https://go.drugbank.com/drugs/DB15097) · **PubChem:** none
- **molar mass:** 353.4 g/mol (C14H19N5O4S) — DrugBank
- **groups:** approved, investigational

## About

Gefapixant is a cough suppressant used to treat chronic cough. It is given orally as a film-coated tablet. It is authorised for medical use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q94572860](https://www.wikidata.org/wiki/Q94572860), [Wikipedia](https://en.wikipedia.org/wiki/Gefapixant?oldid=1370313224) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| gefapixant | parent | 353.4 | C14H19N5O4S | DrugBank | — | Chawla_2023 |

## Start here

> **Chawla_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Healthy volunteers (n = 121) and adults with refractory or unexplained chronic cough (n = 1497), n = 1618. [Run it in the simulator](drugs/drug_gefapixant/Gefapixant_Chawla2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_gefapixant/Gefapixant_Chawla2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Chawla_2023_nlmixr2lib](drugs/drug_gefapixant/Gefapixant_Chawla2023_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, oral | 6 | Chawla A et al., Population pharmacokinetic analysis of…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12978](https://doi.org/10.1002/psp4.12978) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ishiura_2023_VAS](drugs/drug_gefapixant/pd_Ishiura_2023_VAS.md) | visual analog scale for cough ← gefafpixant · model not identified | — | Ishiura Y et al., Efficacy of gefapixant, a P2X, The Journal of internationa… (2023) | [10.1177/03000605231194890](https://doi.org/10.1177/03000605231194890) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=gefapixant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| distribution | mammary gland | `ABCG2` substrate | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` substrate | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate, `SLC47A1` substrate, `SLC47A2` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCG2` substrate, `SLC47A1` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: P2RX2 (target), P2RX3 (inhibitor), P2RX3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:10 | 0:00 | 1/0/0 | 1/0/0 | 0/0/0 | 1,694/69 | einfracz / qwen3.8-27b | 3 | 1/1 | 2/1 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Danielak_2026_PAGE | irrelevant | 1 | 0 | The paper uses gefapixant as a case study for a bioequivalence/dissolution software tool and does not report original quantitative PK parameter values for gefapixant. |
| popPK | Nussbaum_2022 | relevant | 10 | 2 | The study is a clinical PK study of gefapixant, but the evidence only provides relative exposure folds and percentage changes in clearance, lacking absolute numeric values for CL, V, or t1/2 which are likely in the full text or supplementary figures not included. |
| popPK | Nussbaum_2022_4 | irrelevant | 0 | 0 | no_text gate: only 174 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgefapixant%5D&amp;body=Drug%3A%20gefapixant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_gefapixant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 22:27 UTC</sub>
