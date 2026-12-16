<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Ethylenethiourea&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ethylenethiourea_Ekman2013_reference&quot;,&quot;label&quot;:&quot;Ekman_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ethylenethiourea/Ethylenethiourea_Ekman2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ethylenethiourea_Martin2026_reference&quot;,&quot;label&quot;:&quot;Martin_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_ethylenethiourea/Ethylenethiourea_Martin2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Ethylenethiourea

- **generic name:** Ethylenethiourea
- **T3DB:** [T3D4503](http://www.t3db.ca/toxins/T3D4503) · **PubChem:** [CID 2723650](https://pubchem.ncbi.nlm.nih.gov/compound/2723650)

## About

Ethylenethiourea is an organosulfur compound. It is an example of an N-substituted thiourea. This compound is be synthesized by treating ethylenediamine with carbon disulfide.

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Airborne Pollutant, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4503">T3DB T3D4503</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 96-45-7</small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| ethylenethiourea | parent | 102.155 | C3H6N2S | PubChem | [2723650](https://pubchem.ncbi.nlm.nih.gov/compound/2723650) | Ekman_2013, Martin_2026 |

## Start here

> **Ekman_2013_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> two individuals, n = 2. [Run it in the simulator](drugs/toxin_ethylenethiourea/Ethylenethiourea_Ekman2013_reference.md?tab=Simulation) · [record](drugs/toxin_ethylenethiourea/Ethylenethiourea_Ekman2013_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: a value printed only as a range — the record carries its midpoint</sub> | [Ekman_2013_reference](drugs/toxin_ethylenethiourea/Ethylenethiourea_Ekman2013_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Ekman E et al., High-throughput method for the analysis…, Journal of chromatography.… (2013) | [10.1016/j.jchromb.2013.06.035](https://doi.org/10.1016/j.jchromb.2013.06.035) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: cross_check_disputed</sub> | [Martin_2026_reference](drugs/toxin_ethylenethiourea/Ethylenethiourea_Martin2026_reference.md) | ▶ model + simulator | retention, 1 pool | 1 | Martin N et al., Estimating the half-life of Ethylenethi…, International journal of hy… (2026) | [10.1016/j.ijheh.2025.114696](https://doi.org/10.1016/j.ijheh.2025.114696) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.30).">human + animal</span> | [Pastorelli_1995_ETU_Hb_adducts](drugs/toxin_ethylenethiourea/pd_Pastorelli_1995_ETU_Hb_adducts.md) | ETU-Hb adducts ← ethylenethiourea · direct linear effect | — | Pastorelli R et al., Gas chromatography-mass spectrometry de…, Archives of toxicology (1995) | [10.1007/s002040050175](https://doi.org/10.1007/s002040050175) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 07:42 | 6:45 | 2/0/0 | 1/0/0 | 0/0/0 | 75,823/10,239 | einfracz / qwen3.8-27b | 4 | 1/0 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 31 matched, 31 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ekman_2013.pdf` | Ekman E et al., High-throughput method for the analysis…, Journal of chromatography.… (2013) | popPK | 10 | [10.1016/j.jchromb.2013.06.035](https://doi.org/10.1016/j.jchromb.2013.06.035) | [23896430](https://pubmed.ncbi.nlm.nih.gov/23896430) | The abstract explicitly reports quantitative toxicokinetic parameters, including a urinary excretion percentage of 10% and an estimated elimination half-life ranging from 34 to 72 hours. |
| `Handa_2021.pdf` | Handa S et al., Mechanistic Computational Model for Ext…, Toxicological sciences : an… (2021) | popPK | 10 | [10.1093/toxsci/kfab074](https://doi.org/10.1093/toxsci/kfab074) | [34117770](https://pubmed.ncbi.nlm.nih.gov/34117770) | The paper describes a PBPK model used to evaluate ethylenethiourea's toxicokinetics, but specific numeric parameter values for ethylenethiourea are not present in the text (only calibration details for other drugs are mentioned). |
| `Martin_2026.pdf` | Martin N et al., Estimating the half-life of Ethylenethi…, International journal of hy… (2026) | popPK | 10 | [10.1016/j.ijheh.2025.114696](https://doi.org/10.1016/j.ijheh.2025.114696) | [41145053](https://pubmed.ncbi.nlm.nih.gov/41145053) | The paper reports quantitative urinary half-life values for ethylenethiourea in humans directly in the abstract and text. |
| `Allen_1978.pdf` | Allen JR et al., Absorption, tissue distribution and exc…, Research communications in… (1978) | popPK | 6 |  | [96502](https://pubmed.ncbi.nlm.nih.gov/96502) | The paper reports quantitative percent excretion and retention data for ethylenethiourea in rats and monkeys, but specific rate constants or half-lives are not explicitly stated in the text. |
| `van_2008.pdf` | van Amelsvoort L et al., Immune effects and exposure to ethylene…, Human & experimental toxico… (2008) | pd | 5 | [10.1177/0960327108100000](https://doi.org/10.1177/0960327108100000) | [19042951](https://www.ncbi.nlm.nih.gov/pubmed/19042951) | metadata signals extractable PD data (exposureresponse) |

<sub>queue written 2026-12-06 07:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Allen_1978 | relevant | 6 | 4 | The paper reports quantitative percent excretion and retention data for ethylenethiourea in rats and monkeys, but specific rate constants or half-lives are not explicitly stated in the text. |
| popPK | Canossa_1993 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Freire_2021 | not_relevant | 2 | 5 | The study reports an association between CYP2D6 genotype and cortisol levels in the presence of ETU exposure, but it does not report a pharmacogenomic change in the pharmacokinetic parameters (e.g. clearance, half-life) or pharmacodynamic parameters (specific drug response) of ETU itself. |
| popPK | Fustinoni_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Handa_2021 | relevant | 10 | 2 | The paper describes a PBPK model used to evaluate ethylenethiourea's toxicokinetics, but specific numeric parameter values for ethylenethiourea are not present in the text (only calibration details for other drugs are mentioned). |
| PGx | Krueger_2005 | not_relevant | 0 | 0 | The study focuses on FMO2 polymorphisms and their functional impact on ethylenethiourea oxidation, but ethylenethiourea is used as a substrate for enzyme activity assays rather than as a clinical drug for which PK/PD parameters are being characterized. |
| popPK | Montoya_2014 | irrelevant | 0 | 0 | The paper focuses on metabolomics patterns in response to thyroid disruption and does not report any toxicokinetic parameters (half-life, clearance, etc.) for ethylenethiourea. |
| popPK | Nebbia_1991 | irrelevant | 2 | 0 | The paper studies the parent compound zineb and its metabolite ETU, but the provided evidence contains no quantitative kinetic parameters (half-life, clearance, etc.) or readable numeric distribution values. |
| popPK | Pirard_2026 | irrelevant | 0 | 0 | The paper is a human biomonitoring study reporting urinary concentrations of ethylenethiourea but contains no toxicokinetic parameters such as half-life, clearance, or rate constants. |
| PGx | Polimanti_2010 | not_relevant | 6 | 3 | The paper reports an association between Gc polymorphism and ETU urinary concentration but offers no fitted effect size, PK/PD parameters, or quantitative genotype effect. |
| popPK | Stadler_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Sweeney_2022 | irrelevant | 0 | 0 | The paper reports qualitative detection of ethylenethiourea in human serum and urine but provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| PGx | de_2023 | not_relevant | 0 | 0 | The study focuses on the toxicological/carcinogenic effects of pesticide mixtures on cancer cells, not pharmacogenomic effects on PK/PD parameters. |
| popPK | van_2008 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bethylenethiourea%5D&amp;body=Drug%3A%20ethylenethiourea%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_ethylenethiourea%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 07:38 UTC</sub>
