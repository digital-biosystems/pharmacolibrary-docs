<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dovitinib&quot;}]"></div>

# Dovitinib

- **generic name:** Dovitinib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05928](https://go.drugbank.com/drugs/DB05928) · **PubChem:** [CID 9977819](https://pubchem.ncbi.nlm.nih.gov/compound/9977819)
- **molar mass:** 392.438 g/mol (C21H21FN6O) — DrugBank
- **groups:** investigational

## About

**Description.** Dovitinib is an orally active small molecule that exhibits potent inhibitory activity against multiple RTKs involved in tumor growth and angiogenesis. Preclinical data show that dovitinib works to inhibit multiple kinases associated with different cancers, including acute myeloid leukemia (AML) and multiple myeloma. Chiron currently has three ongoing Phase I clinical trials for dovitinib.

**Indication.** Investigated for use/treatment in multiple myeloma and solid tumors.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB05928">DrugBank DB05928</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Garonzik_2012_PAGE_reference](drugs/drug_dovitinib/Dovitinib_Garonzik2012_reference.md) | — | 1-compartment (no model) | 0 | Samira Garonzik et al., Development of PK/PD Models to describe…, PAGE (2012) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dovitinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor, `ABCG2` inducer/inhibitor, `SLCO2B1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor, `ABCG2` inducer/inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inducer/inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor, `ABCG2` inducer/inhibitor | DrugBank actor |
| metabolism | kidney | `UGT2B7` inhibitor | DrugBank actor |
| metabolism | liver | `CYP1A2` inducer, `CYP2C19` inhibitor, `CYP3A4` inhibitor, `SLCO1B1` inhibitor, `SLCO1B3` inhibitor, `SLCO2B1` inhibitor, `UGT1A3` inhibitor, `UGT2B7` inhibitor | DrugBank actor |
| metabolism | lung | `CYP1A1` inducer | DrugBank actor |
| metabolism | small intestine | `CYP1A1` inducer, `CYP3A4` inhibitor, `UGT2B7` inhibitor | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor, `ABCC3` unknown, `ABCG2` inducer/inhibitor | DrugBank actor |
| excretion | small intestine | `ABCC3` unknown | DrugBank actor |

<sub>Actors without a tissue in the table: FGFR3 (inhibitor), NR1I2 (suppressor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:06 | 0:44 | 0/1/0 | 0/0/0 | 0/0/0 | 16,425/6,365 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 8 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Garonzik_2012_PAGE.pdf` | Samira Garonzik et al., Development of PK/PD Models to describe…, PAGE (2012) | popPK | 10 |  |  | The abstract reports specific quantitative population pharmacokinetic parameters, including median total clearance values on Day 1 and at steady state, for dovitinib in humans. |

<sub>queue written 2026-12-08 01:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Garonzik_2013_ACoP | relevant | 10 | 3 | The paper describes a quantitative population PK model for dovitinib in humans, but specific numeric parameter estimates (CL, V, etc.) are not provided in the text, likely residing in Figure 1 or supplementary data not included. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdovitinib%5D&amp;body=Drug%3A%20dovitinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dovitinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:06 UTC</sub>
