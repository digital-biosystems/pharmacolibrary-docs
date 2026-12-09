<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;efgartigimod alfa&quot;}]"></div>

# efgartigimod alfa

- **generic name:** efgartigimod alfa
- **ATC codes:** `L04AA58`, `L04AL01`
- **DrugBank:** [DB15270](https://go.drugbank.com/drugs/DB15270) · **PubChem:** none
- **groups:** approved, investigational

## About

Efgartigimod alfa is an immunosuppressant antibody used to treat myasthenia gravis and chronic inflammatory demyelinating polyradiculoneuropathy. It is given as an injection, usually intravenously or subcutaneously. The drug is authorised in the European Union and is an approved medication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q110271677](https://www.wikidata.org/wiki/Q110271677), [Wikipedia](https://en.wikipedia.org/wiki/Efgartigimod_alfa?oldid=1355883554) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Neyens_2026_PAGE_IgG](drugs/drug_efgartigimod_alfa/pd_Neyens_2026_PAGE_IgG.md) | Total Immunoglobulin G ← efgartigimod · indirect response — drug inhibits the production of Total Immunoglobulin G | — | Martine Neyens et al., Predicting Total Immunoglobulin G When…, PAGE (2026) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=efgartigimod_alfa).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: FCGRT (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:36 | 0:01 | 0/0/0 | 1/0/0 | 0/0/0 | 4,880/123 | einfracz / qwen3.8-27b | 7 | 0/3 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Marostica_2023_PAGE.pdf` | Marostica E et al., Population PK/PD analysis for efgartigi…, PAGE (2023) | popPK | 10 |  |  | The paper describes a population PK/PD model for efgartigimod in humans with myasthenia gravis and identifies covariates, but specific quantitative parameter values (CL, V, etc.) are not explicitly listed in the text, only relative changes and simulation results are provided. |

<sub>queue written 2026-12-07 08:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Krall_2026 | irrelevant | 0 | 0 | The paper is a retrospective clinical outcomes study reporting MG-ADL scores and dosing intervals, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Marostica_2023_PAGE | relevant | 10 | 3 | The paper describes a population PK/PD model for efgartigimod in humans with myasthenia gravis and identifies covariates, but specific quantitative parameter values (CL, V, etc.) are not explicitly listed in the text, only relative changes and simulation results are provided. |
| popPK | Marostica_2024_PAGE | relevant | 7 | 0 | The study describes a population PK model (three-compartment, linear clearance) for efgartigimod in humans, but specific numeric parameter values (CL, V, etc.) are not provided in the abstract or text. |
| popPK | Neyens_2026_PAGE | irrelevant | 4 | 0 | This is a mechanistic modeling study focused on switching between two FcRn blockers; it references an efgartigimod PK model (3-compartment) but does not report specific quantitative PK parameter values (CL, V, Q, ka) for efgartigimod in the text. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates immunological responses (immune cell counts) and clinical efficacy, not pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befgartigimod_alfa%5D&amp;body=Drug%3A%20efgartigimod_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efgartigimod_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
