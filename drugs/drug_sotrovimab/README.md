<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J06B&quot;,&quot;href&quot;:&quot;atc/J06B.md&quot;},{&quot;label&quot;:&quot;sotrovimab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Sotrovimab_SnchezPearson2025_reference&quot;,&quot;label&quot;:&quot;S\u00e1nchez-Pearson_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_sotrovimab/Sotrovimab_SnchezPearson2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# sotrovimab

- **generic name:** sotrovimab
- **ATC codes:** `J06BD05`
- **DrugBank:** [DB16355](https://go.drugbank.com/drugs/DB16355) · **PubChem:** none
- **groups:** approved, investigational

## About

Sotrovimab is a monoclonal antibody that treats COVID-19. It is administered via the intravenous route.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q106943333](https://www.wikidata.org/wiki/Q106943333), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Sánchez-Pearson_2025_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> review reference. [Run it in the simulator](drugs/drug_sotrovimab/Sotrovimab_SnchezPearson2025_reference.md?tab=Simulation) · [record](drugs/drug_sotrovimab/Sotrovimab_SnchezPearson2025_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Sager_2023_nlmixr2lib](drugs/drug_sotrovimab/Sotrovimab_Sager2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Sager JE et al., Population pharmacokinetics and exposur…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12958](https://doi.org/10.1002/psp4.12958) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no central compartment</sub> | [↳ nlmixr2lib_progression](drugs/drug_sotrovimab/Sotrovimab_Sager2023_nlmixr2lib_progression.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C2 negative clearance/volume in a covariate scenario or base (implausible — bas…</sub> | [↳ reference](drugs/drug_sotrovimab/Sotrovimab_Sager2023_reference.md) | — | 2-compartment (no model) | 5 (+5 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: param_derived: model built from a non-compartmental / descriptive PK analysis,…</sub> | [Sánchez-Pearson_2025_reference](drugs/drug_sotrovimab/Sotrovimab_SnchezPearson2025_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Sánchez-Pearson Y et al., Safety, Tolerability and Pharmacokineti…, Drugs in R&D (2025) | [10.1007/s40268-025-00530-9](https://doi.org/10.1007/s40268-025-00530-9) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Wang_2026_Inhibition](drugs/drug_sotrovimab/pd_Wang_2026_Inhibition.md) | %Inhibition ← sotrovimab · direct Emax (saturable) effect | — | Wang P et al., Optimizing drug combinations to resurre…, Frontiers in digital health (2026) | [10.3389/fdgth.2026.1744623](https://doi.org/10.3389/fdgth.2026.1744623) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Sager_2023_Progression_of_COVID_19_through_day_29](drugs/drug_sotrovimab/pd_Sager_2023_Progression_of_COVID_19_through_day_29.md) | Progression of COVID-19 ← sotrovimab · time-to-event model | — | Sager JE et al., Population pharmacokinetics and exposur…, CPT: pharmacometrics & syst… (2023) | [10.1002/psp4.12958](https://doi.org/10.1002/psp4.12958) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 14:55 | 1:35 | 3/1/0 | 2/0/0 | 0/0/0 | 90,753/3,669 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 1 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 3  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study is an in-vitro virology study assessing drug combinations for antiviral efficacy against SARS-CoV-2, and does not report pharmacokinetic disposition parameters for sotrovimab. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsotrovimab%5D&amp;body=Drug%3A%20sotrovimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sotrovimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 14:54 UTC</sub>
