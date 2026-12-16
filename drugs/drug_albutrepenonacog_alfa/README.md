<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Albutrepenonacog alfa&quot;}]"></div>

# Albutrepenonacog alfa

- **generic name:** Albutrepenonacog alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13884](https://go.drugbank.com/drugs/DB13884) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Factor_IX">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22, Q63, Q30, Q64 — no SI value to…</sub> | [Preijers_2022_gpa_estimate](drugs/drug_albutrepenonacog_alfa/AlbutrepenonacogAlfa_Preijers2022_gpa_estimate.md) | — | 2-compartment (no model) | 5 | Preijers T et al., In silico evaluation of limited samplin…, European journal of clinica… (2022) | [10.1007/s00228-021-03173-2](https://doi.org/10.1007/s00228-021-03173-2) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22, Q63, Q30, Q64, Q308, Q77 — no…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [↳ rfixfcb_estimate](drugs/drug_albutrepenonacog_alfa/AlbutrepenonacogAlfa_Preijers2022_rfixfcb_estimate.md) | — | 2-compartment (no model) | 7 (+2 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22, Q63, Q30, Q64 — no SI value to…</sub> | [↳ rix_fpc_estimate](drugs/drug_albutrepenonacog_alfa/AlbutrepenonacogAlfa_Preijers2022_rix_fpc_estimate.md) | — | 2-compartment (no model) | 5 (+4 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Delavenne_2026_reference](drugs/drug_albutrepenonacog_alfa/AlbutrepenonacogAlfa_Delavenne2026_reference.md) | — | 1-compartment (no model) | 0 | Delavenne X et al., Optimizing Perioperative Management of…, Haemophilia : the official… (2026) | [10.1111/hae.70326](https://doi.org/10.1111/hae.70326) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 16:07 | 9:42 | 3/1/0 | 0/0/0 | 0/0/0 | 146,534/44,150 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 22 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 3  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bukkems_2020 | irrelevant | 0 | 0 | The paper describes pharmacokinetic parameters for recombinant factor VIII-Fc (Elocta), not albutrepenonacog alfa. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The study focuses on rFVIII-Fc, a different drug, not albutrepenonacog alfa. |
| popPK | Delavenne_2026 | relevant | 6 | 2 | The paper validates a PK model for albutrepenonacog_alfa but does not report the population parameter estimates (CL, V, Q) themselves, only validation metrics like MAE and Bland-Altman bias for individual estimates. |
| popPK | Eghbali_2025 | irrelevant | 0 | 0 | The study evaluates recombinant factor VIII (rFVIII-Fc) for haemophilia A, not albutrepenonacog alfa. |
| popPK | Fuller_2021 | irrelevant | 0 | 0 | The paper describes a cryo-electron microscopy structural study of BIVV001 (a FVIII molecule), not a pharmacokinetic study of albutrepenonacog alfa. |
| popPK | Guillet_2024 | irrelevant | 0 | 0 | The study is a matching-adjusted indirect comparison of efficacy (bleeding rates) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for albutrepenonacog alfa. |
| popPK | Koopman_2025_PAGE | irrelevant | 3 | 0 | The paper reports a PK-PD model relating FIX activity to bleeding, but the specific quantitative PK parameters (CL, V, half-life) are stated as "submitted for publication" in a separate PK model and are not provided in this evidence. |
| popPK | Milano_2023 | irrelevant | 0 | 0 | The paper is a case report about Factor IX (not albutrepenonacog alfa) and contains no specific numeric PK parameter values in the provided evidence. |
| popPK | Morfini_2016 | irrelevant | 2 | 0 | The paper is a review/expert opinion that qualitatively describes the PK profile (low clearance, small volume) but does not provide quantitative numeric values or a compartmental model. |
| popPK | Preijers_2022 | irrelevant | 0 | 0 | The study focuses on Factor IX concentrates (Refixia, Alprolix, Idelvion) for Hemophilia B, which is a different drug from albutrepenonacog alfa (a Factor VIII product). |
| popPK | Reding_2024 | irrelevant | 0 | 0 | The paper discusses damoctocog alfa pegol, not albutrepenonacog alfa, which is a different drug. |
| popPK | Rodríguez_2020 | irrelevant | 4 | 0 | The paper is a case report describing a switch in therapy and reports a ratio of half-lives (3.4-3.7) but lacks specific quantitative pharmacokinetic parameter values (such as absolute clearance, volume, or specific half-life values) for albutrepenonacog alfa. |
| popPK | Santagostino_2016 | irrelevant | 0 | 0 | The paper discusses recombinant coagulation factor IX (rIX-FP/Idelvion) for hemophilia B, not albutrepenonacog alfa. |
| popPK | Schiavoni_2019 | irrelevant | 0 | 0 | The paper is a review of recombinant Factor VIII concentrates for Hemophilia A and does not mention albutrepenonacog alfa (a gene therapy for hemophilia A), nor does it contain specific PK parameter values. |
| popPK | Shah_2019 | irrelevant | 0 | 0 | The study evaluates BAY 94-9027 and rFVIIIFc, not albutrepenonacog alfa. |
| popPK | Traets_2020 | irrelevant | 0 | 0 | The study investigates rFVIII-Fc (Efmoroctocog alfa) and rFIX-Fc (Eftrenonacog alfa), not the subject drug albutrepenonacog alfa. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The paper describes the population PK of rIX-FP (Idelvion), a Factor IX albumin fusion protein, not albutrepenonacog alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balbutrepenonacog_alfa%5D&amp;body=Drug%3A%20albutrepenonacog_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_albutrepenonacog_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-11 16:04 UTC</sub>
