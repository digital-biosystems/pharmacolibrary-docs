<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Miridesap&quot;}]"></div>

# Miridesap

- **generic name:** Miridesap
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13087](https://go.drugbank.com/drugs/DB13087) · **PubChem:** [CID 125516](https://pubchem.ncbi.nlm.nih.gov/compound/125516)
- **molar mass:** 340.376 g/mol (C16H24N2O6) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| miridesap | parent | 340.376 | C16H24N2O6 | DrugBank | [125516](https://pubchem.ncbi.nlm.nih.gov/compound/125516) | NA_NA_miridesap, Sahota_2015 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, target_peripheral, compl…</sub> | [NA_NA_miridesap_nlmixr2lib_na_na](drugs/drug_miridesap/Miridesap_NANAmiridesap_nlmixr2lib_na_na.md) | — | nonlinear / manual (no model) | 0 | NA_NA_miridesap | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, target_peripheral, compl…</sub> | [Sahota_2015_nlmixr2lib](drugs/drug_miridesap/Miridesap_Sahota2015_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Sahota T et al., Target Mediated Drug Disposition Model…, CPT: pharmacometrics & syst… (2015) | [10.1002/psp4.15](https://doi.org/10.1002/psp4.15) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Sahota_2012_PAGE_SAP](drugs/drug_miridesap/pd_Sahota_2012_PAGE_SAP.md) | serum amyloid P component ← CPHPC · target-mediated drug disposition | — | Tarjinder Sahota et al., A mechanistic PK/PD model to predict th…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Sahota_2015_SAP](drugs/drug_miridesap/pd_Sahota_2015_SAP.md) | serum amyloid P ← CPHPC · target-mediated drug disposition | — | Sahota T et al., Target Mediated Drug Disposition Model…, CPT: pharmacometrics & syst… (2015) | [10.1002/psp4.15](https://doi.org/10.1002/psp4.15) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=miridesap).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: APCS (other).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 19:01 | 7:56 | 2/0/0 | 1/1/0 | 0/0/0 | 108,361/35,131 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ino_2019.pdf` | Ino H et al., Evaluation of the Safety, Tolerability,…, Clinical pharmacology in dr… (2019) | popPK | 10 | [10.1002/cpdd.631](https://doi.org/10.1002/cpdd.631) | [30556959](https://pubmed.ncbi.nlm.nih.gov/30556959) | The study is a Phase 1 PK study of miridesap in humans, but the provided evidence contains only qualitative descriptions of exposure (AUC, Cmax) and PD effects, with no specific numeric parameter values (CL, V, t1/2, etc.) listed. |

<sub>queue written 2026-12-15 18:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Berges_2012_PAGE | irrelevant | 0 | 0 | The paper describes a PK/PD model for amyloidosis treatment involving CPHPC and an anti-SAP antibody, and does not mention miridesap or report any pharmacokinetic parameters for it. |
| popPK | Bodin_2010 | irrelevant | 0 | 0 | The paper describes a therapeutic antibody treatment for amyloidosis in mice and does not involve the drug miridesap or its pharmacokinetics. |
| popPK | Ino_2019 | relevant | 10 | 0 | The study is a Phase 1 PK study of miridesap in humans, but the provided evidence contains only qualitative descriptions of exposure (AUC, Cmax) and PD effects, with no specific numeric parameter values (CL, V, t1/2, etc.) listed. |
| popPK | Kolstoe_2010 | irrelevant | 0 | 0 | The paper discusses drug targets for amyloidosis and does not mention miridesap or report any pharmacokinetic parameters. |
| popPK | Richards_2015 | irrelevant | 0 | 0 | The paper describes a clinical trial for amyloidosis treatment using CPHPC and anti-SAP antibodies, and does not involve the drug miridesap. |
| popPK | Richards_2018 | irrelevant | 2 | 0 | The study focuses on the pharmacokinetics and efficacy of the antibody dezamizumab, with miridesap serving only as a prerequisite SAP-depleting agent without reported quantitative PK parameters (CL, V, etc.) for miridesap itself. |
| popPK | Richards_2020 | relevant | 9 | 4 | The paper reports quantitative PK parameters (bioavailability, Ka, AUC) for miridesap (via prodrug GSK294) in rats, dogs, and humans, but specific clearance and volume values are likely in supplementary tables or figures not fully provided. |
| popPK | Sahota_2012_PAGE | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of CPHPC and SAP, not the drug miridesap. |
| popPK | Sahota_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for CPHPC (GSK2315698), not miridesap. |
| popPK | Wechalekar_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dezamizumab, while miridesap is used only as a co-administered agent for SAP depletion without specific PK modeling or quantitative disposition parameters reported for it. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmiridesap%5D&amp;body=Drug%3A%20miridesap%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_miridesap%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
