<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Mevinphos&quot;}]"></div>

# Mevinphos

- **generic name:** Mevinphos
- **T3DB:** [T3D3884](http://www.t3db.ca/toxins/T3D3884) · **PubChem:** [CID 5355863](https://pubchem.ncbi.nlm.nih.gov/compound/5355863)

## About

Mevinphos is an organophosphate insecticide that acts as an acetylcholinesterase inhibitor to control insects in a wide range of crops. It is most commonly used for the control of chewing and sucking insects, as well as spider mites.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Mevinphos is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3884">T3DB T3D3884</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 7786-34-7</small></p>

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
| 2026-12-06 13:32 | 3:09 | 0/0/0 | 0/0/0 | 0/0/0 | 62,681/2,879 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cock_2010 | irrelevant | 0 | 0 | The paper reports LC50 values (lethal concentration) for mevinphos in an Artemia bioassay, which is a toxicity/mortality metric, not a quantitative toxicokinetic parameter (e.g., half-life, clearance, partition coefficient). |
| popPK | Kassa_1997 | irrelevant | 0 | 0 | The paper reports on the efficacy of antidotes (oximes) against mevinphos poisoning in mice, focusing on LD50 values and therapeutic outcomes rather than quantitative toxicokinetic parameters like half-life, clearance, or volume of distribution. |
| popPK | Kassa_1999 | irrelevant | 0 | 0 | The paper reports lethal dose (LD50) data for toxicity/efficacy studies of oxime antidotes, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for mevinphos. |
| popPK | Lin_2017 | irrelevant | 0 | 0 | The paper investigates the genetics of mevinphos resistance (acetylcholinesterase mutations) in the diamondback moth, reporting only resistance ratios and mutation frequencies, with no toxicokinetic parameters (half-life, clearance, etc.) for mevinphos disposition. |
| popPK | Mohanty_2010 | irrelevant | 0 | 0 | The paper uses mevinphos solely as a reference toxin in an *Artemia* bioassay to compare acute toxicity (LC50) with a plant extract, providing no toxicokinetic parameters (half-life, clearance, partition coefficients) for mevinphos itself. |
| popPK | Moriceau_2022 | irrelevant | 0 | 0 | The paper reports on exposure levels and causes of death in birds but does not provide quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for mevinphos. |
| popPK | Natoff_1970 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and antidotal efficacy data, but contains no quantitative toxicokinetic parameters (half-life, clearance, rate constants, etc.) for mevinphos. |
| popPK | Skinner_1982 | irrelevant | 0 | 0 | The paper reports that mevinphos produced no significant cholinesterase response and contains no quantitative kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Skinner_1982_2 | irrelevant | 1 | 1 | The paper reports dermal toxicity (LD50) and enzyme inhibition (ED50) data for mevinphos in mice, but it does not contain quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Zhang_2008 | irrelevant | 0 | 0 | The paper analyzes residue chemistry and conversion rates in produce samples, not the toxicokinetic disposition of mevinphos in biological systems. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmevinphos%5D&amp;body=Drug%3A%20mevinphos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_mevinphos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
