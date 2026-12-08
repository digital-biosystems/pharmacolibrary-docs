<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Acrolein&quot;}]"></div>

# Acrolein

- **generic name:** Acrolein
- **T3DB:** [T3D0037](http://www.t3db.ca/toxins/T3D0037) · **PubChem:** [CID 7847](https://pubchem.ncbi.nlm.nih.gov/compound/7847)

## About

Acrolein (systematic name: propenal) is the simplest unsaturated aldehyde. It is a colourless liquid with a piercing, disagreeable, acrid smell. The smell of burnt fat (as when cooking oil is heated to its smoke point) is caused by glycerol in the burning fat breaking down into acrolein. …

- **Category:** Pesticide, Industrial/Workplace Toxin, Pollutant, Airborne Pollutant, Food Toxin, Synthetic Toxin
- **Route of exposure:** oral, inhalation, dermal
- **Sources and uses:** Acrolein is used as a pesticide to control algae, weeds, bacteria, and mollusks. It is also used to make other chemicals, such as polyester resin, polyurethane, propylene glycol, acrylic acid, acrylonitrile, and glycerol. …
- **Mechanism of toxicity:** Acrolein rapidly and irreversibly binds to lysine moieties and sulfhydryl groups found on many cellular molecules forming thiol ethers. By this mechanism acrolein can bind to messenger compounds to produce direct cytotoxic effects or secondary effects from interrupted cell signaling pathways. …
- **Health effects:** Acrolein is a severe pulmonary irritant and lachrymatory agent. Breathing large amounts of acrolein damages the lungs and could cause death.
- **Lethal dose:** 10 ppm for an adult human.
- **Carcinogenicity:** IARC group 3, not classifiable as to its carcinogenicity to humans.
- **Minimal risk levels (ATSDR):** Acute Inhalation: 0.003 ppm
Intermediate Inhalation: 0.00004 ppm
Intermediate Oral: 2 mg/kg/day
- **Acute toxicity:** LC50: 130 ppm over 30 minutes (Inhalation, Rat) 
LD50: 562 mg/kg (Dermal, Rabbit) 
LD50: 46 mg/kg (Oral, Rat) 
LD50: 30 mg/kg (Subcutaneous, Rat)
High levels of acrolein (>7 mg/m3) cause injury to lungs after short term exposures.
- **Detected in:** blood

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0037">T3DB T3D0037</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 107-02-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:15368">ChEBI 15368</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Woodruff_2007_sCL](drugs/toxin_acrolein/pd_Woodruff_2007_sCL.md) | specific compliance (sCL), calculated as dynamic compliance divided by forced residual capacity ← acrolein · direct linear effect | — | Woodruff TJ et al., Estimating risk from ambient concentrat…, Environmental health perspe… (2007) | [10.1289/ehp.9467](https://doi.org/10.1289/ehp.9467) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Woodruff_2007_RV_TLC](drugs/toxin_acrolein/pd_Woodruff_2007_RV_TLC.md) | ratio of residual volume to total lung capacity ← acrolein · stimulation effect | — | Woodruff TJ et al., Estimating risk from ambient concentrat…, Environmental health perspe… (2007) | [10.1289/ehp.9467](https://doi.org/10.1289/ehp.9467) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Zhang_2017_H2AX](drugs/toxin_acrolein/pd_Zhang_2017_H2AX.md) | γH2AX ← acrolein · direct sigmoid Emax (Hill) effect | — | Zhang S et al., Assessment of genotoxicity of four vola…, Environmental toxicology an… (2017) | [10.1016/j.etap.2017.07.005](https://doi.org/10.1016/j.etap.2017.07.005) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2B6** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | formation | [Harahap_2021](drugs/toxin_acrolein/pgx_Harahap_2021_CYP2B6_Q100.md) | Harahap Y et al., The correlation between the level of 3-…, Heliyon (2021) | [10.1016/j.heliyon.2021.e08126](https://doi.org/10.1016/j.heliyon.2021.e08126) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=acrolein).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2B6` formation | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 04:36 | 29:20 | 0/0/0 | 1/2/0 | 0/0/1 | 628,374/58,641 | einfracz / qwen3.8-27b | 32 | 6/26 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 174 matched, 140 returned
- **screened:** 16  ·  **relevant:** 4
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Al-Rawithi_1998.pdf` | Al-Rawithi S et al., Urinary excretion and pharmacokinetics…, Bone marrow transplantation (1998) | popPK | 10 | [10.1038/sj.bmt.1701355](https://doi.org/10.1038/sj.bmt.1701355) | [9733272](https://pubmed.ncbi.nlm.nih.gov/9733272) | The paper reports quantitative pharmacokinetic parameters (elimination rate constants, clearance, volume of distribution) for the metabolite acrolein in humans. |
| `Corley_2015.pdf` | Corley RA et al., Comparative Risks of Aldehyde Constitue…, Toxicological sciences : an… (2015) | popPK | 9 | [10.1093/toxsci/kfv071](https://doi.org/10.1093/toxsci/kfv071) | [25858911](https://pubmed.ncbi.nlm.nih.gov/25858911) | The paper describes a PBPK model for acrolein kinetics but the provided evidence contains only qualitative descriptions of results and no specific numeric kinetic parameters. |
| `Thakore_1994.pdf` | Thakore KN et al., Rapid plasma clearance of albumin-acrol…, Toxicology letters (1994) | popPK | 9 | [10.1016/0378-4274(94)90195-3](https://doi.org/10.1016/0378-4274(94)90195-3) | [8140586](https://pubmed.ncbi.nlm.nih.gov/8140586) | The study reports the clearance rate of albumin-acrolein adducts (a biomarker for acrolein exposure) in rats with specific percentage retention values at 11 and 33 hours provided in the text. |
| `Cichocki_2014.pdf` | Cichocki JA et al., Tissue sensitivity of the rat upper and…, Toxicological sciences : an… (2014) | popPK | 8 | [10.1093/toxsci/kfu165](https://doi.org/10.1093/toxsci/kfu165) | [25145656](https://pubmed.ncbi.nlm.nih.gov/25145656) | The paper describes a PBPK model for acrolein in rats and reports quantitative deposition rates (μg/min-cm²), which are relevant toxicokinetic parameters, though specific rate constants or partition coefficients are not explicitly listed in the text. |
| `Corley_2012.pdf` | Corley RA et al., Comparative computational modeling of a…, Toxicological sciences : an… (2012) | popPK | 8 | [10.1093/toxsci/kfs168](https://doi.org/10.1093/toxsci/kfs168) | [22584687](https://pubmed.ncbi.nlm.nih.gov/22584687) | The paper reports a computational PBPK model of acrolein dosimetry, but the abstract lacks explicit numeric kinetic parameter values, which are likely in the results or supplementary data. |
| `Haghnegahdar_2018.pdf` | Haghnegahdar A et al., Computational Analysis of Deposition an…, Aerosol science and technol… (2018) | popPK | 8 | [10.1080/02786826.2018.1447644](https://doi.org/10.1080/02786826.2018.1447644) | [30381781](https://pubmed.ncbi.nlm.nih.gov/30381781) | The paper describes a PBTK model for acrolein in humans, but the provided evidence contains only a summary of the model's capability and qualitative findings regarding plasma concentrations, without listing the specific quantitative kinetic parameters (e.g., rate constants, partition coefficients) or numeric results. |
| `Ren_1999.pdf` | Ren S et al., Inhibition of human aldehyde dehydrogen…, Drug metabolism and disposi… (1999) | popPK | 8 |  | [9884322](https://pubmed.ncbi.nlm.nih.gov/9884322) | Reports a quantitative enzyme inhibition constant (Ki) for acrolein in human systems, which serves as a metabolic kinetic parameter, although no direct PK rate constants or half-lives for acrolein itself are provided. |
| `Thredgold_2020.pdf` | Thredgold L et al., Understanding skin absorption of common…, Journal of exposure science… (2020) | popPK | 8 | [10.1038/s41370-019-0127-4](https://doi.org/10.1038/s41370-019-0127-4) | [30770841](https://pubmed.ncbi.nlm.nih.gov/30770841) | The paper reports quantitative skin penetration data for acrolein (0.480 ± 0.417 µg/cm²) from an in vitro study. |
| `Lin_2014.pdf` | Lin YH et al., Application of chemical vapor generatio…, Environmental science. Proc… (2014) | pd | 5 | [10.1039/c4em00465e](https://doi.org/10.1039/c4em00465e) | [25359428](https://www.ncbi.nlm.nih.gov/pubmed/25359428) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 04:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abraham_2011 | irrelevant | 0 | 0 | The paper is a qualitative review of toxicology and risk assessment that mentions exposure estimates but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for acrolein. |
| popPK | Aggarwal_2024 | irrelevant | 0 | 0 | The paper focuses on γ-OHPdG as a biomarker for hepatocellular carcinoma prognosis and does not report any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein itself. |
| popPK | Ahluwalia_1994 | irrelevant | 0 | 0 | The paper studies cyclophosphamide-induced inflammation where acrolein is used only as an in vitro irritant/comparator to test receptor involvement, not to characterize the toxicokinetics of acrolein itself. |
| PGx | Albrecht_2017 | not_relevant | 0 | 0 | The study investigates carnosine's therapeutic effects in diabetes models and its in vitro interaction with acrolein, but does not report pharmacogenomic differences in the PK or PD of acrolein. |
| popPK | Alexander_2012 | irrelevant | 0 | 0 | The paper reports mechanistic effects of acrolein on CFTR channel function (chloride transport currents) in vitro, but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, partition coefficients, or rate constants for acrolein disposition. |
| popPK | Alwis_2015 | irrelevant | 0 | 0 | The paper is a population biomonitoring study reporting only the concentration of acrolein metabolites in urine, with no kinetic parameters (half-life, clearance, partition coefficients, etc.) reported. |
| popPK | Arman_2020 | irrelevant | 0 | 0 | The paper reports cardiotoxicity endpoints and lethal concentrations (LC50) in zebrafish but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Ballantyne_1989 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50) and pathological outcomes (lung injury) but does not provide quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients). |
| PGx | Bauman_2022 | not_relevant | 3 | 10 | The paper reports that the effect of the intervention (broccoli extract) on acrolein detoxification was "independent of GST genotype," meaning no gene-specific difference was observed. |
| popPK | Blessinger_2020 | irrelevant | 0 | 0 | The paper focuses on deriving probabilistic inhalation reference values and dose-response metrics (POD, IRV) for risk assessment, not on reporting quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| PGx | Braybrooke_2005 | not_relevant | 0 | 0 | The paper reports a clinical Phase I trial of gene therapy for prodrug activation but does not analyze the effect of specific patient germline genotypes on the pharmacokinetics or pharmacodynamics of acrolein. |
| popPK | Cao_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between exposure biomarkers and intelligence scores, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Chen_2013 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for diniconazole in quail, not for acrolein. |
| popPK | Chen_2016 | irrelevant | 1 | 0 | The paper is a mechanistic study on alcoholic liver disease that measures acrolein-protein adducts and injury biomarkers but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The paper is a health risk assessment comparing exposure levels of acrolein in e-cigarettes and cigarettes to regulatory guideline levels, and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Chen_2025 | not_relevant | 0 | 0 | The paper reviews chalcones as inhibitors of ABC transporters to overcome multidrug resistance and does not report pharmacogenomic effects on the PK or PD of acrolein. |
| popPK | Cichocki_2014 | relevant | 8 | 2 | The paper describes a PBPK model for acrolein in rats and reports quantitative deposition rates (μg/min-cm²), which are relevant toxicokinetic parameters, though specific rate constants or partition coefficients are not explicitly listed in the text. |
| popPK | Claeson_2016 | irrelevant | 0 | 0 | The paper reports sensory irritation outcomes and time-to-detection in humans but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for acrolein. |
| popPK | Corley_2012 | relevant | 8 | 4 | The paper reports a computational PBPK model of acrolein dosimetry, but the abstract lacks explicit numeric kinetic parameter values, which are likely in the results or supplementary data. |
| popPK | Corley_2015 | relevant | 9 | 0 | The paper describes a PBPK model for acrolein kinetics but the provided evidence contains only qualitative descriptions of results and no specific numeric kinetic parameters. |
| popPK | Cruz_2019 | irrelevant | 0 | 0 | The paper investigates acrolein-mediated modification of apolipoprotein E3 and its cellular uptake by receptors, not the toxicokinetic disposition (absorption, distribution, metabolism, or excretion) of acrolein itself. |
| popPK | Cunningham_2011 | irrelevant | 0 | 0 | The paper is a risk assessment study using the Margin of Exposure (MOE) approach and contains no quantitative toxicokinetic parameters (such as half-lives, rate constants, or clearance) for acrolein. |
| popPK | Donenko_1991 | irrelevant | 0 | 0 | The paper studies the interaction between finoptin and cyclophosphamide; acrolein is mentioned only as a metabolic product of cyclophosphamide, not as the subject substance with its own kinetic parameters. |
| popPK | Doupnik_1990 | irrelevant | 1 | 0 | The study reports acute cellular viability and eicosanoid release kinetics in vitro, but lacks specific toxicokinetic parameters (half-life, clearance, partition coefficients) for acrolein itself. |
| popPK | Eder_1993 | irrelevant | 0 | 0 | The paper focuses on the characterization of DNA adducts and development of analytical biomonitoring methods, reporting no quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for acrolein. |
| PGx | Egner_2014 | not_relevant | 3 | 5 | The paper reports a genotype effect on the excretion of a xenobiotic (acrolein), but does not link this PK change to a pharmacodynamic effect on acrolein itself. |
| PGx | Egorin_1998 | not_relevant | 0 | 0 | The paper studies the metabolism of 17AAG and notes acrolein production as a byproduct, but it does not report a pharmacogenomic effect on the PK or PD parameters of acrolein itself. |
| PGx | Ekena_2018 | not_relevant | 5 | 5 | The study reports an association between GST genotypes and toxicity risk, but does not quantify the effect on pharmacokinetic parameters (e.g., acrolein clearance/AUC) of acrolein. |
| popPK | Endo_2009 | irrelevant | 0 | 0 | The paper describes the enzymatic activity (reduction) of a specific reductase towards acrolein and other aldehydes, but does not report quantitative pharmacokinetic parameters (such as half-life, clearance, or partition coefficients) for acrolein in a biological system. |
| popPK | Feng_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting associations between urinary acrolein metabolite concentrations and health outcomes, containing no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Feng_2024 | irrelevant | 0 | 0 | The paper is a population-based epidemiological study associating urinary VOC metabolites with mortality risk, reporting no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for acrolein. |
| PGx | Fernández-Cruz_2016 | not_relevant | 0 | 0 | The paper studies reuterin, not acrolein, and does not report any gene-based (pharmacogenomic) effects on PK/PD. |
| popPK | Finkelstein_2001 | irrelevant | 0 | 0 | The paper investigates the cellular mechanisms of acrolein on neutrophil apoptosis and signal transduction in vitro, reporting no quantitative toxicokinetic parameters such as clearance, half-life, or partition coefficients. |
| popPK | Frigerio_2019 | irrelevant | 0 | 0 | The paper describes an analytical method for measuring acrolein metabolites in urine but reports no toxicokinetic parameters (e.g., half-life, clearance, rate constants) for acrolein. |
| popPK | Frigerio_2020 | irrelevant | 0 | 0 | The paper reports urinary concentrations of acrolein's metabolite (3-HPMA) as a biomarker of exposure but does not provide any quantitative toxicokinetic parameters such as rate constants, clearance, half-lives, or partition coefficients. |
| popPK | Frigerio_2020_2 | irrelevant | 1 | 0 | The paper measures urinary biomarkers of exposure (acrolein mercapturic acid) in humans but reports no quantitative toxicokinetic parameters (e.g., clearance, half-life) for acrolein. |
| popPK | Fujii_2009 | irrelevant | 0 | 0 | The paper measures acrolein as an endogenous oxidative stress biomarker in urine and tissue, not as a subject substance for toxicokinetic parameter extraction. |
| popPK | Furlanut_2003 | irrelevant | 0 | 0 | The paper is a review of ifosfamide pharmacology where acrolein is mentioned only as a toxic metabolite causing side effects, with no quantitative kinetic parameters reported for acrolein itself. |
| popPK | Green_1985 | irrelevant | 0 | 0 | The paper reports in vitro cytotoxicity and in vivo functional suppression of macrophages (immune effects) but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Grootveld_2021 | irrelevant | 0 | 0 | The paper is a review of dietary exposure and toxicity of lipid oxidation products, providing no quantitative toxicokinetic parameters (half-lives, clearance, partition coefficients) for acrolein. |
| popPK | Haghnegahdar_2018 | relevant | 8 | 0 | The paper describes a PBTK model for acrolein in humans, but the provided evidence contains only a summary of the model's capability and qualitative findings regarding plasma concentrations, without listing the specific quantitative kinetic parameters (e.g., rate constants, partition coefficients) or numeric results. |
| popPK | Hales_1992 | irrelevant | 0 | 0 | The study measures physiological responses (lung lymph flow, pressure) to acrolein exposure but does not report quantitative toxicokinetic parameters such as clearance, half-life, or partition coefficients. |
| popPK | Harahap_2021 | irrelevant | 0 | 0 | The paper is a systematic review focusing on cyclophosphamide bioanalysis and hematuria, where acrolein is mentioned only as a metabolite of cyclophosphamide, not as the subject substance with its own quantitative kinetic parameters. |
| popPK | He_1998 | irrelevant | 0 | 0 | The paper reports enzyme kinetic parameters (Vmax, Km) for glutathione S-transferase (GST) catalyzing the conjugation of glutathione with acrolein, which are enzymological parameters, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for the disposition of acrolein itself. |
| popPK | Hohorst_1986 | irrelevant | 0 | 0 | Acrolein is mentioned only as a split product of cyclophosphamide metabolism, and the paper reports no quantitative kinetic parameters for acrolein itself. |
| popPK | Honjo_1988 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cyclophosphamide (CPA) and its metabolite phosphoramide mustard, but does not provide quantitative kinetic parameters (e.g., half-life, clearance, rate constants) for acrolein itself; acrolein is mentioned only as a mechanistic cause of liver injury. |
| popPK | Jackson_2025 | irrelevant | 0 | 0 | The paper is a transcriptomic study comparing gene expression in in vitro cells and mice, and while it mentions a generic PBTK model for internal concentration estimates, it does not report specific quantitative kinetic parameters (half-life, clearance, partition coefficients) for acrolein in the provided evidence. |
| PGx | Jin_2025 | not_relevant | 1 | 2 | The study investigates the role of the TRPA1 channel (a receptor/target, not a pharmacokinetic or metabolic gene variant) in the toxicity of acrolein, focusing on respiratory, vascular, and systemic responses rather than PK/PD pharmacogenomics. |
| popPK | Johnson_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Jomova_2010 | irrelevant | 0 | 0 | This is a review on metals and oxidative stress in neurodegenerative diseases where acrolein is only mentioned as a general lipid peroxidation marker without any quantitative toxicokinetic parameters. |
| popPK | Keshava_2020 | irrelevant | 0 | 0 | This is a systematic evidence mapping (systematic review) paper that catalogs studies for risk assessment but does not report or extract any original quantitative toxicokinetic parameters for acrolein. |
| PGx | Kim_2014 | not_relevant | 1 | 0 | The paper discusses the mechanism of cardiovascular toxicity via NADPH oxidase and mentions acrolein as a constituent, but does not report pharmacokinetic or pharmacodynamic parameters of acrolein altered by a specific gene variant. |
| popPK | Klüver_2014 | irrelevant | 1 | 2 | The study focuses on the toxicology of allyl alcohol, reporting its internal concentrations and LC50 values in zebrafish, while acrolein is only mentioned as the toxic metabolite and as a separate control exposure for which no kinetic parameters (half-life, rate constants, etc.) are provided. |
| popPK | Kosharskyy_2015 | irrelevant | 0 | 0 | The paper studies 2-acetylcyclopentanone (2-ACP) as a cytoprotective agent in rat liver ischemia-reperfusion injury, mentioning acrolein only as a reactive electrophile that 2-ACP scavenges, rather than reporting kinetic parameters for acrolein itself. |
| popPK | Kremer_2023 | irrelevant | 2 | 0 | The paper focuses on furan and 2-methylfuran metabolites, treating acrolein only as a precursor to "acetyl acrolein" (AcA) which is a metabolite of 2-methylfuran, not the subject substance itself, and no specific kinetic parameters for acrolein are reported. |
| popPK | Kurowski_1993 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ifosfamide and its metabolite chloroacetaldehyde (CAA), but acrolein is mentioned only as an unstable intermediate used for detection via condensation with m-aminophenol, with no kinetic data reported for acrolein itself. |
| popPK | Lin_2014 | irrelevant | 0 | 0 | no_text gate: only 139 chars of text extracted (&lt; 400) |
| popPK | Lipnick_1987 | irrelevant | 0 | 0 | The paper is a QSAR study on the acute toxicity of industrial chemicals to goldfish, using acrolein only as a mechanistic explanation for the excess toxicity of a precursor, with no kinetic parameters for acrolein itself. |
| popPK | LoPachin_2008 | irrelevant | 0 | 0 | The paper is a mechanistic review/commentary on protein adduct formation and does not report quantitative toxicokinetic parameters for acrolein. |
| popPK | Louis_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Maiyo_2023 | irrelevant | 0 | 0 | The paper is a review on tobacco chemistry and etiology that mentions acrolein as a ciliotoxic agent but does not provide any quantitative toxicokinetic parameters or numerical values for acrolein. |
| popPK | Mao_2022 | irrelevant | 1 | 0 | The paper focuses on the mechanism of H2S scavenging acrolein and reports qualitative findings (mortality, organ injury) without specific quantitative toxicokinetic parameters like half-life, clearance, or rate constants. |
| popPK | Marthan_1996 | irrelevant | 0 | 0 | The paper describes a mechanistic ex vivo study on dose-response and cellular contractility in human smooth muscle, not toxicokinetic parameters (half-life, clearance, etc.). |
| PGx | Matsunaga_2023 | not_relevant | 0 | 0 | The paper reports on the pharmacodynamic effects of AKR1C3 on acrolein sensitivity in cancer cells, but it does not report a pharmacogenomic effect (gene variant/genotype) on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Mohrmann_1995 | irrelevant | 0 | 0 | The paper investigates the cytotoxic mechanism (Na/H exchanger inhibition) of acrolein in cell cultures, reporting IC50 values which are toxicity endpoints, not pharmacokinetic parameters like clearance, half-life, or partition coefficients. |
| popPK | Nalini_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting hazard ratios for acrolein metabolites and mortality, containing no quantitative toxicokinetic parameters such as rate constants or half-lives. |
| popPK | Nau_1982 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of cyclophosphamide, with acrolein mentioned only as a metabolic byproduct, not as the subject substance for kinetic parameter extraction. |
| popPK | Nicoara_2026 | irrelevant | 0 | 0 | The paper is a mechanistic review discussing the role of acrolein in neurodegeneration but does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Ou_2020 | irrelevant | 0 | 0 | The paper is a review of chemical interactions (Michael addition) and lacks quantitative toxicokinetic parameters for acrolein. |
| popPK | Plotegher_2016 | irrelevant | 0 | 0 | The paper is a mechanistic study on protein modification and aggregation by acrolein, containing no toxicokinetic parameters. |
| popPK | Pourmirza_2007 | irrelevant | 0 | 0 | The paper reports dose-response (LD50) and mortality data for acrolein in insect eggs, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Qian_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the association between VOC metabolite concentrations and child neurodevelopment, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Quinn_1990 | irrelevant | 0 | 0 | The study focuses on the pathophysiology of smoke inhalation injury (hemodynamics and leukotrienes) in sheep and does not report any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for acrolein. |
| popPK | Race_2026 | irrelevant | 0 | 0 | The paper is a qualitative review of toxicity mechanisms and therapeutic strategies for acrolein in CNS disorders and does not report any quantitative toxicokinetic parameters. |
| popPK | Raju_2017 | irrelevant | 0 | 0 | The paper studies the functional effects of cigarette smoke and acrolein on CFTR ion channels in epithelial cells, reporting no toxicokinetic parameters (absorption, distribution, metabolism, or elimination) for acrolein. |
| popPK | Roemer_2012 | irrelevant | 0 | 0 | The paper is a review of sugars as cigarette ingredients; acrolein is mentioned only as a smoke constituent whose yield changes with sugar content, with no toxicokinetic parameters reported for acrolein itself. |
| popPK | Roth_1989 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of MESNA (2-mercaptoethanesulfonate), and acrolein is mentioned only as a toxic metabolite of oxazaphosphorines, with no kinetic parameters reported for acrolein itself. |
| popPK | Roux_1996 | irrelevant | 0 | 0 | The study focuses on the dose-response relationship and mechanisms of ozone (O3) exposure, mentioning acrolein only as a previously studied comparator substance. |
| popPK | Roux_2002 | irrelevant | 0 | 0 | The paper investigates ex vivo dose-response and mechanistic effects on airway reactivity in human bronchi, but reports no quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for acrolein. |
| popPK | Schober_2017 | irrelevant | 0 | 0 | The paper is an exposure assessment reporting urinary metabolite levels (3-HPMA) as biomarkers, but it does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for acrolein. |
| popPK | Schophuizen_2013 | irrelevant | 1 | 8 | The paper reports in vitro transporter inhibition constants (Ki) for acrolein rather than the toxicokinetic disposition parameters (half-life, clearance, partition coefficients) requested for screening. |
| popPK | Schroeter_2008 | irrelevant | 4 | 0 | The paper reports kinetic parameters (metabolic pathway rates) for acrolein but does not provide the specific numeric values in the evidence text, describing them only as estimated by fitting and adjusted via CFD models. |
| popPK | Schultz_1999 | irrelevant | 0 | 0 | The paper reports quantitative structure-activity relationship (QSAR) parameters for toxicity (IC50/log Kow) but contains no toxicokinetic parameters such as half-life, clearance, or partition coefficients for acrolein. |
| PGx | Schwartz_2001 | not_relevant | 0 | 0 | The paper discusses apoptosis mechanisms induced by cyclophosphamide and its metabolites, but does not report a genetic variant affecting the pharmacokinetics or pharmacodynamics of acrolein. |
| popPK | Sherwood_1986 | irrelevant | 0 | 0 | The paper reports immunological and functional outcomes (macrophage activity) following acrolein exposure but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Silva_2018 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting aldehyde adducts in serum and explicitly states that acrolein analysis is not robust due to reactivity, reporting no quantitative toxicokinetic parameters (such as half-life or rate constants) for acrolein. |
| popPK | Smith_1990 | irrelevant | 0 | 0 | The paper reports cytotoxicity (LD50) and morphological effects of acrolein on neurons, which are toxicodynamic endpoints, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Spaas_2023 | irrelevant | 0 | 0 | The paper investigates the role of carnosine in multiple sclerosis and mentions acrolein only as a reactive carbonyl species that is chemically quenched by carnosine, without reporting any quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for acrolein itself. |
| popPK | Speen_2022 | irrelevant | 0 | 0 | The paper is an in vitro exposure and gene expression study focusing on cytotoxicity and benchmark doses, containing no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for acrolein. |
| PGx | Steinbrecht_2019 | not_relevant | 2 | 8 | The paper reports on the cytotoxicity of cyclophosphamide and its metabolites, including acrolein, but acrolein is a metabolite, not the primary drug under pharmacogenomic assessment. |
| PGx | Storme_2009 | not_relevant | 0 | 0 | The paper investigates the metabolism of ifosfamide analogs in vitro but does not report any association between human genetic variants (pharmacogenomics) and the pharmacokinetics or pharmacodynamics of acrolein. |
| popPK | Sun_2025 | irrelevant | 1 | 1 | The paper reports qualitative and semi-quantitative (relative DAB intensity) measures of acrolein accumulation in mouse spinal cord tissue as a pathological marker, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants, or partition coefficients) for the substance. |
| popPK | Sun_2026 | irrelevant | 1 | 0 | The paper reports immunohistochemical staining intensity and behavioral scores for acrolein adducts/toxicity in a spinal cord injury model, but provides no quantitative toxicokinetic parameters (such as clearance, half-life, or rate constants) for acrolein disposition. |
| PGx | Sun_2026 | not_relevant | 1 | 5 | The paper investigates the impact of the ALDH2 genotype on acrolein accumulation and toxicity in a disease model (spinal cord injury), rather than characterizing the pharmacokinetic or pharmacodynamic parameters of acrolein itself as a therapeutic drug. |
| popPK | Taki_2007 | irrelevant | 0 | 0 | Acrolein is mentioned only as a marker of oxidative stress in urine, not as the subject of toxicokinetic analysis, and no kinetic parameters for it are reported. |
| popPK | Talbot_1998 | irrelevant | 0 | 0 | The paper reports dose-response effects on ciliary beat frequency (toxicodynamics) but contains no toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for acrolein. |
| popPK | Tomioka_2026 | irrelevant | 0 | 0 | The paper studies the behavioral effects of allyl alcohol (and its metabolite acrolein) on C. elegans locomotion, reporting no quantitative toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.) for acrolein. |
| PGx | Tomitori_2012 | not_relevant | 2 | 10 | The paper examines the role of gene expression changes (GCLC, GSHS) in cell lines on toxicity, but it does not report a specific genetic variant/phenotype (SNP/PGx trait) influencing a pharmacokinetic or pharmacodynamic parameter of acrolein. |
| PGx | Uppugunduri_2017 | not_relevant | 0 | 0 | The study associates genotypes with the clinical occurrence of hemorrhagic cystitis (a toxicity outcome) and measures the PK of sulfolane (busulfan metabolite), but does not report a genotype-dependent change in the PK or PD parameters of acrolein itself. |
| popPK | Vera_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dantrolene, with acrolein serving only as a secondary treatment to induce cognitive deficits for behavioral testing. |
| popPK | Vera_2024 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of dantrolene, with acrolein used only as a co-exposure to potentiate cognitive dysfunction rather than as the subject of kinetic analysis. |
| popPK | Vogel_1993 | irrelevant | 0 | 0 | The paper is a genotoxicity study in Drosophila measuring mitotic recombination and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Wagner_1981 | irrelevant | 0 | 0 | The paper measures pharmacokinetics of cyclophosphamide and ifosfamide, using acrolein only as an intermediate in the analytical method, not as the subject substance for kinetic characterization. |
| popPK | Waits_2022 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study measuring urinary metabolite concentrations and associations with ADHD, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for acrolein. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting exposure-health associations (dose-response for pulmonary function) but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein. |
| popPK | Warholm_1984 | irrelevant | 2 | 0 | The paper reports acute toxicological effects (LDH levels, LD50, histopathology) and tolerance mechanisms in mice, but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for acrolein itself. |
| popPK | Woodruff_2007 | irrelevant | 0 | 0 | The paper is a noncancer risk assessment and dose-response modeling study of lung function endpoints, reporting no quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for acrolein. |
| popPK | Wright_1995 | irrelevant | 0 | 0 | The paper focuses on the analysis of cyclophosphamide metabolites; acrolein is only mentioned as a co-additive in a blood stability experiment, with no quantitative kinetic parameters reported for it. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper focuses on the therapeutic mechanism of acrolein-induced carbonyl stress in cancer cells and reports no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for acrolein itself. |
| popPK | Yamada_2013 | irrelevant | 0 | 0 | The paper focuses on the toxicity classification of allyl esters and their metabolite allyl alcohol, with acrolein mentioned only as a mechanistic intermediate for hepatotoxicity, without reporting quantitative kinetic parameters for acrolein itself. |
| PGx | Yan_2026 | not_relevant | 0 | 0 | The paper is a review discussing aldehyde metabolism and ALDH2 activity in the context of cardiovascular injury, not a study reporting pharmacogenomic effects on the PK or PD parameters of acrolein as a therapeutic agent. |
| popPK | Yang_2004 | irrelevant | 0 | 0 | The paper reports on the mechanistic inactivation of thioredoxin and its reductase by acrolein in cell culture, but provides no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Ye_2026 | irrelevant | 0 | 0 | The paper is a data mining and epidemiological study where acrolein is used solely as a compound for network pharmacology analysis and molecular docking, with no measurement of toxicokinetic parameters. |
| popPK | Zamlauski-Tucker_1994 | irrelevant | 0 | 0 | The study investigates the nephrotoxic effects of acrolein but reports no quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for acrolein. |
| popPK | Zarkovic_2006 | irrelevant | 0 | 0 | The paper is an immunohistochemical study of acrolein-protein adducts in colon tissue, reporting qualitative distribution patterns but no quantitative toxicokinetic parameters such as half-life, rate constants, or partition coefficients. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The paper reports genotoxicity endpoints (gammaH2AX induction) and dose-response relationships, but does not provide any quantitative toxicokinetic parameters (such as clearance, half-life, or partition coefficients) for acrolein. |
| popPK | Zhang_2019 | irrelevant | 2 | 2 | The paper focuses on the toxicokinetics of MeIQx and its metabolite, with acrolein appearing only as a reagent/co-reactant in the metabolic mechanism rather than as the subject substance for kinetic parameter extraction. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a review focusing on environmental detection techniques and sources, reporting no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for acrolein. |
| PGx | Zhao_2015 | not_relevant | 0 | 0 | The paper discusses the association of an ALDH2 variant with disease risks but does not report quantitative changes in the pharmacokinetic or pharmacodynamic parameters of acrolein. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The study reports exhaled acrolein concentrations as a biomarker of lipid peroxidation but provides no quantitative toxicokinetic parameters (e.g., clearance, half-life, or partition coefficients) for the disposition of acrolein in the body. |
| popPK | al-Rawithi_1993 | irrelevant | 1 | 0 | The paper describes a method for measuring acrolein concentration in urine but does not report any actual kinetic parameters (half-life, clearance, rate constants) or quantitative toxicokinetic data. |
| popPK | el-Yazigi_1997 | irrelevant | 0 | 0 | The paper describes the establishment of an analytical service for various anticancer drugs; acrolein is mentioned only as an analyte for which an HPLC method was developed, with no kinetic parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bacrolein%5D&amp;body=Drug%3A%20acrolein%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_acrolein%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
