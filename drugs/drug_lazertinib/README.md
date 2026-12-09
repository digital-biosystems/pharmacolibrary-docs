<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;lazertinib&quot;}]"></div>

# lazertinib

- **generic name:** lazertinib
- **ATC codes:** `L01EB09`
- **DrugBank:** [DB16216](https://go.drugbank.com/drugs/DB16216) · **PubChem:** none
- **molar mass:** 554.655 g/mol (C30H34N8O3) — DrugBank
- **groups:** approved, investigational

## About

Lazertinib is an epidermal growth factor receptor tyrosine kinase inhibitor used to treat non-small cell lung cancer. It is given by mouth as a tablet. It is authorised in the European Union and is used in South Korea and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q105337288](https://www.wikidata.org/wiki/Q105337288), [Wikipedia](https://en.wikipedia.org/wiki/Lazertinib?oldid=1329259299) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| lazertinib | parent | 554.655 | C30H34N8O3 | DrugBank | — | Pin_2026, Ter_2025 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states stem, prolif, nonprolif, villus, carr,…</sub> | [Pin_2026_nlmixr2lib_human](drugs/drug_lazertinib/Lazertinib_Pin2026_nlmixr2lib_human.md) | — | nonlinear / manual (no model) | 0 | Pin (2026) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states prolif, nonprolif, dead, waste</sub> | [↳ nlmixr2lib_organoid](drugs/drug_lazertinib/Lazertinib_Pin2026_nlmixr2lib_organoid.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Ter_2025_gstm1_non_nullapproved_dose](drugs/drug_lazertinib/Lazertinib_Ter2025_gstm1_non_nullapproved_dose.md) | — | 1-compartment (no model) | 0 | Ter Heine R et al., Optimizing lazertinib therapy through G…, Cancer chemotherapy and pha… (2025) | [10.1007/s00280-025-04828-y](https://doi.org/10.1007/s00280-025-04828-y) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ gstm1_nullalternative_dose](drugs/drug_lazertinib/Lazertinib_Ter2025_gstm1_nullalternative_dose.md) | — | 1-compartment (no model) | 1 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ gstm1_nullapproved_dose](drugs/drug_lazertinib/Lazertinib_Ter2025_gstm1_nullapproved_dose.md) | — | 1-compartment (no model) | 0 |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lazertinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | testis | `ABCG2` inhibitor | DrugBank actor |
| metabolism | liver | `CYP3A4` inhibitor/substrate, `GSTM1` substrate, `SLC22A1` inhibitor, `UGT1A1` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `UGT1A1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: EGFR (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 00:41 | 0:03 | 2/3/0 | 0/0/0 | 0/0/0 | 4,114/164 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 5  ·  extracted 0  ·  needs review 2  ·  rejected 3  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huh_2023.pdf` | Huh KY et al., Effects of food and race on the pharmac…, Lung cancer (Amsterdam, Net… (2023) | popPK | 7 | [10.1016/j.lungcan.2022.11.021](https://doi.org/10.1016/j.lungcan.2022.11.021) | [36495784](https://pubmed.ncbi.nlm.nih.gov/36495784) | The study is a PK trial for lazertinib, but the specific quantitative parameters (CL, V, ka, etc.) are not present in the provided evidence, only relative exposure percentages. |

<sub>queue written 2026-11-24 00:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fan_2022 | irrelevant | 0 | 0 | The paper investigates the mechanism of multidrug resistance reversal (inhibiting ABC transporters) using lazertinib, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| PGx | Fan_2022 | not_relevant | 1 | 0 | The paper investigates lazertinib as a pharmacological modulator of drug resistance (ABCB1/ABCG2), not as a study on how genetic variants affect lazertinib's own PK/PD. |
| popPK | Gando_2025 | irrelevant | 0 | 0 | The paper describes the development and validation of an HPLC-UV bioanalytical method for measuring lazertinib concentrations in plasma, but it does not report pharmacokinetic parameters (such as CL, V, or t1/2 derived from a PK model) for lazertinib itself. |
| PGx | Gando_2025 | not_relevant | 1 | 0 | The paper is an analytical method development for measuring lazertinib concentrations and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Huh_2023 | irrelevant | 7 | 0 | The study is a PK trial for lazertinib, but the specific quantitative parameters (CL, V, ka, etc.) are not present in the provided evidence, only relative exposure percentages. |
| PGx | Huh_2023 | not_relevant | 0 | 0 | The paper analyzes the effects of food and race on lazertinib pharmacokinetics, but does not investigate the influence of specific gene variants or genotypes. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blazertinib%5D&amp;body=Drug%3A%20lazertinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lazertinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 02:36 UTC</sub>
