<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B05B&quot;,&quot;href&quot;:&quot;atc/B05B.md&quot;},{&quot;label&quot;:&quot;protein hydrolysates&quot;}]"></div>

# protein hydrolysates

- **generic name:** protein hydrolysates
- **ATC codes:** `B05BA04`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Protein hydrolysates are breakdown products of proteins used as solutions for parenteral nutrition.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q76603507](https://www.wikidata.org/wiki/Q76603507) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Bakwo_2024_ABTS](drugs/drug_protein_hydrolysates/pd_Bakwo_2024_ABTS.md) | ABTS radical scavenging activity ← Pepsin hydrolysate, Trypsin hydrolysate, Alcalase hydrolysate, Thermolysin hydrolysate · direct Emax (saturable) effect | — | Bakwo Bassogog CB et al., Protein hydrolysates of Moringa oleifer…, Heliyon (2024) | [10.1016/j.heliyon.2024.e28368](https://doi.org/10.1016/j.heliyon.2024.e28368) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Bakwo_2024_DPPH](drugs/drug_protein_hydrolysates/pd_Bakwo_2024_DPPH.md) | DPPH radical scavenging activity ← Pepsin hydrolysate, Trypsin hydrolysate, Alcalase hydrolysate, Thermolysin hydrolysate · direct Emax (saturable) effect | — | Bakwo Bassogog CB et al., Protein hydrolysates of Moringa oleifer…, Heliyon (2024) | [10.1016/j.heliyon.2024.e28368](https://doi.org/10.1016/j.heliyon.2024.e28368) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 18:39 | 1:42 | 0/0/0 | 2/0/0 | 0/0/0 | 314,934/3,233 | einfracz / qwen3.8-27b | 21 | 3/28 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 311 matched, 62 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Alashi_2014.pdf` | Alashi AM et al., Antioxidant properties of Australian ca…, Food chemistry (2014) | pd | 4 | [10.1016/j.foodchem.2013.09.081](https://doi.org/10.1016/j.foodchem.2013.09.081) | [24176374](https://www.ncbi.nlm.nih.gov/pubmed/24176374) | metadata signals extractable PD data (EC50) |
| `Chandrasekaran_2022.pdf` | Chandrasekaran S et al., Optimization, identification, and compa…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2021.131717](https://doi.org/10.1016/j.foodchem.2021.131717) | [34920404](https://www.ncbi.nlm.nih.gov/pubmed/34920404) | metadata signals extractable PD data (IC50) |
| `Chen_2024.pdf` | Chen P et al., The antioxidant peptides from walnut pr…, Food & function (2024) | pd | 4 | [10.1039/d4fo00091a](https://doi.org/10.1039/d4fo00091a) | [38605685](https://www.ncbi.nlm.nih.gov/pubmed/38605685) | metadata signals extractable PD data (EC50) |
| `Dong_2024.pdf` | Dong SY et al., Structure, physicochemical properties,…, Journal of the science of f… (2024) | pd | 4 | [10.1002/jsfa.13218](https://doi.org/10.1002/jsfa.13218) | [38082555](https://www.ncbi.nlm.nih.gov/pubmed/38082555) | metadata signals extractable PD data (IC50) |
| `Gonzalez-de_2024.pdf` | Gonzalez-de la Rosa T et al., Production, characterisation, and biolo…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2024.139400](https://doi.org/10.1016/j.foodchem.2024.139400) | [38640536](https://www.ncbi.nlm.nih.gov/pubmed/38640536) | metadata signals extractable PD data (EC50) |
| `Gui_2022.pdf` | Gui M et al., Bioactive peptides identified from enzy…, Journal of the science of f… (2022) | pd | 4 | [10.1002/jsfa.11532](https://doi.org/10.1002/jsfa.11532) | [34523722](https://www.ncbi.nlm.nih.gov/pubmed/34523722) | metadata signals extractable PD data (IC50) |
| `Kimatu_2017.pdf` | Kimatu BM et al., Antioxidant potential of edible mushroo…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2017.03.030](https://doi.org/10.1016/j.foodchem.2017.03.030) | [28407953](https://www.ncbi.nlm.nih.gov/pubmed/28407953) | metadata signals extractable PD data (EC50) |
| `Knuf_2025.pdf` | Knuf F et al., Peptidomics profiling and biological ac…, Food chemistry (2025) | pd | 4 | [10.1016/j.foodchem.2024.141032](https://doi.org/10.1016/j.foodchem.2024.141032) | [39236395](https://www.ncbi.nlm.nih.gov/pubmed/39236395) | metadata signals extractable PD data (IC50) |
| `Liu_2022.pdf` | Liu FF et al., Physicochemical, functional and antioxi…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2022.133397](https://doi.org/10.1016/j.foodchem.2022.133397) | [35679704](https://www.ncbi.nlm.nih.gov/pubmed/35679704) | metadata signals extractable PD data (IC50) |
| `Rios-Herrera_2021.pdf` | Rios-Herrera GD et al., Production of Protein Hydrolysates Usin…, Applied biochemistry and bi… (2021) | pd | 4 | [10.1007/s12010-021-03603-y](https://doi.org/10.1007/s12010-021-03603-y) | [34101114](https://www.ncbi.nlm.nih.gov/pubmed/34101114) | metadata signals extractable PD data (EC50) |
| `Rudolph_2017.pdf` | Rudolph S et al., Identification and quantification of AC…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2016.12.039](https://doi.org/10.1016/j.foodchem.2016.12.039) | [28159254](https://www.ncbi.nlm.nih.gov/pubmed/28159254) | metadata signals extractable PD data (IC50) |
| `Wang_2021.pdf` | Wang L et al., Preparation and identification of antio…, Food chemistry (2021) | pd | 4 | [10.1016/j.foodchem.2021.129399](https://doi.org/10.1016/j.foodchem.2021.129399) | [33662918](https://www.ncbi.nlm.nih.gov/pubmed/33662918) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-10-07 18:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alashi_2014 | irrelevant | 0 | 0 | no_text gate: only 69 chars of text extracted (&lt; 400) |
| PD | Alashi_2014 | not_relevant | 0 | 0 | The paper focuses on the antioxidant properties of protein hydrolysates, which is a physicochemical or in vitro biochemical assay, not a pharmacodynamic (exposure-response) relationship in a biological system with numeric PD parameters like Emax or EC50. |
| popPK | Ashfaq_2026 | irrelevant | 0 | 0 | The study focuses on in-vitro enzymatic inhibition (IC50) and molecular docking of protein hydrolysates, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Bakwo_2024 | irrelevant | 0 | 0 | The study investigates in-vitro antioxidant and glucose uptake properties of protein hydrolysates, not pharmacokinetic disposition parameters. |
| popPK | Cabuhat_2026 | irrelevant | 0 | 0 | The paper is a scientometric review of mushroom bioactivity and does not report pharmacokinetic parameters for protein_hydrolysates. |
| PD | Cabuhat_2026 | not_relevant | 0 | 0 | The paper is a scientometric analysis of publication trends and does not report any pharmacodynamic or exposure-response data. |
| popPK | Chandrasekaran_2022 | irrelevant | 0 | 0 | no_text gate: only 204 chars of text extracted (&lt; 400) |
| PD | Chandrasekaran_2022 | not_relevant | 0 | 0 | The paper focuses on peptide identification and correlation with diabetes markers, not on pharmacokinetic/pharmacodynamic modeling or dose-response relationships. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant and enzyme inhibition activities (IC50, ORAC) for rice protein hydrolysates, not pharmacokinetic disposition parameters. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant and structural properties of protein hydrolysates, containing no pharmacokinetic data. |
| PD | Chen_2022 | not_relevant | 3 | 2 | The paper reports in vitro antioxidant activity (IC50) and uses response surface methodology to optimize hydrolysis conditions, but it does not report a pharmacokinetic/pharmacodynamic (PK/PD) model or an exposure-response relationship for a drug in a biological system. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| PD | Chen_2024 | not_relevant | 0 | 0 | The paper focuses on the identification of antioxidant peptides and their in vitro protective activity against alcoholic injury, not on pharmacokinetic or pharmacodynamic modeling of a drug in vivo. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the antiglycation and antioxidant mechanisms of peptides, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Chi_2015 | irrelevant | 0 | 0 | The study reports in vitro antioxidant properties (radical scavenging, EC50) of protein hydrolysates, not pharmacokinetic parameters such as clearance or volume. |
| popPK | Cho_2014 | irrelevant | 0 | 0 | The study investigates the antioxidant and functional properties of egg-white protein hydrolysates in vitro, not pharmacokinetic parameters. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacological mechanisms of functional seafoods and does not report any quantitative pharmacokinetic parameters for protein hydrolysates. |
| PD | Davran_2026 | not_relevant | 1 | 0 | The paper is a general review of pharmacological mechanisms and health applications of marine bioactive compounds, lacking specific PK/PD modeling or numeric exposure-response parameters for protein hydrolysates. |
| popPK | Deglaire_2009 | irrelevant | 1 | 0 | The study reports compartmental modeling parameters for 15N-labeled casein nitrogen rather than standard PK parameters (CL, V, ka) for the protein hydrolysate itself. |
| popPK | Dong_2024 | irrelevant | 0 | 0 | no_text gate: only 110 chars of text extracted (&lt; 400) |
| PD | Dong_2024 | not_relevant | 0 | 0 | The paper focuses on the structural and physicochemical characterization of protein hydrolysates and their biological activities (e.g., antioxidant, ACE-inhibitory) without reporting any pharmacokinetic data, exposure-response relationships, or numeric PD parameters (such as EC50 or Emax) derived from a PK/PD model. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper concerns toxicological health-based guidance values for copper, not the pharmacokinetics of protein_hydrolysates. |
| PD | EFSA_2023 | not_relevant | 1 | 0 | The paper is a toxicological risk assessment establishing an Acceptable Daily Intake (ADI) based on chronic exposure and retention data, not a pharmacodynamic study reporting numeric concentration-effect parameters (e.g., Emax, EC50) for a drug. |
| popPK | Farrell_1993 | irrelevant | 0 | 0 | The paper studies the toxicity of mercury(II) in growth media containing protein hydrolysates, not the pharmacokinetics of protein hydrolysates as a drug. |
| popPK | Farup_2016 | relevant | 4 | 7 | The study reports absorption kinetics (plasma appearance rate constants and AUC) for protein hydrolysates in humans, but these are surrogate markers for amino acid absorption rather than standard PK parameters (CL, Vd) for the protein molecule itself. |
| popPK | Fisayo_2021 | irrelevant | 0 | 0 | The paper investigates the in-vitro enzyme inhibitory activity and peptide identification of amaranth protein hydrolysates, not their pharmacokinetic disposition parameters. |
| PGx | Gaudel_2013 | not_relevant | 0 | 0 | The study investigates the physiological effects of a dietary supplement (whey protein hydrolysate) in animal models with a specific disease genotype (ob/ob), not a pharmacogenomic effect on the PK/PD of the supplement itself caused by a human gene variant. |
| popPK | Gonzalez-de_2024 | irrelevant | 0 | 0 | no_text gate: only 97 chars of text extracted (&lt; 400) |
| PD | Gonzalez-de_2024 | not_relevant | 0 | 0 | The paper focuses on the production and characterization of oligopeptides, not on pharmacokinetic or pharmacodynamic modeling of a drug. |
| popPK | Gonzalez-de_2026 | irrelevant | 0 | 0 | The study focuses on the production, peptidomics, and in vitro biological activity (antioxidant/anti-inflammatory) of olive leaf protein hydrolysates, containing no pharmacokinetic data (CL, V, etc.). |
| PD | Gonzalez-de_2026 | not_relevant | 3 | 2 | The paper reports a single EC50 value for antioxidant activity of the whole hydrolysate matrix, which is a standard bioassay potency metric rather than a pharmacokinetic/pharmacodynamic (PK/PD) exposure-response relationship or dose-effect curve for a drug in a biological system. |
| popPK | Gui_2022 | irrelevant | 0 | 0 | no_text gate: only 74 chars of text extracted (&lt; 400) |
| PD | Gui_2022 | not_relevant | 0 | 0 | The paper focuses on the identification and characterization of bioactive peptides from sturgeon skin hydrolysates, not on pharmacokinetic or pharmacodynamic modeling of a specific drug or compound. |
| popPK | Hsieh_2022 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on antiproliferative activity and cell cycle arrest, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Hu_2022 | irrelevant | 0 | 0 | The paper is a food science study on the preparation and antioxidant activity of peptides, containing no pharmacokinetic parameters or disposition data. |
| popPK | Jin_2024 | irrelevant | 0 | 0 | no_text gate: only 161 chars of text extracted (&lt; 400) |
| PD | Jin_2024 | not_relevant | 0 | 0 | The paper focuses on the isolation of a bacterium and the preparation of peptide fractions from chia seeds, with no pharmacokinetic or pharmacodynamic modeling or exposure-response analysis. |
| popPK | Johny_2022 | irrelevant | 0 | 0 | The study focuses on the production and in vitro antioxidant activity of egg white protein hydrolysates, not on pharmacokinetic parameters such as clearance or volume of distribution. |
| PD | Johny_2022 | not_relevant | 3 | 4 | The paper reports EC50 values for antioxidant assays (DPPH, ABTS, etc.) which are dose-response parameters for the hydrolysate as a compound, but it lacks a pharmacokinetic (PK) component or in vivo exposure data, making it a simple in vitro bioassay rather than a pharmacodynamic (PD) or exposure-response study in the context of drug metabolism. |
| popPK | Kang_2020 | irrelevant | 0 | 0 | The study investigates the in-vitro enzymatic and cellular bioactivity (anti-hyperglycemic effects) of green crab hydrolysates, not their pharmacokinetic disposition parameters. |
| popPK | Karaś_2014 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity (DPPH, ABTS, Fe2+ chelation) of protein hydrolysates, not pharmacokinetic parameters. |
| popPK | Kimatu_2017 | irrelevant | 0 | 0 | no_text gate: only 117 chars of text extracted (&lt; 400) |
| PD | Kimatu_2017 | not_relevant | 0 | 0 | The paper focuses on the antioxidant activity of mushroom protein hydrolysates in vitro, not on pharmacodynamic exposure-response relationships in a biological system. |
| popPK | Knuf_2025 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| PD | Knuf_2025 | not_relevant | 0 | 0 | The paper focuses on peptidomics profiling and qualitative biological activities of grape pomace protein hydrolysates, without reporting any quantitative exposure-response or dose-response pharmacodynamic models or numeric PD parameters. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper investigates the physicochemical, antioxidant, and emulsifying properties of soybean protein hydrolysates, not their pharmacokinetic disposition parameters. |
| PD | Li_2022 | not_relevant | 0 | 0 | The paper reports physicochemical properties (antioxidant IC50, solubility, emulsification) of food ingredients, not pharmacodynamic exposure-response relationships for a drug. |
| popPK | Lin_2017 | irrelevant | 0 | 0 | The study focuses on the antihypertensive efficacy and in vitro ACE/renin inhibition of protein hydrolysates, reporting blood pressure changes and IC50 values, but does not report pharmacokinetic parameters (CL, V, ka, t1/2) or a PK model. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | no_text gate: only 98 chars of text extracted (&lt; 400) |
| PD | Liu_2022 | not_relevant | 0 | 0 | The paper focuses on the physicochemical, functional, and antioxidant properties of mung bean protein hydrolysates, not on pharmacodynamic or exposure-response relationships in a biological system. |
| PGx | Mira_2000 | not_relevant | 0 | 0 | The paper reviews the diagnosis and dietary management of phenylketonuria (an enzyme deficiency disorder) and does not report pharmacogenomic effects on the PK/PD of protein hydrolysates. |
| popPK | Mäkinen_2022 | irrelevant | 0 | 0 | The study focuses on the production and in-vitro bioactivity (antioxidant, DPP4 inhibition, cytotoxicity) of protein hydrolysates, not on pharmacokinetic disposition parameters. |
| popPK | Nongonierma_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic evaluation of antioxidant and DPP-IV inhibitory properties, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for protein hydrolysates. |
| popPK | Noptana_2026 | irrelevant | 0 | 0 | The study investigates the chemical properties and antioxidant activity of rice bran protein hydrolysates in vitro, with no pharmacokinetic data (e.g., clearance, volume, half-life). |
| PD | Noptana_2026 | not_relevant | 3 | 2 | The paper reports in vitro antioxidant activity (EC50 values) for food-derived peptides, which is a physicochemical property assay rather than a pharmacodynamic exposure-response relationship in a biological system. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not study protein_hydrolysates or report PK parameters. |
| PD | Nureye_2025 | not_relevant | 1 | 0 | The paper is a review of medicinal plants for hypertension and does not report any specific pharmacodynamic or exposure-response analysis for protein hydrolysates. |
| popPK | Omidian_2023 | irrelevant | 0 | 0 | The paper discusses curcumin delivery systems, not protein_hydrolysates. |
| PD | Omidian_2023 | not_relevant | 0 | 0 | The text is a review of curcumin delivery systems and does not report any pharmacodynamic or exposure-response data for protein hydrolysates. |
| popPK | Ospina-Quiroga_2022 | irrelevant | 0 | 0 | The paper is a food science study evaluating the antioxidant properties and emulsion stability of protein hydrolysates, not a pharmacokinetic study, and contains no PK parameters. |
| PD | Ospina-Quiroga_2022 | not_relevant | 3 | 2 | The paper reports IC50 values for in vitro antioxidant assays (DPPH/chelation) but does not provide a dose-response curve, Emax, or a PK/PD model for the hydrolysates in the emulsion system. |
| popPK | Ozturk-Kerimoglu_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant activity of peptides from chicken feet hydrolysates and does not report any pharmacokinetic parameters. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on cosmetic applications of marine bioactives and does not report any pharmacokinetic parameters for protein hydrolysates. |
| PD | Papadopoulou_2025 | not_relevant | 1 | 0 | The paper is a comprehensive review of marine bioactives for cosmetics and does not report any specific pharmacodynamic modeling, exposure-response analysis, or numeric PD parameters for protein hydrolysates. |
| popPK | Peng_2024 | irrelevant | 0 | 0 | The paper is a food science study on the structural and functional properties of protein hydrolysates, not a pharmacokinetic study, and contains no PK parameters. |
| PD | Peng_2024 | not_relevant | 0 | 0 | The paper characterizes the physicochemical properties and antioxidant activity (IC50) of protein hydrolysates treated with ultrasound, but does not report a pharmacodynamic exposure-response or dose-response relationship for a drug in a biological system. |
| popPK | Poulin_2006 | irrelevant | 0 | 0 | The paper describes a separation technique for bioactive peptides from protein hydrolysates and reports separation recovery percentages, not pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Rios-Herrera_2021 | irrelevant | 0 | 0 | no_text gate: only 198 chars of text extracted (&lt; 400) |
| PD | Rios-Herrera_2021 | not_relevant | 0 | 0 | The paper focuses on the biochemical and antioxidant properties of protein hydrolysates based on enzymatic source and degree of hydrolysis, not on pharmacokinetic or pharmacodynamic exposure-response relationships in a biological system. |
| popPK | Rudolph_2017 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| PD | Rudolph_2017 | not_relevant | 0 | 0 | The paper focuses on the identification and quantification of ACE-inhibiting peptides in plant protein hydrolysates, not on pharmacodynamic modeling or exposure-response relationships in a biological system. |
| popPK | Sapatinha_2024 | irrelevant | 0 | 0 | The study investigates the production and biological activity (antioxidant, ACE inhibition) of fish protein hydrolysates in vitro, but does not report any pharmacokinetic parameters (CL, V, ka, t1/2). |
| popPK | Shi_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of functional properties and adipogenesis inhibitory activity, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study focuses on the preparation, purification, and in-vitro antioxidant activity of protein hydrolysates, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| PD | Wang_2021 | not_relevant | 0 | 0 | The paper focuses on the preparation and identification of antioxidant peptides, not on pharmacokinetic or pharmacodynamic modeling of drug exposure or dose-response relationships. |
| popPK | Wang_2021_2 | irrelevant | 0 | 0 | The study is an in vitro investigation of peptide bioactivities (antioxidant and ACE inhibitory) and stability, containing no pharmacokinetic or disposition parameters. |
| popPK | Wen_2020 | irrelevant | 0 | 0 | The study focuses on the purification and in-vitro antioxidant/cytoprotective effects of peptides, not on pharmacokinetic disposition parameters. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study is in vitro/in silico mechanistic (molecular docking and cellular assays) and does not report quantitative population pharmacokinetic parameters (CL, V, etc.). |
| PD | Xu_2025 | not_relevant | 2 | 1 | The paper reports qualitative in vitro inhibitory activities and molecular docking results for peptides but does not provide numeric concentration-effect curves, IC50 values, or formal PD model parameters. |
| popPK | Yang_2015 | irrelevant | 0 | 0 | The paper studies the chemical optimization and in vitro biological activity of fish protein hydrolysates, not pharmacokinetic parameters. |
| PD | Yang_2015 | not_relevant | 3 | 2 | The paper reports optimization of Maillard reaction conditions and qualitative/semi-quantitative anti-allergy effects (e.g., % release, EC50 for DPPH) but does not provide a pharmacodynamic exposure-response or dose-response model with numeric PD parameters (Emax, EC50 for the biological effect, slope) for the hydrolysate itself. |
| popPK | Zan_2023 | irrelevant | 0 | 0 | The paper is an in vitro biochemical and molecular docking study of protein hydrolysates' bioactivity (ADH activation) and contains no pharmacokinetic parameters (CL, V, t1/2) for the hydrolysates or their metabolites. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The paper focuses on the separation, characterization, and in-vitro bioactivity (ACE inhibition/antioxidant) of peptides from jellyfish hydrolysates, reporting no pharmacokinetic parameters. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity (EC50 values) of peptides, not pharmacokinetic parameters (CL, V, ka) for the drug protein_hydrolysates. |
| popPK | Zhao_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antioxidant activity of peptides, reporting EC50 values for radical scavenging rather than pharmacokinetic parameters (CL, V, etc.) for a drug. |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the purification and antioxidant activity of peptides, containing no pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprotein_hydrolysates%5D&amp;body=Drug%3A%20protein_hydrolysates%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_protein_hydrolysates%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
