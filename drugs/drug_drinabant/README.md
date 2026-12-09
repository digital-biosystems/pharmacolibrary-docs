<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Drinabant&quot;}]"></div>

# Drinabant

- **generic name:** Drinabant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05750](https://go.drugbank.com/drugs/DB05750) · **PubChem:** none
- **groups:** investigational

## About

**Description.** AVE-1625 is an oral selective and potent antagonist of cannabinoid 1 (CB1) receptors having the same mechanism of action as rimonabant. It is currently developed in obesity and its associated comorbidities. AVE-1625 is also being developed for the treatment of  Alzheimer disease.

**Indication.** Investigated for use/treatment in alzheimer's disease, obesity, and schizophrenia and schizoaffective disorders.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB05750">DrugBank DB05750</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Guan_2012_PAGE_reference](drugs/drug_drinabant/Drinabant_Guan2012_reference.md) | — | 1-compartment (no model) | 0 | Z.Guan et al., Population PK/PD modeling to compare ca…, PAGE (2012) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Guan_2012_PAGE_BS](drugs/drug_drinabant/pd_Guan_2012_PAGE_BS.md) | body sway ← drinabant · direct Emax (saturable) effect | — | Z.Guan et al., Population PK/PD modeling to compare ca…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Guan_2012_PAGE_HR](drugs/drug_drinabant/pd_Guan_2012_PAGE_HR.md) | heart rate ← drinabant · direct Emax (saturable) effect | — | Z.Guan et al., Population PK/PD modeling to compare ca…, PAGE (2012) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Guan_2012_PAGE_FH](drugs/drug_drinabant/pd_Guan_2012_PAGE_FH.md) | visual analogue scale for feeling high ← drinabant · categorical (graded) response model | — | Z.Guan et al., Population PK/PD modeling to compare ca…, PAGE (2012) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=drinabant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CNR1 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 01:07 | 0:27 | 0/1/0 | 3/0/0 | 0/0/0 | 13,580/4,072 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Guan_2012_PAGE.pdf` | Z.Guan et al., Population PK/PD modeling to compare ca…, PAGE (2012) | popPK | 10 |  |  | Reports two-compartment PK models and pharmacodynamic parameters for drinabant in humans, but specific PK values (CL, V) are described qualitatively or within a range for PD metrics, likely requiring the full table or supplementary material for exact extraction. |

<sub>queue written 2026-12-08 01:06 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdrinabant%5D&amp;body=Drug%3A%20drinabant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_drinabant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 01:06 UTC</sub>
