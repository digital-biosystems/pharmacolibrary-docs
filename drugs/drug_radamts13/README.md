<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;rADAMTS13&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Radamts13_Patel2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Patel_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# rADAMTS13

- **generic name:** rADAMTS13
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15164](https://go.drugbank.com/drugs/DB15164) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Thrombotic thrombocytopenic purpura (TTP) is a rare blood clotting disorder characterized by thrombocytopenia, microangiopathic hemolytic anemia, and various degrees of organ damage.[A262076] It may be inherited (congenital TTP; cTTP) or acquired due to autoantibodies (immune-mediated TTP; iTTP), although cTTP accounts for <5% of all cases of TTP.[A262076] Patients with cTTP have a severe deficiency of a plasma metalloproteinase called ADAMTS13 (a disintegrin and metalloproteinase with a thrombospondin type 1 motif, member 13), which is responsible for cleaving large von Willebrand factor multimers and preventing the formation of microthrombi - this deficiency in ADAMTS13 is responsible for the microangiopathic complications associated with cTTP.[A262076] Standard therapy for cTTP involves prophylactic plasma infusions to supplement insufficient ADAMTS13 plasma levels.[A262071]

Apadamtase alfa, sold under the brand name Adzynma (ADAMTS13, recombinant-krhn), was approved by the FDA in November 2023 for use as an enzyme replacement therapy in patients with cTTP.[L48756]

**Indication.** Recombinant human ADAMTS13 is indicated for prophylactic or on-demand enzyme replacement therapy (ERT) in adult and pediatric patients with congenital thrombotic thrombocytopenic purpura (cTTP).[L48746]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15164">DrugBank DB15164</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Start here

> **Patel_2025_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Congenital thrombotic thrombocytopenic purpura (cTTP), an ultra-rare hereditary ADAMTS13 deficiency diagnosed by ADAMTS13 activity &lt;10% of normal in the absence of an acquired inhibitor., n = 65. [Run it in the simulator](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Patel_2025_nlmixr2lib](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Patel (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_count_ldh](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib_count_ldh.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_count_thrombocytopenia](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib_count_thrombocytopenia.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [↳ nlmixr2lib_rtte_ldh](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib_rtte_ldh.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states cumhaz</sub> | [↳ nlmixr2lib_rtte_thrombocytopenia](drugs/drug_radamts13/Radamts13_Patel2025_nlmixr2lib_rtte_thrombocytopenia.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states vg, ve, adam, hb, tsp1, vg_adam, ve_ad…</sub> | [McBride_2025_nlmixr2lib_qsp](drugs/drug_radamts13/Radamts13_McBride2025_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | McBride (2025) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=radamts13).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: VWF (cleavage).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| not captured | not captured | 6/0/0 | 0/0/0 | 0/0/0 | not captured | not captured | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 6  ·  extracted 1  ·  needs review 5  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bradamts13%5D&amp;body=Drug%3A%20radamts13%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_radamts13%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
