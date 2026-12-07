<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Fosthiazate&quot;}]"></div>

# Fosthiazate

- **generic name:** Fosthiazate
- **T3DB:** [T3D3855](http://www.t3db.ca/toxins/T3D3855) · **PubChem:** [CID 91758](https://pubchem.ncbi.nlm.nih.gov/compound/91758)

## About

Fosthiazate is a member of the organophosphate class of pesticides or nematicides and is used to control nematodes species on tomatoes.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Fosthiazate is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3855">T3DB T3D3855</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 98886-44-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38692">ChEBI 38692</a></small></p>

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
| 2026-12-06 15:39 | 5:28 | 0/0/0 | 0/0/0 | 0/0/0 | 141,935/3,013 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Li_2021.pdf` | Li L et al., Intrinsic Clearance and Metabolism Path…, Journal of agricultural and… (2021) | popPK | 9 | [10.1021/acs.jafc.1c05217](https://doi.org/10.1021/acs.jafc.1c05217) | [34695356](https://pubmed.ncbi.nlm.nih.gov/34695356) | The paper reports intrinsic clearance rates and metabolic pathways for fosthiazate, but the evidence provided contains only qualitative descriptions of rank orders without specific numeric values. |

<sub>queue written 2026-12-06 15:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2018 | irrelevant | 0 | 0 | Fosthiazate is used only as a comparator in nematicidal activity assays, with no toxicokinetic parameters reported. |
| popPK | Fujikawa_2025 | irrelevant | 0 | 0 | The paper reports LC50 values and enzyme activities related to pesticide resistance mechanisms in nematodes, but it does not contain quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for fosthiazate. |
| popPK | Gao_2011 | irrelevant | 0 | 0 | The paper reports LC50 toxicity values for fosthiazate against the nematode Ditylenchus destructor, but contains no toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Guo_2026 | irrelevant | 0 | 0 | Fosthiazate is mentioned only as a comparator for nematicidal activity (LC50) in an in vitro bioassay, with no toxicokinetic parameters reported. |
| popPK | Lai_2014 | irrelevant | 0 | 0 | The paper describes a nematicidal bioassay and reports cytotoxicity/LC50 data, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for fosthiazate. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological activity (antibacterial/nematocidal) of novel compounds, mentioning fosthiazate only as a comparative standard for activity, with no toxicokinetic data provided. |
| popPK | Li_2021 | relevant | 9 | 1 | The paper reports intrinsic clearance rates and metabolic pathways for fosthiazate, but the evidence provided contains only qualitative descriptions of rank orders without specific numeric values. |
| popPK | Luo_2022 | irrelevant | 0 | 0 | The paper reports biological activity (LC50/mortality) of new compounds using fosthiazate only as a positive control, with no toxicokinetic parameters. |
| popPK | Luo_2023 | irrelevant | 0 | 0 | The paper focuses on the discovery of new nematicides and only uses fosthiazate as a reference standard for toxicity (LC50) comparison, reporting no toxicokinetic parameters for it. |
| popPK | Qiu_2026 | irrelevant | 0 | 0 | The paper reports toxicity, enzyme inhibition, and developmental effects (excretion residues) but does not provide quantitative toxicokinetic parameters such as half-life, clearance, rate constants, or partition coefficients. |
| popPK | Sasanelli_2019 | irrelevant | 0 | 0 | The paper studies the nematicidal efficacy of abamectin against Globodera pallida, using fosthiazate only as a comparator control without reporting any toxicokinetic parameters for it. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | Fosthiazate is used only as a positive control for toxicity comparison, with no toxicokinetic parameters reported for it. |
| popPK | Wei_2021 | irrelevant | 0 | 0 | The paper reports LC50 values for novel compounds and fosthiazate (as a comparator) in bioassays, but contains no toxicokinetic parameters (half-life, clearance, etc.) for fosthiazate. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper reports LC50 values for a new compound compared to fosthiazate but contains no toxicokinetic parameters (half-life, clearance, etc.) for fosthiazate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfosthiazate%5D&amp;body=Drug%3A%20fosthiazate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fosthiazate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
