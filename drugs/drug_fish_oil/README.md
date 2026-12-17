<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fish oil&quot;}]"></div>

# Fish oil

- **generic name:** Fish oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13961](https://go.drugbank.com/drugs/DB13961) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Fish_oil">Wikipedia</a></small></p>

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
| 2026-12-14 20:58 | 48:23 | 0/0/0 | 0/0/0 | 0/0/0 | 1,660,383/112,202 | einfracz / qwen3.8-27b | 50 | 21/29 | 50/0 | 0 |

## Coverage

- **PubMed hits:** 471 matched, 281 returned
- **screened:** 46  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_8 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Parikh_2020.pdf` | Parikh R et al., Pharmacokinetics of omega-3 fatty acids…, Clinical nutrition (Edinbur… (2020) | popPK | 9 | [10.1016/j.clnu.2019.03.040](https://doi.org/10.1016/j.clnu.2019.03.040) | [31005335](https://pubmed.ncbi.nlm.nih.gov/31005335) | The study reports PK parameters (half-life) for fish oil components (EPA/DHA) in humans, but specific numeric values are not present in the provided text. |
| `Hu_2021.pdf` | Hu C et al., Blood clearance kinetics and organ deli…, Clinical nutrition (Edinbur… (2021) | popPK | 8 | [10.1016/j.clnu.2020.07.002](https://doi.org/10.1016/j.clnu.2020.07.002) | [32753350](https://pubmed.ncbi.nlm.nih.gov/32753350) | The study reports quantitative blood clearance kinetics and organ delivery parameters for fish oil-containing lipid emulsions in animal models, but specific numeric values (e.g., clearance rates, half-lives) are not explicitly listed in the provided text. |
| `Gillis_1992.pdf` | Gillis AM et al., Influence of dietary fat on the pharmac…, Circulation (1992) | pd | 4 | [10.1161/01.cir.85.4.1501](https://doi.org/10.1161/01.cir.85.4.1501) | [1555290](https://www.ncbi.nlm.nih.gov/pubmed/1555290) | metadata signals extractable PD data (concentration-effect) |
| `MacLeod_1994.pdf` | MacLeod DC et al., Effect of dietary polyunsaturated fatty…, Journal of cardiovascular p… (1994) | pd | 4 | [10.1097/00005344-199401000-00012](https://doi.org/10.1097/00005344-199401000-00012) | [7511742](https://www.ncbi.nlm.nih.gov/pubmed/7511742) | metadata signals extractable PD data (EC50) |
| `Mahmood_2006.pdf` | Mahmood B et al., Colonic secretion studied in vitro in r…, Bangladesh Medical Research… (2006) | pd | 4 |  | [17867271](https://www.ncbi.nlm.nih.gov/pubmed/17867271) | metadata signals extractable PD data (EC50) |
| `Miller_1989.pdf` | Miller C et al., Guinea pig epidermis generates putative…, Lipids (1989) | pd | 4 | [10.1007/BF02544068](https://doi.org/10.1007/BF02544068) | [2559281](https://www.ncbi.nlm.nih.gov/pubmed/2559281) | metadata signals extractable PD data (IC50) |
| `Shehzad_2021.pdf` | Shehzad Q et al., Improving the oxidative stability of fi…, Colloids and surfaces. B, B… (2021) | pd | 4 | [10.1016/j.colsurfb.2020.111481](https://doi.org/10.1016/j.colsurfb.2020.111481) | [33360079](https://www.ncbi.nlm.nih.gov/pubmed/33360079) | metadata signals extractable PD data (IC50) |
| `Yesiltas_2022.pdf` | Yesiltas B et al., Antioxidant peptides derived from potat…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2022.132699](https://doi.org/10.1016/j.foodchem.2022.132699) | [35313195](https://www.ncbi.nlm.nih.gov/pubmed/35313195) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 20:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the taxoid DHA-SBT-1214, where fish oil is only used as a formulation excipient (carrier) rather than the subject drug. |
| popPK | Al-Okbi_2018 | irrelevant | 0 | 0 | The study investigates the hepatoprotective and renoprotective effects of fish oil in rats, reporting biomarkers of liver and kidney function rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of clinical outcomes (safety/efficacy) for dietary supplements in pregnancy and does not report pharmacokinetic parameters for fish oil. |
| popPK | Argaw_2019 | irrelevant | 0 | 0 | The study is a randomized controlled trial assessing child development outcomes, not a pharmacokinetic study, and reports no disposition parameters for fish oil. |
| PGx | Argaw_2021 | not_relevant | 0 | 0 | The paper reports the effect of fish oil supplementation on breastmilk fatty acid concentrations but does not analyze any gene variants or genotypes. |
| popPK | Arnott_2026 | irrelevant | 0 | 0 | The study is a nutritional trial in shrimp evaluating growth and tissue fatty acid deposition, not a pharmacokinetic study of fish oil. |
| PGx | Asberg_2003 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions between cyclosporin and lipid-lowering agents, not pharmacogenomic effects on fish oil PK/PD. |
| PGx | Aukema_2013 | not_relevant | 0 | 0 | The study investigates the physiological effects of fish oil on renal injury and eicosanoid levels in a specific rat strain, but does not report a pharmacogenomic effect (gene variant altering PK/PD) of fish oil as a drug. |
| popPK | Axelrod_1994 | irrelevant | 0 | 0 | The study reports clinical outcomes (platelet function, blood pressure, lipid levels) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Barouki_2022 | irrelevant | 0 | 0 | The paper is a review on the exposome and toxicology concepts and does not contain any pharmacokinetic data for fish oil. |
| popPK | Barrett_2003 | irrelevant | 0 | 0 | The paper is a review of lipoprotein metabolism and nutritional interventions, not a primary pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for fish oil. |
| popPK | Beavers_2008 | irrelevant | 0 | 0 | The study measures homocysteine levels as a biomarker of efficacy/safety, not pharmacokinetic disposition parameters (CL, V, ka) for fish oil. |
| popPK | Beli_2008 | irrelevant | 0 | 0 | The study investigates the immunological effects of fish oil on viral clearance in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the fish oil itself. |
| popPK | Belury_2021 | irrelevant | 0 | 0 | The study is a cross-sectional observational analysis of erythrocyte fatty acid composition and body composition, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Bennett_1995 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of fish oil in renal transplant patients, reporting clinical outcomes (rejection, blood pressure) rather than pharmacokinetic parameters (CL, V, ka). |
| popPK | Berntssen_2011 | irrelevant | 0 | 0 | The study models the toxicokinetics of the contaminant α-hexabromocyclododecane (HBCD) in salmon, not the pharmacokinetics of fish oil as a drug. |
| popPK | Berntssen_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the pesticide pirimiphos-methyl in Atlantic salmon, not the pharmacokinetics of fish oil. |
| popPK | Berry_2001 | irrelevant | 0 | 0 | The paper is a review discussing the health effects and methodological considerations of n-6 fatty acids, with no pharmacokinetic data or quantitative disposition parameters for fish oil. |
| popPK | Black_1984 | irrelevant | 0 | 0 | The study investigates the physiological effects of eicosapentaenoic acid (a component of fish oil) on cerebral blood flow and edema in gerbils, not its pharmacokinetic parameters. |
| popPK | Blonk_1990 | irrelevant | 0 | 0 | The study reports lipid profile and fatty acid incorporation changes, not pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Botham_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lipoprotein lipase activity on chylomicrons, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Braeckman_2014 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Icosapent ethyl (EPA), not fish oil. |
| popPK | Branten_2002 | irrelevant | 0 | 0 | The study measures urinary protein excretion and renal function markers, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Bravo_1995 | irrelevant | 0 | 0 | The study investigates the hepatic uptake and processing of cholesterol from chylomicrons, not the pharmacokinetic parameters (CL, V, ka) of fish oil itself. |
| popPK | Butler_2020 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on ANGPTL3 concentrations and lipid markers, not the pharmacokinetic parameters (CL, V, ka, etc.) of fish oil itself. |
| popPK | Byleveld_1999 | irrelevant | 0 | 0 | The study investigates the immunological effects of fish oil on influenza virus clearance in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil itself. |
| popPK | Calabuig-Navarro_2014 | irrelevant | 0 | 0 | The study examines the effect of APOE genotype on postprandial lipemia (TG/apoE levels) after meals containing fish oil, rather than reporting pharmacokinetic parameters (CL, V, ka) for fish oil as a drug. |
| PGx | Calabuig-Navarro_2014 | not_relevant | 0 | 0 | The study investigates the effect of APOE genotype on postprandial lipid responses to dietary fat (including fish oil as a meal component), not the pharmacokinetics or pharmacodynamics of fish oil as a therapeutic drug. |
| PGx | Calabuig-Navarro_2017 | not_relevant | 0 | 0 | The study investigates the mechanism of LDL-cholesterol elevation in APOE4 carriers in response to dietary fats (including fish oil), not the pharmacokinetics or pharmacodynamics of fish oil as a therapeutic drug. |
| popPK | Calder_2018 | irrelevant | 0 | 0 | The paper is a narrative review of the physiological roles and health benefits of n-3 fatty acids, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Cao_2006 | irrelevant | 2 | 0 | The study reports changes in fatty acid composition (percentages) in erythrocytes and plasma rather than quantitative pharmacokinetic parameters like clearance (CL), volume (V), or half-life. |
| popPK | Caron_2015 | irrelevant | 0 | 0 | The study is a preclinical efficacy trial assessing the impact of fish oil on infection outcomes and inflammation, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Carpentier_2007 | irrelevant | 2 | 0 | The study measures the clearance of injected lipid emulsions (including fish oil) in rats to assess lipid metabolism, but does not report standard pharmacokinetic parameters (CL, V, ka) for fish oil as a drug subject. |
| popPK | Caster_1976 | irrelevant | 0 | 0 | The study is a nutritional investigation of fatty acid composition in liver lipids, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Cazzola_2007 | irrelevant | 0 | 0 | The study reports cardiovascular risk factors (lipids, oxidative stress markers) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Chan_2002 | irrelevant | 0 | 0 | The study examines the effect of fish oil on apolipoprotein B-100 kinetics, not the pharmacokinetic parameters (CL, V, ka) of fish oil itself. |
| popPK | Chan_2004 | irrelevant | 0 | 0 | The paper is a review of lipoprotein kinetics in the metabolic syndrome and mentions fish oils only as a pharmacological treatment without providing any quantitative pharmacokinetic parameters for fish oil itself. |
| popPK | Chongviriyaphan_1999 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic effects of fish oil on hyperlipidemia and proteinuria, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Claassen_1995 | not_relevant | 0 | 0 | The study investigates the physiological effects of dietary fatty acids on bone status in rats and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of fish oil. |
| popPK | Coelho_2012 | irrelevant | 0 | 0 | The study focuses on renal function and tumor growth in rats, not on the pharmacokinetic parameters (CL, V, ka, etc.) of fish oil. |
| PGx | Cole_2010 | not_relevant | 2 | 0 | The paper is a review discussing the potential of DHA for dementia prevention and mentions that effects may be APOE genotype-specific, but it does not report specific pharmacokinetic or pharmacodynamic parameter changes linked to a gene variant. |
| popPK | Corson_2008 | irrelevant | 0 | 0 | The study investigates the effect of fish oil supplementation on glucose tolerance in sows, not the pharmacokinetic parameters (CL, V, etc.) of fish oil itself. |
| popPK | Cruz-Chamorro_2011 | irrelevant | 0 | 0 | The study is an immunological investigation of dietary fish oil's effect on Listeria infection in mice, not a pharmacokinetic study, and reports no PK parameters. |
| popPK | DAmbola_1991 | irrelevant | 0 | 0 | The study investigates the immunological effects of fish oil on bacterial clearance in rabbits, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| PGx | Dagnelie_1994 | not_relevant | 0 | 0 | The study investigates the effect of fish oil on cancer cachexia in rats but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Damaiyanti_2023 | irrelevant | 0 | 0 | The paper is a narrative review discussing the metabolic and cardiovascular effects of fish oil, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Damgaard_2018 | irrelevant | 0 | 0 | The study investigates glucose homeostasis and clearance in mice fed fish oil as a dietary component, not the pharmacokinetics of fish oil itself. |
| PGx | Danthiir_2011 | not_relevant | 0 | 0 | The paper is a trial design and methodology report for a study investigating cognitive outcomes, not a report of pharmacokinetic or pharmacodynamic parameters. |
| PGx | Danthiir_2018 | not_relevant | 2 | 5 | The study reports pharmacodynamic interactions (cognitive outcomes) with APOE genotype, but does not report pharmacokinetic parameters or specific quantitative pharmacogenomic effect sizes for PK/PD metrics. |
| popPK | Dardano_2026 | irrelevant | 0 | 0 | The paper is a review on the gut-brain axis, neuroinflammation, and epilepsy, and does not contain pharmacokinetic data for fish oil. |
| PGx | Davidson_2013 | not_relevant | 4 | 2 | The paper is a review discussing the biological effects of omega-3 fatty acids and mentions FADS polymorphisms affecting plasma levels, but it does not report specific pharmacogenomic data or fitted effect sizes for fish oil PK/PD parameters. |
| popPK | Davidson_2014 | irrelevant | 0 | 0 | The paper is a review discussing the pharmacokinetics of omega-3 carboxylic acids (a specific formulation of fish oil derivatives) but does not report original quantitative PK parameters (CL, V, etc.) for the drug fish_oil itself in the provided evidence. |
| popPK | Davran_2026 | irrelevant | 0 | 0 | The paper is a narrative review of functional seafoods and marine bioactive compounds, focusing on nutritional value and pharmacological mechanisms, and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Delarue_2003 | irrelevant | 0 | 0 | The study measures glucose metabolic clearance and substrate oxidation rates, not the pharmacokinetic parameters (CL, V, ka) of the fish oil itself. |
| popPK | Delesderrier_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of fish oil on hemolysis markers and fatty acid composition, not its pharmacokinetic disposition parameters. |
| popPK | Donadio_1994 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of fish oil on renal function (serum creatinine, proteinuria) in IgA nephropathy, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Donadio_1994_2 | irrelevant | 0 | 0 | The paper is a clinical trial assessing renal function and histopathology in IgA nephropathy, not a pharmacokinetic study of fish oil. |
| popPK | Dubey_2011 | irrelevant | 0 | 0 | The study investigates lipid metabolism and peroxidation levels in hamsters fed fish oil, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil as a drug. |
| popPK | Duragkar_2024 | irrelevant | 0 | 0 | The study focuses on the antiviral activity and molecular docking of isolated fish oil compounds against SARS-CoV-2, not on the pharmacokinetic disposition of fish oil. |
| popPK | Düsing_1989 | irrelevant | 0 | 0 | The paper discusses the hemodynamic and antihypertensive effects of fish oil, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Düsing_1990 | irrelevant | 0 | 0 | The study investigates renal hemodynamics and prostaglandin metabolism, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | EFSA_2019 | irrelevant | 0 | 0 | The paper is a risk assessment of quinolizidine alkaloids in lupins and does not contain any pharmacokinetic data for fish oil. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment of hexabromocyclododecanes (HBCDDs) in food, not a pharmacokinetic study of fish oil. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment of polybrominated diphenyl ethers (PBDEs) in food and does not contain pharmacokinetic data for fish oil. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a risk assessment of ergot alkaloids in animal feed and does not contain pharmacokinetic data for fish oil. |
| popPK | EFSA_2024_3 | irrelevant | 0 | 0 | The paper is a risk assessment of tetrabromobisphenol A (TBBPA) and does not report pharmacokinetic parameters for fish oil. |
| popPK | Egerton_2022 | irrelevant | 0 | 0 | The study investigates behavioral and biochemical outcomes of fish oil supplementation in rats, not pharmacokinetic parameters. |
| popPK | Eilertsen_2021 | irrelevant | 0 | 0 | The study is a nutritional and parasitology experiment in salmon, not a pharmacokinetic study, and reports no disposition parameters for fish oil. |
| popPK | Fajdiga_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell mechanics and lipid accumulation in Jurkat cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Fatayerji_2000 | irrelevant | 0 | 0 | The study focuses on calcium homeostasis and hormonal changes in aging men, with fish oil only mentioned as a covariate for vitamin D status, not as the subject of pharmacokinetic analysis. |
| popPK | Fatima_2025 | irrelevant | 0 | 0 | The paper is a narrative review of nutraceuticals and chronic disease management that does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Fenton_2013 | irrelevant | 0 | 0 | The paper is a review of immunomodulatory effects and adverse health outcomes of omega-3 fatty acids, containing no pharmacokinetic parameters or quantitative disposition data. |
| popPK | Fernandes_2014 | irrelevant | 0 | 0 | The study evaluates the nephroprotective effects of fish oil on tacrolimus-induced toxicity in rats, reporting kidney function and histology rather than pharmacokinetic parameters for fish oil. |
| popPK | Fogueri_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of imatinib mesylate, using fish oil only as a formulation vehicle (nanoemulsion base), not as the subject drug. |
| popPK | Forrest_2013 | irrelevant | 0 | 0 | The study investigates the metabolic mechanisms of triglyceride reduction (lipolysis and VLDL clearance) in mice, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | Friedberg_1998 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials focusing on glycemic control and lipid levels, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Fritsche_1997 | irrelevant | 0 | 0 | The study investigates the immunological effects of dietary fish oil on bacterial clearance in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil as a drug. |
| popPK | Gerber_2008 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of fish oil on triglyceride levels and explicitly states it had no measurable effect on the pharmacokinetics of lopinavir, without reporting any PK parameters for fish oil itself. |
| popPK | Gillis_1992 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| popPK | Gostyńska_2023 | irrelevant | 0 | 0 | The study is a Y-site compatibility and stability test of aminoglycosides with parenteral nutrition, not a pharmacokinetic study of fish oil. |
| popPK | Grytten_2021 | irrelevant | 0 | 0 | The study reports changes in lipoprotein subclasses and lipid levels (pharmacodynamics) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Guebre-Egziabher_2013 | irrelevant | 0 | 0 | The study focuses on the metabolic and gene expression effects of fish oil supplementation in CKD patients, not on pharmacokinetic parameters like clearance or volume. |
| popPK | Guruge_2009 | irrelevant | 0 | 0 | The study is an in-vitro toxicology investigation of CYP450 induction by fish oil, not a pharmacokinetic study of fish oil disposition. |
| popPK | Gyan_2022 | irrelevant | 2 | 0 | The study reports that fish oil raised plasma levels of EPA and DHA but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil itself. |
| popPK | Haarhuis_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of TMAO, L-carnitine, and TMA following an oral carnitine challenge, not fish oil. |
| popPK | Hansen_1995 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on renal function (GFR, RPF) rather than the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Harris_1997 | irrelevant | 0 | 0 | The study measures plasma lipase activities and lipid concentrations, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Harris_2008 | irrelevant | 0 | 0 | The paper is a review of clinical and mechanistic perspectives on omega-3 fatty acids and coronary heart disease risk, containing no original pharmacokinetic data or quantitative disposition parameters for fish oil. |
| popPK | Hassanali_2010 | irrelevant | 0 | 0 | The study assesses metabolic and inflammatory effects of dietary fish oil supplementation (postprandial lipaemia, weight gain) rather than reporting pharmacokinetic disposition parameters (CL, V, ka) for fish oil as a drug. |
| popPK | Hayashida_2022 | irrelevant | 2 | 5 | The study reports absorption metrics (AUC, Cmax, Tmax) for DHA/EPA from fish oil but does not provide compartmental pharmacokinetic parameters (CL, V, ka) or a population-PK model. |
| PGx | Heras_2022 | not_relevant | 0 | 0 | The paper investigates the physiological effects of a fish-oil diet on sphingolipid metabolism and airway reactivity in mice, but does not report any pharmacogenomic interactions (gene variants affecting PK/PD) for fish oil as a drug. |
| popPK | Hippalgaonkar_2010 | irrelevant | 0 | 0 | The paper is a review of injectable lipid emulsions and does not report original quantitative pharmacokinetic parameters for fish oil. |
| popPK | Holdt_1996 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on homocysteine levels and lipid metabolism in CAPD patients, not the pharmacokinetic parameters (CL, V, etc.) of fish oil itself. |
| popPK | Homan_1990 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on renal function (GFR, ERPF) in transplant recipients, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Homan_1992 | irrelevant | 0 | 0 | The study investigates the clinical effects of fish oil on renal function and rejection episodes in transplant patients, not the pharmacokinetic parameters (CL, V, etc.) of fish oil itself. |
| PGx | Hooijmans_2008 | not_relevant | 2 | 0 | The text is a review introduction discussing the general relationship between fish oil, ApoE genotype, and Alzheimer's disease, but it does not report specific pharmacokinetic or pharmacodynamic parameters or quantitative effects of a gene variant on fish oil. |
| popPK | Hu_2019 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical outcomes (cardiovascular disease risk) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Hu_2021 | relevant | 8 | 2 | The study reports quantitative blood clearance kinetics and organ delivery parameters for fish oil-containing lipid emulsions in animal models, but specific numeric values (e.g., clearance rates, half-lives) are not explicitly listed in the provided text. |
| popPK | Hua_2020 | irrelevant | 0 | 0 | The study is a clinical trial assessing metabolic outcomes (HbA1c, lipids) of fish oil supplementation, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Huff_1992 | irrelevant | 0 | 0 | The study reports apolipoprotein B kinetic parameters (production and clearance rates) for lipoproteins, not the pharmacokinetic parameters (CL, V, ka) of the drug fish oil itself. |
| popPK | Huff_1993 | irrelevant | 0 | 0 | The study investigates the effects of fish oil on lipoprotein metabolism and enzyme activity in pigs, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Hänninen_1989 | irrelevant | 0 | 0 | The study is a dietary intervention trial measuring lipid biomarkers, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Ibi_2024 | irrelevant | 4 | 5 | The study reports bioavailability metrics (AUC, Cmax, Tmax) for fish oil formulations but lacks compartmental PK parameters (CL, V, ka) required for population-PK modeling. |
| popPK | Iizuka_2018 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fish oil on pioglitazone-induced fat accumulation in mice, not the pharmacokinetic parameters of fish oil itself. |
| popPK | Irons_2005 | irrelevant | 0 | 0 | The study is an immunological investigation of interferon-gamma signaling in mice and does not report any pharmacokinetic parameters for fish oil. |
| popPK | Jaacks_2018 | irrelevant | 0 | 0 | The study is a dietary intervention trial assessing metabolic health outcomes, not a pharmacokinetic study, and reports no disposition parameters for fish oil. |
| popPK | Jain_2006 | irrelevant | 0 | 0 | The paper is a review of pharmacological therapies for ARDS and mentions fish oil only as a therapeutic agent that failed to improve mortality, without reporting any pharmacokinetic parameters. |
| popPK | James_2014 | irrelevant | 0 | 0 | The paper is a review discussing methodological pitfalls in clinical trials and does not report any quantitative pharmacokinetic parameters for fish oil. |
| popPK | Jia_2022 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical trials assessing the effect of fish oil supplementation on asthma/wheeze incidence, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Jon_2025 | irrelevant | 0 | 0 | The paper is a review of donepezil (DPZ) nose-to-brain delivery systems and does not contain pharmacokinetic data for fish oil. |
| popPK | Kadakia_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rapamycin (the drug) delivered via fish oil nanoemulsions, not the pharmacokinetics of fish oil itself. |
| popPK | Kanae_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of curcumin, with fish oil serving only as a formulation excipient/comparator rather than the subject drug. |
| popPK | Kander_2018 | irrelevant | 0 | 0 | The study evaluates platelet function (aggregation) rather than pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Karimi_2017 | not_relevant | 0 | 0 | The study investigates the effect of fish oil on DNA methylation and explicitly states that the observed changes were not related to apolipoprotein E-4 allele frequency, indicating no pharmacogenomic effect was reported. |
| popPK | Keathley_2022 | irrelevant | 0 | 0 | The paper is a systematic review of nutrigenetic associations between omega-3 intake and lipid outcomes, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Khan_2002 | not_relevant | 2 | 5 | The study reports a pharmacodynamic effect of fish oil on LPL expression and TG levels in a specific phenotype, but does not report a pharmacogenomic effect (i.e., how a specific gene variant changes the PK/PD of the drug). |
| PGx | Khan_2012 | not_relevant | 0 | 0 | The study investigates the protective effect of fish oil on nephrotoxicity in rats but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of lipid-modifying effects (clinical outcomes) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Krebs_2010 | irrelevant | 0 | 0 | The study investigates the clinical efficacy of wormwood for IgA nephropathy and mentions fish oil only as a background context, providing no pharmacokinetic data for fish oil. |
| popPK | Kurowska_2003 | irrelevant | 0 | 0 | The study investigates the bioavailability of alpha-linolenic acid (ALA) from perilla seed oil, not the pharmacokinetics of fish oil (EPA/DHA) as the subject drug. |
| PGx | Lai_2022 | not_relevant | 0 | 0 | The paper investigates the synergistic anti-cancer effects of selenium yeast and fish oil on cisplatin resistance in cell lines, but does not report any pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of fish oil. |
| popPK | Lands_2016 | irrelevant | 0 | 0 | The paper is a review discussing the pathophysiology of cardiovascular disease and the general role of fish oil, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Laupsa-Borge_2023 | irrelevant | 0 | 0 | The study is a clinical trial measuring metabolic and lipoprotein outcomes (e.g., HDL, TAG, insulin sensitivity) following fish oil supplementation, but it does not report pharmacokinetic parameters (CL, V, ka) for the drug itself. |
| popPK | Lee_2006 | irrelevant | 0 | 0 | The paper is a review of interactions between natural health products and antiretroviral drugs, and fish oil is only mentioned as a comparator for hypertriglyceridemia without any PK parameter values. |
| popPK | Lee_2018 | irrelevant | 0 | 0 | The study focuses on the physical stabilization and encapsulation of fish oil in an oleogel system, not on pharmacokinetic parameters. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The study is a longitudinal cohort analysis of cognitive function associated with fish oil supplement use, containing no pharmacokinetic parameters or disposition data. |
| popPK | Leifert_2000 | irrelevant | 0 | 0 | The study investigates the electrophysiological and contractile effects of fish oil in rat cardiomyocytes, not its pharmacokinetic disposition parameters. |
| popPK | Leiva-Castro_2025 | irrelevant | 0 | 0 | The paper is a systematic review of nutraceuticals for rheumatoid arthritis that discusses clinical efficacy and mechanisms but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | León_2008 | irrelevant | 0 | 0 | The paper is a systematic review of clinical outcomes (mortality and arrhythmias) and does not report pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Li_1991 | irrelevant | 0 | 0 | The study measures platelet adhesion and fatty acid distribution, not pharmacokinetic parameters like clearance or volume. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of a fish oil diet on macrophage efferocytosis in mice, not the pharmacokinetic disposition parameters of fish oil. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study measures erythrocyte membrane fatty acid concentrations (biomarkers) rather than reporting pharmacokinetic parameters (CL, V, ka) for fish oil. |
| PGx | Liao_2020 | not_relevant | 0 | 0 | The paper investigates the effect of fish oil on gefitinib resistance in cancer cells, not the pharmacokinetics or pharmacodynamics of fish oil itself based on genetic variants. |
| popPK | Lituma-González_2025 | irrelevant | 0 | 0 | The paper is a computational study on fatty acid binding to ACE2 and does not report pharmacokinetic parameters for fish oil. |
| popPK | Llop-Talaveron_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phytosterols (impurities) in lipid emulsions, not the pharmacokinetic parameters (CL, V, etc.) of fish oil itself. |
| popPK | MacLeod_1994 | irrelevant | 0 | 0 | The study investigates the physiological effects of fish oil on vascular contraction and relaxation in rat arteries, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| popPK | Mahmood_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of colonic secretion and permeability, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Makay_2011 | irrelevant | 0 | 0 | The study investigates the effect of omega-3 fatty acids on serum lactate levels and clinical outcomes, not the pharmacokinetic parameters (CL, V, etc.) of fish oil. |
| popPK | Marsen_1992 | irrelevant | 2 | 0 | The study reports plasma concentration changes over time (accumulation) but does not provide quantitative compartmental PK parameters (CL, V, ka) or a population PK model. |
| popPK | Martindale_2016 | irrelevant | 0 | 0 | This is a narrative review discussing the anti-inflammatory mechanisms of fish oils and specialized proresolving molecules, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Maruani_2019 | irrelevant | 0 | 0 | The paper is a clinical review of fish oil as a therapeutic intervention for psoriasis and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Mateu_2017 | irrelevant | 0 | 0 | The paper is a review of clinical effects (liver, respiratory, safety) of fish oil lipid emulsions and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | McCarty_2004 | irrelevant | 0 | 0 | The paper is a narrative review discussing the pathogenicity of triglycerides and dietary effects, with no quantitative pharmacokinetic parameters (CL, V, ka, etc.) reported for fish oil. |
| popPK | Menchetti_2018 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fish oil supplementation on insulin sensitivity in rabbits, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | Miller_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of metabolic pathways and enzyme inhibition, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Mills_1989 | irrelevant | 0 | 0 | The study investigates the physiological effects of fish oil on blood pressure in rats, not its pharmacokinetic parameters (CL, V, etc.). |
| popPK | Mills_2011 | irrelevant | 0 | 0 | The study is a neuroprotective efficacy trial in rats measuring serum fatty acid levels and histological markers, not a pharmacokinetic study reporting disposition parameters (CL, V, ka, etc.) for fish oil. |
| PGx | Minihane_2016 | not_relevant | 2 | 1 | The paper is a narrative review discussing the potential influence of genotypes on EPA/DHA status, but it does not report original quantitative pharmacokinetic or pharmacodynamic data for a specific drug intervention. |
| popPK | Mischley_2026 | irrelevant | 0 | 0 | The study is an observational cohort analysis of Parkinson's disease symptom trajectories and does not report any pharmacokinetic parameters for fish oil. |
| PGx | Mohan_1991 | not_relevant | 0 | 0 | The study investigates the metabolic effects of fish oil in lean vs. obese rats (phenotypic difference) rather than a specific genetic variant (genotype) affecting PK/PD parameters. |
| popPK | Mohan_2019 | irrelevant | 0 | 0 | The study investigates the molecular mechanisms of CMPF (a metabolite) on lipid metabolism and insulin resistance, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| PGx | Morais_2011 | not_relevant | 0 | 0 | The study investigates transcriptomic responses to dietary fish oil replacement in salmon, not the pharmacokinetics or pharmacodynamics of fish oil as a drug in humans. |
| PGx | Morais_2012 | not_relevant | 0 | 0 | The paper studies the effect of fish oil as a dietary component on the transcriptome and proteome of salmon, not the pharmacokinetics or pharmacodynamics of fish oil as a drug in humans. |
| popPK | Morris_1993 | irrelevant | 0 | 0 | The paper is a meta-analysis of blood pressure effects (pharmacodynamics) and does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Morris_1994 | irrelevant | 0 | 0 | The paper is a review of the effect of dietary fats on blood pressure and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Mozaffarian_2008 | irrelevant | 0 | 0 | The paper is a review of epidemiological and clinical trial data regarding the prevention of coronary heart disease and sudden cardiac death, containing no pharmacokinetic parameters or quantitative disposition data for fish oil. |
| popPK | Murphy_1999 | irrelevant | 0 | 0 | The study measures gene expression (LPL mRNA) and enzyme activity, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Myrmel_2016 | irrelevant | 0 | 0 | The study investigates the accumulation of persistent organic pollutants (POPs) in mice fed fish-oil-based diets, rather than the pharmacokinetics of fish oil itself. |
| popPK | Ng_2016 | irrelevant | 0 | 0 | The study investigates the pathophysiology of parenteral nutrition-associated liver disease (PNALD) in preterm pigs using fish oil as a lipid emulsion component, but it does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil itself. |
| popPK | Nolin_1999 | irrelevant | 0 | 0 | The paper is a clinical review of IgA nephropathy management that recommends fish oil as a therapeutic agent but does not report any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Noto_2025 | irrelevant | 0 | 0 | The paper is a narrative review of cerebral amyloid angiopathy and does not contain pharmacokinetic data for fish oil. |
| popPK | Nyby_2005 | irrelevant | 0 | 0 | The study is a mechanistic/physiological investigation of vascular function and oxidative stress in rats, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Olendzki_2011 | irrelevant | 0 | 0 | The study reports lipid profile changes (cholesterol, triglycerides) in rheumatoid arthritis patients, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Ouguerram_2006 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on lipoprotein (apoB100) metabolism kinetics, not the pharmacokinetic disposition parameters (CL, V, ka) of the fish oil itself. |
| popPK | Owen_2004 | irrelevant | 0 | 0 | The study measures tissue fatty acid composition (incorporation) rather than pharmacokinetic parameters like clearance, volume, or half-life. |
| popPK | Pahlavani_2020 | irrelevant | 0 | 0 | The study investigates metabolic outcomes (glucose tolerance, body weight, energy expenditure) of EPA supplementation in mice but does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review of marine by-products for cosmetic applications and does not report any pharmacokinetic parameters for fish oil. |
| popPK | Parikh_2020 | relevant | 9 | 2 | The study reports PK parameters (half-life) for fish oil components (EPA/DHA) in humans, but specific numeric values are not present in the provided text. |
| popPK | Patursson_2021 | irrelevant | 0 | 0 | The study is a clinical trial assessing nutritional outcomes (weight, QoL) and does not report pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Pelikánová_1992 | irrelevant | 0 | 0 | The study examines the metabolic effects of fish oil on insulin secretion and glucose homeostasis, not the pharmacokinetic disposition parameters (CL, V, ka) of the drug itself. |
| popPK | Pelikánová_1993 | irrelevant | 0 | 0 | The study examines metabolic effects (glucose homeostasis) rather than pharmacokinetic disposition parameters (CL, V, ka) for fish oil. |
| popPK | Pettersson_1994 | irrelevant | 0 | 0 | The study reports clinical outcomes (GFR, proteinuria) in IgA nephropathy patients, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Pokimica_2026 | irrelevant | 0 | 0 | The study is a nutrigenomic trial measuring plasma fatty acid composition changes, not a pharmacokinetic study reporting disposition parameters (CL, V, ka) for fish oil. |
| popPK | Pscheidl_1992 | irrelevant | 0 | 0 | The study measures hemodynamic and metabolic effects (blood flow, lactate clearance) of fish oil in an endotoxemic rat model, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Qi_2002 | irrelevant | 2 | 0 | The study investigates the clearance of lipid emulsions enriched with fish oil as a vehicle/comparator rather than the pharmacokinetic parameters of fish oil itself, and no specific numeric PK values (CL, V, t1/2) are provided in the text. |
| popPK | Qi_2003 | irrelevant | 2 | 0 | The study reports fractional catabolic rates (FCR) and tissue uptake of lipid emulsion particles in mice, not standard pharmacokinetic parameters (CL, V, ka) for fish oil as a drug. |
| popPK | Qi_2006 | irrelevant | 2 | 0 | The study investigates the pharmacokinetics of lipid emulsion particles (LCT/MCT) with fish oil as a minor component, rather than the systemic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Qi_2008 | irrelevant | 2 | 0 | The study investigates the metabolic effects of fish oil on triglyceride levels and clearance of lipid emulsions in mice, but does not report pharmacokinetic parameters (CL, V, ka) for fish oil itself. |
| popPK | Quan_2026 | irrelevant | 0 | 0 | The study reports changes in endothelial biomarkers and fatty acid levels, not pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Ramalingam_2018 | irrelevant | 0 | 0 | The study investigates metabolic health outcomes (glucose clearance, adiposity) in mice, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | Ramalingam_2021 | irrelevant | 0 | 0 | The study investigates metabolic health outcomes (weight, glucose, inflammation) in mice, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | Ramalingam_2024 | irrelevant | 0 | 0 | The study is a metabolic/physiological analysis in mice measuring body weight and gene expression, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for fish oil. |
| popPK | Ramos_2019 | irrelevant | 0 | 0 | The study is a toxicological/therapeutic evaluation of fish oil in a sepsis model, not a pharmacokinetic study, and reports no PK parameters. |
| PGx | Rani_2021 | not_relevant | 0 | 0 | The study investigates the effect of fish oil on 5-Fluorouracil pharmacokinetics and resistance mechanisms, but does not report any pharmacogenomic effects (gene variants) on fish oil parameters. |
| popPK | Read_2001 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of fish oil on vascular reactivity and thromboxane levels, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil. |
| popPK | Reed_2014 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of fish oil for rheumatoid arthritis, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Ren_2017 | irrelevant | 0 | 0 | The study investigates the mechanism of amyloid-β clearance via the glymphatic system in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| popPK | Richard_2006 | irrelevant | 0 | 0 | The study investigates lipid metabolism and gene expression in rainbow trout, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil as a drug. |
| popPK | Rimmen_2024 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fish oil on serum cholesterol and bile acid excretion, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Roche_1999 | irrelevant | 0 | 0 | The paper is a review discussing the metabolic effects of fish oil on triglycerides and lipoproteins, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Rossing_1996 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of fish oil on renal and lipid outcomes, not its pharmacokinetic disposition parameters. |
| popPK | Sajjadi_2024 | irrelevant | 0 | 0 | The paper is a review on the physicochemical stability and formulation of tacrolimus, not a pharmacokinetic study of fish oil. |
| PGx | Santativongchai_2022 | not_relevant | 0 | 0 | The study investigates the effects of crocodile oil on liver enzymes in rats and does not report pharmacogenomic effects on the PK/PD of fish oil. |
| popPK | Santos_2023 | irrelevant | 0 | 0 | The paper is a nutritional review comparing sardine consumption to fish oil supplementation regarding the omega-3 index, and does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Saraswathi_2017 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of n-3 fatty acids on liver disease mechanisms (PXR/FXR signaling) in mice and does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Saso_1999 | irrelevant | 0 | 0 | The study investigates the mechanism of action (protein denaturation inhibition) in vitro and ex vivo, not pharmacokinetic parameters. |
| popPK | Saso_1999_2 | irrelevant | 0 | 0 | The study investigates the mechanism of action (protein stabilization) of fish oil in rats, not its pharmacokinetic disposition parameters. |
| popPK | Satokar_2022 | irrelevant | 0 | 0 | The study is a toxicity and dose-response assessment in rats, not a pharmacokinetic study, and reports no quantitative disposition parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Scharschmidt_1987 | irrelevant | 0 | 0 | The study investigates the physiological effects of fish oil on renal function (creatinine, GFR, PGE2) in rats, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Scheurlen_1993 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of fish oil on platelet aggregation (EC50, Hill coefficient) rather than reporting pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Schiele_1999 | irrelevant | 0 | 0 | The paper is a clinical review of therapeutic trials for IgA nephropathy and does not report any pharmacokinetic parameters for fish oil. |
| popPK | Seidner_2005 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of a fish oil supplement in ulcerative colitis and does not report any pharmacokinetic parameters. |
| popPK | Semplicini_1994 | irrelevant | 0 | 0 | The paper is a review of the cardiovascular effects of fish oil (n-3 fatty acids) and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Sen_2020 | irrelevant | 0 | 0 | The study focuses on a dose-finding algorithm for cancer prevention based on a biomarker (PGE2) response, not on the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| popPK | Shashikumar_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of hepatoprotective effects in primary hepatocyte cultures, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Shehzad_2021 | irrelevant | 0 | 0 | The study focuses on the formulation and oxidative stability of fish oil nanoemulsions, not on pharmacokinetic parameters. |
| popPK | Shei_2018 | irrelevant | 0 | 0 | The study evaluates the effect of a marine oil supplement on pulmonary function in humans and does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for fish oil. |
| popPK | Simoens_2008 | irrelevant | 2 | 0 | The study measures plasma triacylglycerol clearance and fatty acid incorporation rates in a crossover trial, but does not report standard compartmental PK parameters (CL, V, ka) for fish oil as a drug. |
| popPK | Sinha_1990 | irrelevant | 0 | 0 | The study investigates the physiological effects of a fish oil diet on glomerular function and lipid profiles in diabetic rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| popPK | Sittiprapaporn_2022 | irrelevant | 0 | 0 | The study is a clinical trial assessing cognitive function and ERP changes, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Skibinski_2016 | irrelevant | 0 | 0 | The study is an in-vitro formulation and cytotoxicity study of DHA liposomes, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Skulas-Ray_2015 | irrelevant | 0 | 0 | The study reports changes in apolipoprotein and lipoprotein concentrations (pharmacodynamics) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Somova_1999 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fish oil on insulin sensitivity and glucose utilization, not the pharmacokinetic disposition parameters (CL, V, ka) of fish oil itself. |
| popPK | Song_2018 | irrelevant | 0 | 0 | The study reports changes in serum biomarkers (fatty acids, lipids, glucose) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |
| PGx | Song_2023 | not_relevant | 0 | 0 | The paper studies the effect of dietary cholesterol supplementation on fish physiology and gene expression, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of fish oil. |
| popPK | Stacpoole_1989 | irrelevant | 0 | 0 | The study reports metabolic effects (lipids, glucose) of dietary fish oil, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Stoutjesdijk_2018 | irrelevant | 0 | 0 | The study reports dose-response relationships for DHA/EPA concentrations in blood and milk, not pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Sun_2007 | irrelevant | 0 | 0 | The paper focuses on the stereochemistry and anti-inflammatory properties of Resolvin D1, not the pharmacokinetic parameters of fish oil. |
| popPK | Swanson_1986 | irrelevant | 0 | 0 | The study investigates the modification of cardiac lipid and fatty acid composition (tissue distribution/biochemistry) rather than reporting pharmacokinetic parameters like clearance, volume, or half-life. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for fish oil. |
| popPK | Tall_2022 | irrelevant | 0 | 0 | The paper is a review discussing dyslipidemia mechanisms and therapeutic targets, mentioning fish oils only as a comparator class without reporting any quantitative pharmacokinetic parameters. |
| PGx | Tall_2022 | not_relevant | 0 | 0 | The text is a review discussing dyslipidemia and new therapeutic targets (APOC3, ANGPTL3) and does not report pharmacogenomic effects on the PK/PD of fish oil. |
| popPK | Tan_2021 | irrelevant | 0 | 0 | The study focuses on laboratory interference (analytical chemistry) of fish oil emulsions, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Teague_2014 | irrelevant | 0 | 0 | The study investigates the immunological effects of EPA and DHA on B-cells in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of fish oil. |
| popPK | Tenikoff_2005 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of inflammatory bowel disease in mice where fish oil is used only as a comparator, with no pharmacokinetic parameters reported. |
| popPK | Tesser_2021 | irrelevant | 2 | 0 | The study reports tissue and plasma concentrations of fatty acids (omega-3 PUFAs) rather than standard pharmacokinetic parameters (CL, V, ka) for the drug fish oil itself. |
| popPK | Thaiss_1990 | irrelevant | 0 | 0 | The study investigates the effects of dietary fish oil on glomerular prostanoid formation and hemodynamics in rats, not the pharmacokinetic parameters (CL, V, ka) of fish oil itself. |
| popPK | Ton_2005 | irrelevant | 2 | 1 | The study investigates the pharmacokinetics of lipid emulsion particles (triglycerides) in mice, not the systemic pharmacokinetic parameters (CL, V, ka) of fish oil as a specific drug entity in humans. |
| popPK | Tunnicliffe_2024 | irrelevant | 0 | 0 | This is a clinical review of IgA nephropathy treatments where fish oil is mentioned only as a therapeutic intervention with clinical outcomes, not as a subject of pharmacokinetic analysis. |
| popPK | Turck_2026 | irrelevant | 0 | 0 | The paper is a safety assessment of DHA intake focusing on adverse effects (bleeding, glucose, lipids) and does not report pharmacokinetic parameters (CL, V, ka) for fish oil. |
| popPK | Uchiyama-Tanaka_2010 | irrelevant | 0 | 0 | The study reports clinical outcomes (creatinine, proteinuria) for EPA supplementation in IgA nephropathy patients, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| PGx | Vallejo-Vaz_2020 | not_relevant | 0 | 0 | The paper is a review of triglycerides and cardiovascular risk, mentioning fish oil only in the context of lipid-lowering comparisons, and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Varona_2023 | irrelevant | 0 | 0 | The paper is a food science study on the antioxidant activity of peptides in fish oil emulsions and mayonnaise, not a pharmacokinetic study of fish oil as a drug. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review of nanoemulsion formulation and physicochemical properties, not a pharmacokinetic study, and contains no PK parameters for fish oil. |
| popPK | Viswanathan_2017 | irrelevant | 2 | 0 | The paper describes a bioanalytical method for quantifying EPA/DHA ethyl esters and mentions a PK study, but no quantitative PK parameters (CL, V, etc.) are provided in the evidence. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The paper is a review of dietary supplements' effects on coagulation and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for fish oil. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of lipid profile changes (triglycerides, cholesterol) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a traditional Chinese medicine intervention for psoriasis and diabetes, not a pharmacokinetic study of fish oil. |
| popPK | Watts_2006 | irrelevant | 0 | 0 | The paper is a review of lipoprotein kinetics (apoB/apoA-I) and does not report standard pharmacokinetic parameters (CL, V, ka) for fish oil itself. |
| popPK | Weisburger_1997 | irrelevant | 0 | 0 | The paper is a mechanistic review of dietary fat and cancer risk, containing no pharmacokinetic parameters or quantitative disposition data for fish oil. |
| popPK | Wen_2021 | irrelevant | 0 | 0 | The paper is a materials science study on antioxidant packaging for fish oil, not a pharmacokinetic study of fish oil as a drug. |
| popPK | Wilburn_2004 | irrelevant | 0 | 0 | The paper is a review of antihypertensive efficacy and explicitly states it does not focus on pharmacokinetics, containing no PK parameters. |
| popPK | Wise_2018 | irrelevant | 0 | 0 | The study is an epidemiological analysis of dietary fat intake and fertility outcomes, not a pharmacokinetic study of fish oil. |
| popPK | Xin_2015 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies on vegetable oil intake and breast cancer risk, not a pharmacokinetic study of fish oil. |
| popPK | Yadav_2014 | irrelevant | 0 | 0 | The study evaluates neurosensorial and oxidative status outcomes in rats, not pharmacokinetic parameters (CL, V, ka, etc.) for fish oil. |
| popPK | Yan_2020 | irrelevant | 0 | 0 | The study investigates the mechanism of action of fish oil on amyloid-beta clearance in a mouse model, not the pharmacokinetic disposition parameters (CL, V, ka) of the fish oil itself. |
| popPK | Yang_2005 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of seal oil on ciclosporin toxicity, not the pharmacokinetics of fish oil. |
| popPK | Yang_2013 | irrelevant | 0 | 0 | The study measures fat absorption and stool characteristics in premature infants, not pharmacokinetic parameters (CL, V, ka) for fish oil. |
| PGx | Yaqoob_2003 | not_relevant | 2 | 0 | The paper is a general review of fatty acids and immune response that mentions diet-genotype interactions only as a conceptual area, without reporting specific pharmacogenomic data or quantitative PK/PD effects for fish oil. |
| popPK | Ye_2002 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of vascular dilation and channel activation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Yesiltas_2022 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Ying_2021 | irrelevant | 0 | 0 | The paper is a review of lipoprotein metabolism and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for fish oil. |
| popPK | Yorek_2017 | irrelevant | 0 | 0 | The study is a pharmacodynamic/efficacy trial in mice focusing on neuropathy endpoints, not a pharmacokinetic study reporting disposition parameters for fish oil. |
| popPK | Yun_1991 | irrelevant | 0 | 0 | The study is a pharmacodynamic/toxicology assessment of graft arteriosclerosis in rabbits, not a pharmacokinetic study, and reports no PK parameters for fish oil. |
| popPK | Zhang_2007 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on swimming endurance in mice, not its pharmacokinetic parameters. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The study is a randomized controlled trial measuring biomarkers (FAS and Ki-67) in prostate tissue, not a pharmacokinetic study reporting quantitative disposition parameters for fish oil. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of fish oil on the glymphatic pathway in TBI mice, not its pharmacokinetic disposition parameters. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper analyzes fatal adverse events of rivaroxaban and aspirin and mentions fish oil only as a non-genetic risk factor for bleeding, without reporting any pharmacogenomic effects on PK or PD parameters. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study is an epidemiological analysis of dietary omega-3 intake and mortality/CKM severity, not a pharmacokinetic study of fish oil. |
| popPK | do_2021 | irrelevant | 0 | 0 | The paper is a review discussing the cardiovascular effects and placebo bias in clinical trials of Omega-3 fatty acids, containing no pharmacokinetic parameters or quantitative disposition data. |
| popPK | unknown_2026 | irrelevant | 0 | 0 | The paper is a narrative review of lipid biomarkers and clinical outcomes in kidney disease, containing no pharmacokinetic modeling or quantitative disposition parameters (CL, V, ka) for fish oil. |
| popPK | Ávila-Gandía_2020 | irrelevant | 0 | 0 | The study is a performance trial measuring physiological outcomes (power output, oxygen consumption) rather than pharmacokinetic parameters (CL, V, ka) for fish oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfish_oil%5D&amp;body=Drug%3A%20fish_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fish_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
