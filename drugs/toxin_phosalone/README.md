<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Phosalone&quot;}]"></div>

# Phosalone

- **generic name:** Phosalone
- **T3DB:** [T3D3901](http://www.t3db.ca/toxins/T3D3901) · **PubChem:** [CID 4793](https://pubchem.ncbi.nlm.nih.gov/compound/4793)

## About

Phosalone is an organophosphate chemical commonly used as an insecticide and acaricide. It is developed by Rhône-Poulenc in France but EU eliminated it from pesticide registration on December 2006.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Phosalone is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3901">T3DB T3D3901</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2310-17-0 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:8121">ChEBI 8121</a></small></p>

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
| 2026-12-06 18:48 | 6:43 | 0/0/0 | 0/0/0 | 0/0/0 | 92,224/2,998 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Galgani_1992.pdf` | Galgani F et al., Simultaneous and iterative weighted reg…, Ecotoxicology and environme… (1992) | pd | 4 | [10.1016/0147-6513(92)90061-7](https://doi.org/10.1016/0147-6513(92)90061-7) | [1374329](https://www.ncbi.nlm.nih.gov/pubmed/1374329) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-06 18:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amniattalab_2015 | irrelevant | 0 | 0 | The paper reports toxicological outcomes (testicular damage, sperm parameters) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, concentration-time profiles) for phosalone. |
| popPK | Bostanian_2000 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity) for phosalone in an insect species, not toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Bounias_1995 | irrelevant | 0 | 0 | The paper focuses on cupric salts in honeybees, and phosalone is only mentioned as a comparator for routine acute toxicity without providing quantitative kinetic parameters for it. |
| popPK | Charmillot_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Galgani_1992 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| popPK | Ghasemi-Niri_2016 | irrelevant | 0 | 0 | The study measures inflammatory markers and enzyme activity to evaluate toxicity, but reports no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for phosalone. |
| popPK | Karimzadeh_2007 | irrelevant | 0 | 0 | The paper reports LC50 values for chitin synthesis inhibitors in insects and cites phosalone LC50 in insects as a comparator, containing no toxicokinetic parameters (half-life, clearance, partition coefficients) for phosalone. |
| popPK | Korkmaz_2018 | irrelevant | 3 | 2 | The study focuses on biochemical markers (AChE, CaE, etc.) and LC50 values, which are toxicodynamic/effect endpoints, and does not provide quantitative toxicokinetic parameters such as half-lives, clearance, or partition coefficients for phosalone. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper is an environmental/food residue monitoring study where phosalone was not detected and no toxicokinetic parameters were reported. |
| popPK | Mikhaĭlova_1976 | irrelevant | 0 | 0 | The paper reports embryotoxic outcomes (malformations, enzyme activity, mortality) in rats but does not provide quantitative toxicokinetic parameters (half-life, rate constants, partition coefficients) for phosalone. |
| popPK | Parsaeyan_2020 | irrelevant | 0 | 0 | The study reports acute toxicity (LC50) and sublethal biological effects on a parasitoid insect, but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for phosalone. |
| popPK | Pivčević_2006 | irrelevant | 0 | 0 | The paper reports EC50 values for phosalone as a P-glycoprotein inhibitor in an in vitro cell model, which is a mechanistic toxicodynamic parameter, not a toxicokinetic parameter (e.g., half-life, clearance, partition coefficient). |
| popPK | Pourmirza_2005 | irrelevant | 0 | 0 | The paper reports LC50 values for insect susceptibility (bioassays), which are toxicity metrics, not toxicokinetic parameters like half-life, clearance, or distribution volumes. |
| popPK | Čadež_2021 | irrelevant | 2 | 9 | The paper reports in vitro kinetic constants for the enzyme inhibition of AChE and BChE by phosalone, but does not report in vivo toxicokinetic parameters (e.g., half-life, clearance, distribution) for the substance in any biological system. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphosalone%5D&amp;body=Drug%3A%20phosalone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phosalone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
