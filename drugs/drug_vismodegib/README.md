<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;vismodegib&quot;}]"></div>

# vismodegib

- **generic name:** vismodegib
- **ATC codes:** `L01XJ01`, `L01XX43`
- **DrugBank:** [DB08828](https://go.drugbank.com/drugs/DB08828) · **PubChem:** [CID 24776445](https://pubchem.ncbi.nlm.nih.gov/compound/24776445)
- **molar mass:** 421.297 g/mol (C19H14Cl2N2O3S) — DrugBank
- **groups:** approved, investigational

## About

Vismodegib is a Hedgehog pathway inhibitor used to treat basal-cell carcinoma of the skin. It is administered orally in capsule form. The drug is authorized in the European Union and is also under investigation for other cancers.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2070286](https://www.wikidata.org/wiki/Q2070286), [Wikipedia](https://en.wikipedia.org/wiki/Vismodegib?oldid=1370312368) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vismodegib | parent | 421.297 | C19H14Cl2N2O3S | DrugBank | [24776445](https://pubchem.ncbi.nlm.nih.gov/compound/24776445) | Lu_2015 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates AAG</sub> | [Lu_2015_nlmixr2lib](drugs/drug_vismodegib/Vismodegib_Lu2015_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Lu T et al., Semi-Mechanism-Based Population Pharmac…, CPT: pharmacometrics & syst… (2015) | [10.1002/psp4.12039](https://doi.org/10.1002/psp4.12039) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [↳ reference](drugs/drug_vismodegib/Vismodegib_Lu2015_reference.md) | — | 1-compartment (no model) | 1 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lu_2014_ACoP_3_dysgeusia_ageusia](drugs/drug_vismodegib/pd_Lu_2014_ACoP_3_dysgeusia_ageusia.md) | dysgeusia/ageusia ← vismodegib · delayed effect through an effect compartment | — | Tong Lu et al., Longitudinal Safety Modeling and Simula… (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lu_2014_ACoP_3_muscle_spasm](drugs/drug_vismodegib/pd_Lu_2014_ACoP_3_muscle_spasm.md) | muscle spasm ← vismodegib · delayed effect through an effect compartment | — | Tong Lu et al., Longitudinal Safety Modeling and Simula… (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lu_2014_PAGE_dysgeusia_ageusia](drugs/drug_vismodegib/pd_Lu_2014_PAGE_dysgeusia_ageusia.md) | dysgeusia/ageusia biomarker turnover ← vismodegib | — | Tong Lu et al., Longitudinal Safety Modeling and Simula…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Lu_2014_PAGE_muscle_spasm](drugs/drug_vismodegib/pd_Lu_2014_PAGE_muscle_spasm.md) | muscle spasm biomarker turnover ← vismodegib | — | Tong Lu et al., Longitudinal Safety Modeling and Simula…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Wong_2011_Gli1](drugs/drug_vismodegib/pd_Wong_2011_Gli1.md) | Gli1 ← vismodegib · direct Emax (saturable) effect | — | Wong H et al., Pharmacokinetic-pharmacodynamic analysi…, Clinical cancer research :… (2011) | [10.1158/1078-0432.CCR-11-0975](https://doi.org/10.1158/1078-0432.CCR-11-0975) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vismodegib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` substrate | DrugBank actor |
| distribution | testis | `ABCB1` substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor/substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` substrate | DrugBank actor |
| excretion | liver | `ABCB1` substrate, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SMO (inhibitor), SMO (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:59 | 0:12 | 1/1/0 | 5/0/0 | 0/0/0 | 6,712/1,914 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Lu_2014_PAGE | irrelevant | 1 | 0 | This is a pharmacodynamic/toxicodynamic modeling study focused on adverse events; the PK parameters used were predicted from a previous model not detailed here, and no new quantitative PK disposition parameters for vismodegib are reported. |
| popPK | Spilker_2014_ACoP | irrelevant | 0 | 0 | The paper is a review of a methodology (Clinically Relevant Dose) and does not report original quantitative pharmacokinetic parameters for vismodegib, which is only used as a subject for simulation comparison. |
| popPK | Wong_2011 | irrelevant | 3 | 0 | The paper describes a preclinical PK/PD study in mice but the provided evidence contains no quantitative disposition parameters (CL, V, etc.) for vismodegib. |
| popPK | Yang_2020 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral screening study reporting EC50 values for vismodegib, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvismodegib%5D&amp;body=Drug%3A%20vismodegib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vismodegib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 21:54 UTC</sub>
