<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Imazapyr&quot;}]"></div>

# Imazapyr

- **generic name:** Imazapyr
- **T3DB:** [T3D4516](http://www.t3db.ca/toxins/T3D4516) · **PubChem:** [CID 54738](https://pubchem.ncbi.nlm.nih.gov/compound/54738)

## About

Imazapyr is a non-selective herbicide for non-crop land applications which is particularly effective on hard-to-control perennial grasses. Its mode of action is non-selective and absorbed by foliage and rapidly translocated. Imazapyr is absorbed by the leaves and roots, and moves rapidly through the plant. …

- **Category:** Pesticide, Household Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4516">T3DB T3D4516</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 81334-34-1</small></p>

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
| 2026-12-06 10:14 | 5:55 | 0/0/0 | 0/0/0 | 0/0/0 | 91,542/3,387 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 24 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Babalola_2021.pdf` | Babalola OO et al., Lethal and Teratogenic Impacts of Imaza…, Archives of environmental c… (2021) | pd | 4 | [10.1007/s00244-020-00756-5](https://doi.org/10.1007/s00244-020-00756-5) | [32901337](https://www.ncbi.nlm.nih.gov/pubmed/32901337) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-06 10:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Babalola_2021 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50, EC50) and teratogenicity data, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Barrick_2026 | irrelevant | 0 | 0 | The paper reports IC50 values for herbicide effects on cyanobacteria (ecotoxicology) and does not contain any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for imazapyr. |
| popPK | Breccia_2019 | irrelevant | 0 | 0 | The paper investigates herbicide resistance mechanisms in sunflower plants (target site resistance/dose-response) and does not report toxicokinetic parameters (disposition, metabolism, clearance) for imazapyr. |
| popPK | Chauhan_2022 | irrelevant | 0 | 0 | The paper is an agronomic study on herbicide efficacy in plants, reporting dose-response metrics (LD50/GR50) rather than toxicokinetic parameters for imazapyr in animals or humans. |
| popPK | Dias_2005 | irrelevant | 0 | 0 | The paper is a study of herbicide efficacy and weed population dynamics (dose-response/GR50 in plants) and contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for imazapyr. |
| popPK | Lee_1999 | irrelevant | 0 | 0 | The paper is a clinical case report describing symptoms of acute poisoning in humans and does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Liu_2014 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms (fold-resistance and mutations) in plants, not toxicokinetic parameters for imazapyr in animals or humans. |
| popPK | Mao_2019 | irrelevant | 0 | 0 | The paper focuses on herbicide tolerance mechanisms and dose-response in plants, containing no toxicokinetic parameters (half-life, clearance, etc.) for imazapyr. |
| popPK | Merriam_2023 | irrelevant | 0 | 0 | The paper describes herbicide resistance and molecular mechanisms in weeds (Lactuca serriola), not toxicokinetic parameters. |
| popPK | Oliver_2016 | irrelevant | 0 | 0 | The paper is an environmental risk assessment comparing herbicides and contains no toxicokinetic parameters for imazapyr. |
| popPK | Osuna_2003 | irrelevant | 2 | 0 | The paper studies herbicide resistance in a plant (*Aster squamatus*) and reports dose-response and absorption/translocation data in the plant, not toxicokinetic parameters for imazapyr in humans or animals. |
| popPK | Rocha_2023 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50) for imazapyr in fish but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Ruzmi_2020 | irrelevant | 0 | 0 | The paper investigates herbicide resistance mechanisms (AHAS gene mutations and dose-response) in weedy rice, not the toxicokinetic parameters (half-life, clearance, etc.) of imazapyr. |
| popPK | Vega_2012 | irrelevant | 0 | 0 | The paper focuses on the mechanism of herbicide resistance (AHAS activity) in sunflower plants, not on the toxicokinetic parameters (half-life, clearance, partition coefficients) of imazapyr in an organism. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimazapyr%5D&amp;body=Drug%3A%20imazapyr%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_imazapyr%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
