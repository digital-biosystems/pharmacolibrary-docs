<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tusamitamab ravtansine&quot;}]"></div>

# Tusamitamab ravtansine

- **generic name:** Tusamitamab ravtansine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17448](https://go.drugbank.com/drugs/DB17448) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Tusamitamab ravtansine is an antibody-drug conjugate that targets carcinoembryonic antigen-related cell adhesion molecule-5 (CEACAM5).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB17448">DrugBank DB17448</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| DM4 | metabolite | 780.371 | C38H54ClN3O10S | PubChem | [11686439](https://pubchem.ncbi.nlm.nih.gov/compound/11686439) | Pouzin_2022_PAGE |
| MeDM4 | metabolite | — (mass units only) | — | — | — | — |
| naked antibody | metabolite | — (mass units only) | — | — | — | — |
| naked_antibody | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Pouzin_2021_PAGE_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2021_reference.md) | — | general linear (no model) | 0 | Clemence Pouzin et al., Integrated multiple analytes and semi-m…, PAGE (2021) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Pouzin_2022_PAGE_reference](drugs/drug_tusamitamab_ravtansine/TusamitamabRavtansine_Pouzin2022_reference.md) | — | general linear (no model) | 1 | Clemence Pouzin et al., Modelling approaches to support tusamit…, PAGE (2022) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_PFS](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_PFS.md) | progression-free survival ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_duration_of_corneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_duration_of_corneal_event.md) | duration of corneal event ← tusamitamab_ravtansine · direct linear effect | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_duration_of_noncorneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_duration_of_noncorneal_event.md) | duration of noncorneal event ← tusamitamab_ravtansine · direct linear effect | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_risk_of_corneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_risk_of_corneal_event.md) | risk of corneal event ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2024_PAGE_risk_of_noncorneal_event](drugs/drug_tusamitamab_ravtansine/pd_Cerou_2024_PAGE_risk_of_noncorneal_event.md) | risk of noncorneal event ← tusamitamab_ravtansine · time-to-event model | — | Marc Cerou et al., A novel drug disease model in oncology…, PAGE (2024) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 13:00 | 1:07 | 0/2/0 | 5/0/0 | 0/0/0 | 10,549/8,820 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 0  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pouzin_2021_PAGE.pdf` | Clemence Pouzin et al., Integrated multiple analytes and semi-m…, PAGE (2021) | popPK | 10 |  |  | The paper reports a population PK model for tusamitamab ravtansine with specific numeric values for clearance (CL), volumes (V), and deconjugation rates directly in the text. |

<sub>queue written 2026-12-07 12:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cerou_2024_PAGE | irrelevant | 0 | 0 | The paper focuses on a disease outcome model (PFS/AE) and does not report quantitative PK parameter values (CL, V, Q, ka) for tusamitamab ravtansine. |
| popPK | Pouzin_2022_WCoP | relevant | 10 | 0 | The paper describes a population PK model for tusamitamab ravtansine, but the specific numeric parameter values are not provided in the text, tables, or evidence (only qualitative results and figure descriptions are given). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btusamitamab_ravtansine%5D&amp;body=Drug%3A%20tusamitamab_ravtansine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tusamitamab_ravtansine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 12:59 UTC</sub>
