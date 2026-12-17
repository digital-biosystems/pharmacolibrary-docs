<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;lusutrombopag&quot;}]"></div>

# lusutrombopag

- **generic name:** lusutrombopag
- **ATC codes:** `B02BX07`
- **DrugBank:** [DB13125](https://go.drugbank.com/drugs/DB13125) · **PubChem:** [CID 49843517](https://pubchem.ncbi.nlm.nih.gov/compound/49843517)
- **molar mass:** 591.54 g/mol (C29H32Cl2N2O5S) — DrugBank

## About

Lusutrombopag is a systemic hemostatic medication used to treat thrombocytopenia, such as low platelet counts related to chronic liver disease. The drug is authorised in the European Union and used in Japan.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27265116](https://www.wikidata.org/wiki/Q27265116), [Wikipedia](https://en.wikipedia.org/wiki/Lusutrombopag?oldid=1329515905) (CC BY-SA 4.0), the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lusutrombopag | parent | 591.54 | C29H32Cl2N2O5S | DrugBank | [49843517](https://pubchem.ncbi.nlm.nih.gov/compound/49843517) | Katsube_2019, Shimizu_2021 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states tpo, tpo_ns, tpo_complex, precursor1,…</sub> | [Shimizu_2021_nlmixr2lib](drugs/drug_lusutrombopag/Lusutrombopag_Shimizu2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Shimizu (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub> | [Katsube_2019_reference](drugs/drug_lusutrombopag/Lusutrombopag_Katsube2019_reference.md) | — | 1-compartment (no model) | 9 | Katsube T et al., Pharmacokinetic/Pharmacodynamic Modelli…, Clinical pharmacokinetics (2019) | [10.1007/s40262-019-00770-4](https://doi.org/10.1007/s40262-019-00770-4) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Katsube_2014_PAGE_PLT](drugs/drug_lusutrombopag/pd_Katsube_2014_PAGE_PLT.md) | platelet count ← lusutrombopag · disease-progression model | — | Takayuki Katsube et al., Population PK/PD Modeling of Lusutrombo…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Katsube_2019_PLT](drugs/drug_lusutrombopag/pd_Katsube_2019_PLT.md) | platelet counts ← lusutrombopag · indirect response — drug stimulates the production of platelet counts | — | Katsube T et al., Pharmacokinetic/Pharmacodynamic Modelli…, Clinical pharmacokinetics (2019) | [10.1007/s40262-019-00770-4](https://doi.org/10.1007/s40262-019-00770-4) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=lusutrombopag).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| distribution | mammary gland | `ABCG2` inhibitor/substrate | not captured |
| distribution | placenta | `ABCB1` inhibitor/substrate | not captured |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor/substrate | not captured |
| metabolism | brain | `CYP2D6` inhibitor | not captured |
| metabolism | kidney | `CYP3A5` inhibitor | not captured |
| metabolism | liver | `CYP1A2` inhibitor, `CYP2A6` inhibitor, `CYP2B6` inhibitor, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP2D6` inhibitor, `CYP3A4` inhibitor, `CYP3A5` inhibitor, `SLC22A1` inhibitor, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor | not captured |
| metabolism | small intestine | `CYP3A4` inhibitor, `CYP3A5` inhibitor | not captured |
| excretion | kidney | `ABCB1` inhibitor/substrate, `SLC22A2` inhibitor, `SLC22A6` inhibitor, `SLC22A8` inhibitor, `SLC47A1` inhibitor, `SLC47A2` inhibitor | not captured |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCB11` inhibitor, `ABCG2` inhibitor/substrate, `SLC47A1` inhibitor | not captured |

<sub>Actors without a tissue in the table: CYP4A11 (substrate), MPL (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:18 | 0:11 | 1/1/0 | 2/0/0 | 0/0/0 | 6,369/1,294 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Katsube_2014_PAGE.pdf` | Takayuki Katsube et al., Population PK/PD Modeling of Lusutrombo…, PAGE (2014) | popPK | 10 |  |  | The paper describes a population PK/PD model for lusutrombopag in humans, but the specific numeric parameter values (CL, V, etc.) are not included in the provided abstract or evidence. |

<sub>queue written 2026-12-07 22:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Katsube_2014_PAGE | relevant | 10 | 0 | The paper describes a population PK/PD model for lusutrombopag in humans, but the specific numeric parameter values (CL, V, etc.) are not included in the provided abstract or evidence. |
| popPK | Katsube_2016 | relevant | 10 | 0 | The paper describes a population PK model for lusutrombopag, but the specific numeric parameter values (CL, V, etc.) are not present in the provided evidence text. |
| popPK | Katsube_2019_PAGE | relevant | 10 | 2 | This is a pharmacokinetic study of lusutrombopag, and while specific parameter values (CL/F, V/F, EC50) are cited in the supplementary material or original source [5] rather than listed as raw numeric estimates here, the model structure and the quantitative contribution of covariates (e.g., 35% and 55% variance) are reported. |
| popPK | Katsube_2023_PAGE | irrelevant | 2 | 0 | The paper is a methodological study demonstrating a sensitivity analysis technique (Shapley values) using a QSP model of lusutrombopag as a test case, but it does not report original quantitative PK parameters (CL, V, t1/2) for lusutrombopag itself. |
| popPK | Katsube_2024_PAGE | irrelevant | 4 | 0 | The paper describes a machine learning application to pharmacodynamic (platelet count) data and references a PK model structure but does not report quantitative PK parameter values (CL, V, etc.) for lusutrombopag. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blusutrombopag%5D&amp;body=Drug%3A%20lusutrombopag%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lusutrombopag%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-05 19:48 UTC</sub>
