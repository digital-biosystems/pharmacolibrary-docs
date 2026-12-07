<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Phenothrin&quot;}]"></div>

# Phenothrin

- **generic name:** Phenothrin
- **T3DB:** [T3D1026](http://www.t3db.ca/toxins/T3D1026) · **PubChem:** [CID 4767](https://pubchem.ncbi.nlm.nih.gov/compound/4767)
- **groups:** investigational

## About

Phenothrin, also called sumithrin, is a synthetic pyrethroid (type 1) that kills adult fleas and ticks. It has also been used to kill head lice in humans. d-phenothrin is used as a component of aerosol insecticides for domestic use. Phenothrin is often used with methoprene, an insect growth regulator that interrupts the insect's biological life cycle by killing the eggs. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal, eye contact.
- **Sources and uses:** Pyrethroids are used as insecticides.
- **Mechanism of toxicity:** Both type I and type II pyrethroids exert their effect by prolonging the open phase of the sodium channel gates when a nerve cell is excited. They appear to bind to the membrane lipid phase in the immediate vicinity of the sodium channel, thus modifying the channel kinetics. …
- **Health effects:** Pyrethroid effects typically include rapid onset of aggressive behavior and increased sensitivity to external stimuli, followed by fine tremor, prostration with coarse whole body tremor, elevated body temperature, coma, and death. Paresthesia, severe corneal damage, hypotension and tachycardia, associated with anaphylaxis, can also occur following pyrethriod poisoning.
- **Acute toxicity:** LD50: > 5000 mg/kg (Oral, Rat)
LD50: 10 000 mg/kg (Dermal, Rat)
- **Treatment:** Following oral exposure, the treatment is symptomatic and supportive and includes monitoring for the development of hypersensitivity reactions with respiratory distress. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1026">T3DB T3D1026</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 26002-80-2 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:34916">ChEBI 34916</a></small></p>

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
| 2026-12-06 18:06 | 7:25 | 0/0/0 | 0/0/0 | 0/0/0 | 130,565/4,222 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 24 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Antwi_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Berger-Preiss_2009 | irrelevant | 2 | 8 | The paper reports exposure concentrations and biomonitoring levels of a metabolite after spray application, but does not provide kinetic parameters like half-life, clearance, or rate constants for phenothrin. |
| popPK | Cutkomp_1986 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and dose-response data regarding temperature effects, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for phenothrin. |
| popPK | DeLorenzo_2014 | irrelevant | 0 | 0 | The paper reports acute toxicity LC50 values (endpoint) rather than kinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Flores_2013 | irrelevant | 0 | 0 | The paper reports resistance ratios (RR) and dose-response metrics (LC50/KC50) for mosquito bioassays, which are toxicodynamic efficacy data, not quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Ho_1991 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kasai_2007 | irrelevant | 0 | 0 | The paper reports insecticide resistance (LC50) in mosquitoes, which is an exposure/susceptibility study, not toxicokinetics (disposition parameters) for phenothrin. |
| popPK | Key_2011 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50) and biomarker responses but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Khater_2009 | irrelevant | 0 | 0 | The paper reports lousicidal efficacy (LC50, LT50) of phenothrin against lice, which is toxicological potency data, not toxicokinetic parameters (absorption, distribution, metabolism, excretion) for the substance. |
| popPK | Lin_2011 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting pyrethroid metabolites in urine and reports exposure levels in workers, but it does not provide quantitative toxicokinetic parameters (such as half-life, clearance, or rate constants) for phenothrin. |
| popPK | Liu_1986 | irrelevant | 0 | 0 | The paper reports mortality and reproductive effects (LC50s) but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Mohsin_2023 | irrelevant | 0 | 0 | The paper focuses on physicochemical properties of emulsions and dose-response bioassays (mortality) against mosquitoes, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for phenothrin. |
| popPK | Naumov_1994 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50/LD99) in ticks, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Petersen_2004 | irrelevant | 0 | 0 | The paper reports dose-response data (LC50/LC95) for mosquito susceptibility testing, not toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| PGx | Rinkevich_2015 | not_relevant | 0 | 0 | The study examines phenotypic variation in insecticide sensitivity among different honey bee stocks and ages, but does not report a specific gene variant or genotype, which is required for a pharmacogenomic classification. |
| popPK | Rupes_1995 | irrelevant | 0 | 0 | The paper reports toxicity resistance factors (LC50/LC90) in head lice, not toxicokinetic parameters, and phenothrin is only mentioned as a comparator. |
| popPK | Rust_2015 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and resistance genotypes in cat fleas, which are exposure and outcome data rather than toxicokinetic parameters (e.g., half-life, clearance) for phenothrin. |
| popPK | Santiasih_2020 | irrelevant | 0 | 0 | The paper is an exposure study measuring physiological outcomes (exhaled CO2 and body weight) rather than reporting quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for phenothrin. |
| popPK | Sarı_2026 | irrelevant | 0 | 0 | The study reports biochemical and histological toxicity responses (e.g., enzyme activity, antioxidant status) in freshwater mussels but provides no quantitative toxicokinetic parameters (such as clearance, half-life, or partition coefficients) for phenothrin. |
| popPK | Wadleigh_1991 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) data for pyrethroids in cockroaches, but contains no quantitative toxicokinetic parameters (half-life, clearance, rate constants) for phenothrin. |
| popPK | Yang_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Yoon_2026 | irrelevant | 0 | 0 | The paper reports dose-response (LD50) and knockdown/mortality relationships for houseflies, containing no toxicokinetic parameters such as clearance, half-life, or partition coefficients for phenothrin. |
| popPK | de_1988 | irrelevant | 0 | 0 | The paper investigates the mechanism of action on sodium channels in squid axons and reports binding/kinetic rates for channel modification, not toxicokinetic parameters of disposition (absorption, distribution, elimination) in an organism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenothrin%5D&amp;body=Drug%3A%20phenothrin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phenothrin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
