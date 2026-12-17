<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Olive oil&quot;}]"></div>

# Olive oil

- **generic name:** Olive oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09567](https://go.drugbank.com/drugs/DB09567) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Olive_oil">Wikipedia</a></small></p>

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
| 2026-12-15 02:43 | 1:09:35 | 0/0/0 | 0/0/0 | 0/0/0 | 2,148,960/54,278 | einfracz / qwen3.8-27b | 67 | 25/42 | 67/0 | 0 |

## Coverage

- **PubMed hits:** 652 matched, 315 returned
- **screened:** 64  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Brouwer_1993.pdf` | Brouwer CB et al., Different clearance of intravenously ad…, The American journal of cli… (1993) | popPK | 8 | [10.1093/ajcn/57.4.533](https://doi.org/10.1093/ajcn/57.4.533) | [8460608](https://pubmed.ncbi.nlm.nih.gov/8460608) | The study reports quantitative PK parameters (K1, K2) for olive oil emulsion in humans, but the specific numeric values are not present in the provided abstract text. |
| `Darakjian_2021.pdf` | Darakjian LI et al., Spontaneous In Vitro and In Vivo Intera…, ACS pharmacology & translat… (2021) | popPK | 8 | [10.1021/acsptsci.0c00166](https://doi.org/10.1021/acsptsci.0c00166) | [33615171](https://pubmed.ncbi.nlm.nih.gov/33615171) | The paper describes in vivo PK disposition studies of oleocanthal (an olive oil component) in mice, but the specific numeric parameter values are not present in the provided evidence. |
| `Babić_2019.pdf` | Babić S et al., Toxicity evaluation of olive oil mill w…, The Science of the total en… (2019) | pd | 5 | [10.1016/j.scitotenv.2019.06.046](https://doi.org/10.1016/j.scitotenv.2019.06.046) | [31412527](https://www.ncbi.nlm.nih.gov/pubmed/31412527) | metadata signals extractable PD data (EC50) |
| `Tanaka_2001.pdf` | Tanaka E, Chlorzoxazone: a probe drug the metabol…, Human & experimental toxico… (2001) | pd | 5 | [10.1191/096032701682692937](https://doi.org/10.1191/096032701682692937) | [11727787](https://www.ncbi.nlm.nih.gov/pubmed/11727787) | metadata signals extractable PD data (IC50) |
| `Ahmadi_2020.pdf` | Ahmadi SM et al., Structure-Antioxidant Activity Relation…, Journal of food science (2020) | pd | 4 | [10.1111/1750-3841.14994](https://doi.org/10.1111/1750-3841.14994) | [31957877](https://www.ncbi.nlm.nih.gov/pubmed/31957877) | metadata signals extractable PD data (IC50) |
| `Ait_2025.pdf` | Ait Si Said C et al., Photoprotective bioactives from Olive m…, Environmental technology (2025) | pd | 4 | [10.1080/09593330.2025.2544950](https://doi.org/10.1080/09593330.2025.2544950) | [40818933](https://www.ncbi.nlm.nih.gov/pubmed/40818933) | metadata signals extractable PD data (IC50) |
| `Ben_2018.pdf` | Ben Bacha A et al., Inhibitory effects of various solvent e…, Cellular and molecular biol… (2018) | pd | 4 |  | [30403596](https://www.ncbi.nlm.nih.gov/pubmed/30403596) | metadata signals extractable PD data (IC50) |
| `Brosnan_2007.pdf` | Brosnan RJ et al., Ammonia has anesthetic properties, Anesthesia and analgesia (2007) | pd | 4 | [10.1213/01.ane.0000264072.97705.0f](https://doi.org/10.1213/01.ane.0000264072.97705.0f) | [17513636](https://www.ncbi.nlm.nih.gov/pubmed/17513636) | metadata signals extractable PD data (EC50) |
| `Guo_2014.pdf` | Guo J et al., Comparison of subarachnoid anesthetic e…, International journal of cl… (2014) | pd | 4 |  | [25674241](https://www.ncbi.nlm.nih.gov/pubmed/25674241) | metadata signals extractable PD data (EC50) |
| `Heidari_2020.pdf` | Heidari SM et al., Identifying alternative solvents for C6…, Journal of hazardous materi… (2020) | pd | 4 | [10.1016/j.jhazmat.2020.122337](https://doi.org/10.1016/j.jhazmat.2020.122337) | [32172058](https://www.ncbi.nlm.nih.gov/pubmed/32172058) | metadata signals extractable PD data (EC50) |
| `Joumaa_2026.pdf` | Joumaa C et al., Exploring bioactive compounds in functi…, Natural product research (2026) | pd | 4 | [10.1080/14786419.2026.2740601](https://doi.org/10.1080/14786419.2026.2740601) | [42829344](https://www.ncbi.nlm.nih.gov/pubmed/42829344) | metadata signals extractable PD data (IC50) |
| `Pinho_2017.pdf` | Pinho IA et al., Phytotoxicity assessment of olive mill…, Chemosphere (2017) | pd | 4 | [10.1016/j.chemosphere.2017.07.002](https://doi.org/10.1016/j.chemosphere.2017.07.002) | [28697431](https://www.ncbi.nlm.nih.gov/pubmed/28697431) | metadata signals extractable PD data (EC50) |
| `Schiavone_2026.pdf` | Schiavone C et al., Novel antioxidant-active food packaging…, Food chemistry (2026) | pd | 4 | [10.1016/j.foodchem.2026.147951](https://doi.org/10.1016/j.foodchem.2026.147951) | [41564784](https://www.ncbi.nlm.nih.gov/pubmed/41564784) | metadata signals extractable PD data (EC50) |
| `Won_2006.pdf` | Won A et al., Hypothermia decreases ethanol MAC in ra…, Journal of anesthesia (2006) | pd | 4 | [10.1007/s00540-006-0412-y](https://doi.org/10.1007/s00540-006-0412-y) | [16897251](https://www.ncbi.nlm.nih.gov/pubmed/16897251) | metadata signals extractable PD data (EC50) |
| `de_1999.pdf` | de la Puerta R et al., Inhibition of leukocyte 5-lipoxygenase…, Biochemical pharmacology (1999) | pd | 4 | [10.1016/s0006-2952(98)00320-7](https://doi.org/10.1016/s0006-2952(98)00320-7) | [9933033](https://www.ncbi.nlm.nih.gov/pubmed/9933033) | metadata signals extractable PD data (EC50) |
| `Gressani_2000.pdf` | Gressani KM et al., Prenatal toxicity and lack of carcinoge…, Toxicological sciences : an… (2000) | pgx | 7 | [10.1093/toxsci/55.2.407](https://doi.org/10.1093/toxsci/55.2.407) | [10828274](https://www.ncbi.nlm.nih.gov/pubmed/10828274) | metadata signals extractable PGX data (Cyp1a1, PK/PD-context) |

<sub>queue written 2026-12-15 02:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, using olive oil only as a vehicle/comparator for the commercial solution, not as the subject drug. |
| popPK | Abdallah_2022 | irrelevant | 0 | 0 | The study is a mechanistic investigation of neuroinflammation and amyloid-beta pathology in mice, not a pharmacokinetic study of olive oil. |
| PGx | Abdel-Rasol_2026 | not_relevant | 0 | 0 | The paper studies atorvastatin and CoQ10, not olive oil, and does not report pharmacogenomic effects. |
| popPK | Abdel-Sayed_2008 | irrelevant | 0 | 0 | The study investigates lipid metabolism and oxidation rates using olive oil as a tracer, not the pharmacokinetic disposition parameters (CL, V, etc.) of olive oil as a drug. |
| popPK | Abdelli_2019 | irrelevant | 0 | 0 | The paper describes the production and antimicrobial/antitumor activity of a biosurfactant from a bacterium isolated from olive oil-contaminated soil, and does not report any pharmacokinetic parameters for olive oil. |
| popPK | Abia_1999 | irrelevant | 2 | 0 | The study analyzes the composition and clearance rates of specific triacylglycerol molecular species in lipoproteins, not the pharmacokinetic parameters (CL, V, ka) of olive oil as a single drug entity. |
| popPK | Abia_2003 | irrelevant | 0 | 0 | The study investigates the distribution of fatty acids in lipoproteins after dietary oil intake, not the pharmacokinetic parameters (CL, V, etc.) of olive oil as a drug. |
| popPK | Aggarwal_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of olanzapine, with olive oil used only as a permeation enhancer, not as the subject drug. |
| popPK | Ahmadi_2020 | irrelevant | 0 | 0 | The paper investigates the antioxidant activity of luteolin and catechin in olive oil, not the pharmacokinetics of olive oil as a drug. |
| popPK | Ait_2025 | irrelevant | 0 | 0 | The study focuses on the antimicrobial, antioxidant, and photoprotective properties of olive mill wastewater extracts, not the pharmacokinetics of olive oil. |
| PGx | Al-Sowayan_2026 | not_relevant | 0 | 0 | The paper studies the toxicological effects of a fragrance formulation in rats, using olive oil only as a vehicle, and does not report pharmacogenomic effects on the PK/PD of olive oil. |
| popPK | Al_2014 | irrelevant | 0 | 0 | The study investigates the effects of hormones on acylation stimulating protein (ASP) levels using olive oil as a dietary fat load, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Alemán-Jiménez_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxytyrosol (a compound) delivered via olive oil, not the pharmacokinetics of olive oil itself as a drug. |
| popPK | Ali_2017 | irrelevant | 0 | 0 | The paper describes the synthesis of graphene oxide-polystyrene capsules using olive oil as a template material, not a pharmacokinetic study of olive oil as a drug. |
| popPK | Alia_2020 | irrelevant | 0 | 0 | The study focuses on quantum chemical calculations of lipophilicity for antimalarial drugs, using olive oil only as a solvent for partition coefficient calculations, not as the subject drug for PK analysis. |
| popPK | Alkhatib_2020 | irrelevant | 0 | 0 | The paper is a review of functional foods and lifestyle for antiviral prevention, containing no pharmacokinetic data or quantitative disposition parameters for olive oil. |
| popPK | Alm-Eldeen_2017 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle/comparator in a toxicology study of propolis and aflatoxin B1, with no pharmacokinetic parameters reported. |
| popPK | Amiri_2020 | irrelevant | 0 | 0 | The paper is a systematic review of canola oil's effects on cardiovascular risk factors, where olive oil is only a comparator, and no pharmacokinetic parameters are reported. |
| popPK | Amudha_2007 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for drug administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Anuar_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ibuprofen using olive oil as a formulation excipient, not olive oil as the subject drug. |
| PGx | Asgarshamsi_2023 | not_relevant | 0 | 0 | The paper is a theoretical study of oleocanthal metabolism using DFT and docking, with no mention of gene variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Asghar_2022 | irrelevant | 0 | 0 | The study focuses on the formulation of ciprofloxacin, where olive oil is used only as a lipid excipient, not as the subject drug for pharmacokinetic analysis. |
| popPK | Babić_2019 | irrelevant | 0 | 0 | The study is an ecotoxicity assessment of olive oil mill wastewater, not a pharmacokinetic study of olive oil. |
| popPK | Babu_2020 | irrelevant | 0 | 0 | The paper is a review of β-sitosterol, not olive oil, and does not report quantitative PK parameters for olive oil. |
| PGx | Badad_2021 | not_relevant | 0 | 0 | The paper investigates DNA methylation in olive trees affecting the sensory quality of olive oil, not the pharmacokinetics or pharmacodynamics of olive oil in humans. |
| PGx | Balakina_2016 | not_relevant | 0 | 0 | The paper studies the effect of flavonoids on gene expression in rats and uses olive oil only as a vehicle for CCl4, not as the drug of interest for pharmacogenomic analysis. |
| popPK | Baleka_2019 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for a topical antiviral treatment where olive oil is merely a vehicle, and no pharmacokinetic parameters are reported. |
| popPK | Barden_2016 | irrelevant | 0 | 0 | The study investigates the effect of n-3 fatty acids on telomere length, using olive oil only as a placebo control, and does not report any pharmacokinetic parameters for olive oil. |
| popPK | Barthelmebs_1993 | irrelevant | 0 | 0 | The study investigates the renal vascular effects of cyclosporin A, using olive oil only as a vehicle/comparator, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Batarseh_2017 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of oleocanthal's effect on cell toxicity, not a pharmacokinetic study of olive oil. |
| popPK | Bellavia_2016 | irrelevant | 0 | 0 | The study is an epidemiological analysis of Mediterranean diet adherence and survival, not a pharmacokinetic study of olive oil. |
| popPK | Ben_2018 | irrelevant | 0 | 0 | The study investigates the enzyme inhibitory activity of plant extracts, using olive oil only as a substrate for lipase assays, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Bennani_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, with olive oil serving only as a covariate for food/lipid intake rather than the subject drug. |
| PGx | Boldry_2020 | not_relevant | 0 | 0 | The paper studies the effect of PEITC on 1,3-butadiene metabolism, not the pharmacokinetics or pharmacodynamics of olive oil. |
| PGx | Boronat_2019 | not_relevant | 0 | 0 | The study investigates the pharmacogenomics of tyrosol (a phenolic compound) and its conversion to hydroxytyrosol, not the pharmacokinetics or pharmacodynamics of olive oil itself. |
| popPK | Botham_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lipoprotein lipase activity on chylomicrons, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for olive oil as a drug. |
| popPK | Botham_2013 | irrelevant | 0 | 0 | The paper is a review of postprandial lipoproteins and vascular homeostasis, not a pharmacokinetic study of olive oil. |
| popPK | Bouguerra_2022 | irrelevant | 0 | 0 | The paper describes the chemical synthesis of hydroxytyrosol from tyrosol and its in vitro antioxidant/antimicrobial properties, containing no pharmacokinetic data for olive oil or its components. |
| PGx | Božić_2026 | not_relevant | 0 | 0 | The paper is a review of the chemistry and dietary relevance of minor lipophilic constituents in olive oil, not a study on pharmacogenomic effects on PK/PD parameters. |
| popPK | Brosnan_2007 | irrelevant | 0 | 0 | The study investigates the anesthetic properties of ammonia, using olive oil only as a reference solvent for partition coefficient calculations, not as the subject drug for pharmacokinetic analysis. |
| popPK | Brouwer_1993 | relevant | 8 | 2 | The study reports quantitative PK parameters (K1, K2) for olive oil emulsion in humans, but the specific numeric values are not present in the provided abstract text. |
| popPK | Brown_1991 | irrelevant | 0 | 0 | The study investigates the effect of olive oil supplementation on postprandial lipemia (triacylglyceride levels) in humans, not the pharmacokinetic disposition parameters (CL, V, ka) of olive oil itself. |
| popPK | Bábíčková_2015 | irrelevant | 0 | 0 | The study investigates the renal effects of prenatal testosterone in rats, using olive oil only as a vehicle/comparator, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Calcatierra_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on synthetic phenolic compounds, mentioning olive oil only as a source of a comparator antioxidant (hydroxytyrosol), and contains no pharmacokinetic data for olive oil. |
| PGx | Campos_2016 | not_relevant | 0 | 0 | The paper studies propofol metabolism in rabbits and does not involve olive oil or human pharmacogenomics. |
| popPK | Capasso_2008 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of hydroxytyrosol (an olive oil component) on cyclosporine toxicity, not the pharmacokinetics of olive oil itself. |
| popPK | Carpentier_2007 | irrelevant | 0 | 0 | The study investigates the clearance of injected lipid emulsions (triglycerides/fish oil) in rats, not the pharmacokinetics of olive oil as a specific drug subject. |
| popPK | Casas_1995 | irrelevant | 0 | 0 | The study investigates cyclosporin nephrotoxicity in rats, using olive oil only as a vehicle for drug administration, not as the subject drug for pharmacokinetic analysis. |
| PGx | Cengiz_2008 | not_relevant | 0 | 0 | The paper studies the protective effects of fungal metabolites on liver enzymes in rats, using olive oil only as a vehicle control, and does not report pharmacogenomic effects on olive oil PK/PD. |
| PGx | Chen_2011 | not_relevant | 0 | 0 | The paper is a review on the bioactivation and toxicity of herbal compounds, including olive oil, but does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study investigates the anti-fibrotic effects of Isodon lophanthoides in mice, using olive oil only as a vehicle for CCl4 administration, and contains no pharmacokinetic data for olive oil. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | The paper is a review of hemp oils and cannabinoids, not a pharmacokinetic study of olive oil, and contains no PK parameters for olive oil. |
| popPK | Cháirez-Ramírez_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of lupeol, with olive oil serving only as a vehicle/comparator, not as the subject drug. |
| PGx | Comhair_2011 | not_relevant | 0 | 0 | The paper investigates the effects of dietary fat composition and cholesterol on NAFLD in mice, not the pharmacokinetics or pharmacodynamics of olive oil as a drug. |
| PGx | Contreras_2020 | not_relevant | 0 | 0 | The paper studies plant genetics (olive fruit development) and is not about human pharmacogenomics or the pharmacokinetics/pharmacodynamics of olive oil as a drug. |
| popPK | Costa_2021 | irrelevant | 0 | 0 | The paper is an in-vitro food chemistry study on the antioxidant efficiency of phenolic compounds in olive oil emulsions, not a pharmacokinetic study of olive oil as a drug. |
| popPK | Costa_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of anti-inflammatory effects and enzyme inhibition (IC50) of olive oil polyphenols, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Craighead_1990 | irrelevant | 0 | 0 | The study investigates the toxicity of cyclosporin A using olive oil as a vehicle, not the pharmacokinetics of olive oil itself. |
| popPK | Cruz-Chamorro_2011 | irrelevant | 0 | 0 | The study investigates the immunological effects of dietary olive oil on Listeria infection in mice, not the pharmacokinetics of olive oil. |
| popPK | Cuenca-Ortola_2026 | irrelevant | 0 | 0 | The paper analyzes the antioxidant capacity and phenolic profile of Mediterranean food recipes, not the pharmacokinetics of olive oil. |
| popPK | DAngelo_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxytyrosol (DOPET), a metabolite/constituent of olive oil, not olive oil itself, and does not report compartmental PK parameters for the drug olive oil. |
| popPK | Dannenberg_1992 | irrelevant | 0 | 0 | The study investigates the effect of dietary olive oil on liver enzyme activity (UDP-glucuronosyltransferase) and is not a pharmacokinetic study of olive oil as a drug. |
| PGx | Danthiir_2011 | not_relevant | 0 | 0 | The paper is a trial design and methodology report for a study on omega-3 fatty acids, where olive oil is used only as a placebo vehicle, and it does not report pharmacogenomic effects on olive oil's PK/PD. |
| PGx | Danthiir_2018 | not_relevant | 0 | 0 | The study investigates the cognitive effects of DHA-rich fish oil, with olive oil serving only as a placebo control, and does not report pharmacogenomic effects on the PK/PD of olive oil. |
| popPK | Darakjian_2021 | relevant | 8 | 0 | The paper describes in vivo PK disposition studies of oleocanthal (an olive oil component) in mice, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Davis_2017 | irrelevant | 0 | 0 | The study is a clinical trial assessing the effects of a Mediterranean diet on blood pressure and endothelial function, not a pharmacokinetic study of olive oil. |
| popPK | Davis_2017_2 | irrelevant | 0 | 0 | The study is a dietary intervention trial measuring metabolic biomarkers (triglycerides, F2-isoprostanes) and does not report pharmacokinetic parameters for olive oil. |
| popPK | De_2010 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of olive oil's effect on platelet aggregation and retinal vascular patterns in diabetic rats, containing no pharmacokinetic parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Di_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxytyrosol (DOPET), a phenolic compound, not the drug olive oil itself. |
| popPK | Dinu_2025 | irrelevant | 0 | 0 | The paper is a review of sulfonamide antidiabetic drugs and antioxidants, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Disel_2004 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of cyclosporine and the protective effect of colchicine in rats, using olive oil only as a vehicle for oral administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Djohan_2022 | irrelevant | 0 | 0 | The study investigates the metabolic and vascular effects of olive oil as a dietary fat in rats, not the pharmacokinetic parameters (CL, V, etc.) of olive oil as a drug. |
| popPK | Dołowy_2026 | irrelevant | 0 | 0 | The paper is a review of analytical methods (chromatography/spectrometry) and does not report pharmacokinetic parameters for olive oil. |
| popPK | Du_1992 | irrelevant | 0 | 0 | Olive oil is used only as a placebo/comparator in a clinical trial measuring blood pressure and lipid profiles, with no pharmacokinetic parameters reported. |
| popPK | Dwivedi_2025 | irrelevant | 0 | 0 | The paper is a review of β-sitosterol, and olive oil is only mentioned as a dietary source, not as the subject drug for PK analysis. |
| popPK | Dworatzek_2004 | irrelevant | 0 | 0 | The study investigates the effect of olive oil as a dietary fat on postprandial lipemia and insulin response in humans, not the pharmacokinetics of olive oil as a drug. |
| PGx | Dworatzek_2004 | not_relevant | 0 | 0 | The study investigates the effect of a gene variant on the metabolism of dietary olive oil, which is a food/nutrient, not a pharmacological drug. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a safety assessment of cannabidiol (CBD) and does not contain pharmacokinetic data for olive oil. |
| popPK | Esteve_2015 | irrelevant | 0 | 0 | The paper is an in-vitro food science study on the extraction and bioactivity of peptides from olive seed protein, not a pharmacokinetic study of olive oil. |
| popPK | Fajdiga_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the effects of lipid emulsions on Jurkat cell mechanics and viability, containing no pharmacokinetic parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Fernandes_2014 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of fish oil and olive oil on tacrolimus-induced toxicity in rats, not the pharmacokinetics of olive oil. |
| popPK | Filser_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of styrene, with olive oil used only as a vehicle for oral dosing, not as the subject drug. |
| popPK | Frangione_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of lorazepam, and olive oil is listed only as an excipient (dispersing agent) in the formulation, not as the subject drug. |
| PGx | Freire_1998 | not_relevant | 0 | 0 | The paper studies the effect of dietary fat source (olive oil) on lipogenesis in pigs, not the pharmacokinetics or pharmacodynamics of olive oil as a drug in humans. |
| popPK | Gabbay_2012 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for Tourette's disorder where olive oil is used only as a placebo vehicle, with no pharmacokinetic parameters reported. |
| popPK | Garcia-Aloy_2019 | irrelevant | 0 | 0 | The paper is a review of biomarkers of food intake for nuts and vegetable oils, focusing on dietary assessment rather than pharmacokinetic modeling or quantitative disposition parameters (CL, V, etc.) for olive oil as a drug. |
| PGx | Garcia-Rios_2014 | not_relevant | 0 | 0 | The paper investigates the interaction between a gene variant and dietary patterns (including olive oil) on metabolic traits, but does not report pharmacokinetic or pharmacodynamic parameters of olive oil as a drug. |
| popPK | Garnacho-Montero_2002 | irrelevant | 0 | 0 | The study is an immunological/clinical outcome study in rats assessing the effects of lipid emulsions on sepsis survival and bacterial clearance, not a pharmacokinetic study of olive oil. |
| popPK | Gervasi_2024 | irrelevant | 0 | 0 | The paper is a review of oleuropein and hydroxytyrosol (compounds in olive oil) for cancer treatment, not a pharmacokinetic study of olive oil itself, and it does not report quantitative PK parameters (CL, V, etc.) for olive oil. |
| popPK | Ghorbel_2017 | irrelevant | 0 | 0 | The study investigates the protective efficacy of olive oil against acrylamide-induced nephrotoxicity using biochemical and histological markers, not pharmacokinetic parameters. |
| popPK | Gibbs_2013 | irrelevant | 0 | 0 | The study is an in-vitro toxicology assay for skin sensitization where olive oil is used only as a vehicle, not as the subject drug for pharmacokinetic analysis. |
| popPK | Gonzalez-de_2026 | irrelevant | 0 | 0 | The study focuses on in vitro antioxidant and anti-inflammatory properties of olive leaf protein hydrolysates, not the pharmacokinetics of olive oil. |
| popPK | Goto_2013 | irrelevant | 0 | 0 | The study investigates the mechanism of fatty acid transport in mice using olive oil as a dietary load, not as a drug subject to pharmacokinetic modeling. |
| popPK | Goud_2025 | irrelevant | 0 | 0 | The paper investigates the binding kinetics and aggregation inhibition of purpurin and oleocanthal on tau peptides, not the pharmacokinetics of olive oil. |
| popPK | Granados-Principal_2010 | irrelevant | 0 | 0 | The paper is a review of hydroxytyrosol (a minor compound in olive oil), not a primary pharmacokinetic study of olive oil itself, and no quantitative PK parameters are provided. |
| popPK | Gregory_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, with olive oil serving only as a vehicle/comparator, not as the subject drug. |
| PGx | Gressani_2000 | not_relevant | 0 | 0 | The paper studies the toxicity of IQ using olive oil as a vehicle control, not the pharmacokinetics or pharmacodynamics of olive oil itself. |
| popPK | Guo_2014 | irrelevant | 0 | 0 | The study investigates the anesthetic effects of volatile anesthetics (halothane, isoflurane, etc.) in rats, using olive oil only as a reference for partition coefficients, not as the subject drug for PK analysis. |
| popPK | Guo_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lycopene, using olive oil only as a vehicle for the control formulation, not as the subject drug. |
| popPK | Gutiérrez-Romero_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing cardiometabolic outcomes and urinary metabolite exposure, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for olive oil. |
| popPK | Gylling_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of squalene (a dietary component), not olive oil itself, and olive oil is only mentioned as a source of squalene. |
| popPK | Hagar_2006 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for cyclosporine A administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hammack_2001 | irrelevant | 0 | 0 | The paper is an entomology study on corn rootworm attractants where olive oil is only mentioned as a carrier for volatilization, not as a subject of pharmacokinetic analysis. |
| popPK | Hansen_2011 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of 2-oleoyl glycerol (a metabolite of olive oil) on GPR119 and GLP-1 release, not the pharmacokinetic disposition parameters (CL, V, etc.) of olive oil itself. |
| popPK | Harris_1993 | irrelevant | 0 | 0 | The study investigates the effect of fish oil on lipid metabolism using olive oil only as a placebo/comparator, and does not report pharmacokinetic parameters for olive oil itself. |
| popPK | Harris_1997 | irrelevant | 0 | 0 | The study investigates the effect of n-3 fatty acids on chylomicron metabolism, using olive oil only as a dietary control/comparator rather than as the subject drug for PK parameter estimation. |
| popPK | Harris_1997_2 | irrelevant | 0 | 0 | The study investigates the effect of n-3 fatty acids on lipase activity, using olive oil only as a placebo/comparator, and does not report pharmacokinetic parameters for olive oil. |
| PGx | Harrison_2024 | not_relevant | 0 | 0 | The paper investigates the effect of olive oil (as part of a lipid emulsion) on CYP3A4 activity in liver organoids, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of olive oil itself. |
| popPK | Harvey_2022 | irrelevant | 0 | 0 | The study evaluates hepatic function and injury in premature lambs using TPN (Intralipid/SMOFlipid) and does not report pharmacokinetic parameters for olive oil. |
| popPK | Heidari_2020 | irrelevant | 0 | 0 | The study is a toxicology assessment of olive oil as a solvent for C60 manufacturing in Daphnia magna, not a pharmacokinetic study of olive oil as a drug. |
| popPK | Heinemeyer_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valproic acid in rats, using olive oil only as a vehicle/suspension medium for other compounds, not as the subject drug. |
| popPK | Herrero_2011 | irrelevant | 0 | 0 | The paper describes in-vitro extraction and antioxidant characterization of olive leaf by-products, not the pharmacokinetics of olive oil. |
| popPK | Hippalgaonkar_2010 | irrelevant | 0 | 0 | The paper is a review of injectable lipid emulsions and does not report original quantitative pharmacokinetic parameters for olive oil. |
| popPK | Hodgkin_1991 | irrelevant | 0 | 0 | The study investigates the effect of dietary olive oil on vascular contractility in rats, not the pharmacokinetics of olive oil as a drug. |
| popPK | Holecek_1996 | irrelevant | 0 | 0 | The study investigates leucine metabolism in rats, using olive oil only as a vehicle for carbon tetrachloride administration, not as the subject drug. |
| PGx | Iglesias-Aguirre_2021 | not_relevant | 0 | 0 | The paper is a review discussing the drivers of health effects from dietary polyphenols (including olive oil phenolics) and does not report specific pharmacogenomic effects on PK/PD parameters. |
| popPK | Ishikawa_1991 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle/control for cyclosporine administration, and no pharmacokinetic parameters for olive oil are reported. |
| popPK | Ishikawa_1997 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for drug administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ishola_2015 | irrelevant | 0 | 0 | The study investigates the hepatoprotective effects of a herbal formulation (Hepacare) in rats, using olive oil only as a vehicle for the toxicant CCl4, and does not report pharmacokinetic parameters for olive oil. |
| PGx | Jannati_2025 | not_relevant | 2 | 5 | The paper is a review discussing pharmacogenomic interactions and PK limitations of oleocanthal, but it does not report specific quantitative data linking gene variants to PK/PD parameters. |
| popPK | Jarullah_2025 | irrelevant | 0 | 0 | The paper is a genetic association study on FADS1 polymorphisms and fatty acid levels in T2DM, not a pharmacokinetic study of olive oil. |
| popPK | Jeffries_1988 | irrelevant | 0 | 0 | The study investigates renal physiology and vasopressin effects in rats, using olive oil only as a vehicle for control animals, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jenkins_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for piperonyl butoxide (PBO), where olive oil is used only as the vehicle for gavage dosing, not as the subject drug. |
| popPK | Jeong_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methotrexate, using olive oil only as a component of the nanoemulsion formulation, not as the subject drug. |
| popPK | Jiabin_2026 | irrelevant | 0 | 0 | The study investigates the toxicological effects of CCl4 and the protective efficacy of silymarin nanocomposites in chickens, using olive oil only as a vehicle for CCl4 administration, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper is a transcriptomic study of hepatotoxic drugs (tetracycline, isoniazid, etc.) in rats and does not involve olive oil or report pharmacokinetic parameters for it. |
| popPK | Jiménez_1988 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for spironolactone administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Johanson_1995 | irrelevant | 0 | 0 | The study focuses on the toxicokinetics of MTBE and ETBE, using olive oil only as a medium for in-vitro partition coefficient measurements, not as the subject drug. |
| popPK | Joumaa_2026 | irrelevant | 0 | 0 | no_text gate: only 75 chars of text extracted (&lt; 400) |
| popPK | Juan_2008 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of erythrodiol's antiproliferative effects in cancer cells, not a pharmacokinetic study of olive oil. |
| popPK | Juhel_1999 | irrelevant | 0 | 0 | The study investigates postprandial lipid metabolism and hepatic uptake of lipoproteins in rabbits, not the pharmacokinetic parameters (CL, V, ka) of olive oil as a drug. |
| popPK | Kalaycioglu_2026 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro release of Coenzyme Q10 nanoparticles where olive oil is used as a lipid excipient, not as the subject drug for pharmacokinetic analysis. |
| popPK | Karami_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of repaglinide, using olive oil only as an excipient in the nanoemulsion formulation, not as the subject drug. |
| popPK | Kasana_2008 | irrelevant | 0 | 0 | The paper is a microbiological study characterizing a lipase-producing bacterium, not a pharmacokinetic study of olive oil. |
| popPK | Kaskel_1989 | irrelevant | 0 | 0 | The study investigates cyclosporine nephrotoxicity in rats, using olive oil only as the vehicle for drug administration, not as the subject drug for pharmacokinetic analysis. |
| PGx | Katz_2016 | not_relevant | 0 | 0 | The paper studies the genotoxicity of DMBA (a carcinogen) in mice, where olive oil is merely the vehicle for administration, not the drug of interest. |
| popPK | Khan_2010 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Sonchus asper extract in rats, using olive oil only as a vehicle for CCl4, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Khan_2012 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for CCl4 administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Khan_2013 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Oxalis corniculata extract in rats, using olive oil only as a vehicle for CCl4 administration, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Khanfar_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of mTOR inhibition by oleocanthal and does not report pharmacokinetic parameters for olive oil. |
| popPK | Kiyohara_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay of enzyme activity where olive oil is used only as a vehicle, not as the subject drug for pharmacokinetic analysis. |
| PGx | Korkmaz_2025 | not_relevant | 0 | 0 | The paper evaluates the chemical properties and in silico pharmacological potential of olive oil compounds but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Koutsoni_2019 | irrelevant | 0 | 0 | The study is an in vitro pharmacological screening for antileishmanial activity (IC50/CC50) and does not report any pharmacokinetic parameters for olive oil. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived natural products for dementia and does not report pharmacokinetic parameters for olive oil. |
| PGx | Kratz_2003 | not_relevant | 0 | 0 | The study investigates the effect of dietary fatty acids on apolipoprotein A-IV levels and explicitly states that the effect was not affected by apo A-IV genotype, meaning no pharmacogenomic interaction was reported. |
| PGx | Krause_1985 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effects of gemfibrozil on lipids in rats and does not report any pharmacogenomic effects on olive oil. |
| popPK | Kurihara_2003 | irrelevant | 0 | 0 | The study investigates the hypolipemic effect of C. paliurus extract on plasma triglyceride levels in mice fed olive oil, rather than the pharmacokinetic parameters (CL, V, etc.) of olive oil itself. |
| popPK | Kurlansky_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, using olive oil only as a carrier solution/comparator, not as the subject drug. |
| popPK | Kyriakopoulos_2024 | irrelevant | 0 | 0 | The paper is a review of lutein's therapeutic effects and mentions olive oil only as a carrier for lutein, containing no pharmacokinetic data for olive oil. |
| popPK | Lai_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of triglyceride turnover in rats fed olive oil as a dietary component, not the pharmacokinetic parameters of olive oil itself as a drug. |
| popPK | Lardinois_1991 | irrelevant | 0 | 0 | The study investigates the metabolic effects of dietary olive oil on glucose utilization in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of olive oil as a drug. |
| popPK | Laugier_1978 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle/control in a study of estradiol benzoate effects on quail oviducts, with no pharmacokinetic parameters reported. |
| popPK | León-Muñoz_2015 | irrelevant | 0 | 0 | The paper is an epidemiological cohort study on dietary patterns and frailty risk, not a pharmacokinetic study of olive oil. |
| popPK | Li_2002 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for drug administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Li_2002_2 | irrelevant | 0 | 0 | The study investigates the nephroprotective mechanism of colchicine in rats, using olive oil only as a vehicle for cyclosporine, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Li_2016 | irrelevant | 0 | 0 | The paper is a 3D-QSAR study on tea polyphenols as lipase inhibitors, where olive oil is used only as a lipid load in rats to test the effect of the inhibitor on triglyceride levels, not as the subject drug for PK parameter estimation. |
| PGx | Lin_2013 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of Palomid 529, not olive oil, and does not report pharmacogenomic effects on olive oil parameters. |
| popPK | Lituma-González_2025 | irrelevant | 0 | 0 | The paper is a computational study on fatty acid binding to ACE2 and does not report pharmacokinetic parameters for olive oil. |
| popPK | Long_2014 | irrelevant | 0 | 0 | The study investigates the mechanism of Radix Astragali on triglyceride metabolism in rats, using olive oil only as a dietary challenge/probe, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The study uses olive oil as a probe for an oral fat load test to measure triglyceride clearance in hamsters, not as the subject drug for pharmacokinetic parameter estimation (CL, V, etc.). |
| PGx | Manzanares_2014 | not_relevant | 0 | 0 | The study investigates the effect of dietary lipids (including olive oil) on enzyme expression in a cancer model, not the pharmacokinetics or pharmacodynamics of olive oil itself, nor does it involve genetic variants. |
| PGx | Manzanares_2015 | not_relevant | 0 | 0 | The paper investigates the effect of dietary oils on xenobiotic-metabolizing enzyme expression in a cancer model, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of olive oil. |
| popPK | Martin-Moreno_1994 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study on breast cancer risk and dietary intake, not a pharmacokinetic study. |
| popPK | Martínez-González_2002 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study on dietary patterns and myocardial infarction risk, not a pharmacokinetic study of olive oil. |
| popPK | Martínez-Huélamo_2016 | irrelevant | 0 | 0 | The study investigates the bioavailability of tomato polyphenols with olive oil as a co-administered food component, not the pharmacokinetics of olive oil itself. |
| popPK | Martínez-Zamora_2025 | irrelevant | 0 | 0 | The paper is a review of hydroxytyrosol (a phenolic compound) and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for olive oil itself. |
| popPK | Mateu-de_2016 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of substituting olive oil-based fat emulsion with multiple-source oil emulsion to reduce triglyceridemia, and it does not report pharmacokinetic parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Mbarki_2017 | irrelevant | 0 | 0 | The study investigates the protective effects of fenugreek seeds against carbon tetrachloride toxicity, where olive oil is used only as a vehicle for the toxin, not as the subject drug for pharmacokinetic analysis. |
| PGx | Metherel_2021 | not_relevant | 0 | 0 | The study investigates the effect of EPA/DHA supplementation on plasma fatty acid levels, not the pharmacokinetics or pharmacodynamics of olive oil. |
| popPK | Miller_1990 | irrelevant | 0 | 0 | The study is a mechanistic carcinogenesis study in mice where olive oil is used only as a vehicle/comparator, and no pharmacokinetic parameters for olive oil are reported. |
| PGx | Minihane_2000 | not_relevant | 0 | 0 | The study investigates the effect of fish oil, with olive oil serving only as a placebo control, and does not report pharmacogenomic effects on the PK/PD of olive oil. |
| popPK | Mizuno_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorzoxazone (a probe drug) in rats, with olive oil serving only as a vehicle/control group, not the subject drug. |
| popPK | Mohyeldin_2016 | irrelevant | 0 | 0 | The paper describes the pharmacological activity and mechanism of action of a c-Met inhibitor (HVS) derived from olive oil, but it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for olive oil or its components. |
| PGx | Mohyeldin_2016 | not_relevant | 0 | 0 | The paper reports the pharmacological activity of a compound derived from olive oil but does not investigate any gene variants or genotypes affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Mollison_1999 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics and efficacy of the drug ABT-281, using olive oil only as a topical vehicle/solvent, not as the subject drug. |
| popPK | Momma_1989 | irrelevant | 0 | 0 | The study is a chronic toxicity/carcinogenicity test for alpha-bromocinnamic aldehyde where olive oil is used only as a vehicle/comparator, with no pharmacokinetic parameters reported. |
| popPK | Morrow_2022 | irrelevant | 0 | 0 | The study investigates the metabolic effects of nobiletin using olive oil as a vehicle for gavage, rather than characterizing the pharmacokinetics of olive oil itself. |
| popPK | Murillo-Zaldívar_2026 | irrelevant | 0 | 0 | The paper is a randomized controlled trial on dietary adherence and clinical outcomes, not a pharmacokinetic study of olive oil. |
| popPK | Murphy_2022 | irrelevant | 0 | 0 | The paper is a dietary adherence study measuring blood pressure and lipid levels, not a pharmacokinetic study of olive oil. |
| popPK | Muñoz-Marín_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects (platelet aggregation, biomarkers) of hydroxytyrosyl ether derivatives in rats, not the pharmacokinetics of olive oil. |
| popPK | Mózes_2026 | irrelevant | 0 | 0 | The paper is a narrative review on dietary polyphenols and brain aging, not a pharmacokinetic study of olive oil, and contains no quantitative PK parameters for olive oil. |
| popPK | Nikou_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oleocanthal (a metabolite/compound in olive oil), not olive oil itself, and reports no PK parameters for the drug olive oil. |
| popPK | Ninomiya_2004 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of carnosic acid on lipid absorption in mice, using olive oil only as a vehicle or substrate for triglyceride elevation, not as the subject drug for PK parameter estimation. |
| popPK | Noto_2025 | irrelevant | 0 | 0 | The paper is a narrative review of cerebral amyloid angiopathy and does not contain pharmacokinetic data for olive oil. |
| popPK | Novotny_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of beta-carotene, with olive oil serving only as the vehicle for administration, not as the subject drug. |
| popPK | Oarada_2009 | irrelevant | 0 | 0 | The study investigates the immunological effects of dietary olive oil on fungal infection in mice, not the pharmacokinetic disposition of olive oil as a drug. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for olive oil. |
| popPK | Okazaki_1985 | irrelevant | 0 | 0 | The study investigates CCl4-induced liver injury in mice using olive oil only as a vehicle, not as the subject drug for pharmacokinetic analysis. |
| PGx | Oliván_2014 | not_relevant | 0 | 0 | The paper investigates the therapeutic effect of olive oil on disease progression in SOD1G93A mice, not the pharmacokinetics or pharmacodynamics of olive oil itself. |
| popPK | Olsen_2002 | irrelevant | 0 | 0 | The study measures plasma triglyceride levels (a metabolic biomarker) rather than pharmacokinetic parameters (CL, V, ka) for olive oil as a drug. |
| PGx | Ordovas_2007 | not_relevant | 0 | 0 | The paper discusses the Mediterranean diet and olive oil in the context of cardiovascular disease risk and general nutrition, not as a drug with specific pharmacokinetic or pharmacodynamic parameters modulated by gene variants. |
| popPK | Pang_2018 | irrelevant | 0 | 0 | The paper is a review of the biological activities of oleocanthal (a constituent of olive oil) and does not report pharmacokinetic parameters for olive oil. |
| popPK | Papakonstantinou_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antiproliferative and cytotoxic effects of olive oil polyphenols on cancer cell lines, reporting EC50 values rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Papakonstantinou_2023 | irrelevant | 0 | 0 | The paper is an in-vitro study on the anti-proliferative effects of olive oil phenols on cancer cell lines and does not report pharmacokinetic parameters. |
| popPK | Park_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chylomicron triglycerides in response to omega-3 fatty acid supplementation, using olive oil only as a placebo/comparator, not as the subject drug. |
| popPK | Parra_2014 | irrelevant | 0 | 0 | The paper describes the semi-synthesis and in-vitro biological activity (anticancer/anti-HIV) of triterpene derivatives from olive-oil waste, not the pharmacokinetics of olive oil. |
| popPK | Passfall_1993 | irrelevant | 0 | 0 | The study investigates the physiological effects of olive oil on blood pressure and lipids, not its pharmacokinetic parameters. |
| popPK | Pauluhn_2008 | irrelevant | 0 | 0 | The study is an immunotoxicology/asthma model using olive oil only as a vehicle for MDI, with no pharmacokinetic parameters reported for olive oil. |
| popPK | Pellesi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabis (THC/CBD) administered in olive oil, not the pharmacokinetics of olive oil itself. |
| PGx | Perrone_2025 | not_relevant | 0 | 0 | The paper discusses the general health benefits of the Mediterranean diet and olive oil on gut microbiota, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Pinho_2017 | irrelevant | 0 | 0 | The paper evaluates the phytotoxicity of olive mill solid wastes and phenolic compounds, not the pharmacokinetics of olive oil. |
| popPK | Plotnikov_2021 | irrelevant | 0 | 0 | The paper is a review of tyrosol (a component of olive oil) and does not report quantitative pharmacokinetic parameters for olive oil itself. |
| popPK | Prodromou_2024 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and gene expression analysis of olive oil formulations in HepG2 cells, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Pérez-López_2009 | not_relevant | 0 | 0 | The paper is a review of the Mediterranean diet's health benefits and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of olive oil. |
| PGx | Pérez-Martínez_2003 | not_relevant | 0 | 0 | The study investigates the effect of a gene variant on lipid response to dietary fat (olive oil), not the pharmacokinetics or pharmacodynamics of olive oil as a drug. |
| PGx | Pérez_2016 | not_relevant | 0 | 0 | The paper analyzes volatile compounds in olive oil based on plant cultivar genetics, not human pharmacogenomics or pharmacokinetics. |
| popPK | Qosa_2015 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of olive oil on Alzheimer's pathology in mice, not the pharmacokinetic parameters (CL, V, etc.) of olive oil itself. |
| popPK | Qureshi_2022 | irrelevant | 0 | 0 | The study focuses on tocotrienols and other compounds, with olive oil mentioned only as a placebo vehicle, not as the subject drug for PK analysis. |
| popPK | Qusa_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic anti-tumor effects and gene expression profiles of oleocanthal (a component of olive oil) in mice, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for olive oil or its components. |
| popPK | Raka_2024 | irrelevant | 0 | 0 | The study investigates the physiological mechanism of fat absorption and chylomicron secretion in hamsters using olive oil as a dietary fat load, not the pharmacokinetic parameters (CL, V, ka) of olive oil as a drug. |
| popPK | Redondo-Castillejo_2025 | irrelevant | 0 | 0 | The study investigates the bioavailability of silicon from diatomaceous earth and its effects on lipid metabolism, using olive oil only as a vehicle for the oral tolerance test, not as the subject drug for PK parameter estimation. |
| popPK | Rella_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and pharmacology of Senna alexandrina, not a pharmacokinetic study of olive oil. |
| popPK | Renaudin_1992 | irrelevant | 0 | 0 | The study uses olive oil as a physical medium to simulate tissue compartments in a mechanical model for volatile anesthetics, not as the subject drug for pharmacokinetic analysis. |
| popPK | Reymond_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Ciclosporin using olive oil as a lipid vehicle, not olive oil as the subject drug. |
| PGx | Reymond_1988 | not_relevant | 0 | 0 | The paper studies the effect of lipid vehicles (olive oil) on the pharmacokinetics of ciclosporin, not the pharmacogenomic effect of olive oil itself. |
| popPK | Rezzani_2009 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of red wine polyphenols against cyclosporine toxicity, using olive oil only as a vehicle/control, and does not report any pharmacokinetic parameters for olive oil. |
| popPK | Rob_1996 | irrelevant | 0 | 0 | The study investigates magnesium metabolism and ciclosporine nephrotoxicity in rats, using olive oil only as a vehicle or control, not as the subject drug for pharmacokinetic analysis. |
| popPK | Rodriguez-Pérez_2023 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of a specific olive oil phenolic compound (DHPG) in diabetic rats and does not report pharmacokinetic parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Rodríguez-Morató_2015 | irrelevant | 0 | 0 | The paper is a review of the neuroprotective effects and general pharmacokinetics of hydroxytyrosol (a constituent of olive oil), not a primary study reporting quantitative PK parameters for olive oil itself. |
| popPK | Rossing_1996 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of fish oil versus olive oil (as a placebo) in diabetic nephropathy and does not report any pharmacokinetic parameters for olive oil. |
| popPK | Rubió_2012 | irrelevant | 2 | 2 | The study reports PK parameters (Cmax, AUC) for phenolic metabolites (hydroxytyrosol sulfate) rather than the parent drug olive oil itself, and does not provide compartmental parameters like CL or V. |
| PGx | Safe_2016 | not_relevant | 0 | 0 | The paper studies the toxicological effects of dioxin on cochlear function in mice, using olive oil only as a vehicle control, and does not report pharmacogenomic effects on the PK/PD of olive oil. |
| popPK | Saillenfait_2013 | irrelevant | 0 | 0 | The study investigates the toxicological effects of di-n-hexyl phthalate on fetal rat testis, using olive oil only as a vehicle, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Sandborn_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine, using olive oil only as a vehicle for enema administration, not as the subject drug. |
| popPK | Sanjivkumar_2021 | irrelevant | 0 | 0 | The study investigates the biomedical properties of rhamnolipid, using olive oil only as a carbon source for fermentation, and contains no pharmacokinetic data for olive oil. |
| popPK | Santos_2024 | irrelevant | 0 | 0 | The paper is a study on the extraction and biological activity (antioxidant, antimicrobial, cytotoxicity) of black soldier fly larvae extracts, not a pharmacokinetic study of olive oil. |
| popPK | Saptarini_2026 | irrelevant | 0 | 0 | The study focuses on Moringa oleifera seed oil (MOSO) and its phytosterol components, not olive oil, and the pharmacokinetic data provided are in silico predictions for specific phytosterol compounds, not population PK parameters for olive oil. |
| PGx | Schaffer_2007 | not_relevant | 0 | 0 | The paper investigates the neuroprotective effects of hydroxytyrosol in mice and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Schiavone_2026 | irrelevant | 0 | 0 | The study focuses on the antioxidant properties of olive oil byproducts in food packaging, not on the pharmacokinetics of olive oil as a drug. |
| popPK | Schlumpf_2001 | irrelevant | 0 | 0 | The paper studies the endocrine activity of UV screens (e.g., 4-MBC) in rats and cells, using olive oil only as a vehicle for dermal application, not as the subject drug for pharmacokinetic analysis. |
| popPK | Schnabel_1991 | irrelevant | 0 | 0 | The study investigates cyclosporine nephrotoxicity in rats, using olive oil only as a vehicle/control group, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Schrijver_1995 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle/control for cyclosporin A administration, and no pharmacokinetic parameters for olive oil are reported. |
| popPK | Schwedler_1999 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for cyclosporine administration, and the study focuses on nephrotoxicity rather than the pharmacokinetics of olive oil. |
| popPK | Schönfeld_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antioxidant activity and does not report any pharmacokinetic parameters for olive oil or its constituents. |
| popPK | Scimmi_2025 | irrelevant | 0 | 0 | The paper describes the chemical oxidation of olive mill wastewater to remove polyphenols and is not a pharmacokinetic study of olive oil. |
| popPK | Sealy_2021 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies examining the association between olive oil consumption and breast cancer risk, not a pharmacokinetic study. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of gallstone dissolution efficacy, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Sethiya_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phyllanthin, using olive oil only as a vehicle for CCl4 administration, not as the subject drug. |
| popPK | Setoguchi_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paradol analogues, with olive oil serving only as the vehicle for administration, not as the subject drug. |
| popPK | Shah_2017 | irrelevant | 0 | 0 | The study investigates the nephroprotective effects of Sida cordata, using olive oil only as a vehicle for CCl4 administration, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Shehata_1994 | irrelevant | 0 | 0 | The study investigates the histological effects of cyclosporin A in rats, using olive oil only as a vehicle control, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Shei_2018 | irrelevant | 0 | 0 | The study is a clinical trial assessing pulmonary function in runners where olive oil serves only as a placebo vehicle, not as the subject drug for pharmacokinetic analysis. |
| popPK | Shi_2003 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle for tea polyphenols, not as the subject drug for pharmacokinetic analysis. |
| popPK | Shihab_1996 | irrelevant | 0 | 0 | The study investigates the pathogenesis of cyclosporine nephropathy in rats, using olive oil only as a vehicle/comparator, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Siddique_2022 | irrelevant | 0 | 0 | The study investigates the anticancer efficacy and molecular mechanism (SMYD2 inhibition) of oleocanthal in prostate cancer models, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for olive oil or oleocanthal. |
| popPK | Silva_2025 | irrelevant | 0 | 0 | The study investigates the acute effects of meals on autonomic nervous system and lung function, not the pharmacokinetics of olive oil. |
| popPK | Singh_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of exemestane, with olive oil serving only as an excipient in the formulation. |
| popPK | Soares_2012 | irrelevant | 0 | 0 | The study measures the solubility of haloether anesthetics in olive oil as a reference medium, not the pharmacokinetics of olive oil itself. |
| popPK | Sobh_1998 | irrelevant | 0 | 0 | Olive oil is used only as a vehicle/negative control for administering other drugs (ciclosporin/colchicine), and no pharmacokinetic parameters for olive oil itself are reported. |
| popPK | Sorokin_2009 | irrelevant | 0 | 0 | The paper describes a microbiological screening method for lipase-producing microorganisms using olive oil as a substrate, not a pharmacokinetic study of olive oil as a drug. |
| popPK | Speck_1991 | irrelevant | 0 | 0 | The study investigates the effect of fish oil and olive oil diets on acetaminophen toxicity, with olive oil serving only as a dietary comparator and no pharmacokinetic parameters for olive oil itself are reported. |
| popPK | Stefani_2013 | irrelevant | 0 | 0 | The paper is a review on protein folding and amyloid aggregation, not a pharmacokinetic study of olive oil. |
| popPK | Stephan_1995 | irrelevant | 0 | 0 | The study investigates the nephrotoxicity of cyclosporine A in rats, using olive oil only as a vehicle control, and does not report pharmacokinetic parameters for olive oil. |
| PGx | Stupans_2001 | not_relevant | 0 | 0 | The paper describes the in vitro inhibition of CYP enzymes by oleuropein, a compound found in olive oil, but does not report a pharmacogenomic effect (gene variant) on the PK/PD of olive oil itself. |
| popPK | Tahir_1995 | irrelevant | 0 | 0 | The study investigates the immunological effects of diesel oil extracts in rainbow trout, using olive oil only as a vehicle/control, and reports no pharmacokinetic parameters for olive oil. |
| popPK | Tahir_2016 | irrelevant | 0 | 0 | The study focuses on the antioxidant activity of Phyllanthus emblica leaves, and olive oil is only mentioned as a vehicle for CCl4 administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements in breast cancer and does not report pharmacokinetic parameters for olive oil. |
| popPK | Tanaka_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bromvalerylurea (BVU) in rats, where olive oil is used only as a vehicle or control group, not as the subject drug. |
| popPK | Tanaka_2001_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chlorzoxazone in rats, using olive oil only as a vehicle/control, not as the subject drug. |
| popPK | Textor_1990 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of cyclosporin A on vascular responsiveness in rats, using olive oil only as a vehicle control, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Torras_1996 | irrelevant | 0 | 0 | The study investigates renal hemodynamics and physiology in rats, using olive oil only as a vehicle/comparator for EPA, and does not report pharmacokinetic parameters for olive oil. |
| popPK | Tsantila_2007 | irrelevant | 0 | 0 | The study investigates the anti-atherosclerotic and antithrombotic effects of olive oil extracts in rabbits, reporting lipid profiles and histopathology, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for olive oil. |
| popPK | Tyagi_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone enanthate in rhesus monkeys, where olive oil is used only as a vehicle for the control group, not as the subject drug. |
| popPK | Van_1991 | irrelevant | 0 | 0 | The study investigates the mechanisms of hypertriglyceridemia in rabbits fed coconut oil vs. olive oil diets, focusing on lipoprotein kinetics rather than the pharmacokinetic parameters (CL, V, ka) of olive oil as a drug. |
| popPK | Vaquero_2010 | irrelevant | 0 | 0 | The paper is a review of diet-drug interactions focusing on statins, where olive oil is only mentioned as a dietary component or comparator, not as the subject drug for PK parameter extraction. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review on pharmaceutical nanoemulsion formulation and does not report pharmacokinetic parameters for olive oil. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study investigates the metabolic role of Apolipoprotein A-IV in rats, using olive oil only as a substrate for a tolerance test, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for omega-3 polyunsaturated fatty acids (PUFA), not olive oil. |
| popPK | Wassef_1985 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cyclosporine A, with olive oil serving only as a co-administered agent to enhance absorption, not as the subject drug. |
| popPK | Watabe_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of alpha-linolenic acid and EPA in mice, with olive oil serving only as a control diet/comparator, not the subject drug. |
| popPK | Weisburger_1997 | irrelevant | 0 | 0 | The paper is a review of dietary fat and cancer risk mechanisms, not a pharmacokinetic study of olive oil. |
| popPK | Westerterp_2006 | irrelevant | 0 | 0 | The study focuses on lipid metabolism and VLDL production in apoE-knockout mice, using olive oil only as a dietary load to test postprandial response, not as a subject drug for PK parameter estimation. |
| popPK | Witkowski_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and effects of erythritol, not olive oil. |
| popPK | Won_2006 | irrelevant | 0 | 0 | The study investigates ethanol pharmacodynamics (MAC) in rats, using olive oil only as a solvent for solubility measurements, not as the subject drug for PK analysis. |
| popPK | Wu_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxytyrosol (a metabolite/component), not olive oil itself, and olive oil is only mentioned as the source of the compound. |
| popPK | Xia_2022 | irrelevant | 0 | 0 | The paper is an epidemiological meta-analysis of olive oil consumption and cardiovascular risk, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Xin_2015 | irrelevant | 0 | 0 | The paper is a meta-analysis of epidemiological studies investigating the association between olive oil intake and breast cancer risk, not a pharmacokinetic study. |
| popPK | Yamada_2006 | irrelevant | 0 | 0 | The study is a teratogenicity/morphological study of TCDD in mice where olive oil is used only as a vehicle, not as the subject drug for PK analysis. |
| popPK | Yan_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a DGAT-1 inhibitor (compound 22), using olive oil only as a vehicle or challenge agent to induce hypertriglyceridemia, not as the subject drug. |
| popPK | Yasuda_1977 | irrelevant | 0 | 0 | The study investigates the histological effects of ethinyl estradiol on mouse vaginal epithelium, using olive oil only as a vehicle, and contains no pharmacokinetic parameters for olive oil. |
| popPK | Yasuda_1981 | irrelevant | 0 | 0 | The study investigates the teratogenic effects of ethinyl estradiol in mice, using olive oil only as a vehicle, and does not report pharmacokinetic parameters for olive oil. |
| PGx | Yoshioka_2018 | not_relevant | 0 | 0 | The paper investigates the hepatoprotective effects of kamebakaurin on acetaminophen toxicity in mice, with no mention of olive oil as a drug or any pharmacogenomic analysis. |
| popPK | Young_2026 | irrelevant | 0 | 0 | The paper is a secondary analysis of a dietary intervention study examining the Dietary Inflammatory Index and cardiovascular outcomes, not a pharmacokinetic study of olive oil. |
| popPK | Younkin_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of terbinafine in horses, with olive oil used only as a vehicle for rectal administration, not as the subject drug. |
| PGx | Yu_2024 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of luteolin on nephropathy in mice and does not report any pharmacogenomic effects on the PK or PD of olive oil. |
| popPK | Zdolsek_1994 | irrelevant | 0 | 0 | The study investigates the immunological effects of mercury on interleukin-1 secretion in mice, where olive oil is used only as a vehicle for topical application, not as the subject drug for pharmacokinetic analysis. |
| popPK | Zemheri-Navruz_2026 | irrelevant | 0 | 0 | The study investigates the toxicological effects of acrylamide and the protective effects of vanillic acid in Drosophila, containing no pharmacokinetic data for olive oil. |
| popPK | Zhai_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of vinblastine, with olive oil used only as a vehicle/comparator, not as the subject drug. |
| PGx | Zhou_2004 | not_relevant | 0 | 0 | The paper discusses the bioactivation of herbal constituents (including oleuropein in olive oil) and their potential to inhibit CYP enzymes, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of olive oil. |
| PGx | Zhou_2007 | not_relevant | 0 | 0 | The paper is a review on the metabolic activation and toxicity of herbal constituents, mentioning oleuropein in olive oil only as a CYP inhibitor, without reporting any pharmacogenomic effects on PK/PD parameters. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper investigates liver fibrosis mechanisms in ASGR1 knockout mice and does not report pharmacokinetic parameters for olive oil (which is only mentioned as a vehicle for CCl4). |
| popPK | de_1999 | irrelevant | 0 | 0 | The study investigates the in vitro enzymatic inhibition of 5-lipoxygenase by olive oil phenolics, not the pharmacokinetics of olive oil. |
| popPK | de_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of hydroxytyrosol (a metabolite/compound) rather than olive oil itself, and olive oil is only a source/comparator for the compound. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bolive_oil%5D&amp;body=Drug%3A%20olive_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_olive_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
