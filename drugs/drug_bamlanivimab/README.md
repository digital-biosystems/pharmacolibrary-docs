<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bamlanivimab&quot;}]"></div>

# Bamlanivimab

- **generic name:** Bamlanivimab
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15718](https://go.drugbank.com/drugs/DB15718) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Bamlanivimab">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22 — no SI value to build from</sub> | [Chen_2021_reference](drugs/drug_bamlanivimab/Bamlanivimab_Chen2021_reference.md) | — | 1-compartment (no model) | 1 | Chen P et al., First-in-Human Study of Bamlanivimab in…, Clinical pharmacology and t… (2021) | [10.1002/cpt.2405](https://doi.org/10.1002/cpt.2405) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_ete, peripheral1_ete, virus, t…</sub> | [Chigutsa_2021_nlmixr2lib_etesevimab](drugs/drug_bamlanivimab/Bamlanivimab_Chigutsa2021_nlmixr2lib_etesevimab.md) | — | nonlinear / manual (no model) | 0 | Chigutsa E et al., Population Pharmacokinetics and Pharmac…, Clinical pharmacology and t… (2021) | [10.1002/cpt.2420](https://doi.org/10.1002/cpt.2420) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 19:22 | 6:32 | 2/0/0 | 0/0/0 | 0/0/0 | 98,217/12,942 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 1 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 5  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ernest_2022 | irrelevant | 2 | 0 | The study is a PK/PD analysis of symptom resolution and viral load, and while it mentions using a two-compartment PK model for bamlanivimab, the specific numeric PK parameter estimates (CL, V, etc.) are not reported in the provided text or tables (they are cited as coming from a separate previous study or are used only as covariates). |
| popPK | Gomari_2023 | irrelevant | 0 | 0 | This is a computational biology study focusing on the structural properties of the SARS-CoV-2 Spike protein and antibody design via Rosetta, containing no pharmacokinetic data. |
| popPK | Knab_2021_PAGE | irrelevant | 6 | 0 | The paper describes a PBPK modeling approach for bamlanivimab but does not provide specific numeric population PK parameter estimates (CL, V) in the extracted text, relying instead on simulation and general dose predictions. |
| popPK | Ks_2023 | irrelevant | 0 | 0 | This is a molecular docking and dynamics study of antibody binding affinity, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbamlanivimab%5D&amp;body=Drug%3A%20bamlanivimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bamlanivimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 19:17 UTC</sub>
