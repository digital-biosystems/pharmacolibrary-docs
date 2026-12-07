<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Propargite&quot;}]"></div>

# Propargite

- **generic name:** Propargite
- **T3DB:** [T3D3907](http://www.t3db.ca/toxins/T3D3907) · **PubChem:** [CID 4936](https://pubchem.ncbi.nlm.nih.gov/compound/4936)

## About

Propargite (IUPAC name 2-(4-tert-butylphenoxy)cyclohexyl prop-2-yne-1-sulfonate, trade names Omite and Comite) is a pesticide used to kill mites (an acaricide). Symptoms of exposure and poisoning to it are eye and skin irritation, as well as sensitization. It is highly toxic to amphibians, fish, and zooplankton, as well as having potential carcinogenity.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3907">T3DB T3D3907</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2312-35-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39300">ChEBI 39300</a></small></p>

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
| 2026-12-06 19:40 | 4:25 | 0/0/0 | 0/0/0 | 0/0/0 | 134,295/3,009 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 18 matched, 18 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ding_2011 | irrelevant | 0 | 0 | The paper reports ecotoxicity endpoints (LC50, NOEC) and physicochemical properties, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for biological systems. |
| popPK | Gadeva_2008 | irrelevant | 0 | 0 | The paper reports genotoxic effects (chromosomal aberrations, micronuclei) in a plant species and contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for propargite. |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper is an occurrence and risk assessment study reporting pesticide residue concentrations in honey and hazard quotients, but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for propargite. |
| popPK | Herron_2003 | irrelevant | 0 | 0 | The paper reports acute toxicity and cross-resistance (LC50/LC99) in a mite, not toxicokinetic parameters such as half-life, clearance, or partition coefficients for propargite. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and stereochemistry but contains no quantitative toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Liu_2025_2 | irrelevant | 0 | 0 | The paper is a structure-activity relationship (SAR) study reporting biological activity (LC50/mortality) of propargite analogues, not toxicokinetic parameters for propargite itself. |
| popPK | Pridgeon_2008 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) data for mosquitoes and does not contain any quantitative toxicokinetic parameters for propargite. |
| popPK | Reynolds_2002 | irrelevant | 0 | 0 | The paper is an ecological epidemiological study assessing the association between pesticide use and childhood cancer incidence; it reports rate ratios, not toxicokinetic parameters. |
| popPK | Samadieh_2026 | irrelevant | 1 | 5 | The paper reports acute toxicity (LC50) and enzyme activity data for propargite in mites, which are endpoint and mechanism-of-action metrics rather than toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Sathiya_2025 | irrelevant | 0 | 0 | The study reports acute toxicity (LC50) and detoxification enzyme activity in spider mites, not toxicokinetic parameters (half-life, clearance, partition coefficients) for propargite. |
| popPK | Stavrinides_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Sun_2024 | irrelevant | 1 | 0 | The paper reports LC50 values and detoxification enzyme activities for the mite Tetranychus cinnabarinus, which are susceptibility/toxicity data, not the quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) required for the screening. |
| popPK | Weston_2013 | irrelevant | 0 | 0 | The paper reports environmental monitoring and toxicity identification (LC50s for species), not toxicokinetic parameters for propargite. |
| popPK | Yorulmaz-Salman_2014 | irrelevant | 1 | 0 | The paper reports cross-resistance ratios and enzyme activity levels in mites, not quantitative toxicokinetic parameters for propargite. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropargite%5D&amp;body=Drug%3A%20propargite%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_propargite%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
