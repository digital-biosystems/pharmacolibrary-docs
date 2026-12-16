<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Vitis vinifera seed&quot;}]"></div>

# Vitis vinifera seed

- **generic name:** Vitis vinifera seed
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16606](https://go.drugbank.com/drugs/DB16606) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Abroodi_2019_Cell_viability](drugs/drug_vitis_vinifera_seed/pd_Abroodi_2019_Cell_viability.md) | Cell viability ← vitis_vinifera_seed · direct Emax (saturable) effect | — | Abroodi Z et al., Estrogen Receptor Beta (ERβ) May Act as…, Asian Pacific journal of ca… (2019) | [10.31557/APJCP.2019.20.12.3729](https://doi.org/10.31557/APJCP.2019.20.12.3729) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Gao_2015_scavenging_effect](drugs/drug_vitis_vinifera_seed/pd_Gao_2015_scavenging_effect.md) | free radical scavenging percentage ← Grape seed extract · direct sigmoid Emax (Hill) effect | — | Gao M et al., Quantitative combination of natural ant…, Redox biology (2015) | [10.1016/j.redox.2015.06.013](https://doi.org/10.1016/j.redox.2015.06.013) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Lei_2020_growth_inhibitory_effect](drugs/drug_vitis_vinifera_seed/pd_Lei_2020_growth_inhibitory_effect.md) | growth inhibitory effect ← hybridized GSE derivatives · inhibition effect | — | Lei C et al., Molecular hybridization of grape seed e…, Food research international… (2020) | [10.1016/j.foodres.2020.109005](https://doi.org/10.1016/j.foodres.2020.109005) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 18:22 | 11:58 | 0/0/0 | 3/0/0 | 0/0/0 | 420,600/16,825 | einfracz / qwen3.8-27b | 15 | 12/3 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 64 returned
- **screened:** 13  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2017.pdf` | Chen TY et al., Influence of diabetes on plasma pharmac…, Molecular nutrition & food… (2017) | popPK | 8 | [10.1002/mnfr.201700111](https://doi.org/10.1002/mnfr.201700111) | [28568316](https://pubmed.ncbi.nlm.nih.gov/28568316) | The study reports PK parameters (Cmax, bioavailability) for grape polyphenols (the subject drug class) in rats, but the evidence provided contains only qualitative descriptions of changes rather than specific numeric PK values like CL or V. |
| `Goodrich_2015.pdf` | Goodrich KM et al., Pan-colonic pharmacokinetics of catechi…, The Journal of nutritional… (2015) | popPK | 8 | [10.1016/j.jnutbio.2015.04.008](https://doi.org/10.1016/j.jnutbio.2015.04.008) | [26026837](https://pubmed.ncbi.nlm.nih.gov/26026837) | The study reports qualitative pharmacokinetic findings (time to maximum concentration) for grape seed procyanidins in rats, but lacks specific quantitative disposition parameters like clearance or volume. |
| `Chen_2009.pdf` | Chen C et al., [Grape seed extract inhibit proliferati…, Zhongguo Zhong yao za zhi =… (2009) | pd | 4 |  | [19459306](https://www.ncbi.nlm.nih.gov/pubmed/19459306) | metadata signals extractable PD data (IC50) |
| `Felhi_2016.pdf` | Felhi S et al., Nutritional constituents, phytochemical…, Food science and biotechnol… (2016) | pd | 4 | [10.1007/s10068-016-0238-9](https://doi.org/10.1007/s10068-016-0238-9) | [30263442](https://www.ncbi.nlm.nih.gov/pubmed/30263442) | metadata signals extractable PD data (IC50) |
| `Karimian_2018.pdf` | Karimian M et al., Effects of grape seed extract, querceti…, Cellular and molecular biol… (2018) | pd | 4 |  | [29631690](https://www.ncbi.nlm.nih.gov/pubmed/29631690) | metadata signals extractable PD data (IC50) |
| `Khodaei_2023.pdf` | Khodaei N et al., Exploring the synergistic effects of es…, Journal of food science and… (2023) | pd | 4 | [10.1007/s13197-022-05653-4](https://doi.org/10.1007/s13197-022-05653-4) | [36712200](https://www.ncbi.nlm.nih.gov/pubmed/36712200) | metadata signals extractable PD data (IC50) |
| `Mirbagheri_2018.pdf` | Mirbagheri VS et al., Phenolic content and antioxidant proper…, Natural product research (2018) | pd | 4 | [10.1080/14786419.2017.1306705](https://doi.org/10.1080/14786419.2017.1306705) | [28391711](https://www.ncbi.nlm.nih.gov/pubmed/28391711) | metadata signals extractable PD data (IC50) |
| `Shimamura_2014.pdf` | Shimamura T et al., Applicability of the DPPH assay for eva…, Analytical sciences : the i… (2014) | pd | 4 | [10.2116/analsci.30.717](https://doi.org/10.2116/analsci.30.717) | [25007929](https://www.ncbi.nlm.nih.gov/pubmed/25007929) | metadata signals extractable PD data (IC50) |
| `Goey_2013.pdf` | Goey AK et al., The effect of grape seed extract on the…, European journal of clinica… (2013) | pgx | 7 | [10.1007/s00228-013-1558-9](https://doi.org/10.1007/s00228-013-1558-9) | [23881421](https://www.ncbi.nlm.nih.gov/pubmed/23881421) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Rapaka_2006.pdf` | Rapaka RS et al., Dietary supplements and related product…, Life sciences (2006) | pgx | 7 | [10.1016/j.lfs.2005.12.017](https://doi.org/10.1016/j.lfs.2005.12.017) | [16497339](https://www.ncbi.nlm.nih.gov/pubmed/16497339) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Redan_2017.pdf` | Redan BW et al., Differentiated Caco-2 cell monolayers e…, Food & function (2017) | pgx | 7 | [10.1039/c6fo01289b](https://doi.org/10.1039/c6fo01289b) | [27808339](https://www.ncbi.nlm.nih.gov/pubmed/27808339) | metadata signals extractable PGX data (COMT, PK/PD-context) |

<sub>queue written 2026-12-12 18:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdalla_2022 | irrelevant | 0 | 0 | The study evaluates the antitumor efficacy of gallium nanoparticles synthesized using grape seed extract, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for vitis_vinifera_seed or its constituents. |
| popPK | Abroodi_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and gene expression in breast cancer cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Abu-Serie_2026 | irrelevant | 0 | 0 | The study evaluates the anticancer efficacy and molecular mechanisms of Vitis vinifera seed oil in HepG-2 cells and mice, but reports no pharmacokinetic parameters (e.g., CL, Vd, half-life). |
| popPK | Anjom-Shoae_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials assessing the effect of grape seed extract on serum lipid profiles (TC, LDL, HDL, TAG), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Azab_2026 | irrelevant | 0 | 0 | The paper is an in vitro materials science study on denture resins and is not a pharmacokinetic study of Vitis vinifera seed. |
| popPK | Castro_2024 | irrelevant | 0 | 0 | The paper describes the preparation and characterization of grape seed extract microdispersions for cosmetic use (antioxidant/antimicrobial activity) and contains no pharmacokinetic data (CL, V, ka, etc.) for vitis_vinifera_seed. |
| popPK | Chen_2009 | irrelevant | 0 | 0 | This is an in vitro mechanistic study on cell proliferation and gene expression, not a pharmacokinetic study. |
| popPK | Chen_2015 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of a mixture of apple and grape seed extracts in pigs, reporting on general bioavailability and brain distribution rather than specific quantitative compartmental PK parameters (CL, V, etc.) for Vitis vinifera seed as a standalone entity. |
| popPK | Chen_2017 | relevant | 8 | 2 | The study reports PK parameters (Cmax, bioavailability) for grape polyphenols (the subject drug class) in rats, but the evidence provided contains only qualitative descriptions of changes rather than specific numeric PK values like CL or V. |
| popPK | Coe_2016 | irrelevant | 0 | 0 | The study investigates glycemic and satiety responses to food extracts (baobab, green tea) and does not model the pharmacokinetics of Vitis vinifera seed (grape seed). |
| popPK | Cueva_2012 | irrelevant | 0 | 0 | The paper reports in-vitro antibacterial activity (IC50) of wine phenolic compounds, not pharmacokinetic parameters for Vitis vinifera seed. |
| popPK | Dos_2019 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and biostimulatory assessment of grape seed extract on pulp cells, containing no pharmacokinetic data. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain pharmacokinetic data for vitis_vinifera_seed. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a general review of nutraceuticals for chronic disease management and does not contain specific pharmacokinetic data or quantitative disposition parameters for vitis_vinifera_seed. |
| popPK | Felhi_2016 | irrelevant | 0 | 0 | The study reports in vitro antioxidant and antimicrobial properties and phytochemical composition, but contains no pharmacokinetic data or disposition parameters for Vitis vinifera. |
| popPK | Foshati_2022 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical trials assessing cardiovascular outcomes (blood pressure, heart rate) of grape seed extract, containing no pharmacokinetic parameter data (CL, V, ka, etc.). |
| popPK | Gao_2015 | irrelevant | 0 | 0 | The study investigates the antioxidant effects of grape seed extract (a source of proanthocyanidins) in rats and mice, but does not report pharmacokinetic parameters (CL, V, ka) for Vitis vinifera seed as a subject drug. |
| popPK | Goey_2013 | irrelevant | 0 | 0 | The study investigates the effect of grape seed extract on the pharmacokinetics of dextromethorphan, not the pharmacokinetic parameters of vitis_vinifera_seed itself. |
| PGx | Goey_2013 | not_relevant | 0 | 0 | The paper studies the drug interaction between grape seed extract and dextromethorphan, not a pharmacogenomic effect of vitis_vinifera_seed. |
| popPK | Goodrich_2015 | relevant | 8 | 3 | The study reports qualitative pharmacokinetic findings (time to maximum concentration) for grape seed procyanidins in rats, but lacks specific quantitative disposition parameters like clearance or volume. |
| popPK | Grace_2018 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and apoptosis assessment, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a review regarding probiotic-plant bioactive synergy in gut health and does not contain pharmacokinetic parameters for *vitis vinifera* seed. |
| popPK | Karimian_2018 | irrelevant | 0 | 0 | The study investigates the in vitro effects of grape seed extract on oocyte maturation and embryo development in sheep, containing no pharmacokinetic data (CL, V, ka, etc.). |
| popPK | Khiaosa-Ard_2023 | irrelevant | 0 | 0 | This is an in vitro rumen fermentation study using a grape seed extract/feed by-product, not a pharmacokinetic study of vitis_vinifera_seed as a drug, and contains no PK parameters. |
| popPK | Khodaei_2023 | irrelevant | 0 | 0 | The study focuses on the antioxidant properties and shelf-life extension of meat products, not on the pharmacokinetics of vitis_vinifera_seed. |
| popPK | Lei_2020 | irrelevant | 0 | 0 | The paper describes in vitro synthesis and anti-proliferative activity (EC50) of grape seed extract derivatives, not pharmacokinetic parameters like clearance or volume. |
| popPK | Leifert_2008 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cellular effects, not a pharmacokinetic study. |
| popPK | Martim_2007 | irrelevant | 0 | 0 | The study evaluates the antioxidant effect of Vitis vinifera on renal function (creatinine clearance) in rats, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the grape seed extract itself. |
| popPK | Mathur_2017 | irrelevant | 0 | 0 | The paper is a review on bacteriocins and antimicrobial resistance, containing no pharmacokinetic data for vitis_vinifera_seed. |
| popPK | Mirbagheri_2018 | irrelevant | 0 | 0 | no_text gate: only 97 chars of text extracted (&lt; 400) |
| popPK | Mooiman_2014 | irrelevant | 0 | 0 | The paper investigates the in vitro CYP3A4 inhibition of the model substrate docetaxel by CAMs, rather than the pharmacokinetic parameters of the subject drug. |
| PGx | Mooiman_2014 | not_relevant | 0 | 0 | The paper investigates the effect of dietary supplements on drug metabolism, not the effect of gene variants on the pharmacokinetics of *Vitis vinifera* seed. |
| popPK | Narayanan_2010 | irrelevant | 0 | 0 | The study is an in vitro investigation of grape seed extract nanoparticles focusing on cellular uptake and cytotoxicity, with no in vivo pharmacokinetic modeling or quantitative disposition parameters reported. |
| popPK | Nikseresht_2017 | irrelevant | 0 | 0 | The paper studies the anticancer effects of Matricaria chamomilla (chamomile) extract on breast cancer cells in vitro, and does not report pharmacokinetic parameters for vitis_vinifera_seed (grape seed). |
| popPK | Ono_2020 | irrelevant | 0 | 0 | The study focuses on pine bark extract (Oligopin) and its effects on Alzheimer's pathology, not the pharmacokinetics of Vitis vinifera seed (grape seed). |
| popPK | Rabelo_2026 | irrelevant | 0 | 0 | This is an in vitro dental materials study evaluating collagen cross-linking agents, containing no pharmacokinetic data for Vitis vinifera seed. |
| popPK | Rameshrad_2018 | irrelevant | 0 | 0 | The study investigates the protective effects of grape seed extract on vascular toxicity and does not report pharmacokinetic parameters (CL, V, etc.). |
| PGx | Rapaka_2006 | not_relevant | 0 | 0 | The paper is a general summary of a workshop on dietary supplements and does not report pharmacogenomic effects on vitis_vinifera_seed PK/PD parameters. |
| PGx | Redan_2017 | not_relevant | 0 | 0 | The paper reports on Caco-2 cell adaptation to flavan-3-ols, not pharmacogenomic effects on a specific drug. |
| popPK | Rooprai_2020 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay evaluating cell viability and does not report any pharmacokinetic parameters for Vitis vinifera seed. |
| popPK | Sagar_2006 | irrelevant | 0 | 0 | The paper is a review of anti-angiogenic herbal mechanisms and does not report any pharmacokinetic parameters for vitis_vinifera_seed (grape seed). |
| popPK | Sagar_2006_2 | irrelevant | 0 | 0 | The paper is a review on anti-angiogenic natural products and does not contain pharmacokinetic data for vitis_vinifera_seed. |
| popPK | Serra_2013 | irrelevant | 0 | 0 | The study reports static tissue and plasma concentrations of grape seed phenolic metabolites (catechin/epicatechin conjugates) rather than quantitative pharmacokinetic parameters (CL, V, t1/2) for vitis_vinifera_seed. |
| popPK | Shaban_2024 | irrelevant | 0 | 0 | The paper reports antitumor efficacy and molecular mechanisms in vitro and in vivo, but it does not contain any pharmacokinetic parameters (clearance, volume of distribution, half-life, etc.) for vitis_vinifera_seed or its components. |
| popPK | Shimamura_2014 | irrelevant | 0 | 0 | The paper describes an in-vitro antioxidant assay (DPPH) for food additives and does not contain pharmacokinetic data for vitis_vinifera_seed. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarriers for diabetic wound healing and does not report population pharmacokinetic parameters for Vitis vinifera seed. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study is an in vitro microfluidic screening platform for epilepsy drugs (osthole, grape seed extract) and does not report quantitative pharmacokinetic parameters for vitis_vinifera_seed. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of proanthocyanidin C1 (PCC1) from grape seed extract, which is not the drug vitis_vinifera_seed itself. |
| PGx | Wanwimolruk_2009 | not_relevant | 0 | 0 | The study investigates brand-to-brand variability in CYP3A4 inhibition by herbal extracts, not pharmacogenomic effects of genetic variants on PK/PD parameters. |
| PGx | Wanwimolruk_2012 | not_relevant | 0 | 0 | The study investigates brand-to-brand variability in CYP1A2 inhibition by grape seed extract but does not test for genetic polymorphisms or pharmacogenomic effects. |
| popPK | Wanwimolruk_2014 | irrelevant | 0 | 0 | The paper is a review of herbal drug interactions and does not report any pharmacokinetic parameters for vitis_vinifera_seed (Vitis vinifera seed / grape seed extract is mentioned only as a context for interactions, not as the subject of a PK study). |
| PGx | Wanwimolruk_2014 | not_relevant | 0 | 0 | The paper is a general review of CYP-mediated herbal drug interactions and does not report specific pharmacogenomic findings (gene variants) affecting the PK/PD of vitis_vinifera_seed. |
| popPK | Yance_2006 | irrelevant | 0 | 0 | The paper is a review of natural health products for cancer therapy and does not report any pharmacokinetic parameters for vitis_vinifera_seed (grape seed). |
| popPK | Yoo_2012 | irrelevant | 0 | 0 | The study assesses sensory rejection thresholds and antioxidant activity in wine, not pharmacokinetic parameters. |
| popPK | Zeng_2014 | irrelevant | 0 | 0 | The study investigates the pathological effects of (-)epicatechin on Alzheimer's disease in mice and does not report pharmacokinetic parameters for vitis_vinifera_seed. |
| popPK | Zhang_2014 | irrelevant | 0 | 0 | The study evaluates nephroprotective effects (mechanistic/toxicology) and renal function markers, not pharmacokinetic parameters (CL, V, ka, t1/2) of grape seed extract. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvitis_vinifera_seed%5D&amp;body=Drug%3A%20vitis_vinifera_seed%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vitis_vinifera_seed%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
