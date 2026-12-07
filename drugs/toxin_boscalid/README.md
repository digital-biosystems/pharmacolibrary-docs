<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Boscalid&quot;}]"></div>

# Boscalid

- **generic name:** Boscalid
- **T3DB:** [T3D3800](http://www.t3db.ca/toxins/T3D3800) · **PubChem:** [CID 213013](https://pubchem.ncbi.nlm.nih.gov/compound/213013)
- **groups:** approved, withdrawn

## About

Boscalid is a fungicide developed by BASF and launched in 2003 for use on food crops. It works as a succinate dehydrogenase inhibitor to kill fungal target organisms. It is practically nontoxic to terrestrial animals and is moderately toxic to aquatic animals on an acute exposure basis. …

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Carcinogenicity:** Not listed by IARC.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3800">T3DB T3D3800</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 188425-85-6</small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gálvez_2016_percentage_inhibition](drugs/toxin_boscalid/pd_G_lvez_2016_percentage_inhibition.md) | percentage inhibition ← Boscalid + pyraclostrobin · direct log-linear effect | — | Gálvez L et al., Stemphylium Leaf Blight of Garlic (Alli…, The plant pathology journal (2016) | [10.5423/PPJ.OA.03.2016.0063](https://doi.org/10.5423/PPJ.OA.03.2016.0063) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 05:28 | 16:20 | 0/0/0 | 1/0/0 | 0/0/0 | 547,744/14,014 | einfracz / qwen3.8-27b | 23 | 9/14 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 66 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hou_2024.pdf` | Hou Y et al., Inhibitory Activities of Five Fungicide…, Plant disease (2024) | pd | 4 | [10.1094/PDIS-01-24-0153-RE](https://doi.org/10.1094/PDIS-01-24-0153-RE) | [38698518](https://www.ncbi.nlm.nih.gov/pubmed/38698518) | metadata signals extractable PD data (EC50) |
| `Wiemann_2023.pdf` | Wiemann C et al., Boscalid shows increased thyroxin-glucu…, Journal of applied toxicolo… (2023) | pgx | 7 | [10.1002/jat.4427](https://doi.org/10.1002/jat.4427) | [36549901](https://www.ncbi.nlm.nih.gov/pubmed/36549901) | metadata signals extractable PGX data (CYP1A, PK/PD-context) |

<sub>queue written 2026-12-06 05:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adachi_2024 | relevant | 6 | 1 | The paper reports modeled PBPK parameters (Kp,h, CLint, Cmax, AUC) for boscalid, but the specific numeric values for boscalid are located in Table 1 which is not fully included in the evidence (only the header is present), and the figures containing the data plots are not provided. |
| popPK | Ahmed_2022 | irrelevant | 0 | 0 | The paper reports fungicidal EC50 values for boscalid against fungi, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for boscalid in any biological host. |
| popPK | Akūlova_2026 | irrelevant | 0 | 0 | The paper is a human biomonitoring study reporting the frequency of boscalid detection in urine and its association with geospatial factors, but it does not report any toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Akūlova_2026_2 | irrelevant | 0 | 0 | The paper is a human biomonitoring and dietary association study that reports detection frequencies and odds ratios for pesticide exposure, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for boscalid. |
| popPK | Arrar_2026 | irrelevant | 0 | 0 | The study focuses on metabolic and neurological outcomes (insulin resistance, motor deficits) of a pesticide mixture in mice, providing no toxicokinetic parameters such as half-life, clearance, or bioaccumulation for boscalid. |
| popPK | Bauske_2018 | irrelevant | 0 | 0 | The paper reports fungicide resistance mechanisms in the fungus Alternaria solani, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) in mammals or humans. |
| popPK | Bedrossiantz_2024 | irrelevant | 0 | 0 | The study reports behavioral, cardiac, and neurotransmitter effects (toxicodynamics/outcomes) of boscalid exposure but does not provide quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Belmonte_2012 | irrelevant | 0 | 0 | The paper describes an analytical method for pesticide residues in fruit matrices and reports no toxicokinetic parameters for boscalid. |
| popPK | Callens_2005 | irrelevant | 0 | 0 | The paper reports field efficacy trials for a fungicide product containing boscalid, providing no toxicokinetic parameters for the substance. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper reports environmental dissipation half-lives in strawberries and soil, which are not toxicokinetic parameters in biological organisms (humans or animals). |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The paper reports agricultural dissipation kinetics and residue levels in grapes/soil, not toxicokinetic parameters (absorption, distribution, metabolism, excretion) in biological organisms. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on new fungicide candidates where boscalid serves only as a positive control for antifungal activity (EC50, inhibition %), reporting no toxicokinetic parameters (half-life, clearance, etc.) for boscalid. |
| popPK | Chmielewski_2026 | irrelevant | 0 | 0 | The paper is an exposure and risk assessment study of pesticide residues in food and soil, containing no toxicokinetic parameters for boscalid in biological subjects. |
| popPK | Dauwe_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on metabolic endpoints (glucose/lipid metabolism) in mice, reporting no quantitative toxicokinetic parameters (half-life, clearance, etc.) for boscalid. |
| popPK | Di_2004 | irrelevant | 0 | 0 | The paper studies the tear film in human dry eye patients and does not involve the substance boscalid. |
| popPK | Dong_2023 | irrelevant | 0 | 0 | The paper is a toxicological and physiological study on the effects of a fungicide mixture on honeybee gut health (morphology, microbiota, gene expression) and reports no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for boscalid or its metabolites. |
| popPK | Dopavogui_2022 | irrelevant | 0 | 0 | The paper is an exposure and outcome study on reproductive toxicity in mice using a pesticide mixture, containing no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for boscalid. |
| popPK | Durand_2024 | irrelevant | 0 | 0 | The paper is an environmental exposure study measuring pesticide concentrations in lichens, reporting no toxicokinetic parameters for boscalid. |
| PGx | Fernández-Ortuño_2012 | not_relevant | 0 | 0 | The study focuses on the development of fungicide resistance in a pathogenic fungus (Botrytis cinerea) and is unrelated to human pharmacogenomics, pharmacokinetics, or pharmacodynamics. |
| popPK | Fisher_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fouché_2022 | irrelevant | 0 | 0 | The paper reports fungicide susceptibility (EC50) and intracellular accumulation in the fungus Zymoseptoria tritici, not toxicokinetic parameters in humans or animals. |
| popPK | Gilbert_2025 | irrelevant | 0 | 0 | The paper is an exposure and toxicity study measuring survival, food consumption, and gene expression, reporting no quantitative toxicokinetic parameters for boscalid. |
| popPK | Gálvez_2016 | irrelevant | 0 | 0 | The paper reports in vitro fungicide efficacy (EC50) against fungi, not toxicokinetic parameters for the substance in an animal or human host. |
| popPK | Han_2022 | irrelevant | 0 | 0 | The paper reports soil degradation half-lives and microbial effects, not toxicokinetic parameters for boscalid in animals or humans. |
| popPK | Hao_2025 | irrelevant | 0 | 0 | The paper reports fungicidal activity (EC50) of new compounds with boscalid used only as a comparator reference value, containing no toxicokinetic parameters for boscalid. |
| popPK | He_2020 | irrelevant | 2 | 8 | The paper reports environmental degradation kinetics (half-lives in cucumber and soil), which are environmental persistence parameters, not toxicokinetic parameters (absorption, distribution, metabolism, excretion) for a biological organism. |
| popPK | Hou_2024 | irrelevant | 0 | 0 | The paper reports fungicidal activity (EC50) of boscalid against a fungus and is not a toxicokinetic study. |
| PGx | Hu_2016 | not_relevant | 0 | 0 | The paper reports fungicide resistance mechanisms in a pathogen (Botrytis cinerea), not pharmacogenomic effects on human PK/PD parameters. |
| popPK | Hu_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper reports antifungal activity and SDH inhibition IC50 values for a new compound, using boscalid only as a comparative standard for efficacy, with no toxicokinetic parameters reported for boscalid. |
| popPK | Huang_2023 | irrelevant | 1 | 0 | The paper reports in vitro metabolic pathways and structures for boscalid but lacks quantitative kinetic parameters like half-life, rate constants, or clearance values. |
| popPK | Huang_2023_2 | irrelevant | 0 | 0 | The paper reports acute toxicity (LD50) and chronic effects on physiology and gene expression, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, or rate constants) for boscalid. |
| popPK | Hyland_2019 | irrelevant | 0 | 0 | Boscalid was not detected in the study, so no kinetic parameters were measured or reported. |
| popPK | Jankowska_2021 | irrelevant | 0 | 0 | The paper reports dissipation half-lives in plant and soil matrices, which are environmental fate parameters, not toxicokinetic parameters in humans or animals. |
| popPK | Jin_2023 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for iohexol (a contrast media/GFR marker), not boscalid, which is not mentioned in the provided evidence. |
| popPK | Jin_2024 | irrelevant | 0 | 0 | The paper reports on the measurement of iohexol clearance in humans and does not contain any data for boscalid. |
| PGx | Kerhoas_2024 | not_relevant | 0 | 0 | The paper investigates the effect of boscalid on CYP3A4 expression (drug metabolism) but does not report on pharmacogenomic effects (gene variants changing PK/PD parameters). |
| popPK | Kim_2017 | irrelevant | 1 | 1 | The study reports pesticide residue decline in a plant (amaranth), which is an environmental degradation/dissipation study, not a toxicokinetic study in an animal or human subject. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper is an exposure monitoring and risk assessment study measuring pesticide residue concentrations in fish tissue, not a study of toxicokinetic parameters for boscalid in humans or animals. |
| popPK | Lassalle_2014 | irrelevant | 1 | 0 | The paper focuses on the structural characterization of photodegradation products and in silico toxicity prediction, lacking quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for boscalid itself. |
| popPK | Medjakovic_2014 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding affinities and gene expression changes, not toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Montoya_2014 | irrelevant | 0 | 0 | Boscalid is used only as a reference compound to induce a toxicological mode of action (thyroid disruption) for metabolomics pattern identification; the paper reports metabolite concentrations, not toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for boscalid. |
| popPK | Niu_2018 | irrelevant | 0 | 0 | The paper reports environmental dissipation kinetics in cucumber plants, not toxicokinetic parameters (absorption, metabolism, excretion) in humans or animals. |
| popPK | Picó_2018 | irrelevant | 0 | 0 | The paper reports pesticide residue levels and dietary exposure risk assessments in fruits, containing no toxicokinetic parameters (half-life, clearance, etc.) for boscalid. |
| popPK | Qian_2018 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) and developmental outcomes in zebrafish but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Sadło_2018 | irrelevant | 2 | 5 | The study measures pesticide residue levels and dissipation rates in raspberry fruit, not toxicokinetic parameters (absorption, distribution, metabolism, excretion) in a biological organism. |
| popPK | Simon-Delso_2018 | irrelevant | 0 | 0 | The paper reports chronic toxicity endpoints (LC50, LDD50) for honeybees but explicitly states that residues in bees were not evaluated, so no quantitative toxicokinetic parameters are present. |
| popPK | Sinclair_2019 | irrelevant | 0 | 0 | The paper reports metabolomic changes (biomarkers) in an annelid exposed to boscalid but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Sinclair_2019_2 | irrelevant | 0 | 0 | The paper is a metabolomic study of sub-lethal effects in polychaetes and does not report quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for boscalid itself. |
| popPK | Skanes_2021 | irrelevant | 0 | 0 | The paper focuses on in-silico hazard assessment (toxicity, carcinogenicity) of transformation products and does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for boscalid. |
| popPK | Smith_2020 | irrelevant | 0 | 0 | The paper is a toxicological outcome study assessing the effects of pesticide exposure on metabolism and microbiota, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance) for boscalid. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper reports antifungal activity (EC50) and acute bee toxicity (LC50) for new compounds, with no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for boscalid. |
| popPK | Szpyrka_2019 | irrelevant | 0 | 0 | The paper is an exposure/risk assessment study measuring pesticide residues in sage and infusions; it reports no toxicokinetic parameters (half-lives, clearance, etc.) for boscalid in any subject. |
| popPK | Tankiewicz_2023 | irrelevant | 0 | 0 | The study measures pesticide permeation through apple peel (food matrix) rather than toxicokinetic parameters (absorption, distribution, metabolism, excretion) in a biological organism (human or animal). |
| popPK | Wang_2018 | irrelevant | 3 | 5 | The paper reports environmental dissipation half-lives for boscalid on strawberry crops, which are not the systemic toxicokinetic parameters (biological half-life, clearance, etc.) in humans or animals required by the prompt. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper focuses on the design and efficacy of new phenylpyrazole derivatives, using boscalid only as a comparative control for antifungal activity with no toxicokinetic parameters provided. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | Boscalid is used only as a comparator for activity and no kinetic parameters are reported for it. |
| PGx | Wiemann_2023 | not_relevant | 3 | 5 | The study focuses on species differences in metabolism (rat vs. human) rather than human genetic variation (pharmacogenomics) affecting PK/PD parameters. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper focuses on the design and mechanism of new fungicides, using boscalid only as a comparator for efficacy (EC50) and environmental toxicity (LC50) without reporting any toxicokinetic parameters for boscalid itself. |
| popPK | Wu_2026_2 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) values for boscalid in zebrafish but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is an ecological risk assessment of environmental concentrations and acute toxicity (LC50) in aquatic species, reporting no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for boscalid. |
| popPK | Yan_2019 | irrelevant | 0 | 0 | The paper reports in vitro antifungal activity and mechanism of action for new compounds, with boscalid only used as a comparator, and contains no toxicokinetic parameters for boscalid. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper reports in vitro antifungal activity and IC50 values for new compounds, with boscalid used only as a reference comparator; no toxicokinetic parameters are reported. |
| popPK | Yuan_2025 | irrelevant | 0 | 0 | The paper is a dietary exposure assessment using residue monitoring data and does not report any toxicokinetic parameters (half-life, clearance, etc.) for boscalid. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bboscalid%5D&amp;body=Drug%3A%20boscalid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_boscalid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
