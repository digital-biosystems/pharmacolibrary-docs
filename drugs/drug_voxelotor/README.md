<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;voxelotor&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Voxelotor_Savic2022_reference&quot;,&quot;label&quot;:&quot;Savic_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_voxelotor/Voxelotor_Savic2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# voxelotor

- **generic name:** voxelotor
- **ATC codes:** `B06AX03`
- **DrugBank:** [DB14975](https://go.drugbank.com/drugs/DB14975) · **PubChem:** none
- **molar mass:** 337.379 g/mol (C19H19N3O3) — DrugBank

## About

<p><b>Description (Wikipedia).</b> Voxelotor, sold under the brand name Oxbryta, is a medication used for the treatment of sickle cell disease. Voxelotor is the first hemoglobin oxygen-affinity modulator. Voxelotor has been shown to have disease-modifying potential by increasing hemoglobin levels and decreasing hemolysis indicators in sickle cell patients. It initially appeared to have an acceptable safety profile in sickle cell patients and healthy volunteers, without any dose-limiting toxicity noted in clinical trials. It was developed by Global Blood Therapeutics, a subsidiary of Pfizer.</p>

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Voxelotor?oldid=1329070332">Wikipedia</a> · <a href="https://www.wikidata.org/wiki/Q60761545">Wikidata</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| voxelotor | parent | 337.379 | C19H19N3O3 | DrugBank | — | Savic_2022 |

## Start here

> **Savic_2022_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> adults and adolescents with sickle cell disease. [Run it in the simulator](drugs/drug_voxelotor/Voxelotor_Savic2022_reference.md?tab=Simulation) · [record](drugs/drug_voxelotor/Voxelotor_Savic2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states effect</sub> | [Savic_2022_nlmixr2lib](drugs/drug_voxelotor/Voxelotor_Savic2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Savic RM et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12731](https://doi.org/10.1002/psp4.12731) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: cross_check_disputed</sub> | [↳ reference](drugs/drug_voxelotor/Voxelotor_Savic2022_reference.md) | ▶ model + simulator | 2-compartment, oral | 6 (+1 cov.) |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Green_2022_CFB_Hb](drugs/drug_voxelotor/pd_Green_2022_CFB_Hb.md) | change from baseline hemoglobin ← voxelotor · direct linear effect | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Green_2022_CFB_LDH](drugs/drug_voxelotor/pd_Green_2022_CFB_LDH.md) | percent change from baseline lactate dehydrogenase ← voxelotor · direct linear effect | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Green_2022_CFB_indirect_bilirubin](drugs/drug_voxelotor/pd_Green_2022_CFB_indirect_bilirubin.md) | percent change from baseline indirect bilirubin ← voxelotor · direct linear effect | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Green_2022_CFB_reticulocytes](drugs/drug_voxelotor/pd_Green_2022_CFB_reticulocytes.md) | percent change from baseline reticulocytes ← voxelotor · direct linear effect | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Green_2022_Grade_1_decreased_WBC](drugs/drug_voxelotor/pd_Green_2022_Grade_1_decreased_WBC.md) | grade greater than or equal to 1 decreased white blood cell count ← voxelotor · categorical (graded) response model | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Green_2022_Grade_1_increased_ALT](drugs/drug_voxelotor/pd_Green_2022_Grade_1_increased_ALT.md) | grade greater than or equal to 1 increased alanine aminotransferase ← voxelotor · categorical (graded) response model | — | Green ML et al., Model-informed drug development of voxe…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12780](https://doi.org/10.1002/psp4.12780) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=voxelotor).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | `CYP3A5` inhibitor | not captured |
| metabolism | liver | `CYP3A4` inhibitor, `CYP3A5` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor, `CYP3A5` inhibitor | not captured |

<sub>Actors without a tissue in the table: HBA1 (target), HBB (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 01:04 | 0:00 | 2/0/0 | 6/0/0 | 0/0/0 | 1,753/67 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Egesa_2022 | not_relevant | 0 | 0 | The paper is a general review of sickle cell disease epidemiology and management, mentioning voxelotor only as an approved therapy without reporting any pharmacogenomic data or PK/PD parameters. |
| popPK | Govere_2026_PAGE | irrelevant | 2 | 0 | The study is a methodological simulation of pediatric study design using re-implemented adult models, and the specific numeric parameter values for voxelotor are not provided in the evidence. |
| popPK | Green_2022 | irrelevant | 4 | 2 | The paper is an exposure-response analysis that uses PK parameters (AUC, Cmax) derived from a separate PopPK model, but it does not report the underlying quantitative disposition parameters (CL, V, Q, ka) or the PopPK model estimates themselves. |
| popPK | Rivenbark_2026 | irrelevant | 0 | 0 | The study is a claims analysis of prescription rates for sickle cell disease medications and does not report any pharmacokinetic parameters for voxelotor. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvoxelotor%5D&amp;body=Drug%3A%20voxelotor%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_voxelotor%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 01:47 UTC</sub>
