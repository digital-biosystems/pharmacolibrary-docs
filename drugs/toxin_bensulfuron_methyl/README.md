<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Bensulfuron-methyl&quot;}]"></div>

# Bensulfuron-methyl

- **generic name:** Bensulfuron-methyl
- **T3DB:** [T3D4478](http://www.t3db.ca/toxins/T3D4478) · **PubChem:** [CID 54960](https://pubchem.ncbi.nlm.nih.gov/compound/54960)

## About

Bensulfuron-methyl is a selective pre-emergence and post-emergence herbicide that inhibits the formation of acetolactate synthase (ALS inhibitor). Bensulfuron methyl is selective acting, through foliar and root uptake, by inhibiting biosynthesis of the essential amino acids valine and isoleucine. It stops cell division by inhibition of the acetolactate synthase enzyme. …

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4478">T3DB T3D4478</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 83055-99-6</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Lu_2023_y](drugs/toxin_bensulfuron_methyl/pd_Lu_2023_y.md) | Plant survival biomarker turnover ← bensulfuron-methyl | — | Lu H et al., A Double Mutation in the ALS Gene Confe…, Plants (Basel, Switzerland) (2023) | [10.3390/plants12142730](https://doi.org/10.3390/plants12142730) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 02:42 | 4:07 | 0/0/0 | 1/0/0 | 0/0/0 | 161,820/6,713 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cai_2022 | irrelevant | 0 | 0 | The paper reports a subacute dermal toxicity study (NOAEL) with hematological and histological outcomes, but contains no quantitative toxicokinetic parameters such as absorption rates, half-life, or clearance. |
| popPK | Ceseski_2023 | irrelevant | 0 | 0 | The paper describes herbicide resistance mechanisms (genetic and metabolic) in a weed species, not the toxicokinetic parameters of bensulfuron-methyl in an animal or human host. |
| popPK | Cruz-Hipolito_2009 | irrelevant | 0 | 0 | The paper describes the mechanism of herbicide resistance in a plant species (Scirpus mucronatus) and reports dose-response metrics (ED50), but does not provide quantitative toxicokinetic parameters for bensulfuron-methyl in humans or animals. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper reports herbicidal activity, enzyme inhibition, and docking scores for bensulfuron_methyl as a positive control, but contains no toxicokinetic parameters (e.g., half-life, clearance, distribution). |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on herbicide resistance in plants, reporting relative metabolic rates and enzyme activities, but contains no quantitative toxicokinetic parameters (half-lives, clearance, etc.) for the substance. |
| popPK | Lu_2023 | irrelevant | 0 | 0 | The paper reports dose-response LD50 values and resistance ratios for herbicide resistance in plants, which are toxicodynamic/efficacy parameters, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for humans or animals. |
| popPK | Merotto_2009 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms and dose-response in weeds (Cyperus difformis), reporting no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Nagai_2011 | irrelevant | 1 | 0 | The paper discusses toxicokinetics only conceptually to explain population recovery and does not report any quantitative kinetic parameters (half-lives, rate constants, etc.) for bensulfuron-methyl. |
| popPK | Ohta_2026 | irrelevant | 0 | 0 | The paper reports dose-response (resistance) data for a weed species and does not contain any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for bensulfuron_methyl. |
| popPK | Omokawa_1996 | irrelevant | 3 | 0 | The paper reports qualitative effects of a safener on the uptake and metabolism of bensulfuron-methyl in rice, but does not provide quantitative toxicokinetic parameters (e.g., rate constants, half-lives) for bensulfuron-methyl itself. |
| popPK | Rigon_2025 | irrelevant | 0 | 0 | The paper reports dose-response sensitivity (GR50) of Arabidopsis plants to herbicides, not toxicokinetic parameters (half-life, clearance, partition coefficients) for bensulfuron_methyl. |
| popPK | Sada_2013 | irrelevant | 0 | 0 | The paper reports dose-response and resistance factors (GR50, I50) for herbicide resistance in a weed species, not toxicokinetic parameters (such as half-life or clearance) for the substance. |
| popPK | Wei_2015 | irrelevant | 0 | 0 | The paper reports on target-site resistance mechanisms (ALS mutations) and dose-response ratios in a weed species, containing no toxicokinetic parameters like half-life, clearance, or partition coefficients. |
| popPK | Widianto_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and histopathological effects, but contains no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for bensulfuron_methyl. |
| popPK | Zhao_2017 | irrelevant | 0 | 0 | The paper focuses on the mechanism of herbicide resistance in weeds (Sagittaria trifolia) and does not report any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for bensulfuron-methyl. |
| popPK | Zou_2023 | irrelevant | 1 | 1 | The paper investigates resistance mechanisms and qualitative metabolic rates in plants but reports no specific quantitative toxicokinetic parameters (such as rate constants or half-lives) for bensulfuron-methyl. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbensulfuron_methyl%5D&amp;body=Drug%3A%20bensulfuron_methyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bensulfuron_methyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
