<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Vanoxerine&quot;}]"></div>

# Vanoxerine

- **generic name:** Vanoxerine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03701](https://go.drugbank.com/drugs/DB03701) · **PubChem:** [CID 3455](https://pubchem.ncbi.nlm.nih.gov/compound/3455)
- **molar mass:** 450.574 g/mol (C28H32F2N2O) — DrugBank
- **groups:** investigational

## About

**Description.** Vanoxerine is a highly selective dopamine transporter antagonist. It was synthesized in the late 1970s and developed as a potential treatment for depression.[A19824] Vanoxerine was later evaluated as a potential treatment for cocaine addiction due to its ability to block dopamine reuptake with a slower dissociation rate than cocaine.[A37914] Although several studies have suggested that the profile of vanoxerine is safer than that of cocaine,[A19824,A248550] other studies have found that vanoxerine has at least moderate potential to be abused by humans.[A248585] More recently, vanoxerine was tested as a potential anti-arrhythmic and anti-atrial fibrillatory agent due to its ability to block the hKV11.1 (hERG) cardiac potassium channel.[A248555] Vanoxerine is an investigational drug and has not been approved for therapeutic use.

**Indication.** Vanoxerine has not been approved for therapeutic use.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB03701">DrugBank DB03701</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Celliere_2026_PAGE_QTc](drugs/drug_vanoxerine/pd_Celliere_2026_PAGE_QTc.md) | ΔQTc ← vanoxerine · direct sigmoid Emax (Hill) effect | — | Geraldine Celliere et al., Handling Hysteresis in Concentration–QT…, PAGE (2026) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vanoxerine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: KCNH2 (blocker), SLC6A3 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 01:03 | 0:12 | 0/0/0 | 1/0/0 | 0/0/0 | 7,496/1,815 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Celliere_2026_PAGE.pdf` | Geraldine Celliere et al., Handling Hysteresis in Concentration–QT…, PAGE (2026) | popPK | 5 |  |  | While a compartmental PK model (2-compartment with first-order absorption) is mentioned, the specific numeric disposition parameters (CL, V, Q, ka) are not provided in the text, and the focus is on QTc PK/PD modeling rather than standalone PK parameter estimation. |

<sub>queue written 2026-12-07 01:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Celliere_2026_PAGE | irrelevant | 5 | 1 | While a compartmental PK model (2-compartment with first-order absorption) is mentioned, the specific numeric disposition parameters (CL, V, Q, ka) are not provided in the text, and the focus is on QTc PK/PD modeling rather than standalone PK parameter estimation. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvanoxerine%5D&amp;body=Drug%3A%20vanoxerine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vanoxerine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
