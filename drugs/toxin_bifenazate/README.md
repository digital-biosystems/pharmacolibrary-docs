<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Bifenazate&quot;}]"></div>

# Bifenazate

- **generic name:** Bifenazate
- **T3DB:** [T3D3798](http://www.t3db.ca/toxins/T3D3798) · **PubChem:** [CID 176879](https://pubchem.ncbi.nlm.nih.gov/compound/176879)

## About

Bifenazate is a pesticide use for control of mite pests on greenhouse, shadehouse, nursery, field, landscape and interiorscape grown ornamental plants. Bifenazate possesses low acute toxicity by all routes of exposure (Category IV) with no evidence of dermal sensitization potential. It is non-irritating to skin and minimally irritating to eyes. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3798">T3DB T3D3798</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 149877-41-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38660">ChEBI 38660</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Besard_2010_LC50](drugs/toxin_bifenazate/pd_Besard_2010_LC50.md) | mortality ← bifenazate · categorical (graded) response model | — | Besard L et al., Compatibility of traditional and novel…, Pest management science (2010) | [10.1002/ps.1943](https://doi.org/10.1002/ps.1943) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 03:11 | 8:33 | 0/0/0 | 1/0/0 | 0/0/0 | 235,223/6,856 | einfracz / qwen3.8-27b | 7 | 1/6 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 25 matched, 25 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al_2021 | irrelevant | 0 | 0 | The paper reports pesticide resistance (LC50, RR) and gene expression data for Tetranychus urticae, containing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for bifenazate. |
| popPK | Alpkent_2024 | irrelevant | 1 | 0 | The paper reports detoxification enzyme activities (carboxylesterase, GST) and resistance fold-changes, but lacks quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for bifenazate disposition. |
| popPK | Bergeron_2021 | irrelevant | 0 | 0 | The paper reports resistance ratios (LC50) for spider mites, not toxicokinetic parameters for bifenazate. |
| popPK | Besard_2010 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and mortality data for bumblebees, but contains no toxicokinetic parameters such as half-life, clearance, or distribution volume. |
| popPK | Bostanian_2009 | irrelevant | 0 | 0 | The paper reports an LC50 value (toxicity), which is a measure of acute toxicity rather than a toxicokinetic parameter such as half-life, clearance, or partition coefficient. |
| popPK | Demirci_2025 | irrelevant | 0 | 0 | The paper focuses on resistance mechanisms and molecular genetics in Tetranychus urticae, providing no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for bifenazate. |
| popPK | Hou_2022 | irrelevant | 0 | 0 | The paper reports LC50/LC30 toxicity values and transcriptomic gene expression changes, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and field efficacy data for bifenazate, but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Li_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper reports resistance ratios and LC50 values for Tetranychus urticae exposure to bifenazate, which are toxicity endpoints rather than toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Pan_2020 | irrelevant | 0 | 0 | The paper reports resistance levels (LC50) in mites, which is an exposure/toxicity study without toxicokinetic parameters for the substance. |
| popPK | Pei_2025 | irrelevant | 0 | 0 | The paper reports toxicity (LC50) and efficacy data for bifenazate against thrips, which are toxicological endpoints rather than toxicokinetic parameters (absorption, distribution, metabolism, excretion) for the substance itself. |
| popPK | Pridgeon_2008 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) data for bifenazate in mosquitoes, which is a toxicodynamic potency endpoint, not a toxicokinetic parameter such as half-life, clearance, or partition coefficient. |
| popPK | Ramezani_2025 | irrelevant | 0 | 0 | The paper reports lethal concentrations (LC50) for mites, which are toxicity endpoints, not toxicokinetic parameters such as half-life or clearance. |
| popPK | Ren_2024 | irrelevant | 0 | 0 | The paper studies the toxicity of fluralaner, and bifenazate is only mentioned as a comparative pesticide with no kinetic parameters reported. |
| popPK | Shen_2021 | irrelevant | 0 | 0 | The paper studies the toxicity of broflanilide, with bifenazate mentioned only as a comparator acaricide in bioassays, and reports no toxicokinetic parameters. |
| popPK | Stavrinides_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Vassiliou_2013 | irrelevant | 0 | 0 | The paper reports resistance levels (LC50s and resistance ratios) of spider mites to bifenazate, which is a toxicodynamic/ecotoxicological study, not a toxicokinetic study measuring disposition parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and sublethal biological effects (life table, enzyme activity) in mites, but provides no toxicokinetic parameters such as half-life, clearance, or partition coefficients for bifenazate. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on acaricide sensitivity (LC50) and enzyme activity in spider mites, not the toxicokinetic parameters of bifenazate as the subject substance. |
| popPK | Willmott_2013 | irrelevant | 0 | 0 | The paper reports LC50 toxicity values and combination indices for pesticide mixtures in thrips, containing no toxicokinetic parameters for bifenazate. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zarn_2018 | irrelevant | 0 | 0 | The paper is a dietary risk assessment and toxicological potency comparison (NOAEL ratios) study, providing no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for bifenazate. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) data for a novel photochromic analog, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for bifenazate itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifenazate%5D&amp;body=Drug%3A%20bifenazate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bifenazate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
