<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Acrinathrin&quot;}]"></div>

# Acrinathrin

- **generic name:** Acrinathrin
- **T3DB:** [T3D1029](http://www.t3db.ca/toxins/T3D1029) · **PubChem:** [CID 6436606](https://pubchem.ncbi.nlm.nih.gov/compound/6436606)

## About

A pyrethroid is a synthetic chemical compound similar to the natural chemical pyrethrins produced by the flowers of pyrethrums (Chrysanthemum cinerariaefolium and C. coccineum). Pyrethroids are common in commercial products such as household insecticides and insect repellents. In the concentrations used in such products, they are generally harmless to human beings but can harm sensitive individuals. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Sources and uses:** Pyrethroids are used as insecticides.
- **Mechanism of toxicity:** Both type I and type II pyrethroids exert their effect by prolonging the open phase of the sodium channel gates when a nerve cell is excited. They appear to bind to the membrane lipid phase in the immediate vicinity of the sodium channel, thus modifying the channel kinetics. …
- **Health effects:** Pyrethroid effects typically include rapid onset of aggressive behavior and increased sensitivity to external stimuli, followed by fine tremor, prostration with coarse whole body tremor, elevated body temperature, coma, and death. Paresthesia, severe corneal damage, hypotension and tachycardia, associated with anaphylaxis, can also occur following pyrethriod poisoning.
- **Treatment:** Following oral exposure, the treatment is symptomatic and supportive and includes monitoring for the development of hypersensitivity reactions with respiratory distress. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1029">T3DB T3D1029</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 101007-06-1 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39091">ChEBI 39091</a></small></p>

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
| 2026-12-06 04:07 | 2:28 | 0/0/0 | 0/0/0 | 0/0/0 | 53,650/1,546 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albero_2023 | irrelevant | 0 | 0 | The paper reports static residue concentrations of acrinathrin in beeswax and hive components at two time points, but does not provide kinetic parameters such as half-life, elimination rate constants, or clearance. |
| popPK | Bielza_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bielza_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Espinosa_2002 | irrelevant | 0 | 0 | The paper reports insecticide resistance levels (LC50s) in thrips but contains no toxicokinetic parameters (half-lives, clearance, partition coefficients) for acrinathrin. |
| popPK | Guillén_2014 | irrelevant | 0 | 0 | The paper studies the toxicity of spirotetramat in thrips, and acrinathrin is only mentioned as a comparator for cross-resistance without any kinetic parameter measurement. |
| popPK | Perez-Cobo_2022 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Petit_2026 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values for acrinathrin in beeswax, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Picó_2018 | irrelevant | 0 | 0 | The paper reports pesticide residue levels and dietary exposure risk assessment (ESTI/EDI) in fruits, not toxicokinetic parameters (half-life, clearance, etc.) for acrinathrin. |
| popPK | Vassiliou_2013 | irrelevant | 0 | 0 | The paper reports pesticide resistance levels (LC50 and resistance ratios) in spider mites, not toxicokinetic parameters for acrinathrin in humans or animals. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacrinathrin%5D&amp;body=Drug%3A%20acrinathrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_acrinathrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
