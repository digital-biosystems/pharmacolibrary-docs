<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pyrethrum extract&quot;}]"></div>

# Pyrethrum extract

- **generic name:** Pyrethrum extract
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11087](https://go.drugbank.com/drugs/DB11087) · **PubChem:** none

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
| 2026-12-14 09:43 | 10:28 | 0/0/0 | 0/0/0 | 0/0/0 | 356,610/8,116 | einfracz / qwen3.8-27b | 11 | 5/6 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 42 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albayrak_2017 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and anti-inflammatory assay of a plant extract, not a pharmacokinetic study of pyrethrum_extract. |
| popPK | Anderson_2012 | irrelevant | 0 | 0 | The study assesses insecticide susceptibility in bed bugs (Cimex lectularius) and reports mortality/survival half-lives, not pharmacokinetic parameters (CL, V, ka) for pyrethrum extract in a mammalian or human subject. |
| popPK | Benchaoui_2000 | irrelevant | 0 | 0 | The study evaluates the efficacy of selamectin for flea control and does not report pharmacokinetic parameters for pyrethrum extract. |
| popPK | Boy_2000 | irrelevant | 0 | 0 | The study evaluates the efficacy and safety of selamectin, with pyrethrins serving only as a positive control agent, and no pharmacokinetic parameters are reported. |
| popPK | Christensen_1985 | irrelevant | 0 | 0 | The paper describes a statistical toxicity model for flour beetles and does not report pharmacokinetic parameters for pyrethrum extract. |
| popPK | Connolly_2024 | irrelevant | 0 | 0 | The paper discusses gene drive systems for malaria vector control and contains no pharmacokinetic data for pyrethrum extract. |
| popPK | Deeks_2013 | irrelevant | 0 | 0 | The paper is a review of topical ivermectin for head lice and does not report pharmacokinetic parameters for pyrethrum extract. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The paper is a narrative review of chrysanthemum phytochemicals in neural tube development and explicitly states that pregnancy pharmacokinetics data are lacking; it contains no quantitative PK parameters for pyrethrum extract. |
| PGx | Gellatly_2016 | not_relevant | 0 | 0 | The paper reports the frequency of kdr mutations in head lice (the target organism) and their correlation with insecticide resistance, not a pharmacogenomic effect on the PK or PD of pyrethrum extract in humans. |
| popPK | George_2000 | irrelevant | 0 | 0 | The paper is a review on the biotechnological production of plant-based insecticides and does not contain any pharmacokinetic data or quantitative disposition parameters for pyrethrum extract. |
| popPK | Hoberman_2022 | irrelevant | 0 | 0 | The study is a developmental toxicity assessment of piperonyl butoxide (a synergist), not a pharmacokinetic study of pyrethrum extract, and no PK parameters are reported. |
| popPK | Hutton_2024 | irrelevant | 0 | 0 | The study is a toxicological assessment of pyrethroid effects on fish behavior and gene expression, not a pharmacokinetic study, and does not report disposition parameters for pyrethrum extract. |
| popPK | Ioannou_2023 | irrelevant | 0 | 0 | The study investigates the effect of dietary timing on urinary biomarkers of pesticide exposure (3-PBA) and oxidative stress, not the pharmacokinetic parameters (CL, V, etc.) of pyrethrum extract. |
| popPK | Ireland_2026 | irrelevant | 0 | 0 | The paper is a behavioral toxicology study in planarians testing various chemicals (including permethrin, a pyrethroid, but not pyrethrum extract) for seizure-like activity, and contains no pharmacokinetic parameters. |
| popPK | Kawamoto_2020 | irrelevant | 0 | 0 | The paper describes the chemical synthesis and insecticidal activity of pyrethrins, not the pharmacokinetics of pyrethrum extract in a biological subject. |
| popPK | Kikuta_2011 | irrelevant | 0 | 0 | The study investigates the biosynthesis of pyrethrins in plants via volatile organic compounds, not the pharmacokinetics of pyrethrum extract in an animal or human subject. |
| popPK | Kojima_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of antifeedant action (neurotoxicity/irritation) in flies, not pharmacokinetic disposition parameters. |
| PGx | Larsen_2023 | not_relevant | 0 | 0 | The paper investigates in vitro enzyme inhibition by acaricides in bovine liver microsomes and does not report any pharmacogenomic effects (gene variants) on PK/PD parameters for pyrethrum extract. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a computational network toxicology and molecular docking study of cypermethrin (a synthetic pyrethroid, not pyrethrum extract) and contains no pharmacokinetic data. |
| popPK | Pollack_1999 | irrelevant | 0 | 0 | The study is an in vitro bioassay of insecticide susceptibility in head lice, not a pharmacokinetic study of pyrethrum extract in a mammalian host. |
| PGx | Price_2008 | not_relevant | 0 | 0 | The study investigates the effect of pyrethrins on CYP enzyme induction in hepatocytes, not the effect of a gene variant on the PK/PD of pyrethrins. |
| popPK | SULLIVAN_1962 | irrelevant | 0 | 0 | The paper describes an entomological study on aircraft disinsection efficacy and passenger irritation, not a pharmacokinetic study of pyrethrum extract in a biological host. |
| popPK | Sharma_2010 | irrelevant | 0 | 0 | The study evaluates immunomodulatory activity and immune parameters, not pharmacokinetic disposition parameters. |
| popPK | Simaremare_2019 | irrelevant | 0 | 0 | The paper is a biomonitoring study measuring environmental exposure levels of pyrethroids in blood and urine, not a pharmacokinetic study reporting disposition parameters like clearance or volume for pyrethrum extract. |
| popPK | Tabet_2023 | irrelevant | 0 | 0 | The paper is an insecticidal efficacy study on aphids (Myzus mumecola) and does not report pharmacokinetic parameters for pyrethrum extract. |
| popPK | Taliwe_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacological mechanisms (anti-inflammatory/anticancer) of Asteraceae plants and does not report pharmacokinetic parameters for pyrethrum extract. |
| PGx | Uğur_2026 | not_relevant | 0 | 0 | The paper investigates the cytogenotoxic effects of pyrethrins on plant cells (Allium cepa) and does not report any human pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Veryser_2014 | irrelevant | 2 | 2 | The study reports in vitro transdermal permeability coefficients (Kp) for pellitorine, not systemic population pharmacokinetic parameters (CL, V, ka) for the extract. |
| popPK | Yang_2018 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay measuring cell viability and IC50 values, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Yen_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study examining the association between urinary insecticide metabolite concentrations and neurobehavioral outcomes, not a pharmacokinetic study reporting disposition parameters for pyrethrum extract. |
| popPK | de_2023 | irrelevant | 0 | 0 | The paper is a retrospective risk assessment of pyrethroid exposure using human biomonitoring data and does not report pharmacokinetic parameters (CL, V, ka) for pyrethrum extract. |
| popPK | unknown_2022 | irrelevant | 0 | 0 | no_text gate: only 41 chars of text extracted (&lt; 400) |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 38 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 19 chars of text extracted (&lt; 400) |
| popPK | unknown_2026 | irrelevant | 0 | 0 | no_text gate: only 41 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyrethrum_extract%5D&amp;body=Drug%3A%20pyrethrum_extract%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pyrethrum_extract%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
