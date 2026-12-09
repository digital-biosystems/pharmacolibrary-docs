<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;nipocalimab&quot;}]"></div>

# nipocalimab

- **generic name:** nipocalimab
- **ATC codes:** `L04AL03`
- **DrugBank:** [DB16257](https://go.drugbank.com/drugs/DB16257) · **PubChem:** none
- **groups:** approved, investigational

## About

Nipocalimab is a monoclonal antibody and immunosuppressant used to treat generalized myasthenia gravis and warm autoimmune hemolytic anemia. It is administered via intravenous injection. The drug is authorised for use in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q130302151](https://www.wikidata.org/wiki/Q130302151), [Wikipedia](https://en.wikipedia.org/wiki/Nipocalimab?oldid=1375597178) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, total_igg, effect</sub> | [Valenzuela_2025_nlmixr2lib](drugs/drug_nipocalimab/Nipocalimab_Valenzuela2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Valenzuela (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, total_igg</sub> | [Zhou_2026_nlmixr2lib](drugs/drug_nipocalimab/Nipocalimab_Zhou2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Zhou (2026) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nipocalimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FCGRT (blocker).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 09:12 | 0:03 | 2/0/0 | 0/0/0 | 0/0/0 | 4,122/957 | einfracz / qwen3.8-27b | 5 | 0/4 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bussel_2025 | irrelevant | 0 | 0 | This is a study design paper for a clinical trial that does not report any quantitative pharmacokinetic parameter values (CL, V, t1/2, etc.) for nipocalimab. |
| popPK | Faelens_2025_PAGE | irrelevant | 0 | 0 | The paper focuses on using a population PKPD model to predict clinical efficacy endpoints (MG-ADL scores) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, ka) for nipocalimab. |
| popPK | Komatsu_2025 | irrelevant | 2 | 0 | The paper describes the design of a Phase 3 clinical trial (AZALEA) and mentions that PK is an endpoint, but it does not report any quantitative pharmacokinetic parameter values (e.g., CL, V, half-life) or model estimates for nipocalimab in the provided text. |
| popPK | LI_2025_PAGE | irrelevant | 2 | 0 | The study models the effect of nipocalimab on IgG subclasses and autoantibodies, but explicitly fixes the nipocalimab PK parameters to a previous study rather than reporting quantitative disposition parameters (CL, V) for the drug itself in this evidence. |
| popPK | Neyens_2026_PAGE | irrelevant | 2 | 0 | The paper reports simulated IgG reduction percentages and modeling assumptions for a switching scenario, but does not provide explicit quantitative PK parameter estimates (CL, V, etc.) for nipocalimab in the text or evidence provided. |
| popPK | PérezRuixo_2023_PAGE | irrelevant | 2 | 0 | The paper reports dose selection and clinical outcomes (IgG reduction, MG-ADL scores) but does not provide quantitative pharmacokinetic parameter estimates (CL, V, Q, t1/2) for nipocalimab. |
| popPK | Taylor_2026 | irrelevant | 2 | 0 | The study describes pharmacokinetic properties qualitatively (nonlinear, accelerated clearance) but does not report quantitative parameter values (CL, V, Q) in the provided text, with specific concentrations and model data located in online supplemental figures. |
| popPK | Tiller_2026 | irrelevant | 0 | 0 | This is a clinical trial protocol design paper for an ongoing Phase 3 study and does not report any original quantitative pharmacokinetic parameter values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnipocalimab%5D&amp;body=Drug%3A%20nipocalimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nipocalimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
