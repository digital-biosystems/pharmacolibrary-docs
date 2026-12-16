<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Trichosporon cutaneum&quot;}]"></div>

# Trichosporon cutaneum

- **generic name:** Trichosporon cutaneum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10974](https://go.drugbank.com/drugs/DB10974) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Trichosporon_cutaneum">Wikipedia</a></small></p>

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
| 2026-12-13 11:06 | 3:19 | 0/0/0 | 0/0/0 | 0/0/0 | 70,791/1,580 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 9 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2011.pdf` | Liu C et al., Cell-based biosensor for measurement of…, Talanta (2011) | pd | 4 | [10.1016/j.talanta.2011.02.006](https://doi.org/10.1016/j.talanta.2011.02.006) | [21482280](https://www.ncbi.nlm.nih.gov/pubmed/21482280) | metadata signals extractable PD data (IC50) |
| `Yong_2011.pdf` | Yong D et al., Development of a simple method for biot…, Analytica chimica acta (2011) | pd | 4 | [10.1016/j.aca.2011.06.044](https://doi.org/10.1016/j.aca.2011.06.044) | [21801883](https://www.ncbi.nlm.nih.gov/pubmed/21801883) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 11:06 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain any pharmacokinetic data for the drug trichosporon_cutaneum. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Goldson-Barnaby_2013 | irrelevant | 0 | 0 | The paper is an in vitro enzymology study characterizing phenylalanine ammonia lyase from the organism Trichosporon cutaneum, not a pharmacokinetic study of a drug. |
| popPK | Kurnatowska_2009 | irrelevant | 0 | 0 | The study evaluates antifungal susceptibility (MIC) of Candida and Trichosporon cutaneum strains, not the pharmacokinetics of the drug trichosporon_cutaneum. |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The paper describes the use of Trichosporon cutaneum as a microorganism in a biosensor to measure toxicity of phenols, rather than studying the pharmacokinetics of the drug Trichosporon cutaneum. |
| popPK | Yamaguchi_1989 | irrelevant | 0 | 0 | This is an in vitro study measuring the antifungal efficacy (IC50/IC99) of fluconazole against Trichosporon cutaneum, not a pharmacokinetic study of Trichosporon cutaneum. |
| popPK | Yong_2011 | irrelevant | 0 | 0 | The study is an in vitro biotoxicity measurement using microorganisms including Trichosporon cutaneum as a test subject, not a pharmacokinetic study of the drug trichosporon_cutaneum. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrichosporon_cutaneum%5D&amp;body=Drug%3A%20trichosporon_cutaneum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trichosporon_cutaneum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
