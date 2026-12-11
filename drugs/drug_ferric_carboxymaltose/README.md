<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Ferric carboxymaltose&quot;}]"></div>

# Ferric carboxymaltose

- **generic name:** Ferric carboxymaltose
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB08917](https://go.drugbank.com/drugs/DB08917) · **PubChem:** none
- **groups:** approved, investigational

## About

**Description.** Ferric carboxymaltose is an iron replacement product and, chemically, an iron-carbohydrate complex. It was FDA approved on July 25, 2013.

**Indication.** Ferric carboxymaltose is an iron replacement product indicated for the treatment of iron deficiency anemia in patients ≥1 year of age who have an intolerance to, or unsatisfactory response from, oral iron therapy,[L49379] and in adult patients who have non-dialysis-dependent chronic kidney disease.[L49379] It is also indicated to treat iron deficiency and improve exercise capacity in adult patients with NYHA class II or III heart failure.[L49379]

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB08917">DrugBank DB08917</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| serum_iron | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states ivip, plasma, bone, gut, heart, kidney…</sub> | [Fan_2025_nlmixr2lib_human_pbpk](drugs/drug_ferric_carboxymaltose/FerricCarboxymaltose_Fan2025_nlmixr2lib_human_pbpk.md) | — | nonlinear / manual (no model) | 0 | Fan (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states ivip, plasma, bone, gut, heart, kidney…</sub> | [↳ nlmixr2lib_rat_pbpk](drugs/drug_ferric_carboxymaltose/FerricCarboxymaltose_Fan2025_nlmixr2lib_rat_pbpk.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 0.80).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [CAO_2025_PAGE_reference](drugs/drug_ferric_carboxymaltose/FerricCarboxymaltose_CAO2025_reference.md) | — | general linear (no model) | 0 | Kangna CAO et al., Predicting tissue iron distribution fol…, PAGE (2025) | — |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Cao_2024_PAGE_2_reference](drugs/drug_ferric_carboxymaltose/FerricCarboxymaltose_Cao2024_reference.md) | — | general linear (no model) | 0 | Kangna Cao et al., A mechanism-based pharmacokinetic/pharm…, PAGE (2024) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Cao_2024_PAGE_2_HGB](drugs/drug_ferric_carboxymaltose/pd_Cao_2024_PAGE_2_HGB.md) | hemoglobin (HGB) ← serum iron · disease-progression model | — | Kangna Cao et al., A mechanism-based pharmacokinetic/pharm…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Cao_2024_PAGE_2_PLT](drugs/drug_ferric_carboxymaltose/pd_Cao_2024_PAGE_2_PLT.md) | platelet count (PLT) ← serum iron · disease-progression model | — | Kangna Cao et al., A mechanism-based pharmacokinetic/pharm…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Cao_2024_PAGE_2_RBC](drugs/drug_ferric_carboxymaltose/pd_Cao_2024_PAGE_2_RBC.md) | red blood cell count (RBC) ← serum iron · disease-progression model | — | Kangna Cao et al., A mechanism-based pharmacokinetic/pharm…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ferric_carboxymaltose).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:10 | 0:00 | 2/2/0 | 3/0/0 | 0/0/0 | 1,618/95 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 2 |

## Coverage

- **PubMed hits:** 22 matched, 22 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fan_2024_PAGE.pdf` | Xiaoqing Fan et al., A Whole-body Mechanistic Physiologicall…, PAGE (2024) | popPK | 7 |  |  | The paper describes a PBPK model for ferric carboxymaltose (FCM) and reports one specific parameter value (daily loss rate for mice), but the primary disposition parameters (CL, V, Q) for FCM in humans or rats are not explicitly listed as numeric values in the text. |

<sub>queue written 2026-12-07 06:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Fan_2024_PAGE | relevant | 7 | 1 | The paper describes a PBPK model for ferric carboxymaltose (FCM) and reports one specific parameter value (daily loss rate for mice), but the primary disposition parameters (CL, V, Q) for FCM in humans or rats are not explicitly listed as numeric values in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bferric_carboxymaltose%5D&amp;body=Drug%3A%20ferric_carboxymaltose%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ferric_carboxymaltose%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 06:09 UTC</sub>
