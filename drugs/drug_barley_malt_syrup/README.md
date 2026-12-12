<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Barley malt syrup&quot;}]"></div>

# Barley malt syrup

- **generic name:** Barley malt syrup
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14601](https://go.drugbank.com/drugs/DB14601) · **PubChem:** none
- **groups:** approved

## About

**Description.** Barley malt syrup allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14601">DrugBank DB14601</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wu_2015_LU_1_IC50](drugs/drug_barley_malt_syrup/pd_Wu_2015_LU_1_IC50.md) | inhibition of human carcinoma cell line LU-1 growth ← barley_malt_syrup · inhibition effect | — | Wu Y et al., The Role of Endophytic Fungi in the Ant…, Evidence-based complementar… (2015) | [10.1155/2015/393960](https://doi.org/10.1155/2015/393960) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 15:04 | 5:02 | 0/0/0 | 1/0/0 | 0/0/0 | 244,538/5,662 | einfracz / qwen3.8-27b | 6 | 0/6 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 54 matched, 47 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Huang_2011.pdf` | Huang SJ et al., Preparation of culinary-medicinal maita…, International journal of me… (2011) | pd | 4 | [10.1615/intjmedmushr.v13.i1.80](https://doi.org/10.1615/intjmedmushr.v13.i1.80) | [22135905](https://www.ncbi.nlm.nih.gov/pubmed/22135905) | metadata signals extractable PD data (EC50) |
| `Keziah_2021.pdf` | Keziah SM et al., Fibrinolytic and ACE Inhibitory Activit…, The protein journal (2021) | pd | 4 | [10.1007/s10930-021-10023-8](https://doi.org/10.1007/s10930-021-10023-8) | [34611797](https://www.ncbi.nlm.nih.gov/pubmed/34611797) | metadata signals extractable PD data (IC50) |
| `Mohsin_2011.pdf` | Mohsin M et al., Determination of the antioxidant activi…, International journal of me… (2011) | pd | 4 | [10.1615/intjmedmushr.v13.i6.50](https://doi.org/10.1615/intjmedmushr.v13.i6.50) | [22181841](https://www.ncbi.nlm.nih.gov/pubmed/22181841) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 15:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Azevedo_2010 | irrelevant | 0 | 0 | The paper studies the effects of metals on aquatic fungi, not the pharmacokinetics of barley_malt_syrup. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a peptide (edaphochelin A) for treating candidiasis and contains no pharmacokinetic data or mention of barley_malt_syrup. |
| popPK | Chatzidimopoulos_2022 | irrelevant | 0 | 0 | The paper concerns fungicide resistance in the fungus Venturia inaequalis and contains no pharmacokinetic data for barley malt syrup. |
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | Dowling_2016 | irrelevant | 0 | 0 | The study is about fungal resistance to a fungicide, not the pharmacokinetics of barley malt syrup. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain pharmacokinetic data for barley_malt_syrup. |
| popPK | Fernández-Ortuño_2014 | irrelevant | 0 | 0 | The paper reports fludioxonil resistance in a plant pathogen and does not contain any pharmacokinetic data for barley malt syrup. |
| popPK | Fritz_1976 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the enzyme phenylalanine ammonia-lyase, not the drug barley_malt_syrup. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Gea_2005 | irrelevant | 0 | 0 | The paper describes in vitro fungal sensitivity to a fungicide (prochloraz-manganese) and does not involve the drug barley_malt_syrup or its pharmacokinetics. |
| popPK | Huang_2011 | irrelevant | 0 | 0 | The paper is a study on the fermentation of wheat by maitake mushroom and antioxidant properties, not a pharmacokinetic study of barley malt syrup. |
| popPK | Jin_2026 | irrelevant | 0 | 0 | The paper is a study on the biological characteristics and fungicide sensitivity of a soil-borne fungal pathogen (Monosporascus cannonballus), not a pharmacokinetic study of barley_malt_syrup. |
| popPK | Nazir_2026 | irrelevant | 0 | 0 | The paper is a mechanistic review of endophytic fungal metabolites and does not report any pharmacokinetic data for barley_malt_syrup. |
| popPK | Paz_2026 | irrelevant | 0 | 0 | The paper describes the neuroprotective effects and molecular mechanisms of viridicatin, a fungal alkaloid, in cell lines and is unrelated to the pharmacokinetics of barley_malt_syrup. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbarley_malt_syrup%5D&amp;body=Drug%3A%20barley_malt_syrup%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_barley_malt_syrup%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
