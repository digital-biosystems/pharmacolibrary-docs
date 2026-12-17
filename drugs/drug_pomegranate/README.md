<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pomegranate&quot;}]"></div>

# Pomegranate

- **generic name:** Pomegranate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14317](https://go.drugbank.com/drugs/DB14317) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Pomegranate">Wikipedia</a></small></p>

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
| 2026-12-15 08:47 | 52:10 | 0/0/0 | 0/0/0 | 0/0/0 | 1,474,386/37,802 | einfracz / qwen3.8-27b | 51 | 22/29 | 51/0 | 0 |

## Coverage

- **PubMed hits:** 294 matched, 177 returned
- **screened:** 48  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_21 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lei_2003.pdf` | Lei F et al., Pharmacokinetic study of ellagic acid i…, Journal of chromatography.… (2003) | popPK | 9 | [10.1016/s1570-0232(03)00610-x](https://doi.org/10.1016/s1570-0232(03)00610-x) | [14552830](https://pubmed.ncbi.nlm.nih.gov/14552830) | The study reports PK parameters for ellagic acid (a pomegranate component) in rats, but specific numeric values for CL, V, and t1/2 are not present in the provided text, only Cmax and Tmax. |
| `Seeram_2006.pdf` | Seeram NP et al., Pomegranate juice ellagitannin metaboli…, The Journal of nutrition (2006) | popPK | 9 | [10.1093/jn/136.10.2481](https://doi.org/10.1093/jn/136.10.2481) | [16988113](https://pubmed.ncbi.nlm.nih.gov/16988113) | The study reports quantitative pharmacokinetic parameters (Cmax, AUC, Tmax, t1/2) for ellagic acid, a major metabolite of pomegranate ellagitannins, in human plasma. |
| `Mushtaq_2026.pdf` | Mushtaq I et al., Antifibrotic, Anti-inflammatory, and An…, Current pharmaceutical desi… (2026) | pd | 5 | [10.2174/0113816128506368261024122206](https://doi.org/10.2174/0113816128506368261024122206) | [43023522](https://www.ncbi.nlm.nih.gov/pubmed/43023522) | metadata signals extractable PD data (IC50) |
| `Chen_2025.pdf` | Chen X et al., Punicalagin as an Artemis inhibitor syn…, Bioorganic chemistry (2025) | pd | 4 | [10.1016/j.bioorg.2025.108282](https://doi.org/10.1016/j.bioorg.2025.108282) | [39970756](https://www.ncbi.nlm.nih.gov/pubmed/39970756) | metadata signals extractable PD data (IC50) |
| `Hasnaoui_2022.pdf` | Hasnaoui N, Pomegranate peel phenolics: One step wa…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2022.133297](https://doi.org/10.1016/j.foodchem.2022.133297) | [35636181](https://www.ncbi.nlm.nih.gov/pubmed/35636181) | metadata signals extractable PD data (IC50) |
| `Imperatori_2019.pdf` | Imperatori F et al., Leishmanicidal activity of green tea le…, Natural product research (2019) | pd | 4 | [10.1080/14786419.2018.1481841](https://doi.org/10.1080/14786419.2018.1481841) | [29863902](https://www.ncbi.nlm.nih.gov/pubmed/29863902) | metadata signals extractable PD data (IC50) |
| `Khemakhem_2021.pdf` | Khemakhem M et al., Physicochemical characterization of oil…, Journal of food science (2021) | pd | 4 | [10.1111/1750-3841.15636](https://doi.org/10.1111/1750-3841.15636) | [33580521](https://www.ncbi.nlm.nih.gov/pubmed/33580521) | metadata signals extractable PD data (EC50) |
| `Liu_2022.pdf` | Liu Y et al., Pomegranate peel-derived punicalagin: U…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2021.131635](https://doi.org/10.1016/j.foodchem.2021.131635) | [34823934](https://www.ncbi.nlm.nih.gov/pubmed/34823934) | metadata signals extractable PD data (IC50) |
| `Mesías_2013.pdf` | Mesías M et al., Antiglycative effect of fruit and veget…, Journal of the science of f… (2013) | pd | 4 | [10.1002/jsfa.6012](https://doi.org/10.1002/jsfa.6012) | [23288832](https://www.ncbi.nlm.nih.gov/pubmed/23288832) | metadata signals extractable PD data (IC50) |
| `Shahamirian_2019.pdf` | Shahamirian M et al., Incorporation of pomegranate rind powde…, Journal of food science and… (2019) | pd | 4 | [10.1007/s13197-019-03580-5](https://doi.org/10.1007/s13197-019-03580-5) | [30956297](https://www.ncbi.nlm.nih.gov/pubmed/30956297) | metadata signals extractable PD data (IC50) |
| `Yang_2021.pdf` | Yang X et al., Biological Activity of Pyraclostrobin A…, Plant disease (2021) | pd | 4 | [10.1094/PDIS-01-21-0144-RE](https://doi.org/10.1094/PDIS-01-21-0144-RE) | [34096770](https://www.ncbi.nlm.nih.gov/pubmed/34096770) | metadata signals extractable PD data (EC50) |
| `Yang_2023.pdf` | Yang Y et al., Ellagic acid from pomegranate peel: Con…, Biomedical chromatography :… (2023) | pd | 4 | [10.1002/bmc.5662](https://doi.org/10.1002/bmc.5662) | [37185963](https://www.ncbi.nlm.nih.gov/pubmed/37185963) | metadata signals extractable PD data (EC50) |
| `Abdlekawy_2017.pdf` | Abdlekawy KS et al., Effects of Grapefruit and Pomegranate J…, European journal of drug me… (2017) | pgx | 7 | [10.1007/s13318-016-0352-3](https://doi.org/10.1007/s13318-016-0352-3) | [27294349](https://www.ncbi.nlm.nih.gov/pubmed/27294349) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Andrade_2014.pdf` | Andrade C, Potentially significant versus clinical…, The Journal of clinical psy… (2014) | pgx | 7 | [10.4088/JCP.14f09112](https://doi.org/10.4088/JCP.14f09112) | [24813412](https://www.ncbi.nlm.nih.gov/pubmed/24813412) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Bojanić_2010.pdf` | Bojanić ZZ et al., [Drug interactions with grapefruit], Medicinski pregled (2010) | pgx | 7 | [10.2298/mpns1012805b](https://doi.org/10.2298/mpns1012805b) | [21553459](https://www.ncbi.nlm.nih.gov/pubmed/21553459) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Hanley_2012.pdf` | Hanley MJ et al., Pomegranate juice and pomegranate extra…, Clinical pharmacology and t… (2012) | pgx | 7 | [10.1038/clpt.2012.170](https://doi.org/10.1038/clpt.2012.170) | [23047652](https://www.ncbi.nlm.nih.gov/pubmed/23047652) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Nagata_2007.pdf` | Nagata M et al., Effects of pomegranate juice on human c…, Drug metabolism and disposi… (2007) | pgx | 7 | [10.1124/dmd.106.011718](https://doi.org/10.1124/dmd.106.011718) | [17132763](https://www.ncbi.nlm.nih.gov/pubmed/17132763) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Park_2016.pdf` | Park SJ et al., Pomegranate juice does not affect the d…, European journal of drug me… (2016) | pgx | 7 | [10.1007/s13318-015-0263-8](https://doi.org/10.1007/s13318-015-0263-8) | [25720525](https://www.ncbi.nlm.nih.gov/pubmed/25720525) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Srinivas_2013.pdf` | Srinivas NR, Is pomegranate juice a potential perpet…, European journal of drug me… (2013) | pgx | 7 | [10.1007/s13318-013-0137-x](https://doi.org/10.1007/s13318-013-0137-x) | [23673492](https://www.ncbi.nlm.nih.gov/pubmed/23673492) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Thakkar_2021.pdf` | Thakkar D et al., Investigation of the impact of grapefru…, Biomedical chromatography :… (2021) | pgx | 7 | [10.1002/bmc.5201](https://doi.org/10.1002/bmc.5201) | [34148241](https://www.ncbi.nlm.nih.gov/pubmed/34148241) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Voruganti_2012.pdf` | Voruganti S et al., Effect of pomegranate juice on intestin…, Phytotherapy research : PTR (2012) | pgx | 7 | [10.1002/ptr.3704](https://doi.org/10.1002/ptr.3704) | [22275232](https://www.ncbi.nlm.nih.gov/pubmed/22275232) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-15 08:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdlekawy_2017 | irrelevant | 0 | 0 | Pomegranate juice is used as a co-administered agent to assess its effect on the pharmacokinetics of dapoxetine and midazolam, not as the subject drug itself. |
| PGx | Abdlekawy_2017 | not_relevant | 0 | 0 | The paper investigates the effect of grapefruit and pomegranate juices (food-drug interactions) on the pharmacokinetics of dapoxetine and midazolam, not the effect of a gene variant on pomegranate's pharmacokinetics or pharmacodynamics. |
| PGx | Abushammala_2021 | not_relevant | 0 | 0 | The paper reviews drug-herb interactions (specifically tacrolimus and pomegranate) but does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Acquadro_2020 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antiviral activity and cytotoxicity, not a pharmacokinetic study, and reports no disposition parameters. |
| PGx | Adukondalu_2010 | not_relevant | 0 | 0 | The study investigates the effect of pomegranate juice on carbamazepine transport in rats and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Al-Khalaifah_2026 | irrelevant | 0 | 0 | The paper is a review of phytogenic feed additives in poultry and does not report pharmacokinetic parameters for pomegranate. |
| popPK | Ali_2023 | irrelevant | 0 | 0 | The study focuses on in vitro ACE inhibition and molecular docking, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate. |
| popPK | Alnaqeeb_2019 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of warfarin in the presence of pomegranate peel extract, not the pharmacokinetics of pomegranate itself. |
| popPK | Amri_2017 | irrelevant | 0 | 0 | The study investigates the neuroprotective and anti-obesity effects of pomegranate extracts (enzyme inhibition, oxidative stress, lipid profile) but does not report any pharmacokinetic parameters (CL, V, ka, t1/2) for pomegranate or its metabolites. |
| popPK | Amri_2022 | irrelevant | 0 | 0 | The study reports in vitro antioxidant, anti-glycation, and antiplatelet activities (EC50 values for inhibition), but contains no pharmacokinetic parameters (CL, V, ka, t1/2) for pomegranate. |
| PGx | Andrade_2014 | not_relevant | 0 | 0 | The paper discusses drug interactions with pomegranate juice, not pharmacogenomic effects of gene variants on pomegranate's PK/PD. |
| popPK | Ankita_2015 | irrelevant | 0 | 0 | The study is a pharmacological investigation of nephroprotective effects in rats and does not report pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate. |
| popPK | Anlamlert_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine (the subject drug) in the presence of pomegranate juice (a co-administered agent), rather than reporting PK parameters for pomegranate itself. |
| popPK | Avenot_2020 | irrelevant | 0 | 0 | The study evaluates fungicide resistance in Botrytis cinerea isolates from pomegranate orchards, not the pharmacokinetics of pomegranate as a drug. |
| popPK | Awad_2016 | irrelevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of metformin, not the pharmacokinetics of pomegranate itself. |
| popPK | Ayyanaar_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro drug release of ciprofloxacin-loaded microspheres, using pomegranate peel extract only as a reagent for nanoparticle synthesis, not as the subject drug for pharmacokinetic analysis. |
| popPK | Berteina-Raboin_2025 | irrelevant | 0 | 0 | The paper is a review of drug interactions involving fruit juices, and pomegranate is only mentioned as a fruit with in vitro CYP inhibition properties, not as a subject drug with pharmacokinetic parameters. |
| popPK | Bojanić_2010 | irrelevant | 0 | 0 | The paper is a review of grapefruit drug interactions and only mentions pomegranate as a fruit with CYP3A4 inhibitory potential, without reporting any quantitative pharmacokinetic parameters for pomegranate itself. |
| PGx | Bojanić_2010 | not_relevant | 0 | 0 | The paper discusses grapefruit, not pomegranate. |
| popPK | Bozok_2026 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of Juniperus oxycedrus extract on endotoxemia in rats and does not report pharmacokinetic parameters for pomegranate. |
| popPK | Brill_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for midazolam, not pomegranate (which is only mentioned as an exclusion criterion). |
| popPK | Brill_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, and pomegranate is only mentioned as an exclusion criterion for co-administered products. |
| popPK | Brill_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, and pomegranate is only mentioned as an exclusion criterion for co-administered products. |
| popPK | Campos_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the extraction, bioactive composition, antimicrobial activity, and phytotoxicity of pomegranate by-products, containing no pharmacokinetic data. |
| popPK | Ceci_2020 | irrelevant | 1 | 0 | This is a review article summarizing strategies to improve bioavailability, and while it mentions a plasma half-life of &lt;1 h, it does not report original quantitative PK parameters (CL, V, Q, ka) or a compartmental model for pomegranate itself. |
| popPK | Chakraborty_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tolbutamide (the subject drug), not for pomegranate, which is used as a co-administered agent to test for drug-drug interactions. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The paper is a review of fruit juice-drug interactions where pomegranate juice is only mentioned as a co-administered agent affecting intravenous iron, not as the subject drug for PK parameter estimation. |
| PGx | Chen_2018 | not_relevant | 0 | 0 | The paper is a review of food-drug interactions and does not report specific pharmacogenomic effects (gene variants) on the PK/PD of pomegranate. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on the mechanistic anticancer effects of Punicalagin (a pomegranate constituent) and does not report pharmacokinetic parameters. |
| popPK | Cásedas_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the antioxidant and cytoprotective properties of urolithin A (a metabolite) in cell lines, containing no pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate or its metabolites. |
| popPK | Ding_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of quercetin (the model drug) and pomegranate seed oil is used only as an absorption enhancer/comparator, not as the subject drug. |
| popPK | Duysak_2025 | irrelevant | 0 | 0 | The study focuses on phytochemical profiling, antioxidant capacity, and in-vitro enzyme inhibition, containing no pharmacokinetic data. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain any pharmacokinetic data for pomegranate. |
| popPK | Eid_2024 | irrelevant | 0 | 0 | The study focuses on phytochemical screening, formulation, and in-vitro biological activities (antioxidant, anti-diabetic) of pomegranate seed oil, with no pharmacokinetic parameters reported. |
| popPK | El-Aguel_2022 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the phytochemical composition and antiviral/antioxidant activity of pomegranate extracts, containing no pharmacokinetic data. |
| popPK | El_2011 | irrelevant | 0 | 0 | The paper analyzes the chemical composition and antioxidant capacity of pomegranate juice, not its pharmacokinetics. |
| popPK | El_2025 | irrelevant | 0 | 0 | The paper is a scoping review focusing on pharmacodynamics and clinical outcomes (e.g., testosterone levels, quality of life) rather than quantitative pharmacokinetic parameters (CL, V, ka) for pomegranate. |
| popPK | Elfawal_2025 | irrelevant | 0 | 0 | The study is an in-vitro materials science and cytotoxicity study of pomegranate extract in scaffolds, reporting no pharmacokinetic parameters. |
| popPK | Eltaysh_2022 | irrelevant | 0 | 0 | The study evaluates the in vitro and in vivo antibabesial efficacy of pomegranate peel, reporting IC50 values and parasite inhibition rates, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Faria_2007 | not_relevant | 0 | 0 | The study investigates the effect of pomegranate juice on CYP enzymes in mice but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Farkas_2007 | irrelevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of midazolam (a probe drug), not the pharmacokinetics of pomegranate itself. |
| popPK | Feng_2026 | irrelevant | 0 | 0 | The paper describes a biomaterial inspired by pomegranate structure for bone regeneration, not a pharmacokinetic study of pomegranate as a drug. |
| popPK | Ferreira_2016 | irrelevant | 0 | 0 | The study focuses on the antinociceptive effect of ketoprofen in pomegranate seed oil nanoemulsions, not the pharmacokinetics of pomegranate itself. |
| popPK | Gautam_2024 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory effects of rosmarinic acid isolated from pomegranate, not the pharmacokinetics of pomegranate itself, and no quantitative PK parameters are reported. |
| popPK | González-Sarrías_2010 | irrelevant | 2 | 0 | The study reports tissue concentrations and qualitative metabolite presence in prostate, plasma, and urine, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, t1/2) or a compartmental model for pomegranate or its metabolites. |
| popPK | Guerrero-Solano_2021 | irrelevant | 0 | 0 | The study evaluates the antinociceptive pharmacodynamics (pain response) of pomegranate peel extract, not its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Gull_2023 | irrelevant | 0 | 0 | The study is an in silico molecular docking study of pomegranate metabolites against protein targets and does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Haarhuis_2026 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of TMAO, L-carnitine, and TMA (metabolites of a carnitine challenge) to assess the effect of pomegranate extract, but does not report PK parameters for pomegranate itself or its specific metabolites (e.g., urolithins) as the subject drug. |
| popPK | Hanley_2012 | irrelevant | 0 | 0 | The study evaluates pomegranate as a potential inhibitor of flurbiprofen (the subject drug), not as the subject drug itself, and reports no PK parameters for pomegranate. |
| PGx | Hanley_2012 | not_relevant | 0 | 0 | The paper investigates the effect of pomegranate on flurbiprofen clearance, not the pharmacokinetics or pharmacodynamics of pomegranate itself. |
| popPK | Hashem_2023 | irrelevant | 0 | 0 | The study focuses on the synthesis and antimicrobial/antioxidant properties of selenium nanoparticles using pomegranate peel extract, not on the pharmacokinetics of pomegranate. |
| popPK | Hasnaoui_2022 | irrelevant | 0 | 0 | The study focuses on in vitro antiproliferative activity and sensory attributes of food products, containing no pharmacokinetic data. |
| popPK | Hidaka_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carbamazepine (the subject drug) in the presence of pomegranate juice (a co-administered inhibitor), rather than the pharmacokinetics of pomegranate itself. |
| popPK | Houston_2017 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral and virucidal activity (IC50/EC50) of pomegranate extract against Herpes simplex virus, not pharmacokinetic disposition parameters. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a review of intravaginal preparations for vaginal disorders and does not contain pharmacokinetic data for pomegranate. |
| popPK | Imperatori_2019 | irrelevant | 0 | 0 | The study investigates the in vitro leishmanicidal activity of pomegranate peel extract, not its pharmacokinetics. |
| popPK | Islam_2027 | irrelevant | 0 | 0 | The paper is a critical review of agri-food by-products and skeletal muscle health, not a pharmacokinetic study reporting quantitative disposition parameters for pomegranate. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a review on probiotic-phytochemical interactions and does not report pharmacokinetic parameters for pomegranate. |
| popPK | Jazinaki_2024 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials measuring C-reactive protein levels, not a pharmacokinetic study reporting disposition parameters for pomegranate. |
| popPK | Jebahi_2022 | irrelevant | 2 | 0 | The study reports in-silico ADMET predictions (bioavailability scores) and in-vivo histological healing effects, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate. |
| popPK | Jiang_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a multi-ingredient supplement's anti-cancer effects on cell lines, containing no pharmacokinetic data for pomegranate. |
| PGx | Kadiri_2026 | not_relevant | 0 | 0 | The study investigates a drug-food interaction (pomegranate juice inhibiting CYP3A4 affecting alprazolam) in rats, not a pharmacogenomic effect (gene variant) on pomegranate's PK/PD. |
| popPK | Karaźniewicz-Łada_2021 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetic drug-drug interactions for antiepileptic drugs (AEDs) and does not contain any data for pomegranate. |
| popPK | Karwasra_2023 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of tacrolimus (TAC) in the presence of pomegranate rind extract, not the pharmacokinetics of pomegranate itself. |
| PGx | Karwasra_2023 | not_relevant | 0 | 0 | The study investigates a drug-herb interaction (pomegranate affecting tacrolimus PK) in rats, not a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter. |
| popPK | Kasimsetty_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP1B1 inhibition and cellular uptake in cancer cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Khan_2022 | irrelevant | 0 | 0 | The paper is a review of the pharmacological activities of β-glucogallin, a compound found in pomegranate, and does not report quantitative pharmacokinetic parameters for pomegranate itself. |
| popPK | Khemakhem_2021 | irrelevant | 0 | 0 | The paper is a physicochemical and phytochemical characterization study of pomegranate seed oil and extracts, containing no pharmacokinetic data. |
| popPK | Khojah_2022 | irrelevant | 0 | 0 | The paper is a food science study analyzing the chemical composition, antioxidant activity, and antimicrobial properties of pomegranate byproducts in cereal bars, containing no pharmacokinetic data. |
| popPK | Khorrami_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on the synthesis of silver nanoparticles and their antioxidant/cytotoxic properties, containing no pharmacokinetic data. |
| popPK | Khuda_2021 | irrelevant | 0 | 0 | The study evaluates the effect of pomegranate juice on the pharmacokinetics of artemether, not the pharmacokinetic parameters of pomegranate itself. |
| PGx | Kimura_2010 | not_relevant | 0 | 0 | The paper investigates the effect of mace and nutmeg on CYP enzymes, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of pomegranate. |
| popPK | Kohno_2004 | irrelevant | 0 | 0 | The study is a carcinogenesis bioassay evaluating tumor incidence and multiplicity, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Laaraj_2022 | irrelevant | 0 | 0 | The study focuses on phytochemical analysis, in-vitro enzyme inhibition, and acute toxicity, containing no pharmacokinetic parameters (CL, V, t1/2) for pomegranate. |
| popPK | Larson_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nilotinib, not pomegranate. |
| popPK | Lei_2003 | relevant | 9 | 2 | The study reports PK parameters for ellagic acid (a pomegranate component) in rats, but specific numeric values for CL, V, and t1/2 are not present in the provided text, only Cmax and Tmax. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of transporter inhibition (IC50 values) and does not report pharmacokinetic disposition parameters (CL, V, t1/2) for pomegranate. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study is a chemical constituent analysis using chromatography-mass spectrometry and does not report any pharmacokinetic parameters. |
| popPK | Li_2023_2 | irrelevant | 0 | 0 | The paper is a review of pomegranate's therapeutic effects in ulcerative colitis and does not report original quantitative pharmacokinetic parameters (CL, V, etc.) for pomegranate. |
| popPK | Lin_2019 | irrelevant | 0 | 0 | The paper describes a nanoparticle named "nanopomegranate" for imaging Kupffer cells in mice, not the pharmacokinetics of the fruit pomegranate. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study focuses on the extraction, purification, and in-vitro enzymatic inhibition mechanism of punicalagin, containing no pharmacokinetic data. |
| popPK | Lucci_2015 | irrelevant | 0 | 0 | The study focuses on in-vitro antioxidant and antiproliferative activities of pomegranate seed extract, with no pharmacokinetic parameters reported. |
| popPK | Majhi_2025 | irrelevant | 0 | 0 | The study is a computational/in silico analysis of pomegranate compounds for pancreatic cancer and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for pomegranate as a subject drug in vivo. |
| popPK | Makled_2021 | irrelevant | 0 | 0 | The study is a mechanistic investigation of pomegranate's protective effects on renal injury in rats, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Mansoor_2023 | irrelevant | 0 | 0 | The paper is a review of pomegranate's effect on the pharmacokinetics of other drugs (CYP3A4/2C9 substrates), not a study of pomegranate's own pharmacokinetic parameters. |
| PGx | Mansoor_2023 | not_relevant | 0 | 0 | The paper reviews food-drug interactions (pomegranate juice affecting drug PK) but does not report pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of pomegranate itself. |
| popPK | Mariné-Casadó_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of skin health parameters and tyrosinase inhibition, containing no pharmacokinetic data. |
| popPK | Mayyas_2021 | irrelevant | 0 | 0 | The study focuses on the antimicrobial and toxicological effects of pomegranate peel extract, not its pharmacokinetic disposition parameters. |
| popPK | Mbougnia_2026 | irrelevant | 0 | 0 | The paper is a systematic review of in vitro cytotoxicity (IC50) of African medicinal plants against cancer cells, not a pharmacokinetic study, and contains no PK parameters for pomegranate. |
| popPK | Mesías_2013 | irrelevant | 0 | 0 | The study evaluates the antiglycative and antioxidant properties of pomegranate seed extracts in vitro, containing no pharmacokinetic data. |
| popPK | Mete_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of punicic acid's effect on glioblastoma cells and does not report any pharmacokinetic parameters. |
| popPK | Miedziaszczyk_2022 | irrelevant | 0 | 0 | The paper is a review of food-drug interactions with tacrolimus, where pomegranate is a co-administered agent affecting tacrolimus levels, not the subject drug for PK parameter extraction. |
| PGx | Miedziaszczyk_2022 | not_relevant | 0 | 0 | The paper is a review of drug-food interactions (tacrolimus and pomegranate) and does not report pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Misaka_2011 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the probe drug midazolam to assess CYP3A inhibition by pomegranate juice, rather than reporting the disposition parameters of pomegranate itself. |
| popPK | Modaeinama_2015 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity assay measuring cell viability and IC50, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Mohammadi_2025 | irrelevant | 0 | 0 | The paper is a systematic review of cardiometabolic risk factors (blood pressure, lipids, glucose) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate. |
| popPK | Monika_2024 | irrelevant | 0 | 0 | The paper is a review of pomegranate peel extract-mediated nanoparticles and does not report original quantitative pharmacokinetic parameters for pomegranate itself. |
| popPK | Moradi_2019 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the anti-influenza virus activity and phenolic content of pomegranate peel extract, containing no pharmacokinetic data. |
| popPK | Morelli_2022 | irrelevant | 0 | 0 | The paper is a food processing study on fruit juice concentration and enzyme inhibition, not a pharmacokinetic study. |
| popPK | Mushtaq_2026 | irrelevant | 0 | 0 | The study focuses on the antifibrotic, anti-inflammatory, and antioxidant mechanisms of pomegranate extract in rats, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Mózes_2026 | irrelevant | 0 | 0 | The paper is a narrative review on dietary polyphenols and brain aging, not a pharmacokinetic study of pomegranate, and contains no quantitative PK parameters for pomegranate. |
| popPK | Nagata_2007 | irrelevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of tolbutamide (a probe drug), not the pharmacokinetic parameters of pomegranate itself. |
| PGx | Nagata_2007 | not_relevant | 0 | 0 | The paper studies the effect of pomegranate juice on drug metabolism (tolbutamide) in rats, not the effect of a gene variant on pomegranate pharmacokinetics or pharmacodynamics. |
| popPK | Nagpal_2025 | irrelevant | 0 | 0 | The paper is a review of dietary interventions for neurodegenerative disorders and does not report any pharmacokinetic parameters for pomegranate. |
| popPK | Olowosoke_2026 | irrelevant | 0 | 0 | The study is an in silico molecular docking simulation of coumestrol (a phytochemical from various plants including pomegranate) and does not report quantitative pharmacokinetic parameters for pomegranate itself. |
| popPK | Palomo-Ligas_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of pomegranate peel extract's antiparasitic effects on Giardia lamblia, reporting no pharmacokinetic parameters. |
| popPK | Panghal_2024 | irrelevant | 0 | 0 | The paper is a review on nanotechnology for multiple sclerosis and does not contain pharmacokinetic data for pomegranate. |
| PGx | Park_2016 | not_relevant | 0 | 0 | The study investigates a food-drug interaction (pomegranate juice) rather than a pharmacogenomic effect (gene variant/genotype). |
| popPK | Prodromou_2024 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and gene expression analysis of olive oil formulations where pomegranate is only a minor ingredient, and no pharmacokinetic parameters are reported. |
| popPK | Reddy_2014 | irrelevant | 4 | 2 | The study reports only Cmax values for the metabolite ellagic acid in mice, lacking standard PK parameters like clearance, volume, or half-life, and the primary focus is on antiviral efficacy rather than PK modeling. |
| popPK | Revankar_2023 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and dynamics simulation of Urolithin A (a pomegranate metabolite) binding to COX-2, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Roudbari_2024 | irrelevant | 0 | 0 | The study investigates the in-vitro antiglycation activity of pomegranate peel extracts and does not report any pharmacokinetic parameters. |
| popPK | Saadh_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (SARS-CoV-2 3CL-protease) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate or its constituents. |
| popPK | Sabraoui_2020 | irrelevant | 0 | 0 | The paper is a phytochemical and antioxidant analysis of pomegranate extracts, containing no pharmacokinetic data or disposition parameters. |
| popPK | Salles_2021 | irrelevant | 0 | 0 | The study is an in-vitro virology investigation of antiviral activity, not a pharmacokinetic study, and reports no disposition parameters. |
| PGx | Saminathan_2016 | not_relevant | 0 | 0 | The paper focuses on plant biology (miRNA identification in pomegranate fruit development) and does not report any human pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Sanna_2021 | irrelevant | 0 | 0 | The paper is an in-vitro study of anti-HIV-1 enzymatic activity (IC50 values) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for pomegranate. |
| PGx | Seeram_2006 | not_relevant | 0 | 0 | The paper describes general metabolite persistence in plasma and urine but does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Seeram_2007 | irrelevant | 2 | 0 | The study describes tissue distribution and qualitative metabolite levels in mice but does not report quantitative pharmacokinetic parameters (CL, V, ka, t1/2) or a compartmental model. |
| popPK | Segneanu_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived nanocarriers and does not report quantitative pharmacokinetic parameters for pomegranate. |
| popPK | Seidi_2016 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and antioxidant assay of pomegranate peel extract on cancer cells, not a pharmacokinetic study. |
| popPK | Shah_2023 | irrelevant | 0 | 0 | The paper is a review of epigenetics and noncoding RNAs, and while it mentions pomegranate (ellagic acid) in the context of pharmacokinetics, it does not report original quantitative PK parameters for pomegranate. |
| popPK | Shahamirian_2019 | irrelevant | 0 | 0 | The study evaluates the antioxidant and microbiological properties of pomegranate in food products, not its pharmacokinetics. |
| PGx | Shravan_2011 | not_relevant | 0 | 0 | The study investigates the effect of pomegranate juice on buspirone bioavailability in rabbits, not the effect of a gene variant on pomegranate pharmacokinetics or pharmacodynamics. |
| popPK | Singh_2011 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of renal protection (PPAR-gamma and NO pathways) in an animal model, not the pharmacokinetic disposition parameters (CL, V, ka) of pomegranate. |
| popPK | Smith_2020 | irrelevant | 0 | 0 | The study investigates the antibacterial and protective effects of pomegranate peel extract in a mouse colitis model, not the pharmacokinetic disposition parameters (CL, V, etc.) of pomegranate. |
| popPK | Sridevi_2017 | irrelevant | 0 | 0 | The study investigates the antimicrobial activity and protein binding of pomegranate extracts and coumarins in vitro, reporting MIC and IC50 values rather than pharmacokinetic parameters. |
| PGx | Srinivas_2013 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions (CYP inhibition) of pomegranate juice, not pharmacogenomic effects (gene variants) on pomegranate's PK/PD. |
| popPK | Sujiwo_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antioxidant properties of pomegranate juice as a food preservative in chicken meat, not its pharmacokinetics. |
| popPK | Sun_2016 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of pomegranate extract on oxidative stress and hypertension in rats, but does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Talkar_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of docetaxel (the drug) delivered via pomegranate seed oil-based carriers, not the pharmacokinetics of pomegranate itself. |
| popPK | Thakkar_2021 | irrelevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of brexpiprazole, not the pharmacokinetics of pomegranate itself. |
| PGx | Thakkar_2021 | not_relevant | 0 | 0 | The paper investigates the effect of pomegranate juice on the pharmacokinetics of brexpiprazole, not the effect of a gene variant on pomegranate's pharmacokinetics or pharmacodynamics. |
| popPK | Tolou-Ghamari_2025 | irrelevant | 0 | 0 | The paper is a review of tacrolimus pharmacokinetics and food interactions, where pomegranate is only a co-administered food variable affecting tacrolimus, not the subject drug. |
| popPK | Tran_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of estrogen receptor modulation by pomegranate seed compounds, containing no pharmacokinetic parameters. |
| popPK | Ushijima_2009 | irrelevant | 0 | 0 | The study investigates the interaction between cranberry juice and diclofenac, not the pharmacokinetics of pomegranate. |
| PGx | Viladomiu_2013 | not_relevant | 0 | 0 | The paper is a review on nutritional interventions for gut inflammation and does not report pharmacogenomic effects on the PK or PD of pomegranate. |
| popPK | Voruganti_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nitrendipine in the presence of pomegranate juice, not the pharmacokinetics of pomegranate itself. |
| PGx | Voruganti_2012 | not_relevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of nitrendipine in rats, not the effect of a gene variant on pomegranate's PK/PD. |
| popPK | Voruganti_2012_2 | irrelevant | 0 | 0 | The study investigates the effect of pomegranate juice on the pharmacokinetics of nitrendipine, not the pharmacokinetics of pomegranate itself. |
| popPK | Vázquez-Manjarrez_2020 | irrelevant | 0 | 0 | The paper is a review of biomarkers for tropical fruit intake and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for pomegranate. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanotechnology-based delivery systems for diabetic wound healing and does not report pharmacokinetic parameters for pomegranate. |
| popPK | Wang_2023 | irrelevant | 2 | 0 | The paper describes a PK study of pomegranate metabolites (EA, UA) but the provided evidence contains only qualitative descriptions (e.g., "5-8-fold higher", "detectable") and lacks specific quantitative disposition parameters (CL, V, t1/2, Cmax, AUC) or compartmental model values. |
| popPK | Wang_2024 | irrelevant | 2 | 0 | The paper is a review of punicalagin (a pomegranate polyphenol) for cognitive impairment and does not provide original quantitative pharmacokinetic parameter values (CL, V, etc.) in the evidence. |
| PGx | Wang_2025 | not_relevant | 0 | 0 | The paper investigates plant biochemistry and protein-protein interactions in pomegranate, not human pharmacogenomics or drug PK/PD. |
| popPK | Wasila_2013 | irrelevant | 0 | 0 | The study focuses on the phenolic composition and in vitro antioxidant activity of pomegranate juice and wine, not on pharmacokinetic parameters. |
| popPK | Wong_2021 | irrelevant | 0 | 0 | The paper is a review article discussing cancer prevention and intervention, and while it mentions pharmacokinetics, it does not provide original quantitative PK parameter values for pomegranate. |
| popPK | Xu_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of punicalagin's effect on macrophage polarization and does not report pharmacokinetic parameters. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The paper investigates the fungicidal activity of pyraclostrobin against a pomegranate pathogen, not the pharmacokinetics of pomegranate as a drug. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The study focuses on the separation and antioxidant activity of ellagic acid, not on the pharmacokinetics of pomegranate. |
| popPK | Yin_2024 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of punicalagin (a pomegranate compound) on macrophage phagocytosis and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Yisimayili_2022 | irrelevant | 2 | 0 | The paper is a review article summarizing existing studies and does not report original quantitative pharmacokinetic parameter values for pomegranate. |
| popPK | Zelicha_2026 | irrelevant | 0 | 0 | The study measures postprandial glycemic and incretin responses (glucose, GIP, etc.) rather than pharmacokinetic parameters (CL, V, ka) for pomegranate compounds. |
| popPK | Zhang_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oseltamivir (OS) and its interaction with Radix Scutellariae, not pomegranate. |
| popPK | Zhang_2019_2 | irrelevant | 0 | 0 | The paper describes a nanocarrier with a "pomegranate" structural design for drug delivery, not the pharmacokinetics of the fruit pomegranate. |
| popPK | van_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of midazolam, and pomegranate is only mentioned as a prohibited food item in the exclusion criteria. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpomegranate%5D&amp;body=Drug%3A%20pomegranate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pomegranate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
