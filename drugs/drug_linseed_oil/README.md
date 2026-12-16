<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Linseed oil&quot;}]"></div>

# Linseed oil

- **generic name:** Linseed oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11357](https://go.drugbank.com/drugs/DB11357) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Linseed_oil">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| alpha-linolenic acid | metabolite | 278.436 | C18H30O2 | PubChem | [5280934](https://pubchem.ncbi.nlm.nih.gov/compound/5280934) | Pignitter_2018 |
| docosahexaenoic acid | metabolite | — (mass units only) | — | — | — | — |
| docosapentaenoic acid | metabolite | 330.512 | C22H34O2 | PubChem | [5497182](https://pubchem.ncbi.nlm.nih.gov/compound/5497182) | Pignitter_2018 |
| eicosapentaenoic acid | metabolite | 302.458 | C20H30O2 | PubChem | [5282847](https://pubchem.ncbi.nlm.nih.gov/compound/5282847) | Pignitter_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Pignitter_2018_phase_i](drugs/drug_linseed_oil/LinseedOil_Pignitter2018_phase_i.md) | — | general linear (no model) | 8 | Pignitter M et al., Effect of 1- and 2-Month High-Dose Alph…, Molecular nutrition & food… (2018) | [10.1002/mnfr.201800271](https://doi.org/10.1002/mnfr.201800271) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ phase_i_based_on_averaged_data](drugs/drug_linseed_oil/LinseedOil_Pignitter2018_phase_i_based_on_averaged_data.md) | — | general linear (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ phase_ii](drugs/drug_linseed_oil/LinseedOil_Pignitter2018_phase_ii.md) | — | general linear (no model) | 9 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [↳ phase_ii_based_on_averaged_data](drugs/drug_linseed_oil/LinseedOil_Pignitter2018_phase_ii_based_on_averaged_data.md) | — | general linear (no model) | 3 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Al-Zubaidy_2022_Blood_vessel_growth](drugs/drug_linseed_oil/pd_Al_Zubaidy_2022_Blood_vessel_growth.md) | Blood vessel growth ← flaxseed oil · direct log-linear effect | — | Al-Zubaidy NA et al., The Antiangiogenic Activity of Flaxseed…, Asian Pacific journal of ca… (2022) | [10.31557/APJCP.2022.23.5.1711](https://doi.org/10.31557/APJCP.2022.23.5.1711) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Al-Zubaidy_2022_Mortality](drugs/drug_linseed_oil/pd_Al_Zubaidy_2022_Mortality.md) | Mortality ← flaxseed oil · direct linear effect | — | Al-Zubaidy NA et al., The Antiangiogenic Activity of Flaxseed…, Asian Pacific journal of ca… (2022) | [10.31557/APJCP.2022.23.5.1711](https://doi.org/10.31557/APJCP.2022.23.5.1711) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 17:30 | 18:49 | 0/4/0 | 2/0/0 | 0/0/0 | 725,707/25,297 | einfracz / qwen3.8-27b | 21 | 3/18 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 63 matched, 60 returned
- **screened:** 21  ·  **relevant:** 0
- **records:** 4  ·  extracted 0  ·  needs review 0  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Pinheiro_2022.pdf` | Pinheiro Machado GT et al., Protection of bovine mammary epithelial…, The Journal of dairy resear… (2022) | pd | 5 | [10.1017/S0022029922000139](https://doi.org/10.1017/S0022029922000139) | [35225191](https://www.ncbi.nlm.nih.gov/pubmed/35225191) | metadata signals extractable PD data (IC50) |
| `Heidari_2020.pdf` | Heidari SM et al., Identifying alternative solvents for C6…, Journal of hazardous materi… (2020) | pd | 4 | [10.1016/j.jhazmat.2020.122337](https://doi.org/10.1016/j.jhazmat.2020.122337) | [32172058](https://www.ncbi.nlm.nih.gov/pubmed/32172058) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-12 17:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmadi-Khorram_2026 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of clinical trials examining the effect of flaxseed oil on lipid profiles (clinical outcomes), not a study reporting pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Akhlaq_2021 | irrelevant | 1 | 0 | Flaxseed oil is used as a penetration enhancer/excipient for tizanidine, not as the subject drug for PK analysis. |
| popPK | Al-Zubaidy_2022 | irrelevant | 0 | 0 | The study focuses on antiangiogenic activity and acute toxicity (LD50) of flaxseed oil, containing no pharmacokinetic parameters (CL, V, ka, t1/2). |
| popPK | Baldin_2022 | irrelevant | 0 | 0 | The study focuses on rumen biohydrogenation of fatty acids (including α-linolenic acid from flaxseed oil) in dairy cows, not the pharmacokinetics of linseed oil as a drug. |
| popPK | Barnes_2022 | irrelevant | 0 | 0 | This study investigates the neurochemical effects of dietary flaxseed oil on dopamine release in mice, rather than the pharmacokinetic disposition (CL, Vd, t1/2) of linseed oil itself. |
| popPK | Barson_1994 | irrelevant | 0 | 0 | The paper describes the use of linseed oil as an adjuvant/carrier for fungi in a house fly bioassay, not a pharmacokinetic study of linseed oil as a drug. |
| popPK | Cantele_2020 | irrelevant | 0 | 0 | The paper is a food chemistry study on lipid oxidation in linseed oil, not a pharmacokinetic study, and contains no disposition parameters for linseed_oil as a drug. |
| popPK | Cao_2006 | irrelevant | 0 | 0 | The study measures fatty acid incorporation into membranes and is not a compartmental pharmacokinetic study with CL/V values. |
| popPK | Chen_2017 | irrelevant | 0 | 0 | The study is a nutritional investigation of fatty acid accumulation and conversion in duck liver, not a pharmacokinetic study of linseed oil disposition. |
| PGx | Claassen_1995 | not_relevant | 0 | 0 | The study investigates the physiological effects of dietary fatty acid supplementation on bone markers in rats and does not report any pharmacogenomic interactions affecting the pharmacokinetics or pharmacodynamics of linseed oil as a drug. |
| popPK | Derbali_2015 | irrelevant | 0 | 0 | The study is a toxicological and physiological investigation of cardioprotective effects in rats, containing no pharmacokinetic parameters (CL, V, ka, etc.) for linseed oil. |
| popPK | Fernandes_2012 | irrelevant | 0 | 0 | The study is a therapeutic efficacy trial measuring renal function (creatinine clearance) and histology in rats, not a pharmacokinetic study of flaxseed oil disposition. |
| popPK | Frelikh_2025 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of 2,6-diisobornyl-4-methylphenol, using linseed oil only as a vehicle for administration. |
| PGx | Galinousky_2020 | not_relevant | 0 | 0 | The paper discusses plant breeding and fiber quality genetics in flax, not human pharmacogenomics or drug pharmacokinetics. |
| PGx | Gillingham_2013 | not_relevant | 0 | 0 | The paper studies the metabolism of alpha-linolenic acid and flaxseed oil as dietary nutrients, not linseed oil as a therapeutic drug with PK/PD parameters. |
| popPK | Harsiddharay_2022 | irrelevant | 0 | 0 | The paper is a formulation study for insulin and C-peptide delivery where linseed oil is used as an excipient/solvent, not the subject drug for pharmacokinetic parameter extraction. |
| popPK | Hassanein_2022 | irrelevant | 0 | 0 | The paper characterizes the physicochemical properties and chemical composition (fatty acids, pigments) of linseed oil, not its pharmacokinetics in a biological system. |
| popPK | Heidari_2020 | irrelevant | 0 | 0 | The study evaluates linseed oil as a solvent for C60 manufacturing in an in vitro toxicity assay (Daphnia magna) and does not report any pharmacokinetic parameters. |
| popPK | Hodson_2018 | irrelevant | 0 | 0 | The study measures fatty acid composition in plasma phospholipids as biomarkers of dietary intake, not population pharmacokinetic parameters (CL, V, ka) for linseed oil. |
| popPK | Jaromin_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of an azacarbazole antimalarial compound (Compound 3) using flax oil derivatives as a delivery vehicle, not the pharmacokinetics of linseed oil itself. |
| popPK | Jelinek_2013 | irrelevant | 0 | 0 | This is an epidemiological survey of multiple sclerosis patients regarding diet and clinical outcomes, not a pharmacokinetic study, and contains no PK parameters for linseed oil. |
| PGx | Khan_2012 | not_relevant | 0 | 0 | The study is an animal model (rats) investigating the protective effects of omega-3 fatty acids on nephrotoxicity, not a pharmacogenomic study of linseed oil's PK/PD parameters in humans. |
| popPK | Lituma-González_2025 | irrelevant | 0 | 0 | This is an in silico computational study on molecular docking and dynamics of fatty acids binding to ACE2, reporting no pharmacokinetic parameters or data for linseed oil. |
| popPK | Long_2011 | irrelevant | 0 | 0 | The paper describes a chemical extraction method for flaxseed oil and its antioxidant properties, not a pharmacokinetic study. |
| popPK | Loretz_2020 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on CYP3A inhibition, where linseed oil is listed only as a non-inhibitory substance; no pharmacokinetic parameters (CL, V, etc.) are reported. |
| PGx | Manzke_2018 | not_relevant | 0 | 0 | The paper studies the growth performance of pigs fed various oils, not the pharmacokinetics or pharmacodynamics of linseed oil in humans or animal models with respect to genetic variants. |
| popPK | Meale_2014 | irrelevant | 0 | 0 | The study investigates the effects of dietary supplementation on growth performance and fatty acid profiles in lambs, not the pharmacokinetics of linseed oil. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension in Ethiopia and does not report pharmacokinetic parameters for linseed oil. |
| popPK | OKeefe_1990 | irrelevant | 0 | 0 | The study investigates the in-vitro effect of fatty acid isomers isolated from rat liver on human platelet aggregation and does not report pharmacokinetic parameters (CL, V, ka) for linseed oil. |
| popPK | Opgenorth_2020 | irrelevant | 0 | 0 | The study measures plasma concentrations of fatty acids and oxidative stress markers in calves following dietary supplementation, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for linseed oil as a drug. |
| popPK | Pardeshi_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug ropinirole delivered via a flaxseed oil-based carrier, not the pharmacokinetic parameters of linseed oil itself. |
| popPK | Petzinger_2014 | irrelevant | 0 | 0 | The study evaluates the metabolic effects of dietary flaxseed oil (source of ALA) on lipid profile in parrots, not the pharmacokinetic parameters (CL, V, etc.) of linseed oil as a drug. |
| popPK | Piccinato_2010 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of estradiol and progesterone to assess the effect of linseed oil as a co-administered substance, not the pharmacokinetics of linseed oil itself. |
| popPK | Pignitter_2018 | irrelevant | 2 | 8 | The study reports compartmental tracer kinetics and conversion rates for linseed oil's major component (ALA) and its metabolites, not classical pharmacokinetic parameters (CL, V) for the oil itself. |
| popPK | Pinheiro_2022 | irrelevant | 0 | 0 | The study focuses on the permeation and cytoprotective effects of a medicinal herb (Achyrocline satureioides) nanoemulsion, where flaxseed oil serves only as a formulation excipient, and no pharmacokinetic parameters for linseed oil are reported. |
| popPK | Pires_2008 | irrelevant | 0 | 0 | The study measures the metabolic responses (glucose/insulin tolerance and NEFA clearance) of cows to linseed oil infusion, not the pharmacokinetic disposition parameters (CL, Vd, ka) of linseed oil itself. |
| popPK | Rao_2000 | irrelevant | 0 | 0 | The study is a toxicology/cancer bioassay in mice focusing on tumor incidence, not a pharmacokinetic study of linseed oil. |
| popPK | Richard_2006 | irrelevant | 0 | 0 | The study investigates lipid metabolism and gene expression in rainbow trout fed a diet containing linseed oil as a nutrient, rather than measuring the pharmacokinetic disposition parameters of linseed oil itself. |
| popPK | Ruiz-González_2017 | irrelevant | 0 | 0 | The study is an in vitro rumen fermentation experiment evaluating methane production, not a pharmacokinetic study of linseed oil disposition parameters. |
| popPK | Sajjadi_2024 | irrelevant | 0 | 0 | The paper is a review on the physicochemical stability and formulation of tacrolimus, not linseed oil, and contains no PK parameters for linseed oil. |
| popPK | Sankaran_2006 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of dietary flax oil on renal disease in rats and does not report pharmacokinetic parameters for linseed oil. |
| popPK | Saunders_1988 | irrelevant | 2 | 0 | The study reports absorption efficiency (98%) and transit time correlations rather than quantitative pharmacokinetic parameters like clearance, volume of distribution, or absorption rate constants (ka) for linseed oil. |
| popPK | Srivastava_2026 | irrelevant | 0 | 0 | The study is an analytical chemistry and in-vitro cytotoxicity assessment of flaxseed oil composition, containing no pharmacokinetic parameters. |
| popPK | Szydłowska-Czerniak_2018 | irrelevant | 0 | 0 | This is a food chemistry/chemistry paper regarding the synthesis of antioxidants in oil, not a pharmacokinetic study of the drug linseed oil. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for linseed oil. |
| popPK | Trattner_2011 | irrelevant | 0 | 0 | The study investigates dietary sesamin effects on gene expression and fatty acid profiles in salmon, with linseed oil serving only as a dietary component rather than the subject of a pharmacokinetic study. |
| popPK | V_2024 | irrelevant | 0 | 0 | The paper is a formulation and in-vitro/in-vivo efficacy study for andrographolide, where flaxseed oil is used as an excipient/carrier, not as the subject drug for PK parameter estimation. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review of nanoemulsion formulation technology and uses linseed oil (flaxseed oil) only as a vehicle for other compounds (curcumin) in a referenced study, without reporting PK parameters for the oil itself. |
| popPK | Wallace_2003 | irrelevant | 0 | 0 | The paper is an immunology/nutrition study assessing cytokine production and fatty acid composition, not a pharmacokinetic study of linseed oil. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ω-3 polyunsaturated fatty acids (ω-3 PUFA), not linseed oil itself. |
| popPK | Wermer_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), using flaxseed oil (linseed oil) only as a vehicle or control agent, not as the subject drug. |
| popPK | Xue_2024 | irrelevant | 0 | 0 | The paper focuses on the formulation of oleogels and film properties, containing no pharmacokinetic data. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis of clinical trials measuring lipid profiles and inflammatory markers, not a pharmacokinetic study with disposition parameters (CL, V, ka) for linseed oil. |
| popPK | Zhandi_2026 | irrelevant | 0 | 0 | The study investigates the effects of a flaxseed oil-based dietary supplement on reproductive parameters in broiler roosters, but it does not measure pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The paper studies antioxidant properties of anthocyanins in flaxseed oil, not the pharmacokinetics of linseed oil as a drug. |
| PGx | van_2017 | not_relevant | 0 | 0 | Linseed oil is a dietary feed ingredient, not a pharmacological drug, and the study focuses on metabolic and fermentation outcomes in cattle rather than pharmacokinetic or pharmacodynamic parameters of a medication. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blinseed_oil%5D&amp;body=Drug%3A%20linseed_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_linseed_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 17:26 UTC</sub>
