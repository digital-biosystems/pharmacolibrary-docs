<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Norflurazon&quot;}]"></div>

# Norflurazon

- **generic name:** Norflurazon
- **T3DB:** [T3D3893](http://www.t3db.ca/toxins/T3D3893) · **PubChem:** [CID 33775](https://pubchem.ncbi.nlm.nih.gov/compound/33775)

## About

Norflurazon is a pyridazinone herbicide used to control grass and broadleaf weeds. Norflurazon inhibits carotenoid synthesis, which causes chlorophyll depletion and inhibition of photosynthesis in plants. Norflurazon has low toxicity if individuals accidentally eat residues, and very low toxicity if it is inhaled or gets on skin.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3893">T3DB T3D3893</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 27314-13-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:50842">ChEBI 50842</a></small></p>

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
| 2026-12-06 19:28 | 5:12 | 0/0/0 | 0/0/0 | 0/0/0 | 19,928/1,286 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 10 matched, 10 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Cao_2020 | not_relevant | 0 | 0 | The paper investigates plant physiology (rice stress response) where norflurazon is used as an ABA synthesis inhibitor, not as a drug in a human pharmacogenomic context. |
| PGx | Engelmann_2010 | not_relevant | 0 | 0 | The paper describes plant cell culture carotenoid production using norflurazon as an inhibitor, not human pharmacogenomics affecting drug PK/PD. |
| PGx | Hirose_2005 | not_relevant | 2 | 1 | The paper reports on plant tolerance and degradation by a transgenic CYP2B6, not a pharmacogenomic effect in humans on the PK/PD of norflurazon. |
| PGx | Kawahigashi_2006 | not_relevant | 0 | 0 | The paper reports on the phytoremediation of norflurazon by transgenic plants, not the pharmacogenomic effect on a human PK or PD parameter. |
| popPK | Kim_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Suttle_1993 | irrelevant | 0 | 0 | The paper uses norflurazon as a tool to inhibit carotenoid synthesis and study ethylene-induced abscission, reporting no toxicokinetic parameters for the substance itself. |
| popPK | Vogs_2013 | irrelevant | 2 | 0 | The paper describes a TK/TD model for algae but the evidence provided contains no numeric toxicokinetic parameter values for norflurazon. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnorflurazon%5D&amp;body=Drug%3A%20norflurazon%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_norflurazon%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
