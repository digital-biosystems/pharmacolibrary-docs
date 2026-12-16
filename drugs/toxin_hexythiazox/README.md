<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Hexythiazox&quot;}]"></div>

# Hexythiazox

- **generic name:** Hexythiazox
- **T3DB:** [T3D4515](http://www.t3db.ca/toxins/T3D4515) · **PubChem:** [CID 13218777](https://pubchem.ncbi.nlm.nih.gov/compound/13218777)

## About

Hexythiazox is an acaricide used for the control of eggs and larvae of many phytophagous mites and functions as a mite growth regulator. It is also considered as a thiazolidine based acaricide that has long-lasting effects against many kinds of mites and is applied at any stage of the plant growth from budding to fruiting. Its mode of action is non-systemic with contact and stomach action.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Health effects:** Hexythiazox increased incidences of tumours in rodents exposed to hexythiazox and doesn't present a carcinogenic risk to humans at exposure levels associated with residues in food.
- **Acute toxicity:** Oral LD50 (rat) > 5000 mg/kg bw
Dermal LD50 (rat) > 5000 mg/kg bw
Inhalation > 2.0 mg/l/4 h (whole body exposure)

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4515">T3DB T3D4515</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 78587-05-0 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39328">ChEBI 39328</a></small></p>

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
| 2026-12-06 09:38 | 4:03 | 0/0/0 | 0/0/0 | 0/0/0 | 121,617/3,329 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Song_2024.pdf` | Song N et al., Stereoselective bioaccumulation and deg…, Ecotoxicology and environme… (2024) | popPK | 8 | [10.1016/j.ecoenv.2024.116148](https://doi.org/10.1016/j.ecoenv.2024.116148) | [38422791](https://pubmed.ncbi.nlm.nih.gov/38422791) | The paper describes the kinetic model (one-compartment uptake, first-order elimination) and mentions specific rates, but the actual numeric values for the rate constants or half-lives are not present in the provided text. |

<sub>queue written 2026-12-06 09:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al_2025 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and biochemical enzyme activities, but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for hexythiazox. |
| popPK | Badalamenti_2022 | irrelevant | 0 | 0 | The paper reports lethal dose (LD50/LD90) data for hexythiazox as a positive control in an acaricidal activity study against mites, which represents a toxicity endpoint rather than a toxicokinetic parameter (such as half-life, clearance, or rate constant). |
| popPK | Bergeron_2021 | irrelevant | 0 | 0 | The paper reports pesticide resistance levels (LC50, resistance ratios) in spider mites, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for hexythiazox. |
| popPK | Campos_2002 | irrelevant | 0 | 0 | The paper reports resistance bioassay data (LC50 and resistance ratios) in mites, not toxicokinetic parameters such as half-lives, clearance, or partition coefficients. |
| popPK | Escobar-Garcia_2025 | irrelevant | 0 | 0 | The study is a resistance monitoring and population performance assessment (LC50/RR, fitness costs) in mites, not a toxicokinetic study reporting kinetic parameters. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper reports LC50 values (toxicity) for hexythiazox against ticks, but does not contain any toxicokinetic parameters (half-life, clearance, rate constants, etc.). |
| popPK | He_2023 | irrelevant | 0 | 0 | The paper reports static residue concentrations and risk quotients in honey samples, containing no toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Hu_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Leviticus_2020 | irrelevant | 0 | 0 | The study focuses on the toxicity of fluralaner, with hexythiazox appearing only as a comparator acaricide and no toxicokinetic parameters are reported. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values for etoxazole and uses hexythiazox solely as a comparator pesticide, without reporting any toxicokinetic parameters (half-life, clearance, etc.) for hexythiazox. |
| popPK | Medjakovic_2014 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding and gene expression data, which are toxicodynamic parameters, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Moriwaki_2017 | irrelevant | 1 | 1 | The paper studies membrane interaction via SPR in an in vitro cell model, which is not toxicokinetic parameter reporting. |
| popPK | Song_2024 | relevant | 8 | 0 | The paper describes the kinetic model (one-compartment uptake, first-order elimination) and mentions specific rates, but the actual numeric values for the rate constants or half-lives are not present in the provided text. |
| popPK | Takim_2022 | irrelevant | 0 | 0 | The paper reports pesticide residue concentrations in tea samples, not toxicokinetic parameters for hexythiazox. |
| popPK | Yorulmaz-Salman_2014 | irrelevant | 0 | 0 | The paper studies spiromesifen resistance in mites and mentions hexythiazox only as a cross-resistance compound without providing any toxicokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhexythiazox%5D&amp;body=Drug%3A%20hexythiazox%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_hexythiazox%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
