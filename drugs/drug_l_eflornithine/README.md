<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Eflornithine&quot;}]"></div>

# L-Eflornithine

- **generic name:** L-Eflornithine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03856](https://go.drugbank.com/drugs/DB03856) · **PubChem:** [CID 6992039](https://pubchem.ncbi.nlm.nih.gov/compound/6992039)
- **molar mass:** 182.1685 g/mol (C6H12F2N2O2) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| L-eflornithine (l_eflornithine) | parent | 182.168 | C6H12F2N2O2 | DrugBank | [6992039](https://pubchem.ncbi.nlm.nih.gov/compound/6992039) | Boberg_2025, Jansson-Löfmark_2015, Jansson_2008 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Jansson-Löfmark_2015_reference](drugs/drug_l_eflornithine/LEflornithine_JanssonLfmark2015_reference.md) | — | 1-compartment (no model) | 1 | Jansson-Löfmark R et al., Enantiospecific reassessment of the pha…, Antimicrobial agents and ch… (2015) | [10.1128/AAC.04101-14](https://doi.org/10.1128/AAC.04101-14) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_l, depot_d, central_l, central_d…</sub> | [Jansson_2008_nlmixr2lib_rat](drugs/drug_l_eflornithine/LEflornithine_Jansson2008_nlmixr2lib_rat.md) | — | nonlinear / manual (no model) | 0 | Jansson (2008) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Boberg_2025_reference](drugs/drug_l_eflornithine/LEflornithine_Boberg2025_reference.md) | — | 3-compartment (no model) | 9 | Boberg M et al., Pharmacokinetics of Racemic Eflornithin…, The AAPS journal (2025) | [10.1208/s12248-025-01123-9](https://doi.org/10.1208/s12248-025-01123-9) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Amilon_2022_treatment_failure_arm_1](drugs/drug_l_eflornithine/pd_Amilon_2022_treatment_failure_arm_1.md) | treatment failure ← eflornithine · time-to-event model | — | Amilon C et al., Population Pharmacodynamic Modeling of…, The AAPS journal (2022) | [10.1208/s12248-022-00693-2](https://doi.org/10.1208/s12248-022-00693-2) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Amilon_2022_treatment_failure_arm_2](drugs/drug_l_eflornithine/pd_Amilon_2022_treatment_failure_arm_2.md) | treatment failure ← eflornithine · time-to-event model | — | Amilon C et al., Population Pharmacodynamic Modeling of…, The AAPS journal (2022) | [10.1208/s12248-022-00693-2](https://doi.org/10.1208/s12248-022-00693-2) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Amilon_2022_treatment_failure_arm_3](drugs/drug_l_eflornithine/pd_Amilon_2022_treatment_failure_arm_3.md) | treatment failure ← eflornithine · time-to-event model | — | Amilon C et al., Population Pharmacodynamic Modeling of…, The AAPS journal (2022) | [10.1208/s12248-022-00693-2](https://doi.org/10.1208/s12248-022-00693-2) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:35 | 7:49 | 2/1/0 | 3/0/0 | 0/0/0 | 121,567/48,269 | einfracz / qwen3.8-27b | 4 | 4/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 5  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jansson-Löfmark_2015.pdf` | Jansson-Löfmark R et al., Enantiospecific reassessment of the pha…, Antimicrobial agents and ch… (2015) | popPK | 10 | [10.1128/AAC.04101-14](https://doi.org/10.1128/AAC.04101-14) | [25512417](https://pubmed.ncbi.nlm.nih.gov/25512417) | The study reports quantitative population PK parameters (clearance) for L-eflornithine in humans, with specific numeric values provided in the abstract. |

<sub>queue written 2026-12-15 15:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amilon_2022 | irrelevant | 2 | 0 | The study focuses on pharmacodynamic time-to-event modeling and in vitro potency, reporting no quantitative pharmacokinetic parameters (CL, V, ka) for l-eflornithine. |
| popPK | Aziz_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of gastric cancer prevention using DFMO (an inhibitor of ornithine decarboxylase) in mice, but does not report pharmacokinetic parameters for l-eflornithine. |
| popPK | Boberg_2021 | irrelevant | 0 | 0 | The study reports in vitro pharmacodynamic parameters (IC50) for antitrypanosomal activity, not pharmacokinetic disposition parameters (CL, V, ka) for l_eflornithine. |
| popPK | Kelloff_1996 | irrelevant | 0 | 0 | The paper is a review of cancer chemoprevention agents and does not report any pharmacokinetic parameters for l-eflornithine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_eflornithine%5D&amp;body=Drug%3A%20l_eflornithine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_eflornithine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 15:31 UTC</sub>
