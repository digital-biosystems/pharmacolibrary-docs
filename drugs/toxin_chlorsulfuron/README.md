<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Chlorsulfuron&quot;}]"></div>

# Chlorsulfuron

- **generic name:** Chlorsulfuron
- **T3DB:** [T3D3809](http://www.t3db.ca/toxins/T3D3809) · **PubChem:** [CID 47491](https://pubchem.ncbi.nlm.nih.gov/compound/47491)

## About

Chlorsulfuron is a triazine herbicide that is recommended for selective control of weeds in wheat (pre- and/or postemergent to crop) and barley (postemergent to crop) as well as reduced tillage fallow preceding wheat. Controls most broadleaf and some grass weeds.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3809">T3DB T3D3809</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 64902-72-3</small></p>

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
| 2026-12-06 05:33 | 13:06 | 0/0/0 | 0/0/0 | 0/0/0 | 224,144/6,355 | einfracz / qwen3.8-27b | 13 | 2/11 | 13/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 41 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Christopher_1991.pdf` | Christopher JT et al., Cross-Resistance to Herbicides in Annua…, Plant physiology (1991) | popPK | 8 | [10.1104/pp.95.4.1036](https://doi.org/10.1104/pp.95.4.1036) | [16668088](https://pubmed.ncbi.nlm.nih.gov/16668088) | The paper describes the metabolic detoxification (kinetics of metabolism) of chlorsulfuron in resistant ryegrass, but specific numeric rate constants are not present in the provided evidence. |

<sub>queue written 2026-12-06 05:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abay_2023 | irrelevant | 0 | 0 | The paper is an acute toxicity study on honeybees reporting mortality rates and LD50 values, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for chlorsulfuron. |
| popPK | Allegaert_2019 | irrelevant | 0 | 0 | The paper is a narrative review focused on the pharmacokinetics of antibiotics (beta-lactams, aminoglycosides, glycopeptides) in neonates and does not contain any data or parameters for chlorsulfuron. |
| popPK | Arvind_2021 | irrelevant | 0 | 0 | The paper is a review on inflammation in tendon healing and contains no toxicokinetic data for chlorsulfuron. |
| popPK | Ashworth_2014 | irrelevant | 0 | 0 | The paper reports glyphosate resistance in wild radish and mentions chlorsulfuron only as a co-exposure for cross-resistance, containing no toxicokinetic parameters for chlorsulfuron. |
| popPK | Ashworth_2016 | irrelevant | 0 | 0 | The paper is an ecological study on herbicide resistance evolution in plants and does not report toxicokinetic parameters (half-life, clearance, etc.) for chlorsulfuron. |
| popPK | Brandstätter_2013 | irrelevant | 0 | 0 | The paper is about fiber-based Fabry-Perot cavities for quantum optics and contains no data related to chlorsulfuron or toxicokinetics. |
| popPK | Brown_2019 | irrelevant | 0 | 0 | The paper focuses on in silico modeling of Nontypeable Haemophilus influenzae biofilm formation and contains no data, parameters, or mention of chlorsulfuron. |
| popPK | Busi_2017 | irrelevant | 0 | 0 | The paper reports LD50 changes in weeds due to synergistic/antagonistic interactions, not toxicokinetic parameters for chlorsulfuron. |
| popPK | Christopher_1991 | relevant | 8 | 1 | The paper describes the metabolic detoxification (kinetics of metabolism) of chlorsulfuron in resistant ryegrass, but specific numeric rate constants are not present in the provided evidence. |
| popPK | Feizpour_2021 | irrelevant | 0 | 0 | The paper describes a methodology for skin pharmacokinetics in mouse skin but does not report quantitative parameters for chlorsulfuron, which is not the subject substance in the provided evidence. |
| PGx | Franklin_2003 | not_relevant | 0 | 0 | The paper is a review on molecular staging in lung cancer and does not mention chlorsulfuron or its pharmacokinetics/pharmacodynamics. |
| popPK | Gil_2025 | irrelevant | 0 | 0 | The paper reports enzyme kinetics (I50) and whole-plant dose-response (LD50, GR50) for herbicide resistance, which are not toxicokinetic parameters such as elimination rates, partition coefficients, or half-lives. |
| popPK | Han_2012 | irrelevant | 0 | 0 | The paper focuses on the molecular basis of herbicide resistance (genetic mutation and dose-response) in plants and reports no toxicokinetic parameters (half-life, clearance, etc.) for chlorsulfuron. |
| popPK | Han_2013 | irrelevant | 0 | 0 | The paper focuses on diclofop-methyl metabolism in plants, and chlorsulfuron is mentioned only qualitatively regarding cross-protection effects without reporting any kinetic parameters or numeric values. |
| PGx | Huang_2010 | not_relevant | 0 | 0 | The paper investigates the nutritional regulation of the PNPLA3 gene in the context of fatty liver disease and contains no information regarding the drug chlorsulfuron or its pharmacokinetics/pharmacodynamics. |
| popPK | Kang_2021 | irrelevant | 0 | 0 | The paper is a clinical trial regarding hemodiafiltration for neuropathy and does not mention chlorsulfuron or report any kinetic parameters for it. |
| popPK | Kaushik_2006 | irrelevant | 0 | 0 | The study assesses herbicide mixture activity in rice (dose-response/ED50) and contains no toxicokinetic parameters for chlorsulfuron. |
| popPK | Liau_2004 | irrelevant | 0 | 0 | The paper discusses surgical techniques for liver resection and contains no kinetic data for chlorsulfuron or any chemical substance. |
| popPK | McNulty_1988 | irrelevant | 0 | 0 | The paper is a survey of pharmacy students and contains no toxicokinetic data or mentions of chlorsulfuron. |
| popPK | Merriam_2023 | irrelevant | 0 | 0 | The paper reports herbicide resistance (LD50) and genetic mutations in a plant (Lactuca serriola), not toxicokinetic parameters for humans or animals. |
| PGx | Miller_2023 | not_relevant | 0 | 0 | The paper discusses pharmacogenomics in pulmonary arterial hypertension and does not mention chlorsulfuron. |
| popPK | Mustapha_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Ndiaye_2022 | not_relevant | 0 | 0 | The paper analyzes transcriptomic responses to methyl jasmonate in pearl millet and does not involve chlorsulfuron or pharmacokinetic/pharmacodynamic parameters. |
| popPK | Owens_2000 | irrelevant | 0 | 0 | The paper is a review of fluoroquinolone antibiotics and does not contain any data or parameters for the herbicide chlorsulfuron. |
| popPK | Pandian_2021 | irrelevant | 0 | 0 | The paper reports on herbicide resistance mechanisms (gene inheritance and dose-response) in sorghum, not toxicokinetic parameters like half-life, clearance, or partition coefficients for chlorsulfuron. |
| PGx | Pandian_2021 | not_relevant | 5 | 2 | The study reports genetic resistance in a plant to a herbicide, which is an agronomic context, not a human pharmacogenomic effect on drug PK/PD parameters. |
| popPK | Preston_2015 | irrelevant | 0 | 0 | The paper reports on the genetic inheritance of herbicide resistance in plants and contains no toxicokinetic parameters. |
| popPK | Rigon_2025 | irrelevant | 2 | 5 | The paper focuses on herbicide resistance mechanisms in Arabidopsis (plants) and provides GR50/dose-response data, not toxicokinetic parameters (half-lives, clearance, partition coefficients) for humans or animals. |
| popPK | Shrestha_2024 | irrelevant | 0 | 0 | The paper is a review of silver-based wound dressings and does not report any toxicokinetic parameters for chlorsulfuron. |
| PGx | Shukla_2017 | not_relevant | 0 | 0 | The paper is a review on cancer proteogenomics and biomarkers, and does not discuss chlorsulfuron or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Tise_2016 | not_relevant | 0 | 0 | The paper focuses on genetic variants in sulfate transporters (SLC13A1/SLC26A1) and their effects on sulfate levels and liver enzymes, with no mention of chlorsulfuron or its pharmacokinetics/pharmacodynamics. |
| popPK | Todd_2024 | irrelevant | 0 | 0 | The paper studies fluroxypyr resistance in kochia, and chlorsulfuron is only mentioned as a co-exposure in a field screening context without any kinetic parameters. |
| PGx | Wei_2024 | not_relevant | 0 | 0 | The paper investigates the mechanism of CYP3A4 inhibition by FGFR inhibitors on testosterone and rivaroxaban, and does not mention chlorsulfuron or any gene variants affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Weinberg_2006 | irrelevant | 0 | 0 | The paper focuses on herbicide resistance mechanisms in plants (Galeopsis tetrahit), and chlorsulfuron is only mentioned as a comparator herbicide for resistance factors, with no toxicokinetic parameters for chlorsulfuron reported. |
| popPK | Wethington_2019 | irrelevant | 0 | 0 | The paper focuses on respiratory syncytial virus (RSV) kinetics in cotton rats and human cells, with no mention or data regarding the toxicokinetics of chlorsulfuron. |
| popPK | Yadav_2023 | irrelevant | 0 | 0 | The paper focuses on in-silico mining of SNPs in the Indian population and does not report any toxicokinetic parameters for chlorsulfuron. |
| PGx | Yadav_2023 | not_relevant | 0 | 0 | The paper is a broad in-silico study on Indian SNPs and does not report pharmacokinetic or pharmacodynamic data for chlorsulfuron. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchlorsulfuron%5D&amp;body=Drug%3A%20chlorsulfuron%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chlorsulfuron%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
