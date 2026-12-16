<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Tau-fluvalinate&quot;}]"></div>

# Tau-fluvalinate

- **generic name:** Tau-fluvalinate
- **T3DB:** [T3D1849](http://www.t3db.ca/toxins/T3D1849) · **PubChem:** [CID 91768](https://pubchem.ncbi.nlm.nih.gov/compound/91768)

## About

Tau-fluvalinate is a pyrethroid insecticide. A pyrethroid is a synthetic chemical compound similar to the natural chemical pyrethrins produced by the flowers of pyrethrums (Chrysanthemum cinerariaefolium and C. coccineum). Pyrethroids are common in commercial products such as household insecticides and insect repellents. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal, eye contact.
- **Sources and uses:** Pyrethroids are used as insecticides.
- **Mechanism of toxicity:** Pyrethroids exert their effect by prolonging the open phase of the sodium channel gates when a nerve cell is excited. They appear to bind to the membrane lipid phase in the immediate vicinity of the sodium channel, thus modifying the channel kinetics. …
- **Health effects:** At high doses, signs of poisoning attributable to tau-fluvalinate include profuse salivation and pulmonary edema, clonic seizures, opisthotonos (i.e., the spine is bent forward such that a supine body rests on its head and heels), coma, and death. At lower doses, commonly observed effects include paresthesia and erythema.
- **Acute toxicity:** LD50: 282 mg/kg (Oral, Rat)
LD50: >2000 mg/kg (Dermal, Rat)
- **Treatment:** Following oral exposure, the treatment is symptomatic and supportive and includes monitoring for the development of hypersensitivity reactions with respiratory distress. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1849">T3DB T3D1849</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 102851-06-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:39367">ChEBI 39367</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Tabet_2023_mortality](drugs/toxin_tau_fluvalinate/pd_Tabet_2023_mortality.md) | mortality ← tau-fluvalinate · direct sigmoid Emax (Hill) effect | — | Tabet DH et al., Efficacy of Insecticides against the In…, Insects (2023) | [10.3390/insects14090746](https://doi.org/10.3390/insects14090746) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 03:52 | 10:52 | 0/0/0 | 1/0/0 | 0/0/0 | 256,503/30,854 | einfracz / qwen3.8-27b | 11 | 2/8 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 37 matched, 35 returned
- **screened:** 10  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Bahreini_2025 | not_relevant | 2 | 0 | The paper reports resistance mutations (Y215H, L925I/M) in the Varroa destructor mite affecting the efficacy of amitraz and pyrethroids; it does not report a pharmacogenomic effect on the PK or PD of tau-fluvalinate. |
| PGx | Benito-Murcia_2021 | not_relevant | 0 | 0 | The paper studies the evolution of resistance in Varroa mites and tau-fluvalinate residue levels, not a human pharmacogenomic effect on PK/PD. |
| popPK | Benito-Murcia_2024 | irrelevant | 2 | 0 | The paper reports lethal dose (LDD50) and biomarker response data for tau-fluvalinate in honey bees, but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Dahlgren_2012 | irrelevant | 0 | 0 | The paper reports comparative toxicity (LD50 and tolerance) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Dai_2017 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50/LD50) for fluvalinate, not tau_fluvalinate, and contains no toxicokinetic parameters. |
| popPK | Decourtye_2005 | irrelevant | 0 | 0 | The paper reports behavioral toxicity (learning performance) and NOECs, not toxicokinetic parameters such as half-life or clearance for tau-fluvalinate. |
| popPK | El_2020 | irrelevant | 0 | 0 | The paper is an exposure and risk assessment study reporting residue concentrations and hazard quotients, with no toxicokinetic parameters (half-lives, rate constants, etc.) for tau_fluvalinate. |
| popPK | Erban_2019 | irrelevant | 1 | 0 | The paper reports static residue concentrations in honey bees at two time points to assess exposure levels, but provides no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Fulton_2019 | relevant | 4 | 2 | The paper reports a partition coefficient (log K = -0.54) for fluvalinate between wax and pollen, which is a quantitative kinetic parameter, but it does not provide standard toxicokinetic parameters like half-life or clearance for the bees themselves. |
| popPK | Garrido_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Garrido_2018 | irrelevant | 0 | 0 | The paper investigates heat shock protein expression and heat tolerance in Varroa destructor mites, containing no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for tau-fluvalinate. |
| popPK | Gashout_2018 | irrelevant | 1 | 0 | The paper reports LD50 lethality and gene expression changes, which are toxicodynamic/end-point measures, not quantitative toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Gashout_2020 | irrelevant | 0 | 0 | The paper focuses on sublethal neurotoxic effects (memory and gene expression) rather than reporting quantitative toxicokinetic parameters for tau-fluvalinate. |
| popPK | Hardt_2003 | irrelevant | 1 | 0 | The paper reports urinary metabolite concentrations for exposure assessment but provides no quantitative kinetic parameters such as half-life, clearance, or rate constants for tau-fluvalinate. |
| popPK | Hesketh_2016 | irrelevant | 0 | 0 | The paper reports that tau-fluvalinate showed no significant toxicity or mortality, and explicitly states that a NEC was not calculated, providing no quantitative toxicokinetic parameters for this substance. |
| popPK | Katsavou_2020 | irrelevant | 0 | 0 | The paper investigates pyrethroid resistance mutations (VGSC) in mites and reports LC50 toxicity values, but contains no toxicokinetic parameters (e.g., half-life, clearance, distribution volume) for fluvalinate. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper focuses on insecticide resistance mechanisms and molecular docking in insects, not toxicokinetic parameters (such as half-life, clearance, or distribution) for tau_fluvalinate in humans or animals. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper reports growth rates, transcriptomic changes, and LC50 values (toxicity endpoints) but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Lindberg_2000 | irrelevant | 0 | 0 | The paper reports LD50 and selectivity ratios for mite control, which are toxicodynamic/efficacy parameters, not toxicokinetic parameters like half-life or clearance. |
| popPK | Perez-Cobo_2022 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Picó_2018 | irrelevant | 0 | 0 | The paper is a food exposure/risk assessment study measuring pesticide residues in fruit samples, containing no toxicokinetic parameters (half-life, clearance, etc.) for tau_fluvalinate. |
| popPK | Punia_1992 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and neurophysiological effects (seizures, anesthesia duration) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or distribution volumes. |
| popPK | Qi_2020 | irrelevant | 0 | 0 | The paper focuses on the toxicology of flumethrin, and tau-fluvalinate is mentioned only as a comparator for acute toxicity values, not as the subject of kinetic parameter measurement. |
| popPK | Reid_2020 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) values for tau-fluvalinate, but LD50 is a measure of potency/mortality, not a toxicokinetic parameter (such as half-life, clearance, or absorption rate). |
| popPK | Sorucu_2025 | irrelevant | 0 | 0 | The paper reports LD50 and genetic resistance data for flumethrin in Varroa mites, not toxicokinetic parameters for tau_fluvalinate. |
| popPK | St_2026 | irrelevant | 0 | 0 | The paper focuses on the toxicity of isoxazoline insecticides (afoxolaner, fluralaner, sarolaner, lotilaner) to Varroa destructor and honey bees, using tau-fluvalinate only as a background reference for resistance, with no kinetic parameters reported for tau-fluvalinate. |
| popPK | St_2026_2 | irrelevant | 0 | 0 | The paper reports LD50 values (toxicity) rather than toxicokinetic parameters (absorption, distribution, metabolism, or excretion rates). |
| popPK | Stará_2018 | irrelevant | 0 | 0 | The paper reports resistance ratios (LD50-based) for pesticide efficacy, which are toxicodynamic data, not quantitative toxicokinetic parameters (half-life, clearance, etc.) for tau-fluvalinate. |
| popPK | Stará_2019 | irrelevant | 0 | 0 | The paper reports LC50 and mortality data (toxicodynamics) for insecticide susceptibility in cabbage stem flea beetles, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Stelzer_1984 | irrelevant | 0 | 0 | The paper reports in vitro immune toxicity data (mitogenic responsiveness) and does not contain quantitative toxicokinetic parameters for tau_fluvalinate. |
| popPK | Tabet_2023 | irrelevant | 0 | 0 | The paper reports LC50 toxicity values for an aphid species, which are acute toxicity endpoints, not toxicokinetic parameters (e.g., half-life, clearance, rate constants) for tau-fluvalinate. |
| popPK | Theophilidis_1997 | irrelevant | 0 | 0 | The paper reports neurotoxic potency (mEC50) and qualitative toxicity rankings in frog sciatic nerves but contains no toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for fluvalinate or the target substance tau_fluvalinate. |
| popPK | Vlogiannitis_2021 | irrelevant | 0 | 0 | The paper reports genetic resistance mutations and dose-response bioassay results (LC50) for *Varroa destructor*, not toxicokinetic parameters for the substance tau_fluvalinate. |
| popPK | Wadleigh_1991 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) in cockroaches but contains no quantitative toxicokinetic parameters (half-lives, rate constants, etc.) for tau_fluvalinate. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper focuses on the toxic effects of flumethrin on honey bees and does not report quantitative toxicokinetic parameters for tau_fluvalinate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btau_fluvalinate%5D&amp;body=Drug%3A%20tau_fluvalinate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tau_fluvalinate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
