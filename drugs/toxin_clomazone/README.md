<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Clomazone&quot;}]"></div>

# Clomazone

- **generic name:** Clomazone
- **T3DB:** [T3D4487](http://www.t3db.ca/toxins/T3D4487) · **PubChem:** [CID 54778](https://pubchem.ncbi.nlm.nih.gov/compound/54778)

## About

Clomazone, a white solid compound, is an agricultural herbicide, and has been the active ingredient of products named. The molecule consists of a 2-chlorobenzyl group bound to a N-O heterocycle called Isoxazole.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Clomazone induces oxidative stress and AChE inhibition in human erythrocytes (in vitro), suggesting a role for reactive oxygen species in the toxicity mechanism induced by clomazone in humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4487">T3DB T3D4487</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 81777-89-1</small></p>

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
| 2026-12-06 06:43 | 3:00 | 0/0/0 | 0/0/0 | 0/0/0 | 52,256/2,634 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cao_2015.pdf` | Cao J et al., Bioaccumulation and Elimination of the…, Bulletin of environmental c… (2015) | popPK | 7 | [10.1007/s00128-015-1649-7](https://doi.org/10.1007/s00128-015-1649-7) | [26370279](https://pubmed.ncbi.nlm.nih.gov/26370279) | The paper reports the rate of elimination (74%-80% eliminated within 1 day) and retention time course for clomazone in earthworms. |
| `Stevanovic_2017.pdf` | Stevanovic M et al., Toxicity of clomazone and its formulati…, Aquatic toxicology (Amsterd… (2017) | pd | 5 | [10.1016/j.aquatox.2017.04.007](https://doi.org/10.1016/j.aquatox.2017.04.007) | [28458150](https://www.ncbi.nlm.nih.gov/pubmed/28458150) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 06:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brucker_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Busi_2017 | irrelevant | 0 | 0 | The paper is an agricultural weed control study focusing on herbicide selectivity and LD50 values, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients for clomazone. |
| popPK | Cutti_2021 | irrelevant | 0 | 0 | The paper reports dose-response parameters (ED50) and resistance factors for a weed species (Echinochloa crus-galli), which are efficacy/resistance metrics rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for clomazone. |
| popPK | Féola_2025 | irrelevant | 0 | 0 | The paper reports ecotoxicological endpoints (LC50, behavior, oxygen consumption) but contains no toxicokinetic parameters (half-life, clearance, partition coefficients) for clomazone. |
| popPK | Kuhn_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Milani_2023 | not_relevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in weeds (Amaranthus) and does not report on human pharmacokinetics or pharmacodynamics of clomazone. |
| popPK | Schedenffeldt_2024 | irrelevant | 0 | 0 | The paper reports ecotoxicological endpoints (LC50, EC50, avoidance) for earthworms but provides no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for clomazone. |
| popPK | Severo_2020 | irrelevant | 0 | 0 | The study is an exposure/ecotoxicology assessment using biomarkers in zebrafish and reports no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for clomazone. |
| popPK | Souza_2021 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and histological effects, but provides no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for clomazone. |
| popPK | Stevanovic_2017 | irrelevant | 2 | 0 | The study reports toxicity endpoints (LC50, EC50, teratogenicity) in zebrafish but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Tran_2007 | irrelevant | 0 | 0 | The paper focuses on the calibration of a passive sampling device for environmental monitoring in water, not on the toxicokinetics (absorption, distribution, metabolism, excretion) of clomazone in biological organisms. |
| popPK | dos_2005 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and enzymatic effects (AChE inhibition) rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for clomazone. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclomazone%5D&amp;body=Drug%3A%20clomazone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_clomazone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
