<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Alunacedase alfa&quot;}]"></div>

# Alunacedase alfa

- **generic name:** Alunacedase alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15736](https://go.drugbank.com/drugs/DB15736) · **PubChem:** none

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
| 2026-12-14 14:45 | 7:12 | 0/0/0 | 0/0/0 | 0/0/0 | 135,492/2,789 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 19 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2020.pdf` | Liu X et al., Quercetin and Its Metabolites Inhibit R…, Journal of agricultural and… (2020) | pd | 4 | [10.1021/acs.jafc.0c05064](https://doi.org/10.1021/acs.jafc.0c05064) | [33179911](https://www.ncbi.nlm.nih.gov/pubmed/33179911) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 14:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bauer_2024 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of APN01 (recombinant human ACE2), not alunacedase_alfa. |
| popPK | Boroduske_2021 | irrelevant | 0 | 0 | The paper is a botanical and in-vitro study on Sambucus nigra (elderberry) phytochemistry and antiviral activity, containing no data for the drug alunacedase_alfa. |
| popPK | Hall_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of GSK2586881 (recombinant human ACE2), not alunacedase_alfa. |
| popPK | Haschke_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human angiotensin-converting enzyme 2 (ACE2), not alunacedase_alfa. |
| popPK | Khan_2017 | irrelevant | 0 | 0 | The paper studies GSK2586881 (rhACE2), not alunacedase_alfa. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Simon_2022 | irrelevant | 0 | 0 | The study investigates GSK2586881 (recombinant human ACE2), not alunacedase_alfa. |
| popPK | Takahashi_2015 | irrelevant | 0 | 0 | The paper studies nicotianamine as an ACE2 inhibitor and does not involve the drug alunacedase_alfa or its pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balunacedase_alfa%5D&amp;body=Drug%3A%20alunacedase_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alunacedase_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
