<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Azamethiphos&quot;}]"></div>

# Azamethiphos

- **generic name:** Azamethiphos
- **T3DB:** [T3D3794](http://www.t3db.ca/toxins/T3D3794) · **PubChem:** [CID 71482](https://pubchem.ncbi.nlm.nih.gov/compound/71482)

## About

Azamethiphos is an organophosphorus insecticide that acts by inhibition of cholinesterase activity. In veterinary medicine it is used in fish farming to control external parasites in Atlantic salmon. It exhibits moderate acute oral toxicity to mammals but has high acute oral toxicity to birds.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Azamethiphos is a cholinesterase or acetylcholinesterase (AChE) inhibitor. A cholinesterase inhibitor (or 'anticholinesterase') suppresses the action of acetylcholinesterase. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3794">T3DB T3D3794</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 35575-96-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38578">ChEBI 38578</a></small></p>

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
| 2026-12-06 09:05 | 6:34 | 0/0/0 | 0/0/0 | 0/0/0 | 93,085/3,112 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 20 matched, 20 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Asnicar_2026.pdf` | Asnicar D et al., Anti-sea lice products azamethiphos and…, Comparative biochemistry an… (2026) | pd | 5 | [10.1016/j.cbpc.2025.110392](https://doi.org/10.1016/j.cbpc.2025.110392) | [41241283](https://www.ncbi.nlm.nih.gov/pubmed/41241283) | metadata signals extractable PD data (EC50) |
| `Hamoutene_2023.pdf` | Hamoutene D et al., Species sensitivity distributions for t…, The Science of the total en… (2023) | pd | 5 | [10.1016/j.scitotenv.2022.159574](https://doi.org/10.1016/j.scitotenv.2022.159574) | [36272477](https://www.ncbi.nlm.nih.gov/pubmed/36272477) | metadata signals extractable PD data (EC50) |
| `Parsons_2020.pdf` | Parsons AE et al., The impact of anti-sea lice pesticides,…, Environmental pollution (Ba… (2020) | pd | 5 | [10.1016/j.envpol.2020.114725](https://doi.org/10.1016/j.envpol.2020.114725) | [32388310](https://www.ncbi.nlm.nih.gov/pubmed/32388310) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 09:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asnicar_2026 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50/EC50) rather than toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Burridge_1999 | irrelevant | 0 | 0 | The paper reports acute lethality (LC50) values for azamethiphos in American lobster, which are toxicity endpoints rather than toxicokinetic parameters (e.g., half-life, clearance, or partition coefficients). |
| popPK | Burridge_2005 | irrelevant | 0 | 0 | The paper reports lethal concentrations (LC50), which are measures of acute toxicity/outcome, not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Hamoutene_2023 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Helgesen_2013 | irrelevant | 0 | 0 | The paper reports on dose-response bioassays for toxicity (mortality) in sea lice, not on toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Kristensen_2001 | irrelevant | 0 | 0 | The paper reports insecticide resistance levels (LD50/Resistance Factors) in houseflies, not quantitative toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Kristensen_2004 | irrelevant | 0 | 0 | The paper focuses on the toxicity of spinosad in house flies, using azamethiphos only as a comparator substance without reporting any toxicokinetic parameters for it. |
| popPK | Kristensen_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ma_2017 | irrelevant | 0 | 0 | The paper focuses on insecticide resistance mechanisms and inheritance in house flies, reporting LC50 values for azamethiphos only as a cross-resistance indicator, not toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Marín_2018 | irrelevant | 0 | 0 | The paper is a review on standardizing bioassay protocols for sea lice and does not report any quantitative toxicokinetic parameters for azamethiphos. |
| popPK | Montory_2023 | irrelevant | 0 | 0 | The study measures physiological endpoints (clearance rate, oxygen consumption, survival) rather than toxicokinetic parameters for azamethiphos. |
| popPK | Montory_2027 | irrelevant | 0 | 0 | The paper reports sublethal physiological stress and growth impairment (clearance rate, oxygen consumption, shell growth) but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for azamethiphos. |
| PGx | Myhre_2017 | not_relevant | 0 | 0 | The paper describes pesticide resistance in a parasite (salmon lice), not a pharmacogenomic effect on human or target drug pharmacokinetics. |
| popPK | Parsons_2020 | irrelevant | 0 | 0 | no_text gate: only 152 chars of text extracted (&lt; 400) |
| popPK | Reynoso_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity values (LC50/LD50) for azamethiphos in insects, which are hazard metrics, not toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Sahota_2022 | irrelevant | 0 | 0 | The paper reports acute and subchronic toxicity endpoints (LC50, behavioral changes) for pink salmon, not toxicokinetic parameters (half-life, clearance, partition coefficients) for azamethiphos. |
| PGx | Valenzuela-Miranda_2015 | not_relevant | 0 | 0 | The paper investigates miRNA pathways and transcriptomic changes in the salmon louse in response to drug exposure, not the effect of a human (or parasite) genetic variant on a pharmacokinetic or pharmacodynamic parameter of azamethiphos. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazamethiphos%5D&amp;body=Drug%3A%20azamethiphos%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_azamethiphos%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
