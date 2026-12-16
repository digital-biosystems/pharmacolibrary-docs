<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Diquat dibromide&quot;}]"></div>

# Diquat dibromide

- **generic name:** Diquat dibromide
- **T3DB:** [T3D4498](http://www.t3db.ca/toxins/T3D4498) · **PubChem:** [CID 6794](https://pubchem.ncbi.nlm.nih.gov/compound/6794)

## About

Diquat dibromide is a non-selective contact herbicide, algicide, desiccant, and defoliant that produces desiccation and defoliation most often available as the dibromide, diquat dibromide.

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Treatment:** EYES: irrigate opened eyes for several minutes under running water. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4498">T3DB T3D4498</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 85-00-7</small></p>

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
| 2026-12-06 07:49 | 2:50 | 0/0/0 | 0/0/0 | 0/0/0 | 79,061/3,305 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Okonek_1976.pdf` | Okonek S et al., Efficacy of gut lavage, hemodialysis, a…, Archives of toxicology (1976) | popPK | 9 | [10.1007/BF00277562](https://doi.org/10.1007/BF00277562) | [989713](https://pubmed.ncbi.nlm.nih.gov/989713) | Reports specific quantitative clearance values for diquat via hemodialysis (70 ml/min at 20 ppm) and comparative clearance ratios for hemoperfusion in human/vitro settings. |
| `Babalola_2021.pdf` | Babalola OO et al., Lethal and Teratogenic Impacts of Imaza…, Archives of environmental c… (2021) | pd | 4 | [10.1007/s00244-020-00756-5](https://doi.org/10.1007/s00244-020-00756-5) | [32901337](https://www.ncbi.nlm.nih.gov/pubmed/32901337) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 07:49 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Babalola_2021 | irrelevant | 0 | 0 | The paper reports embryotoxicity and teratogenicity endpoints (LC50, EC50) in Xenopus but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for diquat dibromide. |
| popPK | Barrick_2026 | irrelevant | 0 | 0 | The paper reports dose-response (IC50) data for diquat dibromide on cyanobacteria, which is an ecotoxicological effect study, not a toxicokinetic parameter (half-life, clearance, etc.) for the substance's disposition in an organism. |
| popPK | Borysenko_2023 | irrelevant | 0 | 0 | The paper reports on environmental residues and risk assessment (hazard classes) in crops, not toxicokinetic parameters like half-life or clearance in biological subjects. |
| popPK | Cao_2013 | irrelevant | 0 | 0 | The paper investigates glutathione (GSH/GSSG) ratios as a biomarker for oxidative stress, not the toxicokinetic parameters (half-life, clearance, etc.) of diquat itself. |
| popPK | Chiba_2011 | irrelevant | 1 | 0 | The study uses diquat only as a control substance to characterize the substrate specificity of hOAT1 and reports no kinetic parameters for diquat itself. |
| popPK | Chung_2008 | irrelevant | 0 | 0 | The paper reports only LC50 toxicity endpoints and mixture interactions, without providing any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Geer_2016 | irrelevant | 0 | 0 | The paper focuses on the toxicity of sodium carbonate peroxyhydrate (hydrogen peroxide), and diquat dibromide is only mentioned as a published comparator in the conclusion without providing any kinetic data for it. |
| popPK | Ha_2026 | irrelevant | 0 | 0 | This is a clinical case report describing the management and recovery of a patient; it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, volume of distribution) for diquat dibromide, nor does it provide numeric concentration-time data from which such parameters could be derived. |
| popPK | Kim_2021 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on the cellular mechanism of diquat-induced apoptosis and alpha-synuclein accumulation, containing no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Klüver_2015 | irrelevant | 3 | 0 | The paper mentions toxicokinetic analysis for diquat dibromide but reports that internal concentration analysis did not indicate limited uptake, and no specific quantitative kinetic parameters (half-life, clearance, etc.) are provided in the text. |
| popPK | McCuaig_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50), morphometrics, and proteomic effects, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for diquat. |
| popPK | Minnema_2016 | irrelevant | 1 | 0 | The paper is a 13-week neurotoxicity study that mentions rapid clearance qualitatively but does not provide any quantitative toxicokinetic parameters for diquat. |
| popPK | Moreton_2019 | irrelevant | 0 | 0 | The paper reports acute and sub-chronic toxicity endpoints (LC50) for diquat dibromide in amphibians but provides no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Moreton_2020 | irrelevant | 0 | 0 | The paper reports lethality (LC50) and proteomic endpoints for Reward® (diuron) in fish, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Okonek_1975 | relevant | 1 | 8 | The paper reports a quantitative hemodialysis clearance value for diquat in a human patient. |
| popPK | Okonek_1977 | irrelevant | 1 | 0 | The paper discusses diquat only qualitatively as being readily dialyzable but does not report specific quantitative kinetic parameters (such as half-life, clearance, or volume of distribution) for diquat in the provided text. |
| popPK | Qin_2010 | irrelevant | 0 | 0 | The paper uses diquat-dibromide only as a test case for dose-response curve fitting algorithms and reports no toxicokinetic parameters. |
| popPK | Sewalk_2001 | irrelevant | 0 | 0 | The paper reports developmental toxicity outcomes (LC50, malformations, oxidative stress markers) but does not contain quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for diquat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiquat_dibromide%5D&amp;body=Drug%3A%20diquat_dibromide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_diquat_dibromide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
