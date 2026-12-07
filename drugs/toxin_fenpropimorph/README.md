<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fenpropimorph&quot;}]"></div>

# Fenpropimorph

- **generic name:** Fenpropimorph
- **T3DB:** [T3D4942](http://www.t3db.ca/toxins/T3D4942) · **PubChem:** [CID 91695](https://pubchem.ncbi.nlm.nih.gov/compound/91695)

## About

Fenpropimorph is an Agricultural fungicide used against powdery mildews on sugar beet, beans and leeks Fenpropimorph has been shown to exhibit anti-fungal function.

- **Category:** Pesticide, Food Toxin, Synthetic Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4942">T3DB T3D4942</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 67306-03-0 and 67564-91-4 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:50148">ChEBI 50148</a></small></p>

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
| 2026-12-06 10:59 | 1:13 | 0/0/0 | 0/0/0 | 0/0/0 | 21,857/1,237 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Beck_2002 | not_relevant | 0 | 0 | The paper investigates the agronomic effects (yield, photosynthesis) of strobilurin fungicides on wheat plants, not the pharmacogenomics or pharmacokinetics of fenpropimorph in a host organism. |
| PGx | Flaherty_2005 | not_relevant | 0 | 0 | The paper is a bioinformatics study on clustering algorithms for chemogenomic data and does not report specific pharmacokinetic or pharmacodynamic effects of genetic variants on fenpropimorph. |
| popPK | Heusinkveld_2020 | irrelevant | 0 | 0 | The paper uses fenpropimorph as a test compound to derive a mode of action (dithiocarbamate inhibition of lysyl oxidase) via gene expression, but reports no quantitative toxicokinetic parameters. |
| popPK | Jamin_2014 | irrelevant | 0 | 0 | The paper is an exposomics study focusing on the detection and identification of pesticide metabolites in human urine for exposure assessment, reporting no quantitative toxicokinetic parameters (half-life, clearance, etc.) for fenpropimorph. |
| popPK | Mekonen_2016 | irrelevant | 0 | 0 | The paper reports pesticide residue concentrations in drinking water and health risk assessments (EDI vs ADI) but contains no toxicokinetic parameters for fenpropimorph. |
| popPK | Nørgaard_2010 | irrelevant | 0 | 0 | The paper is an ecotoxicological study on Daphnia magna investigating mixture toxicity interactions, not a toxicokinetic study, and contains no kinetic parameters for fenpropimorph. |
| popPK | Ramoutar_2010 | irrelevant | 0 | 0 | The paper reports synergistic lethality (LD50) values for bifenthrin in weevils, with fenpropimorph used only as a test synergist, and contains no toxicokinetic parameters for fenpropimorph. |
| popPK | Wick_2011 | irrelevant | 0 | 0 | The paper reports sludge-water sorption coefficients (Kd) for environmental fate, not toxicokinetic parameters such as half-life or clearance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfenpropimorph%5D&amp;body=Drug%3A%20fenpropimorph%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fenpropimorph%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
