<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Atexakin alfa&quot;}]"></div>

# Atexakin alfa

- **generic name:** Atexakin alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19234](https://go.drugbank.com/drugs/DB19234) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 09:26 | 1:47 | 0/0/0 | 0/0/0 | 0/0/0 | 52,319/2,310 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 21 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Voss_1996.pdf` | Voss SH et al., Role of interleukin 6 and corticosteroi…, The Biochemical journal (1996) | pd | 4 | [10.1042/bj3170627](https://doi.org/10.1042/bj3170627) | [8713095](https://www.ncbi.nlm.nih.gov/pubmed/8713095) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 09:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Banks_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant interleukin 6 (rhIL-6), not atexakin_alfa. |
| popPK | Castell_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interleukin-6 (IL-6), not atexakin alfa. |
| popPK | He_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEG-rhIL-6, not atexakin_alfa. |
| popPK | He_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PEG-rhIL-6 in rats, not atexakin_alfa. |
| popPK | Hill_1990 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of IL-6 on platelet production in mice and does not report pharmacokinetic parameters for atexakin_alfa. |
| popPK | Khalil_2000 | irrelevant | 0 | 0 | The paper investigates renal cytokine responses in mice with E. coli pyelonephritis and does not involve the drug atexakin_alfa or any pharmacokinetic analysis. |
| popPK | Libert_1991 | irrelevant | 0 | 0 | The paper studies cytokine interactions and TNF lethality in mice, not the pharmacokinetics of atexakin_alfa. |
| popPK | Mastorakos_1994 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of interleukin-6 on the HPA axis and vasopressin secretion, and does not report pharmacokinetic parameters for atexakin_alfa. |
| popPK | Miller_1995 | irrelevant | 0 | 0 | The study investigates the fever response to recombinant interleukin-6 in mice and does not involve the drug atexakin_alfa or its pharmacokinetics. |
| popPK | Onogawa_2005 | irrelevant | 0 | 0 | The paper studies soluble IL-6 receptors in mice and does not involve the drug atexakin_alfa or its pharmacokinetics. |
| popPK | Prete_1997 | irrelevant | 0 | 0 | The paper studies the growth effects of maggot extracts on fibroblasts and does not involve the drug atexakin_alfa or any pharmacokinetic parameters. |
| popPK | Reif_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interleukin 6 (IL-6), not atexakin alfa. |
| popPK | Stouthard_1995 | irrelevant | 0 | 0 | The paper studies the metabolic effects of interleukin-6 (IL-6) and does not involve the drug atexakin_alfa. |
| popPK | Voss_1996 | irrelevant | 0 | 0 | The paper studies the regulation of glutathione S-transferase gene expression in rat hepatocytes and does not involve the drug atexakin_alfa or any pharmacokinetic parameters. |
| popPK | Weber_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of interleukin-6 (IL-6), not atexakin_alfa. |
| popPK | Zimmermann_2019 | irrelevant | 0 | 0 | The paper is an immunology study on mast cells and wound healing in mice, containing no pharmacokinetic data for atexakin_alfa. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Batexakin_alfa%5D&amp;body=Drug%3A%20atexakin_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_atexakin_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
