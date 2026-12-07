<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Mancozeb&quot;}]"></div>

# Mancozeb

- **generic name:** Mancozeb
- **T3DB:** [T3D3872](http://www.t3db.ca/toxins/T3D3872) · **PubChem:** [CID 3034368](https://pubchem.ncbi.nlm.nih.gov/compound/3034368)

## About

Mancozeb is registered as a general use fungicide that is a member of the chemical class known as ethylene bisdithiocarbamates (EBDCs). The EBDCs are fungicides used to prevent crop damage in the field and to protect harvested crops from deterioration in storage or transport. Mancozeb is used to protect many fruit, vegetable, nut and field crops against a wide spectrum of diseases, including potato blight, leaf spot, scab (on apples and pears) and rust (on roses). …

- **Category:** Pesticide, Household Toxin, Pollutant, Airborne Pollutant, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3872">T3DB T3D3872</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 8018-01-07</small></p>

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
| 2026-12-06 11:12 | 12:07 | 0/0/0 | 0/0/0 | 0/0/0 | 376,890/8,968 | einfracz / qwen3.8-27b | 14 | 5/9 | 14/0 | 0 |

## Coverage

- **PubMed hits:** 61 matched, 48 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Fuhrimann_2023.pdf` | Fuhrimann S et al., Self-reported and urinary biomarker-bas…, Environment international (2023) | pd | 5 | [10.1016/j.envint.2023.108277](https://doi.org/10.1016/j.envint.2023.108277) | [38006769](https://www.ncbi.nlm.nih.gov/pubmed/38006769) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 11:12 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abay_2023 | irrelevant | 0 | 0 | The paper reports acute toxicity (mortality) of mancozeb and other pesticides in honeybees, but provides no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Adamski_2007 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Almeida_2023 | irrelevant | 0 | 0 | The paper is an in vitro toxicity study on macrophage polarization and cytotoxicity, reporting no pharmacokinetic or toxicokinetic parameters for mancozeb. |
| popPK | Apú_2025 | irrelevant | 0 | 0 | The paper is a human biomonitoring and risk assessment study that reports pesticide concentrations and hazard quotients, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for mancozeb. |
| popPK | Auger_2005 | irrelevant | 0 | 0 | The paper reports toxicological resistance (LC50) in mites, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Betsi_2026 | irrelevant | 0 | 0 | The paper is an epidemiological review of endocrine-disrupting chemicals and skin cancer risk; mancozeb is mentioned only as a co-exposed pesticide in a risk association study (Dennis et al. 2010) with no toxicokinetic parameters reported. |
| popPK | Bostanian_2001 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) of fungicides, including mancozeb, to a predator insect (Hyaliodes vitripennis), but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Bouharroud_2025 | irrelevant | 0 | 0 | The paper is a toxicological study of pesticide effects on an insect predator, providing no toxicokinetic parameters for mancozeb. |
| popPK | Callens_2005 | irrelevant | 0 | 0 | The paper is an agricultural efficacy study evaluating fungicides for crop protection, with no toxicokinetic parameters reported for mancozeb or any other substance. |
| popPK | Camargo_2019 | irrelevant | 0 | 0 | The paper reports ecotoxicological endpoints (LC50, EC50) and risk assessment metrics for soil organisms, not toxicokinetic parameters (half-life, clearance, etc.) for mancozeb. |
| popPK | Canossa_1993 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Dar_2026 | irrelevant | 0 | 0 | The paper reports in vitro toxicity (LC50, cell damage) in a fish cell line but contains no quantitative toxicokinetic parameters such as half-life, rate constants, clearance, or partition coefficients for mancozeb. |
| popPK | Dennis_2010 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting odds ratios for melanoma risk associated with mancozeb exposure, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Dereumeaux_2022 | irrelevant | 1 | 2 | The paper is a biomonitoring study that reports exposure concentrations in humans but does not derive its own kinetic parameters; the single value mentioned (~100h half-life) is a cited literature value for a metabolite (ETU) used for background, not a new kinetic parameter for mancozeb itself. |
| popPK | Falakdin_2026 | irrelevant | 0 | 0 | The paper focuses on external exposure modeling (intake rates) and does not report any internal toxicokinetic parameters such as clearance, half-life, or distribution volume for mancozeb. |
| popPK | Flippin_2009 | irrelevant | 0 | 0 | The paper is an endocrine disruption study reporting serum T4 concentrations after mixture exposure, providing no toxicokinetic parameters (half-life, clearance, etc.) for mancozeb. |
| popPK | Fuhrimann_2023 | irrelevant | 0 | 0 | no_text gate: only 144 chars of text extracted (&lt; 400) |
| popPK | Fuhrimann_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study investigating exposure-response associations with neurobehavioral outcomes and does not report any quantitative toxicokinetic parameters for mancozeb. |
| popPK | Hernández_2020 | irrelevant | 0 | 0 | The paper is a mechanistic toxicity study on cerebellar granule neurons (in vitro) focusing on cytotoxicity and protein metabolism pathways, with no quantitative toxicokinetic parameters reported. |
| popPK | Ibrahim_2023 | irrelevant | 0 | 0 | The study reports acute toxicity and physiological stress markers (LC50, behavioral changes, hematological indices) but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or volume of distribution for mancozeb. |
| popPK | Ivanova-Chemishanska_1977 | irrelevant | 0 | 0 | The paper reports on protein synthesis and cysteine incorporation (biological effects) but does not provide any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for mancozeb. |
| popPK | Kackar_1997 | irrelevant | 0 | 0 | The paper reports morphological and biochemical toxicity endpoints in rats but provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for mancozeb. |
| popPK | Kanu_2023 | irrelevant | 1 | 2 | The paper reports acute toxicity metrics (LC50, LT50) for fish, which are endpoint measures of lethality rather than toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) of mancozeb itself. |
| PGx | Kromann_2012 | not_relevant | 0 | 0 | The paper evaluates phosphonate fungicide efficacy against late blight and mentions mancozeb only as a comparator, without reporting any pharmacogenomic effects on PK/PD parameters. |
| popPK | Marques_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Martin_2026 | irrelevant | 2 | 0 | The paper reports kinetic parameters (half-life) for the metabolite ETU, but the evidence text provided contains no numeric values for mancozeb itself, and the study focuses on ETU excretion rather than mancozeb toxicokinetics. |
| popPK | Mo_2016 | irrelevant | 0 | 0 | The paper reports ecotoxicological endpoints (EHC50/LC50) for mayflies, not quantitative toxicokinetic parameters (half-life, clearance, etc.) for mancozeb. |
| popPK | Mohanty_2017 | irrelevant | 0 | 0 | The paper is an endocrine and reproductive toxicity study focusing on HPG axis disruption and histopathology, with no quantitative toxicokinetic parameters (half-life, clearance, etc.) reported for mancozeb. |
| popPK | Mohanty_2025 | irrelevant | 0 | 0 | The paper reports endocrine and reproductive outcome data (hormone levels, morphometry) rather than quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for mancozeb. |
| popPK | Negga_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Norén_2020 | irrelevant | 0 | 0 | The paper is an exposure biomonitoring study reporting urinary concentrations of mancozeb's metabolite (ETU) in a population, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for mancozeb. |
| popPK | Oskarsson_1987 | irrelevant | 0 | 0 | The study focuses on the tissue distribution and excretion of lead, with mancozeb serving only as one of several test compounds that showed no significant effect on lead kinetics. |
| popPK | Paganotto_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Pastorelli_1995 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and biomarker formation of the metabolite ethylenethiourea (ETU) rather than the parent substance mancozeb, and provides no quantitative toxicokinetic parameters for mancozeb itself. |
| popPK | Perez-Carreon_2009 | irrelevant | 0 | 0 | The paper is a carcinogenicity study assessing tumor promotion and biomarkers (GGT, GSTP), reporting no toxicokinetic parameters for mancozeb. |
| popPK | Petitjean_2024 | irrelevant | 2 | 2 | The study focuses on cytotoxicity mechanisms (oxidative stress, apoptosis) in human hepatocytes and qualitatively describes metabolism via HPLC/LC-MS/MS, but provides no quantitative toxicokinetic parameters (half-life, rate constants, clearance) for mancozeb. |
| popPK | Rahman_2023 | irrelevant | 0 | 0 | The study reports toxicological endpoints (immune, histological, genotoxic) and an LC50 value, but does not provide any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for mancozeb. |
| PGx | Rodriguez-Salamanca_2015 | not_relevant | 0 | 0 | The paper reports fungal genotypes and fungicide efficacy on celery crops, not human pharmacogenomics of mancozeb. |
| popPK | Silva_2023 | irrelevant | 2 | 2 | The study reports LC50 and histopathological effects, which are toxicodynamics/endpoints, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for mancozeb. |
| popPK | Szépvölgyi_1988 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and histological/enzymatic endpoints for a mixture of deltamethrin and mancozeb, but does not provide quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for mancozeb. |
| popPK | T_2026 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study focusing on molecular pathways and cell viability, with no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) reported for mancozeb. |
| popPK | Tirello_2012 | irrelevant | 0 | 0 | The study focuses on the dose-response toxicity of chlorpyriphos in mites, and mancozeb is only mentioned as a prior fungicide exposure context without providing any toxicokinetic parameters for it. |
| popPK | Toniasso_2025 | irrelevant | 0 | 0 | This is a cross-sectional exposure and health outcome study measuring biomarkers of exposure (urinary ETU) and toxicity endpoints (oxidative stress, genotoxicity) in humans, but it does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants, or PBPK model parameters) for mancozeb or its metabolites. |
| popPK | Vieira_2020 | irrelevant | 0 | 0 | The paper reports toxicological endpoints (LC50, malformations, enzyme activity) rather than quantitative toxicokinetic parameters for mancozeb. |
| popPK | de_2023 | irrelevant | 0 | 0 | The paper is an in vitro study on the malignant phenotype of murine melanoma cells (migration, invasion, gene expression) with no toxicokinetic parameters reported for mancozeb or any other substance. |
| PGx | de_2023 | not_relevant | 0 | 0 | This study evaluates the effects of pesticide mixtures on melanoma cells, focusing on gene expression and tumor progression, rather than pharmacogenomic modulation of mancozeb's PK or PD parameters. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper is an in vitro toxicity study assessing cell viability and wound healing, with no report of quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for mancozeb. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmancozeb%5D&amp;body=Drug%3A%20mancozeb%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_mancozeb%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
