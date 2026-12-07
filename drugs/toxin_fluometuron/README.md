<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fluometuron&quot;}]"></div>

# Fluometuron

- **generic name:** Fluometuron
- **T3DB:** [T3D4511](http://www.t3db.ca/toxins/T3D4511) · **PubChem:** [CID 16562](https://pubchem.ncbi.nlm.nih.gov/compound/16562)

## About

Fluometuron is a soil applied herbicide used to control annual grasses and broad-leaved weeds. In the United States it was approved for use on cotton and sugarcane crops in 1974, but since 1986 is only approved for use on cotton. Its mode of action is selective and inhibits photosynthesis.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4511">T3DB T3D4511</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2164-17-2</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (bird), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">bird</span> | [Suer_2026_dry_weight](drugs/toxin_fluometuron/pd_Suer_2026_dry_weight.md) | dry weight ← fluometuron · direct log-linear effect | — | Suer IE et al., Effects of elevated CO2 and temperature…, Pest management science (2026) | [10.1002/ps.71064](https://doi.org/10.1002/ps.71064) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 11:50 | 1:48 | 0/0/0 | 1/0/0 | 0/0/0 | 44,140/6,043 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Breuer_2009 | not_relevant | 1 | 5 | This study uses heterologous expression systems (transgenic tobacco cells) to characterize the metabolic profile of a herbicide, not a pharmacogenomic effect on a PK/PD parameter in humans. |
| popPK | McCorkle_1977 | irrelevant | 0 | 0 | The paper reports only acute toxicity (LC50) values for channel catfish, with no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for fluometuron. |
| popPK | Park_2005 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) endpoints rather than quantitative toxicokinetic parameters such as half-life, rate constants, or clearance. |
| popPK | Potter_2006 | irrelevant | 0 | 0 | The paper reports environmental runoff and transport data for fluometuron in soil, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients in biological systems. |
| popPK | Suer_2026 | irrelevant | 0 | 0 | The paper studies the herbicidal efficacy (dose-response/ED50) of fluometuron on plants, not its toxicokinetics (absorption, distribution, metabolism, or excretion). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfluometuron%5D&amp;body=Drug%3A%20fluometuron%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fluometuron%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
