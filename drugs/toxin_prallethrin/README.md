<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Prallethrin&quot;}]"></div>

# Prallethrin

- **generic name:** Prallethrin
- **T3DB:** [T3D4526](http://www.t3db.ca/toxins/T3D4526) · **PubChem:** [CID 16760153](https://pubchem.ncbi.nlm.nih.gov/compound/16760153)

## About

Prallethrin is a pyrethroid insecticide. Prallethrin 1.6% w/w liquid vaporizer is a repellent insecticide which is generally used for the control of mosquitoes in the household. It is also the primary insecticide in certain products for killing wasps and hornets, including their nests. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4526">T3DB T3D4526</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 23031-36-9</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Mossa_2013_percentage_of_chromosomal_aberration_CA_and_micronucleus_MN](drugs/toxin_prallethrin/pd_Mossa_2013_percentage_of_chromosomal_aberration_CA_and_micro.md) | percentage of chromosomal aberration (CA) and micronucleus (MN) biomarker turnover ← prallethrin | — | Mossa AT et al., Antimutagenic effect of Origanum majora…, Journal of medicinal food (2013) | [10.1089/jmf.2013.0006](https://doi.org/10.1089/jmf.2013.0006) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Corbel_2023_mortality](drugs/toxin_prallethrin/pd_Corbel_2023_mortality.md) | mortality ← prallethrin · direct sigmoid Emax (Hill) effect | — | Corbel V et al., A new WHO bottle bioassay method to ass…, Parasites & vectors (2023) | [10.1186/s13071-022-05554-7](https://doi.org/10.1186/s13071-022-05554-7) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:38 | 4:42 | 0/0/0 | 1/1/0 | 0/0/0 | 138,444/4,573 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barascou_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bibbs_2018 | irrelevant | 0 | 0 | The paper reports vapor toxicity (LC50/LC90) in mosquitoes but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for prallethrin. |
| popPK | Corbel_2023 | irrelevant | 0 | 0 | The paper reports acute toxicity metrics (LC50/LC99) from WHO bottle bioassays on mosquitoes, which are susceptibility endpoints and not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| PGx | Jeong_2026 | not_relevant | 0 | 0 | The study investigates mixture toxicity and CYP inhibition mechanisms, but does not report pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Katsuda_2009 | irrelevant | 0 | 0 | The paper reports toxicological potency values (KT50, KD50, LD50) for mosquito susceptibility to pyrethroids, not toxicokinetic parameters (half-life, clearance, partition coefficients) for prallethrin. |
| popPK | Mossa_2013 | irrelevant | 0 | 0 | The paper reports genotoxic and cytotoxic effects (chromosomal aberrations, micronuclei) but does not provide quantitative toxicokinetic parameters for prallethrin. |
| popPK | Mossa_2013_2 | irrelevant | 0 | 0 | The paper reports oxidative stress markers and histopathology (toxicity/damage) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, volume of distribution) for prallethrin. |
| popPK | Refaie_2014 | irrelevant | 0 | 0 | The paper reports toxicological outcomes (oxidative stress markers and renal biomarkers) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for prallethrin. |
| popPK | Santiasih_2020 | irrelevant | 0 | 0 | The paper reports physiological outcomes (exhaled CO2) from an inhalation exposure study, but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or bioaccumulation for prallethrin. |
| popPK | Yoon_2026 | irrelevant | 0 | 0 | The paper reports dose-response toxicity data (LD50, knockdown times) and behavioral symptomology in houseflies, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for prallethrin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprallethrin%5D&amp;body=Drug%3A%20prallethrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prallethrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
