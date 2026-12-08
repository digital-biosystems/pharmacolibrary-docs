<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;L-Hypoglycin A&quot;}]"></div>

# L-Hypoglycin A

- **generic name:** L-Hypoglycin A
- **T3DB:** [T3D4024](http://www.t3db.ca/toxins/T3D4024) · **PubChem:** [CID 441451](https://pubchem.ncbi.nlm.nih.gov/compound/441451)

## About

Hypoglycin is toxic if ingested and is the causative agent of Jamaican vomiting sickness. It is an amino acid and chemically related to lysine.

- **Category:** Plant Toxin, Food Toxin, Natural Toxin
- **Mechanism of toxicity:** Generally, hypoglycin is an amino acid and chemically related to lysine. It competitively binds to enzymes used in the catabolism of lysine and is the reason why it and its metabolitemethylene cyclopropyl acetic acid (MCPA) are toxic. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4024">T3DB T3D4024</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 156-56-9</small></p>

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
| 2026-12-07 20:10 | 3:06 | 0/0/0 | 0/0/0 | 0/0/0 | 35,786/1,433 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Blake_2006 | irrelevant | 1 | 0 | The paper reports acute toxicity and maximum tolerated doses (toxicodynamics) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | FENG_1958 | irrelevant | 1 | 0 | The paper reports acute toxicity (LD50) and biochemical effects (hypoglycemia, glycogen depletion) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | González-Medina_2021 | irrelevant | 0 | 0 | The paper reports an analytical method validation for detecting hypoglycin A and its metabolite, but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Mills_1987 | irrelevant | 0 | 0 | The paper reports on the effect of hypoglycin A on insulin and blood glucose levels (mechanism of action/toxicity) but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for hypoglycin A itself. |
| popPK | Wouters_2024 | relevant | 4 | 3 | The paper reports qualitative kinetic time courses and LC50 values for Hypoglycin A in zebrafish, but specific numeric parameters (half-lives, rate constants) are likely in figures or implied by trends rather than explicitly tabulated as standard TK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_hypoglycin_a%5D&amp;body=Drug%3A%20l_hypoglycin_a%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_l_hypoglycin_a%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
