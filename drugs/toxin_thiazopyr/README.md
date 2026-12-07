<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Thiazopyr&quot;}]"></div>

# Thiazopyr

- **generic name:** Thiazopyr
- **T3DB:** [T3D3933](http://www.t3db.ca/toxins/T3D3933) · **PubChem:** [CID 91776](https://pubchem.ncbi.nlm.nih.gov/compound/91776)

## About

Thiazopyr is a herbicide used in the pre-emergent control of broadleaf weeds (chickweed, Lambsquarters, pigweed, etc.) and annual grasses (crabgrass, foxtail, itchgrass, etc.). It is commonly used in citrus (orange and grapefruit) orchards as well as sugar cane and pineapple farms. It is slightly toxic by acute oral and inhalation exposure and practically nontoxic by acute dermal exposure. …

- **Category:** Pesticide, Food Toxin, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3933">T3DB T3D3933</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 117718-60-2</small></p>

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
| 2026-12-05 22:41 | 17:03 | 0/0/0 | 0/0/0 | 0/0/0 | 605,012/39,096 | openai / gpt-6-luna | 26 | 3/23 | 26/0 | 0 |

## Coverage

- **PubMed hits:** 87 matched, 85 returned
- **screened:** 16  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Guay_2006.pdf` | Guay DR, Rasagiline (TVP-1012): a new selective…, The American journal of ger… (2006) | pgx | 7 | [10.1016/j.amjopharm.2006.12.001](https://doi.org/10.1016/j.amjopharm.2006.12.001) | [17296539](https://www.ncbi.nlm.nih.gov/pubmed/17296539) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Povsic_2019.pdf` | Povsic TJ et al., P2Y12 Inhibitor Switching in Response t…, JAMA cardiology (2019) | pgx | 5 | [10.1001/jamacardio.2019.1510](https://doi.org/10.1001/jamacardio.2019.1510) | [31141104](https://www.ncbi.nlm.nih.gov/pubmed/31141104) | metadata signals extractable PGX data (CYP2C19) |
| `Rajkumar_2013.pdf` | Rajkumar AP et al., Association between CYP1A2 gene single…, Acta neuropsychiatrica (2013) | pgx | 5 | [10.1111/j.1601-5215.2012.00638.x](https://doi.org/10.1111/j.1601-5215.2012.00638.x) | [26953068](https://www.ncbi.nlm.nih.gov/pubmed/26953068) | metadata signals extractable PGX data (CYP1A2) |
| `Subraja_2013.pdf` | Subraja K et al., Genetic polymorphisms of CYP2C19 influe…, European journal of clinica… (2013) | pgx | 5 | [10.1007/s00228-012-1381-8](https://doi.org/10.1007/s00228-012-1381-8) | [22955794](https://www.ncbi.nlm.nih.gov/pubmed/22955794) | metadata signals extractable PGX data (CYP2C19) |
| `Zhong_2018.pdf` | Zhong Z et al., Effect of cytochrome P450 2C19 polymorp…, European journal of clinica… (2018) | pgx | 5 | [10.1007/s00228-017-2393-1](https://doi.org/10.1007/s00228-017-2393-1) | [29243114](https://www.ncbi.nlm.nih.gov/pubmed/29243114) | metadata signals extractable PGX data (CYP2C19) |

<sub>queue written 2026-12-05 22:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agbemafle_2025 | irrelevant | 0 | 0 | The paper studies salt and folic acid intake in women and reports no thiazopyr toxicokinetic parameters. |
| PGx | Al-Hoqail_2010 | not_relevant | 0 | 0 | The text discusses personalized medicine in psoriasis generally and reports no thiazopyr pharmacogenomic effect on a PK or PD parameter. |
| popPK | Arcella_2020 | irrelevant | 0 | 0 | This paper assesses dietary exposure to THC, not thiazopyr toxicokinetics. |
| popPK | Baricevic_2015 | irrelevant | 0 | 0 | The paper studies insulin analogues in vitro and reports no toxicokinetic parameters or values for thiazopyr. |
| popPK | Berlowitz_2025 | irrelevant | 0 | 0 | This survey of medical students reports no toxicokinetic parameters or numeric values for thiazopyr. |
| popPK | Bhoj_2018 | irrelevant | 0 | 0 | Thiazopyr is not studied; the reported activity values are for a sulphonamido-quinoxaline compound. |
| PGx | Biswas_2022 | not_relevant | 0 | 0 | The paper discusses pharmacogenetics of COVID-19 therapies, not thiazopyr or its PK/PD parameters. |
| popPK | Bonefeld-Jørgensen_2004 | irrelevant | 0 | 0 | This review reports no thiazopyr-specific kinetic parameters or numeric values. |
| popPK | Bowser_2020 | irrelevant | 0 | 0 | This biodiversity inventory reports no thiazopyr toxicokinetic parameters or numeric values. |
| popPK | Calabró_2025 | irrelevant | 0 | 0 | This dobutamine viewpoint reports no thiazopyr kinetic parameters or numeric values for thiazopyr. |
| PGx | Carey_2009 | not_relevant | 0 | 0 | The paper discusses hepatitis B drug resistance and treatment choices, not genetic effects on a pharmacokinetic or pharmacodynamic parameter of thiazopyr. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Coja_2026 | irrelevant | 0 | 0 | No thiazopyr-specific kinetic parameters or numeric values are reported in the provided evidence. |
| popPK | Das_2024 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for thiazopyr; no relevant values are provided. |
| popPK | Day_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Drago_2013 | not_relevant | 0 | 0 | The paper reports genetic associations with haloperidol efficacy, not a pharmacokinetic or pharmacodynamic effect for thiazopyr. |
| popPK | Dujardin_2026 | irrelevant | 0 | 0 | The report assesses dietary exposure to food additives and flavourings, not thiazopyr toxicokinetics. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper concerns antimicrobial cross-contamination and reports no thiazopyr kinetic values. |
| popPK | Eddleston_2022 | irrelevant | 0 | 0 | The review concerns paraquat and PP796, with no thiazopyr kinetic values reported. |
| popPK | European_2024 | irrelevant | 0 | 0 | This conceptual report provides no thiazopyr toxicokinetic parameters or numeric values. |
| popPK | Faroon_2001 | irrelevant | 0 | 0 | The paper concerns polychlorinated biphenyls and reports no thiazopyr kinetic values. |
| popPK | Faroon_2001_2 | irrelevant | 0 | 0 | This review concerns PCBs, not thiazopyr, and provides no numeric thiazopyr kinetic values. |
| popPK | Fay_1998 | irrelevant | 0 | 0 | The paper reviews xylenes, not thiazopyr, and reports no thiazopyr values. |
| popPK | Fay_1999 | irrelevant | 0 | 0 | This review concerns DEHP, not thiazopyr, and provides no numeric thiazopyr kinetic values. |
| PGx | Figg_2008 | not_relevant | 0 | 0 | The text does not discuss thiazopyr or any gene-related effect on a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Fu_2026 | irrelevant | 0 | 0 | The paper studies porcine cathelicidin, not thiazopyr, and reports no thiazopyr toxicokinetic parameters. |
| popPK | Gaylor_1998 | irrelevant | 0 | 0 | This is a general FDA risk-assessment overview and reports no thiazopyr toxicokinetic parameters. |
| PGx | Guay_2006 | not_relevant | 0 | 0 | The paper discusses rasagiline, not thiazopyr, and reports no genotype- or phenotype-related PK/PD effects. |
| PGx | Halder_2026 | not_relevant | 0 | 0 | The text describes a GBA1 research initiative and reports no thiazopyr pharmacokinetic or pharmacodynamic effects by genotype. |
| popPK | Hernandez-Jerez_2024 | irrelevant | 0 | 0 | The paper assesses acetamiprid and its metabolite, not thiazopyr, so no thiazopyr kinetic values are provided. |
| popPK | Howell_1991 | irrelevant | 0 | 0 | The paper concerns cisplatin treatment in ovarian cancer and reports no thiazopyr kinetic values. |
| popPK | Hylek_2001 | irrelevant | 0 | 0 | This review discusses warfarin in elderly patients and reports no thiazopyr kinetic values. |
| PGx | Iqbal_2003 | not_relevant | 0 | 0 | The paper discusses VTE risk factors and air travel, not genetic effects on thiazopyr pharmacokinetics or pharmacodynamics. |
| popPK | Joyce_2000 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Katner_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Keith_2007 | irrelevant | 0 | 0 | This tungsten profile reports no quantitative toxicokinetic parameters for thiazopyr. |
| popPK | Kelsey_2022 | irrelevant | 0 | 0 | The paper models human ovarian radiation effects, not thiazopyr kinetics; its reported values are unrelated. |
| popPK | Landrigan_2023 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for thiazopyr. |
| popPK | Lennon_2021 | irrelevant | 0 | 0 | This paper studies wages and health expenditures, not thiazopyr toxicokinetics or kinetic parameters. |
| popPK | Li_2018 | irrelevant | 0 | 0 | This health-policy study reports no thiazopyr toxicokinetic parameters or numeric values. |
| popPK | Li_2026 | irrelevant | 0 | 0 | This review concerns heavy metals and reports no thiazopyr kinetic parameters or values. |
| popPK | Lombardo_2017 | irrelevant | 0 | 0 | The paper does not report thiazopyr toxicokinetic parameters or numeric values for thiazopyr. |
| PGx | Machchhar_2026 | not_relevant | 0 | 0 | The paper reports genotype-stratified clinical outcomes for avapritinib and sunitinib, not a pharmacogenomic effect on a PK/PD parameter of thiazopyr. |
| popPK | Maroni_2000 | irrelevant | 0 | 0 | This review provides no quantitative toxicokinetic parameters for thiazopyr. |
| PGx | Miolo_2016 | not_relevant | 0 | 0 | The study reports metabolite associations with response to trastuzumab-paclitaxel, not genetic effects on a pharmacokinetic or pharmacodynamic parameter of thiazopyr. |
| popPK | Moghtaderi_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Mumtaz_1996 | irrelevant | 0 | 0 | This review concerns PAHs and reports no quantitative toxicokinetic parameters for thiazopyr. |
| popPK | Nia_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ningshen_2013 | irrelevant | 0 | 0 | The paper studies insect toxin-binding proteins and reports no thiazopyr toxicokinetic parameters. |
| PGx | Phillips_2006 | not_relevant | 0 | 0 | The review discusses pharmacogenomics regulation and reports no gene-related PK or PD effect for thiazopyr. |
| PGx | Povsic_2019 | not_relevant | 0 | 0 | The paper concerns CYP2C19-guided clopidogrel switching, not thiazopyr pharmacokinetics or pharmacodynamics. |
| PGx | Qin_2017 | not_relevant | 0 | 0 | The paper studies DPYD genotypes and breast cancer prognosis with chemotherapy, not thiazopyr or a drug PK/PD parameter. |
| popPK | Rades_2006 | irrelevant | 0 | 0 | This review concerns radiotherapy outcomes in human patients and reports no thiazopyr toxicokinetic values. |
| popPK | Rahman_2026 | irrelevant | 0 | 0 | The paper concerns adolescent posture assessment and reports no thiazopyr toxicokinetic parameters. |
| PGx | Rajkumar_2013 | not_relevant | 0 | 0 | The paper concerns CYP1A2 variants and clozapine, not thiazopyr. |
| popPK | Roberts_1987 | irrelevant | 0 | 0 | The paper concerns vitamin E in newborns and reports no thiazopyr kinetic parameters or values. |
| popPK | Roney_2006 | irrelevant | 0 | 0 | This zinc profile reports no quantitative toxicokinetic parameters for thiazopyr. |
| PGx | Rosove_2009 | not_relevant | 0 | 0 | The text discusses warfarin pharmacogenetics, not thiazopyr. |
| PGx | Sadee_2010 | not_relevant | 0 | 0 | The paper discusses genetic biomarkers generally and does not report pharmacogenomic effects on thiazopyr PK or PD. |
| popPK | Schecter_2004 | irrelevant | 0 | 0 | The reported kinetic values are for methyleugenol, not thiazopyr. |
| popPK | Shafazand_2004 | irrelevant | 0 | 0 | This review concerns flunisolide and reports no thiazopyr kinetic parameters. |
| PGx | Shamsulddin_2026 | not_relevant | 0 | 0 | The text does not discuss thiazopyr or report a gene-related effect on any pharmacokinetic or pharmacodynamic parameter. |
| PGx | Sheikh-Bahaei_2010 | not_relevant | 0 | 0 | The paper models hepatic zonation and xenobiotic clearance but reports no gene-variant effect on a PK/PD parameter of thiazopyr. |
| PGx | Spitz_2013 | not_relevant | 0 | 0 | The paper examines genetic associations with lung cancer risk and reports no thiazopyr pharmacokinetic or pharmacodynamic parameters. |
| PGx | Subraja_2013 | not_relevant | 0 | 0 | The paper reports a CYP2C19-associated pharmacodynamic response to clopidogrel, not thiazopyr. |
| popPK | Teuschler_2007 | irrelevant | 0 | 0 | This review reports no thiazopyr toxicokinetic parameters or numeric values. |
| popPK | Turck_2017 | irrelevant | 0 | 0 | The paper concerns taxifolin, not thiazopyr, and reports no thiazopyr kinetic values. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The paper studies MPL adjuvant, not thiazopyr, and reports no thiazopyr kinetic values. |
| popPK | Welsch_2003 | irrelevant | 0 | 0 | The paper studies TAME, not thiazopyr, and reports no thiazopyr kinetic values. |
| popPK | Wilbur_2008 | irrelevant | 0 | 0 | The evidence concerns benzene, not thiazopyr, and reports no thiazopyr kinetic values. |
| popPK | Willage_2020 | irrelevant | 0 | 0 | This policy study reports no thiazopyr toxicokinetic parameters or numeric values. |
| popPK | Wong_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Yen_2007 | not_relevant | 0 | 0 | The text discusses DPD/DPYD and fluoropyrimidine toxicity, not thiazopyr pharmacokinetics or pharmacodynamics. |
| PGx | Zhong_2018 | not_relevant | 0 | 0 | The paper concerns CYP2C19 and clopidogrel clinical outcomes, not a pharmacokinetic or pharmacodynamic parameter of thiazopyr. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper measures indoor radon and estimates lung cancer risk, with no thiazopyr or toxicokinetic parameters. |
| popPK | unknown_2011 | irrelevant | 0 | 0 | This report concerns cadmium and provides no quantitative toxicokinetic parameters for thiazopyr. |
| popPK | unknown_2025 | irrelevant | 0 | 0 | This exposure-methodology review reports no thiazopyr toxicokinetic parameters or numeric values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bthiazopyr%5D&amp;body=Drug%3A%20thiazopyr%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_thiazopyr%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
