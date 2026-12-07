<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cyhalofop-butyl&quot;}]"></div>

# Cyhalofop-butyl

- **generic name:** Cyhalofop-butyl
- **T3DB:** [T3D3818](http://www.t3db.ca/toxins/T3D3818) · **PubChem:** [CID 180089](https://pubchem.ncbi.nlm.nih.gov/compound/180089)

## About

Cyhalofop-butyl is an aryloxyphenoxy propionic acid herbicide. It is a graminicide (kills grass and weeds) used for postemergence grass weed control in rice

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Organic nitriles decompose into cyanide ions both in vivo and in vitro. Consequently the primary mechanism of toxicity for organic nitriles is their production of toxic cyanide ions or hydrogen cyanide. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3818">T3DB T3D3818</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 122008-85-9</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Wang_2023_fresh_weight_of_the_aboveground_shoots](drugs/toxin_cyhalofop_butyl/pd_Wang_2023_fresh_weight_of_the_aboveground_shoots.md) | fresh weight of the aboveground shoots ← cyhalofop-butyl · direct sigmoid Emax (Hill) effect | — | Wang X et al., Cytochrome P450s-Involved Enhanced Meta…, Biology (2023) | [10.3390/biology12091192](https://doi.org/10.3390/biology12091192) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 07:22 | 7:19 | 0/0/0 | 1/0/0 | 0/0/0 | 111,783/5,683 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 22 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hwang_2022_2.pdf` | Hwang JI et al., Absorption, translocation, and metaboli…, Pesticide biochemistry and… (2022) | popPK | 8 | [10.1016/j.pestbp.2021.104999](https://doi.org/10.1016/j.pestbp.2021.104999) | [34955183](https://pubmed.ncbi.nlm.nih.gov/34955183) | The paper reports quantitative metabolic conversion rates (e.g., 9-11%, 23%) for cyhalofop-butyl in barnyardgrass, which are kinetic parameters, but lacks detailed time-course or rate constant data. |

<sub>queue written 2026-12-06 07:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cao_2016 | irrelevant | 0 | 0 | The paper reports acute toxicity and developmental endpoints (LC50, malformations) but contains no quantitative toxicokinetic parameters (half-life, clearance, etc.) for cyhalofop-butyl. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and enzyme activity changes in chironomid larvae, which are toxicity endpoints, not toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Deng_2019 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms (mutations in the ACCase gene) in a plant species and contains no toxicokinetic data for cyhalofop-butyl. |
| popPK | Deng_2020 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms and dose-response in weeds (Eleusine indica), providing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance in a mammalian or avian subject. |
| popPK | Deng_2021 | irrelevant | 1 | 1 | The study measures herbicide metabolism rates in a weed population (plants), which does not constitute toxicokinetic parameters for the substance in humans or animals as required by the screen. |
| popPK | Hwang_2022 | irrelevant | 0 | 0 | The paper investigates herbicide resistance in barnyardgrass (a plant) and does not report toxicokinetic parameters for cyhalofop-butyl in humans or animals. |
| popPK | Hwang_2022_2 | relevant | 8 | 2 | The paper reports quantitative metabolic conversion rates (e.g., 9-11%, 23%) for cyhalofop-butyl in barnyardgrass, which are kinetic parameters, but lacks detailed time-course or rate constant data. |
| popPK | Jiang_2022 | irrelevant | 0 | 0 | The paper investigates herbicide resistance mechanisms and dose-response in plants (Leptochloa chinensis), containing no toxicokinetic parameters (half-life, clearance, etc.) for cyhalofop-butyl in animals or humans. |
| popPK | Jiang_2026 | irrelevant | 2 | 0 | The paper focuses on metabolic resistance mechanisms and gene expression in weeds (Leptochloa chinensis) and reports relative resistance factors rather than quantitative toxicokinetic parameters (e.g., half-life, rate constants) for the subject substance. |
| PGx | Kumar_2017 | not_relevant | 0 | 0 | The paper discusses Crigler-Najjar Syndrome and UGT1A1 mutations regarding bilirubin metabolism, not cyhalofop-butyl. |
| popPK | Liao_2024 | irrelevant | 2 | 0 | The paper reports qualitative metabolic rates and dose-response resistance factors in a plant species, but lacks quantitative toxicokinetic parameters (half-lives, rate constants, or partition coefficients) for the substance. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The paper studies cross-resistance patterns in a plant weed, not the toxicokinetics of cyhalofop-butyl in an animal or human subject. |
| popPK | Michitte_2003 | irrelevant | 0 | 0 | The paper is a dose-response study on herbicide resistance in plants, containing no toxicokinetic parameters for cyhalofop-butyl. |
| popPK | Qu_2026 | irrelevant | 0 | 0 | The paper describes a molecular resistance mechanism in a weed species, not toxicokinetic parameters in humans or animals. |
| PGx | Refatti_2019 | not_relevant | 0 | 10 | The paper reports how environmental factors (CO2, temperature) affect herbicide uptake and efficacy in weed genotypes, which is agricultural physiology/resistance, not human pharmacogenomics. |
| popPK | Sondhia_2014 | irrelevant | 0 | 0 | The paper reports soil adsorption and partitioning parameters (environmental fate) rather than toxicokinetic parameters in biological systems. |
| popPK | Sun_2023 | irrelevant | 0 | 0 | The study focuses on the herbicide metamifop, and cyhalofop-butyl is mentioned only as a co-resistance observation without any quantitative kinetic parameters. |
| popPK | Tehranchian_2016 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms and dose-response in weeds (Amazon sprangletop), providing no quantitative toxicokinetic parameters for humans or animal models. |
| popPK | Wang_2023 | irrelevant | 1 | 0 | The study focuses on nicosulfuron resistance mechanisms; cyhalofop-butyl is listed only as a comparator herbicide to which the weed remains susceptible, with no kinetic parameters reported. |
| popPK | Xu_2013 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms and dose-response toxicity in weeds (plants), not toxicokinetic parameters in animals or humans. |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms in weeds, not toxicokinetic parameters. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The paper describes herbicide resistance mechanisms (mutation and metabolism) in weeds, not toxicokinetic parameters (half-life, clearance, etc.) for human or animal subjects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyhalofop_butyl%5D&amp;body=Drug%3A%20cyhalofop_butyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyhalofop_butyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
