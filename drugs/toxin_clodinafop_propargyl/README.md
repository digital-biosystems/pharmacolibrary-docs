<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Clodinafop-propargyl&quot;}]"></div>

# Clodinafop-propargyl

- **generic name:** Clodinafop-propargyl
- **T3DB:** [T3D4486](http://www.t3db.ca/toxins/T3D4486) · **PubChem:** [CID 92431](https://pubchem.ncbi.nlm.nih.gov/compound/92431)

## About

Clodinafop-propargyl is used as a herbicide for weed control in wheat.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4486">T3DB T3D4486</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 105512-06-9</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Hasanfard_2022_Dry_weight](drugs/toxin_clodinafop_propargyl/pd_Hasanfard_2022_Dry_weight.md) | Shoot dry weight ← clodinafop_propargyl · direct sigmoid Emax (Hill) effect | — | Hasanfard A et al., Freezing stress affects the efficacy of…, PloS one (2022) | [10.1371/journal.pone.0274945](https://doi.org/10.1371/journal.pone.0274945) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span> | [Hasanfard_2022_Survival](drugs/toxin_clodinafop_propargyl/pd_Hasanfard_2022_Survival.md) | Survival percentage ← clodinafop_propargyl · direct sigmoid Emax (Hill) effect | — | Hasanfard A et al., Freezing stress affects the efficacy of…, PloS one (2022) | [10.1371/journal.pone.0274945](https://doi.org/10.1371/journal.pone.0274945) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 06:32 | 5:17 | 0/0/0 | 2/0/0 | 0/0/0 | 134,668/8,828 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 41 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bi_2016 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in weeds (Alopecurus japonicus) and dose-response toxicity, not toxicokinetic parameters of clodinafop-propargyl. |
| popPK | Guo_2015 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms and dose-response relationships in a plant (weed), not toxicokinetic parameters for an animal or human subject. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The study focuses on the molecular basis of herbicide resistance in weeds (Avena fatua), providing dose-response and resistance factors rather than toxicokinetic parameters like half-life, clearance, or distribution volumes. |
| popPK | Hasanfard_2022 | irrelevant | 0 | 0 | The paper reports herbicide efficacy (LD50/GR50) on plants under freezing stress, which is a dose-response/ecological study, not toxicokinetic parameter extraction (half-life, clearance, etc.) for the substance in animals or humans. |
| popPK | Jiang_2022 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in weeds and does not report any toxicokinetic parameters for clodinafop-propargyl. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of herbicide resistance (P450 enzyme overexpression) in weeds and does not report quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Kaundun_2013 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms (GR50, resistance factors) in plants, not toxicokinetic parameters (half-life, clearance, etc.) in humans or animals. |
| popPK | Lan_2022 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms (target-site mutations and metabolism rates) in a plant species, not toxicokinetic parameters in humans or animals. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The paper reports resistance ratios in weeds but contains no toxicokinetic parameters (half-life, clearance, etc.) for clodinafop-propargyl. |
| popPK | Liao_2024 | irrelevant | 0 | 0 | The paper studies herbicide resistance mechanisms in the weed *Leptochloa chinensis*, where clodinafop-propargyl is only a cross-resistance comparator and no toxicokinetic parameters (half-life, clearance, partition coefficients) for the substance itself are reported. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The paper reports herbicide resistance mechanisms and dose-response data in a plant species, not toxicokinetic parameters for the substance. |
| PGx | Luks_2016 | not_relevant | 0 | 0 | The paper examines the metabolism of the herbicide clodinafop-propargyl in plant cell cultures, not the pharmacokinetics or pharmacodynamics in a human patient population influenced by genetic variants. |
| PGx | Scarabel_2020 | not_relevant | 1 | 8 | The paper investigates resistance mechanisms to herbicides (clodinafop-propargyl) in weeds, not the pharmacogenomics of the drug's PK/PD in humans or animals. |
| popPK | Tang_2014 | irrelevant | 0 | 0 | The paper reports on herbicide resistance in a plant weed, not toxicokinetic parameters in an animal or human host. |
| popPK | Tang_2015 | irrelevant | 0 | 0 | The paper reports resistance mutations and dose-response data in weeds, containing no toxicokinetic parameters for clodinafop-propargyl. |
| popPK | Tind_2009 | irrelevant | 0 | 0 | The paper is an agronomic dose-response selectivity study measuring crop damage ratios, not a toxicokinetic study reporting kinetic parameters for clodinafop-propargyl. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports on the mechanism of herbicide resistance (Ile-2041-Val mutation) and dose-response resistance levels, containing no toxicokinetic or pharmacokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Xu_2013 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms and dose-response in weeds, containing no toxicokinetic parameters for clodinafop-propargyl. |
| popPK | Zhan_2026 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in a weed species (Alopecurus aequalis) and does not report quantitative toxicokinetic parameters for clodinafop_propargyl. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The paper is a resistance mechanism study in a plant (Polypogon fugax) and does not report quantitative toxicokinetic parameters for clodinafop-propargyl in any animal or human subject. |
| PGx | Zhao_2019 | not_relevant | 0 | 0 | The paper describes herbicide resistance in a weed, not human pharmacogenomics or PK/PD parameters for clodinafop-propargyl. |
| popPK | Zou_2026 | irrelevant | 0 | 0 | The paper studies herbicide resistance mechanisms (metabolism) in the weed *Polypogon fugax*, not toxicokinetic parameters of clodinafop-propargyl in mammals or humans; clodinafop-propargyl is only a cross-resistance comparator. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclodinafop_propargyl%5D&amp;body=Drug%3A%20clodinafop_propargyl%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_clodinafop_propargyl%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
