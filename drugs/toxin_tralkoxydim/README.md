<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Tralkoxydim&quot;}]"></div>

# Tralkoxydim

- **generic name:** Tralkoxydim
- **T3DB:** [T3D3935](http://www.t3db.ca/toxins/T3D3935) · **PubChem:** none

## About

Tralkoxydim is a cyclohexanedione herbicide that is applied to actively growing weeds in wheat and barley to control wild oats, green foxtail, yellow foxtail, annual ryegrass (Italian) and persian darnel.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.
- **Mechanism of toxicity:** Tralkoxydim is structurally a cyclohexanedione, but because it does not appear to produce a toxic metabolite produced by other substances, the EPA has not assumed that tralkoxydim has a common mechanism of toxicity with other substances.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3935">T3DB T3D3935</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 87820-88-0</small></p>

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
| 2026-12-06 02:09 | 1:45:33 | 0/0/0 | 0/0/0 | 0/0/0 | 2,466,965/153,654 | openai / gpt-6-luna | 156 | 18/138 | 156/0 | 0 |

## Coverage

- **PubMed hits:** 6435 matched, 405 returned
- **screened:** 49  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_39 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Badawi_2024.pdf` | Badawi M et al., Dosing of Venetoclax in Pediatric Patie…, Clinical therapeutics (2024) | pd | 5 | [10.1016/j.clinthera.2024.09.008](https://doi.org/10.1016/j.clinthera.2024.09.008) | [39368878](https://www.ncbi.nlm.nih.gov/pubmed/39368878) | metadata signals extractable PD data (Exposure-Response) |
| `Bai_2019.pdf` | Bai JPF et al., Drug Repurposing for Ebola Virus Diseas…, Journal of pharmaceutical s… (2019) | pd | 5 | [10.1016/j.xphs.2018.09.010](https://doi.org/10.1016/j.xphs.2018.09.010) | [30244014](https://www.ncbi.nlm.nih.gov/pubmed/30244014) | metadata signals extractable PD data (exposure-response) |
| `Bi_2019.pdf` | Bi Y et al., Model-Informed Drug Development Approac…, The AAPS journal (2019) | pd | 5 | [10.1208/s12248-019-0363-5](https://doi.org/10.1208/s12248-019-0363-5) | [31325056](https://www.ncbi.nlm.nih.gov/pubmed/31325056) | metadata signals extractable PD data (exposure-response) |
| `Gjestland_2022.pdf` | Gjestland T et al., Effect of alternate definitions of "hig…, The Journal of the Acoustic… (2022) | pd | 5 | [10.1121/10.0010354](https://doi.org/10.1121/10.0010354) | [35649950](https://www.ncbi.nlm.nih.gov/pubmed/35649950) | metadata signals extractable PD data (exposure-response) |
| `Hanžel_2021.pdf` | Hanžel J et al., Ustekinumab concentrations shortly afte…, European journal of gastroe… (2021) | pd | 5 | [10.1097/MEG.0000000000002275](https://doi.org/10.1097/MEG.0000000000002275) | [34402470](https://www.ncbi.nlm.nih.gov/pubmed/34402470) | metadata signals extractable PD data (exposure-response) |
| `Hu_2011.pdf` | Hu C et al., Bounded outcome score modeling: applica…, Journal of pharmacokinetics… (2011) | pd | 5 | [10.1007/s10928-011-9205-5](https://doi.org/10.1007/s10928-011-9205-5) | [21688068](https://www.ncbi.nlm.nih.gov/pubmed/21688068) | metadata signals extractable PD data (pharmacodynamicmodel) |
| `Jerry_2024.pdf` | Jerry L et al., Population modeling analyses of crizoti…, Pediatric blood & cancer (2024) | pd | 5 | [10.1002/pbc.31139](https://doi.org/10.1002/pbc.31139) | [38867367](https://www.ncbi.nlm.nih.gov/pubmed/38867367) | metadata signals extractable PD data (Exposure-response) |
| `Li_2024.pdf` | Li Z et al., Dose-exposure-efficacy response of intr…, Annals of clinical and tran… (2024) | pd | 5 | [10.1002/acn3.52098](https://doi.org/10.1002/acn3.52098) | [38978354](https://www.ncbi.nlm.nih.gov/pubmed/38978354) | metadata signals extractable PD data (exposure-response) |
| `Lodise_2011.pdf` | Lodise TP et al., Use of pharmacodynamic principles to in…, Journal of hospital medicine (2011) | pd | 5 | [10.1002/jhm.869](https://doi.org/10.1002/jhm.869) | [21225946](https://www.ncbi.nlm.nih.gov/pubmed/21225946) | metadata signals extractable PD data (exposure-response) |
| `Mizuno_2017.pdf` | Mizuno T et al., Model-based precision dosing of sirolim…, European journal of pharmac… (2017) | pd | 5 | [10.1016/j.ejps.2017.05.037](https://doi.org/10.1016/j.ejps.2017.05.037) | [28526601](https://www.ncbi.nlm.nih.gov/pubmed/28526601) | metadata signals extractable PD data (exposure-response) |
| `Mizuno_2023.pdf` | Mizuno K et al., Model-Informed Precision Dosing Guidanc…, Clinical pharmacology and t… (2023) | pd | 5 | [10.1002/cpt.2965](https://doi.org/10.1002/cpt.2965) | [37316457](https://www.ncbi.nlm.nih.gov/pubmed/37316457) | metadata signals extractable PD data (exposure-response) |
| `Santos_2023.pdf` | Santos FCF et al., Toxicokinetics and toxicodynamics of ch…, The Science of the total en… (2023) | pd | 5 | [10.1016/j.scitotenv.2022.159868](https://doi.org/10.1016/j.scitotenv.2022.159868) | [36328254](https://www.ncbi.nlm.nih.gov/pubmed/36328254) | metadata signals extractable PD data (EC50) |
| `Shang_2026.pdf` | Shang J et al., Regional heterogeneity in heat mortalit…, Environment international (2026) | pd | 5 | [10.1016/j.envint.2026.110562](https://doi.org/10.1016/j.envint.2026.110562) | [42880140](https://www.ncbi.nlm.nih.gov/pubmed/42880140) | metadata signals extractable PD data (exposure-response) |
| `Susanto_2023.pdf` | Susanto BO et al., Model-based analysis of bactericidal ac…, International journal of an… (2023) | pd | 5 | [10.1016/j.ijantimicag.2023.106813](https://doi.org/10.1016/j.ijantimicag.2023.106813) | [37037318](https://www.ncbi.nlm.nih.gov/pubmed/37037318) | metadata signals extractable PD data (exposure-response) |
| `Tam_2021.pdf` | Tam CS et al., Clinical pharmacology and PK/PD transla…, Expert review of clinical p… (2021) | pd | 5 | [10.1080/17512433.2021.1978288](https://doi.org/10.1080/17512433.2021.1978288) | [34491123](https://www.ncbi.nlm.nih.gov/pubmed/34491123) | metadata signals extractable PD data (PK/PD) |
| `Xu_2020.pdf` | Xu W et al., Public health benefits of optimizing ur…, Environmental pollution (Ba… (2020) | pd | 5 | [10.1016/j.envpol.2020.114388](https://doi.org/10.1016/j.envpol.2020.114388) | [32222665](https://www.ncbi.nlm.nih.gov/pubmed/32222665) | metadata signals extractable PD data (exposure-response) |
| `Zhao_2023.pdf` | Zhao C et al., Effects of green spaces on alleviating…, Environmental science and p… (2023) | pd | 5 | [10.1007/s11356-022-23097-3](https://doi.org/10.1007/s11356-022-23097-3) | [36153419](https://www.ncbi.nlm.nih.gov/pubmed/36153419) | metadata signals extractable PD data (Exposure-Response) |
| `Zhu_2017.pdf` | Zhu R et al., Model-based clinical pharmacology profi…, Pulmonary pharmacology & th… (2017) | pd | 5 | [10.1016/j.pupt.2017.08.010](https://doi.org/10.1016/j.pupt.2017.08.010) | [28843617](https://www.ncbi.nlm.nih.gov/pubmed/28843617) | metadata signals extractable PD data (exposure-response) |
| `Forrest_1994.pdf` | Forrest FC et al., Propofol infusion and the suppression o…, British journal of anaesthe… (1994) | pd | 4 | [10.1093/bja/72.1.35](https://doi.org/10.1093/bja/72.1.35) | [8110547](https://www.ncbi.nlm.nih.gov/pubmed/8110547) | metadata signals extractable PD data (EC50) |
| `Leggett_1990.pdf` | Leggett JE et al., Comparative dose-effect relations at se…, Scandinavian journal of inf… (1990) | pd | 4 |  | [2151487](https://www.ncbi.nlm.nih.gov/pubmed/2151487) | metadata signals extractable PD data (sigmoid) |
| `Campagne_2019.pdf` | Campagne O et al., Population Pharmacokinetics of Tacrolim…, Journal of clinical pharmac… (2019) | pgx | 8 | [10.1002/jcph.1325](https://doi.org/10.1002/jcph.1325) | [30371942](https://www.ncbi.nlm.nih.gov/pubmed/30371942) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Cheung_2022.pdf` | Cheung CY et al., Personalized immunosuppression after ki…, Nephrology (Carlton, Vic.) (2022) | pgx | 8 | [10.1111/nep.14035](https://doi.org/10.1111/nep.14035) | [35238110](https://www.ncbi.nlm.nih.gov/pubmed/35238110) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Elmokadem_2022.pdf` | Elmokadem A et al., Brexpiprazole Pharmacokinetics in CYP2D…, Journal of clinical pharmac… (2022) | pgx | 8 | [10.1002/jcph.1946](https://doi.org/10.1002/jcph.1946) | [34328221](https://www.ncbi.nlm.nih.gov/pubmed/34328221) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Hao_2018.pdf` | Hao GX et al., Population pharmacokinetics of tacrolim…, British journal of clinical… (2018) | pgx | 8 | [10.1111/bcp.13605](https://doi.org/10.1111/bcp.13605) | [29637588](https://www.ncbi.nlm.nih.gov/pubmed/29637588) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Lee_2025.pdf` | Lee SM et al., Precision Pharmacokinetics of Quetiapin…, Journal of clinical pharmac… (2025) | pgx | 8 | [10.1002/jcph.70079](https://doi.org/10.1002/jcph.70079) | [40665658](https://www.ncbi.nlm.nih.gov/pubmed/40665658) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Liang_2024.pdf` | Liang F et al., Exploring inter-ethnic and inter-patien…, Frontiers in pharmacology (2024) | pgx | 8 | [10.3389/fphar.2024.1363259](https://doi.org/10.3389/fphar.2024.1363259) | [38500771](https://www.ncbi.nlm.nih.gov/pubmed/38500771) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Lloberas_2025.pdf` | Lloberas N et al., Customizing Tacrolimus Dosing in Kidney…, Therapeutic drug monitoring (2025) | pgx | 8 | [10.1097/FTD.0000000000001289](https://doi.org/10.1097/FTD.0000000000001289) | [39774592](https://www.ncbi.nlm.nih.gov/pubmed/39774592) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Ogungbenro_2015.pdf` | Ogungbenro K et al., Physiologically based pharmacokinetic m…, British journal of clinical… (2015) | pgx | 8 | [10.1111/bcp.12588](https://doi.org/10.1111/bcp.12588) | [25614061](https://www.ncbi.nlm.nih.gov/pubmed/25614061) | metadata signals extractable PGX data (TPMT, PK/PD-context) |
| `Singkham_2022.pdf` | Singkham N et al., Pharmacogenetics-based population pharm…, Expert review of clinical p… (2022) | pgx | 8 | [10.1080/17512433.2022.2000858](https://doi.org/10.1080/17512433.2022.2000858) | [34727835](https://www.ncbi.nlm.nih.gov/pubmed/34727835) | metadata signals extractable PGX data (CYP3A5, PK/PD-context) |
| `Xu_2021.pdf` | Xu M et al., Physiologically based pharmacokinetic m…, Pharmacotherapy (2021) | pgx | 8 | [10.1002/phar.2494](https://doi.org/10.1002/phar.2494) | [33316842](https://www.ncbi.nlm.nih.gov/pubmed/33316842) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Yang_2024.pdf` | Yang Y et al., Physiologically based pharmacokinetic m…, Frontiers in pharmacology (2024) | pgx | 8 | [10.3389/fphar.2024.1342515](https://doi.org/10.3389/fphar.2024.1342515) | [38756374](https://www.ncbi.nlm.nih.gov/pubmed/38756374) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Chayasirisobhon_2020.pdf` | Chayasirisobhon S, Mechanisms of Action and Pharmacokineti…, The Permanente journal (2020) | pgx | 7 | [10.7812/TPP/19.200](https://doi.org/10.7812/TPP/19.200) | [33635755](https://www.ncbi.nlm.nih.gov/pubmed/33635755) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Jiang_2023.pdf` | Jiang P et al., Enhancing drug-drug Interaction Predict…, Expert opinion on drug meta… (2023) | pgx | 7 | [10.1080/17425255.2023.2263358](https://doi.org/10.1080/17425255.2023.2263358) | [37746740](https://www.ncbi.nlm.nih.gov/pubmed/37746740) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kapetas_2021.pdf` | Kapetas AJ et al., Evidence-Based Guidelines for Drug Inte…, The AAPS journal (2021) | pgx | 7 | [10.1208/s12248-021-00632-7](https://doi.org/10.1208/s12248-021-00632-7) | [34467456](https://www.ncbi.nlm.nih.gov/pubmed/34467456) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Podany_2017.pdf` | Podany AT et al., Comparative Clinical Pharmacokinetics a…, Clinical pharmacokinetics (2017) | pgx | 7 | [10.1007/s40262-016-0424-1](https://doi.org/10.1007/s40262-016-0424-1) | [27317415](https://www.ncbi.nlm.nih.gov/pubmed/27317415) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Shebley_2017.pdf` | Shebley M et al., Mechanisms and Predictions of Drug-Drug…, Drug metabolism and disposi… (2017) | pgx | 7 | [10.1124/dmd.116.074518](https://doi.org/10.1124/dmd.116.074518) | [28483778](https://www.ncbi.nlm.nih.gov/pubmed/28483778) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Tani_2023.pdf` | Tani N et al., Relationship between clock gene express…, Human & experimental toxico… (2023) | pgx | 7 | [10.1177/09603271231171643](https://doi.org/10.1177/09603271231171643) | [37072025](https://www.ncbi.nlm.nih.gov/pubmed/37072025) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Zheng_2024.pdf` | Zheng L et al., Physiologically based pharmacokinetic m…, European journal of pharmac… (2024) | pgx | 7 | [10.1016/j.ejps.2024.106697](https://doi.org/10.1016/j.ejps.2024.106697) | [38199444](https://www.ncbi.nlm.nih.gov/pubmed/38199444) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Solhaug_2022.pdf` | Solhaug V et al., Genotyping of patients treated with sel…, Tidsskrift for den Norske l… (2022) | pgx | 5 | [10.4045/tidsskr.22.0017](https://doi.org/10.4045/tidsskr.22.0017) | [36164782](https://www.ncbi.nlm.nih.gov/pubmed/36164782) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-12-06 02:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abate_2025 | irrelevant | 0 | 0 | This Ethiopian farmer-adoption study reports no tralkoxydim toxicokinetic parameters or numeric values. |
| PGx | Abulfathi_2019 | not_relevant | 0 | 0 | The text concerns rifampicin, not tralkoxydim, and reports no specific pharmacogenomic effect estimate. |
| popPK | Adams_1979 | irrelevant | 0 | 0 | The paper reports radiosensitization data for other compounds, not tralkoxydim. |
| PGx | Adattini_2023 | not_relevant | 0 | 0 | The paper concerns imatinib, not tralkoxydim, and reports no gene variant/genotype/phenotype effect on a PK or PD parameter. |
| popPK | Adiwidjaja_2022 | irrelevant | 0 | 0 | The quantitative PBPK parameters are for imatinib, not tralkoxydim. |
| popPK | Albertini_2020 | irrelevant | 0 | 0 | This review reports human mutagenicity assays, not tralkoxydim toxicokinetic parameters or numeric values. |
| PGx | Alchakee_2022 | not_relevant | 0 | 0 | The review concerns pharmacogenomics of psychiatric medications and does not report a gene-related PK or PD effect for tralkoxydim. |
| popPK | Alnahari_2025 | irrelevant | 0 | 0 | The paper studies Bacillus larvicidal efficacy and reports no tralkoxydim toxicokinetic parameters. |
| popPK | An_2014 | irrelevant | 0 | 0 | This review discusses LC/MS analysis of antibody biotherapeutics and provides no tralkoxydim kinetic values. |
| popPK | Arbués_2022 | irrelevant | 0 | 0 | The paper is a Spanish household e-waste survey and reports no tralkoxydim toxicokinetic values. |
| PGx | Arthur_1995 | not_relevant | 0 | 0 | The text discusses CYP2D6/CYP2C19 and neuroleptic treatment, not tralkoxydim. |
| popPK | Attiya_2023 | irrelevant | 0 | 0 | The study concerns occupational mercury exposure and reports no tralkoxydim kinetic values. |
| popPK | Awan_2023 | irrelevant | 0 | 0 | This household energy-use study reports no toxicokinetic parameters for tralkoxydim. |
| popPK | Badawi_2024 | irrelevant | 0 | 0 | no_text gate: only 159 chars of text extracted (&lt; 400) |
| popPK | Bai_2019 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Bakhouche_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bao_2022 | irrelevant | 0 | 0 | This entrepreneurship study reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Bauer_1983 | irrelevant | 0 | 0 | This general clinical pharmacokinetics primer reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Becker_2024 | irrelevant | 0 | 0 | The toxicokinetic data concern corallopyronin A in dogs, not tralkoxydim. |
| popPK | Behnke_2024 | irrelevant | 0 | 0 | This chapter reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Belger_1987 | irrelevant | 0 | 0 | The paper measures ambient pollutants, not tralkoxydim toxicokinetics. |
| popPK | Ben-Shlomo_1990 | irrelevant | 0 | 0 | The paper reports midazolam and fentanyl dose-response values, not tralkoxydim toxicokinetics. |
| PGx | Ben_2024 | not_relevant | 0 | 0 | The paper reports a GSTA1 genotype effect on busulfan clearance, not on tralkoxydim. |
| popPK | Berggren_2023 | irrelevant | 0 | 0 | This commentary reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Bi_2019 | irrelevant | 0 | 0 | The paper reports adalimumab pharmacokinetics, not tralkoxydim, and gives no tralkoxydim values. |
| PGx | Biswas_2022 | not_relevant | 0 | 0 | The review does not report a pharmacogenomic effect on any pharmacokinetic or pharmacodynamic parameter of tralkoxydim. |
| popPK | Bonačić_2020 | irrelevant | 0 | 0 | This paper models toxoplasmosis and cat vaccination; it reports no tralkoxydim toxicokinetic values. |
| popPK | Bondeson_2015 | irrelevant | 0 | 0 | The paper reports PROTAC protein knockdown, not tralkoxydim toxicokinetic parameters. |
| popPK | Borghardt_2015 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values for the substance. |
| PGx | Borro_2019 | not_relevant | 0 | 0 | The text does not discuss tralkoxydim or report a genetic effect on any pharmacokinetic or pharmacodynamic parameter. |
| popPK | Bouhuys_2023 | irrelevant | 0 | 0 | The paper reports ustekinumab trough levels in children, not kinetic parameters for tralkoxydim. |
| PGx | Bousman_2019 | not_relevant | 0 | 0 | The paper examines pharmacogenetic-guided depression treatment outcomes, not genetic effects on tralkoxydim pharmacokinetics or pharmacodynamics. |
| popPK | Bruce_2013 | irrelevant | 0 | 0 | This review reports household air pollution health outcomes, not tralkoxydim toxicokinetics. |
| popPK | Burhanuddin_2024 | irrelevant | 0 | 0 | The paper models amlodipine pharmacokinetics and reports no tralkoxydim values. |
| PGx | Burhanuddin_2025 | not_relevant | 0 | 0 | The paper concerns imatinib and obesity-related physiology, not tralkoxydim or a gene variant/genotype/phenotype effect. |
| popPK | Byrd_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Bystritsky_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cai_2024 | irrelevant | 0 | 0 | The PBPK parameters are for ustekinumab, not tralkoxydim. |
| PGx | Campagne_2019 | not_relevant | 0 | 0 | The paper concerns tacrolimus, not tralkoxydim; its CYP3A5–clearance finding does not apply to tralkoxydim. |
| popPK | Campbell_1993 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Candela-Boix_2021 | not_relevant | 0 | 0 | The paper reviews sirolimus pharmacokinetics, not tralkoxydim. |
| popPK | Chai_2024 | irrelevant | 0 | 0 | This human health-insurance survey reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Chang_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chang_2022 | irrelevant | 0 | 0 | The paper models infliximab in children and reports no tralkoxydim values. |
| popPK | Chaphekar_2020 | irrelevant | 0 | 0 | This pregnancy PBPK review reports no tralkoxydim kinetic values; no relevant values are provided in the evidence. |
| PGx | Chayasirisobhon_2020 | not_relevant | 0 | 0 | The text discusses cannabis pharmacokinetics, not tralkoxydim, and reports no gene-variant or genotype effects. |
| PGx | Chen_2018 | not_relevant | 0 | 0 | The paper discusses CYP3A5 genotype effects on tacrolimus, not tralkoxydim. |
| popPK | Chen_2018_2 | irrelevant | 0 | 0 | The paper models VCM metabolite TDGA, not tralkoxydim, and reports no tralkoxydim values. |
| PGx | Chen_2019 | not_relevant | 0 | 0 | The text is a review of precision medicine in autoimmune hepatitis and reports no pharmacogenomic effects on tralkoxydim PK or PD parameters. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chen_2023 | irrelevant | 0 | 0 | Tralkoxydim is not reported; the paper discusses anonymized compounds and provides no tralkoxydim values. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The reported PBPK values concern carbamazepine, not tralkoxydim. |
| PGx | Cheung_2022 | not_relevant | 0 | 0 | The paper discusses tacrolimus pharmacogenetics, not tralkoxydim. |
| popPK | Chung_2024 | irrelevant | 0 | 0 | The paper studies healthcare needs in South Korean adults and reports no tralkoxydim toxicokinetic parameters. |
| popPK | Colclough_2025 | irrelevant | 0 | 0 | The paper reports AZD1390 kinetics, not tralkoxydim, and provides no tralkoxydim values. |
| PGx | Collett_2023 | not_relevant | 0 | 0 | The study examines CYP2D6 effects on metoprolol outcomes, not tralkoxydim. |
| popPK | Conolly_2023 | irrelevant | 0 | 0 | The PBPK parameters are for 3-chloroallyl alcohol, not tralkoxydim, and no tralkoxydim values are provided. |
| popPK | Cooney_2017 | irrelevant | 0 | 0 | The paper reports aminophylline pharmacokinetics, not tralkoxydim. |
| popPK | Coşarcan_2022 | irrelevant | 0 | 0 | The study reports clinical bupivacaine block volumes, not tralkoxydim kinetic parameters. |
| popPK | Cramer_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Cramer_2025 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or values. |
| popPK | DAgostini_2021 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for tralkoxydim. |
| PGx | Daher_2019 | not_relevant | 0 | 0 | The paper does not study tralkoxydim or report a pharmacogenomic effect on its PK or PD parameters. |
| PGx | Damanhouri_2023 | not_relevant | 0 | 0 | The review concerns pharmacogenomic effects on metformin, not tralkoxydim. |
| popPK | Darpo_2013 | irrelevant | 0 | 0 | This article discusses QT assessment and provides no tralkoxydim toxicokinetic values. |
| popPK | De_2018 | irrelevant | 0 | 0 | The paper reports temozolomide distribution, not tralkoxydim, and provides no numeric tralkoxydim values. |
| popPK | Deng_2023 | irrelevant | 0 | 0 | The paper models meropenem, not tralkoxydim, and reports no tralkoxydim values. |
| popPK | Derua_2019 | irrelevant | 0 | 0 | The study reports mosquito susceptibility to Bti and Bs, not tralkoxydim toxicokinetics. |
| popPK | Dias_2020 | irrelevant | 0 | 0 | The paper reports cold-treatment mortality in fruit flies, not toxicokinetic parameters for tralkoxydim. |
| PGx | Doki_2018 | not_relevant | 0 | 0 | The paper discusses pharmacogenetic effects on flecainide, not tralkoxydim. |
| popPK | Dolton_2014 | irrelevant | 0 | 0 | This review discusses voriconazole, not tralkoxydim, and provides no tralkoxydim kinetic values. |
| popPK | Dostalek_2013 | irrelevant | 0 | 0 | This review concerns monoclonal antibodies, not tralkoxydim, and provides no tralkoxydim values. |
| PGx | Du_2024 | not_relevant | 0 | 0 | The paper reports pharmacogenomic associations for tacrolimus, not tralkoxydim. |
| popPK | Díaz-Sánchez_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Eisenbrand_2024 | irrelevant | 0 | 0 | The kinetic values concern NDMA, not tralkoxydim, and no tralkoxydim values are reported. |
| PGx | Elmokadem_2022 | not_relevant | 0 | 0 | The paper reports CYP2D6-related pharmacokinetics of brexpiprazole, not tralkoxydim. |
| PGx | Euling_2013 | not_relevant | 0 | 0 | The paper concerns dibutyl phthalate toxicogenomics and reports no genetic effect on a tralkoxydim PK or PD parameter. |
| PGx | Ferrante_2022 | not_relevant | 0 | 0 | The review concerns pharmacogenomics of childhood asthma treatments and reports no gene-related PK/PD effect for tralkoxydim. |
| PGx | Florez_2017 | not_relevant | 0 | 0 | The paper concerns pharmacogenetics of metformin, not tralkoxydim. |
| popPK | Forrest_1994 | irrelevant | 0 | 0 | no_text gate: only 85 chars of text extracted (&lt; 400) |
| PGx | Franczyk_2022 | not_relevant | 0 | 0 | This review concerns anticancer drugs and reports no pharmacogenomic effects on tralkoxydim PK or PD. |
| popPK | Franz_2018 | irrelevant | 0 | 0 | The paper reports everolimus data, not tralkoxydim, and contains no numeric tralkoxydim values. |
| PGx | Friede_2017 | not_relevant | 0 | 0 | The review discusses pharmacogenetics of cardiovascular drugs, not tralkoxydim. |
| PGx | Fujita_2023 | not_relevant | 0 | 0 | The text does not mention tralkoxydim or report a pharmacogenomic effect on any of its PK or PD parameters. |
| popPK | Funahashi_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Galal_2026 | irrelevant | 0 | 0 | The paper models statins and warfarin, not tralkoxydim. |
| popPK | Galea_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Gamble_2012 | irrelevant | 0 | 0 | This occupational epidemiology review reports no toxicokinetic parameters for tralkoxydim. |
| PGx | Gangl_2025 | not_relevant | 0 | 0 | The text concerns camizestrant and reports no pharmacogenomic effect on its PK or PD parameters. |
| popPK | Gao_2016 | irrelevant | 0 | 0 | The paper models influenza transmission and reports no tralkoxydim kinetic values. |
| popPK | Garreau_2022 | irrelevant | 0 | 0 | The PBPK model and reported exposure data are for daptomycin, not tralkoxydim. |
| popPK | Gengenbacher_2020 | irrelevant | 0 | 0 | The quantitative pharmacokinetic values are for doxycycline, not tralkoxydim. |
| popPK | Gennings_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Gerhart_2022 | not_relevant | 0 | 0 | The paper reports CYP2B6 genotype effects on methadone exposure, but does not study tralkoxydim. |
| popPK | Gill_2016 | irrelevant | 0 | 0 | This review concerns monoclonal antibody pharmacokinetics and reports no tralkoxydim kinetic values. |
| PGx | Gill_2016 | not_relevant | 0 | 0 | The review concerns monoclonal antibody pharmacokinetics and reports no pharmacogenomic effect on any PK/PD parameter of tralkoxydim. |
| popPK | Gjestland_2022 | irrelevant | 0 | 0 | This paper concerns noise annoyance surveys and reports no tralkoxydim toxicokinetic parameters. |
| PGx | Gong_2019 | not_relevant | 0 | 0 | The text discusses CYP inhibitors used in HIV treatment, not tralkoxydim or its pharmacogenomic effects. |
| popPK | Gonzalez_2017 | irrelevant | 0 | 0 | The paper reports lorazepam pharmacokinetics in children, not tralkoxydim. |
| popPK | Goulooze_2025 | irrelevant | 0 | 0 | The paper simulates morphine PK/PD in patients and reports no kinetic parameters for tralkoxydim. |
| PGx | Grass_2002 | not_relevant | 0 | 0 | The text discusses pharmacogenomics generally but reports no genotype-related PK/PD effect for tralkoxydim. |
| popPK | Groenland_2019 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values. |
| PGx | Gu_2018 | not_relevant | 0 | 0 | The text concerns midostaurin drug interactions and CYP3A4 activity, not tralkoxydim or a pharmacogenomic effect on a PK/PD parameter. |
| PGx | Hajj_2013 | not_relevant | 0 | 0 | The text discusses pharmacogenetics of opioids, not tralkoxydim. |
| popPK | Han_2022 | irrelevant | 0 | 0 | This happiness study reports no toxicokinetic parameters or numeric values for tralkoxydim. |
| popPK | Hanžel_2021 | irrelevant | 0 | 0 | The study reports ustekinumab concentrations in patients, not tralkoxydim kinetic values. |
| PGx | Hao_2018 | not_relevant | 0 | 0 | The paper concerns tacrolimus, not tralkoxydim, and does not report a pharmacogenomic effect for tralkoxydim. |
| popPK | Heydari_2022 | irrelevant | 0 | 0 | The paper models urban PM2.5 and health impacts, with no tralkoxydim toxicokinetic parameters. |
| popPK | Hong_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ETI, not tralkoxydim. |
| PGx | Hope_2019 | not_relevant | 0 | 0 | The paper reports CYP genotype associations with voriconazole exposure, not pharmacogenomic effects on tralkoxydim. |
| PGx | Horstmann_2009 | not_relevant | 0 | 0 | The text discusses pharmacogenetics of antidepressants and does not report a PK or PD effect for tralkoxydim. |
| popPK | Hrycushko_2017 | irrelevant | 0 | 0 | This rat radiation study reports no tralkoxydim toxicokinetic parameters or values. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | The paper models ustekinumab clinical effects and reports no tralkoxydim kinetic values. |
| popPK | Hu_2021 | irrelevant | 0 | 0 | The paper concerns vorinostat and photodynamic therapy, not tralkoxydim, and reports no tralkoxydim kinetic values. |
| popPK | Hughes_2023 | irrelevant | 0 | 0 | No tralkoxydim-specific kinetic parameters or numeric values are provided in the evidence. |
| popPK | Hung_2018 | irrelevant | 0 | 0 | The quantitative pharmacokinetic values are for tangeretin, not tralkoxydim. |
| popPK | Hutmacher_2017 | irrelevant | 0 | 0 | The paper models tofacitinib in psoriasis patients and reports no kinetic parameters for tralkoxydim. |
| PGx | Iino_1994 | not_relevant | 0 | 0 | The paper discusses interferon therapy and HCV genotype, not tralkoxydim or a pharmacogenomic effect on its PK/PD. |
| PGx | Ingelman-Sundberg_1994 | not_relevant | 0 | 0 | The text discusses general CYP polymorphisms but reports no pharmacogenomic effect on any PK or PD parameter of tralkoxydim. |
| popPK | Jabbar_2020 | irrelevant | 0 | 0 | This agricultural survey reports no toxicokinetic parameters or numeric values for tralkoxydim. |
| popPK | Jagdale_2022 | irrelevant | 0 | 0 | The paper models human protein therapeutics, not tralkoxydim, and reports no tralkoxydim values. |
| popPK | Jaini_2024 | irrelevant | 0 | 0 | The kinetic values and PBPK model concern nirmatrelvir, not tralkoxydim. |
| PGx | Jan_2025 | not_relevant | 0 | 0 | The paper reviews pharmacogenomics of TNF inhibitors, not tralkoxydim. |
| popPK | Jarjour_2022 | irrelevant | 0 | 0 | The paper concerns PFAS in earthworms and reports no tralkoxydim kinetic values. |
| popPK | Jerry_2024 | irrelevant | 0 | 0 | The paper reports crizotinib pharmacokinetics in pediatric patients, not tralkoxydim. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The paper describes machine-learning methods and reports no tralkoxydim toxicokinetic parameters. |
| PGx | Jiang_2023 | not_relevant | 0 | 0 | The paper evaluates CYP3A4 fraction metabolized methods for DDI prediction, not a gene variant/genotype/phenotype effect on tralkoxydim PK or PD. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The study reports analgesic application times for anesthetics, not toxicokinetic parameters for tralkoxydim. |
| popPK | Jimbo_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Jo_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Johnson_2005 | not_relevant | 0 | 0 | The text discusses cardiovascular pharmacogenomics generally and reports no gene-related PK or PD effect for tralkoxydim. |
| PGx | Johnson_2017 | not_relevant | 0 | 0 | The paper reports pharmacogenetic warfarin dosing guidance, not a pharmacogenomic effect on any PK or PD parameter of tralkoxydim. |
| PGx | Jukic_2022 | not_relevant | 0 | 0 | The text discusses pharmacogenomics in psychiatry and reports no genetic effect on any PK or PD parameter of tralkoxydim. |
| popPK | Kalyuzhner_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kaneda_2004 | irrelevant | 0 | 0 | Tralkoxydim is not studied, and no numeric kinetic values for it are provided. |
| PGx | Kapetas_2021 | not_relevant | 0 | 0 | The paper models clarithromycin-mediated CYP3A4 inhibition and reports no gene-variant effect on tralkoxydim PK or PD. |
| popPK | Karakoltzidis_2025 | irrelevant | 0 | 0 | The paper measures urinary PAH metabolites in people and reports no tralkoxydim kinetic parameters. |
| PGx | Karaoui_2017 | not_relevant | 0 | 0 | The paper concerns elbasvir-grazoprevir, not tralkoxydim, and discusses viral genotypes rather than host pharmacogenomic effects on drug PK or PD parameters. |
| popPK | Karatza_2024 | irrelevant | 0 | 0 | The paper models valproic acid, not tralkoxydim, and reports no tralkoxydim values. |
| popPK | Kassa_2025 | irrelevant | 0 | 0 | The quantitative pharmacokinetic data are for posaconazole, not tralkoxydim. |
| popPK | Katajapuu_2019 | irrelevant | 0 | 0 | This paper studies disability questionnaire responses and reports no tralkoxydim toxicokinetic parameters. |
| PGx | Katragadda_2005 | not_relevant | 0 | 0 | The review does not discuss tralkoxydim or report a gene-variant effect on its PK or PD parameters. |
| PGx | Kawate_1991 | not_relevant | 0 | 0 | The paper studies SNP-induced hypotension and nerve activity in rats, not tralkoxydim or a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Khomenko_2021 | irrelevant | 0 | 0 | The paper assesses air pollution and mortality, with no tralkoxydim toxicokinetic parameters. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kim_2026 | irrelevant | 0 | 0 | The paper models methotrexate in humans, not tralkoxydim, and provides no tralkoxydim values. |
| popPK | Kinvig_2023 | irrelevant | 0 | 0 | The paper reports cabotegravir kinetics, not tralkoxydim; no tralkoxydim values are provided. |
| popPK | Kletting_2016 | irrelevant | 0 | 0 | The paper models DOTATATE in patients, not tralkoxydim. |
| PGx | Knezevic_2018 | not_relevant | 0 | 0 | The review discusses pharmacogenetics of chronic pain treatments, but does not report any pharmacogenomic effect on a PK or PD parameter of tralkoxydim. |
| popPK | Knopp_2025 | irrelevant | 0 | 0 | The paper studies other drugs in an in vitro gastrointestinal model and reports no tralkoxydim values. |
| popPK | Kodell_2010 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kolli_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters for chloroquine and hydroxychloroquine, not tralkoxydim. |
| popPK | Kristensen_2022 | irrelevant | 0 | 0 | The paper models insulin dose–response, not tralkoxydim kinetics; referenced supplementary tables and figures are not provided. |
| popPK | Kutumova_2022 | irrelevant | 0 | 0 | The review reports no tralkoxydim kinetic parameters; its model inventory is in supplementary material. |
| popPK | Kuykendall_1992 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Kweon_2022 | irrelevant | 0 | 0 | The paper models doxorubicin, not tralkoxydim, and provides no tralkoxydim values. |
| PGx | Larsen_1994 | not_relevant | 0 | 0 | The paper studies bacterial TonB/ExbB mutations and reports no pharmacogenomic effect on any pharmacokinetic or pharmacodynamic parameter of tralkoxydim. |
| popPK | Larson_2021 | irrelevant | 0 | 0 | The paper reports halothane partition coefficients, not tralkoxydim values. |
| popPK | Le_2020 | irrelevant | 0 | 0 | The model concerns dexamethasone, not tralkoxydim, and no tralkoxydim values are provided. |
| PGx | Lee_2025 | not_relevant | 0 | 0 | The text reports CYP3A4 genotype effects on quetiapine PK, not tralkoxydim. |
| PGx | Lee_2026 | not_relevant | 0 | 0 | The paper models caffeine exposure in liver cirrhosis and reports no pharmacogenomic effect on any tralkoxydim PK or PD parameter. |
| PGx | Leeder_2014 | not_relevant | 0 | 0 | The text discusses pediatric precision medicine generally and reports no tralkoxydim-specific pharmacogenomic effects on PK or PD parameters. |
| popPK | Legator_1994 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Leggett_1990 | irrelevant | 0 | 0 | The paper studies antibiotics in murine infection models and reports no tralkoxydim kinetic values. |
| PGx | Lesko_2012 | not_relevant | 0 | 0 | The text discusses drug individualization generally and reports no tralkoxydim-specific pharmacogenomic effect on a PK or PD parameter. |
| popPK | Leso_2018 | irrelevant | 0 | 0 | This review concerns palladium nanoparticles, not tralkoxydim, and reports no tralkoxydim kinetic values. |
| popPK | Li_2010 | irrelevant | 0 | 0 | The paper reports topical delivery and pharmacokinetics of sinomenine hydrochloride, not tralkoxydim. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper concerns a paclitaxel prodrug, not tralkoxydim, and provides no tralkoxydim values. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper reports epcoritamab kinetics, not tralkoxydim. |
| PGx | Li_2023 | not_relevant | 0 | 0 | The paper models crizotinib, alectinib, and lorlatinib—not tralkoxydim—and reports no pharmacogenomic effect on a PK or PD parameter of tralkoxydim. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The human CNS PBPK study models other drugs and reports no tralkoxydim parameters. |
| popPK | Li_2024_2 | irrelevant | 0 | 0 | The PK model and values are for intravenous immunoglobulin/IgG, not tralkoxydim, and no tralkoxydim values are provided. |
| PGx | Liang_2024_2 | not_relevant | 0 | 0 | The paper models osimertinib, not tralkoxydim, so it reports no pharmacogenomic effect for tralkoxydim. |
| popPK | Lindqvist_2022 | irrelevant | 0 | 0 | Tralkoxydim is not among the compounds studied, and no tralkoxydim kinetic values are provided. |
| PGx | Link_2008 | not_relevant | 0 | 0 | The study reports SLCO1B1 associations with simvastatin outcomes, not tralkoxydim pharmacokinetics or pharmacodynamics. |
| popPK | Lisberg_2017 | irrelevant | 0 | 0 | The paper models CK2.3, not tralkoxydim, and contains no numeric tralkoxydim values. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The paper studies Hu5F9-G4, not tralkoxydim, and reports no numeric tralkoxydim kinetic values. |
| PGx | Liu_2018 | not_relevant | 0 | 0 | The text describes a general medication risk assessment approach and reports no tralkoxydim-specific pharmacogenomic effect on a PK or PD parameter. |
| popPK | Liu_2018_2 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Liu_2023 | irrelevant | 0 | 0 | This statistical-methods paper reports no tralkoxydim toxicokinetic parameters. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The kinetic parameters are for meropenem, not tralkoxydim. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper reports hemoglobin-adduct dosimetry for ethylene oxide, not tralkoxydim, and provides no tralkoxydim values. |
| PGx | Lloberas_2025 | not_relevant | 0 | 0 | The paper discusses tacrolimus pharmacogenetics, not tralkoxydim. |
| popPK | Lodise_2011 | irrelevant | 0 | 0 | The paper concerns β-lactam antibiotic dosing and reports no tralkoxydim kinetic values. |
| popPK | Lonial_2026 | irrelevant | 0 | 0 | The paper reports belantamab mafodotin data in patients, not tralkoxydim; no tralkoxydim values are present. |
| popPK | Lu_2023 | irrelevant | 0 | 0 | The paper studies digital finance and mental health, with no tralkoxydim kinetic parameters or values. |
| popPK | Luo_2020 | irrelevant | 0 | 0 | The kinetic values concern NanoLuc and exosomes, not tralkoxydim; no tralkoxydim values are provided. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The paper concerns dipeptide-coated CaCO3 particles and reports no tralkoxydim kinetic values. |
| popPK | Macente_2023 | irrelevant | 0 | 0 | The PBPK model and numeric values are for sildenafil and its metabolite, not tralkoxydim. |
| popPK | Macente_2025 | irrelevant | 0 | 0 | The quantitative kinetic values are for levetiracetam, not tralkoxydim. |
| popPK | Malik_2025 | irrelevant | 0 | 0 | The PBPK model reports posaconazole, not tralkoxydim, and includes no tralkoxydim values. |
| popPK | Malik_2025_2 | irrelevant | 0 | 0 | The paper studies health insurance and household wealth, with no tralkoxydim kinetic parameters or values. |
| popPK | Maloney_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Mao_2023 | irrelevant | 0 | 0 | This review reports olanzapine parameters, not tralkoxydim values. |
| PGx | Marley_1993 | not_relevant | 0 | 0 | The paper studies carbamazepine in mice, not tralkoxydim. |
| PGx | Marok_2024 | not_relevant | 0 | 0 | The paper models DPD chronotype effects on 5-fluorouracil pharmacokinetics, not tralkoxydim. |
| popPK | Martins_2021 | irrelevant | 0 | 0 | The paper models meropenem and fosfomycin, not tralkoxydim, and reports no tralkoxydim values. |
| PGx | Mathias_2017 | not_relevant | 0 | 0 | This study assesses pharmacogenomic testing uptake and reports no gene-related PK or PD effects for tralkoxydim. |
| popPK | Mauderly_2008 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for tralkoxydim. |
| popPK | McCullough_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | McGurk_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | McNair_2023 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for tralkoxydim. |
| popPK | Meng_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Menzel_1988 | irrelevant | 0 | 0 | The paper concerns nickel, not tralkoxydim, and reports no tralkoxydim values. |
| popPK | Michailides_2026 | irrelevant | 0 | 0 | The paper models tacrolimus, not tralkoxydim; its numeric parameters concern tacrolimus. |
| popPK | Milton_2017 | irrelevant | 0 | 0 | The paper reports manganese dose-response data, not tralkoxydim values. |
| popPK | Minichmayr_2021 | irrelevant | 0 | 0 | The paper models irinotecan and its metabolites, not tralkoxydim, and reports no tralkoxydim values. |
| popPK | Mizuno_2017 | irrelevant | 0 | 0 | The reported kinetic values are for sirolimus, not tralkoxydim. |
| popPK | Mizuno_2023 | irrelevant | 0 | 0 | The paper reports ethosuximide pharmacokinetics in children, not tralkoxydim. |
| popPK | Mohamed_2021 | irrelevant | 0 | 0 | The kinetic values are for upadacitinib, not tralkoxydim. |
| popPK | Mohamed_2022 | irrelevant | 0 | 0 | The paper reports upadacitinib data, not tralkoxydim. |
| popPK | Moradi_2024 | irrelevant | 0 | 0 | This human survey concerns COVID-19 vaccine financing and reports no tralkoxydim toxicokinetic values. |
| popPK | Moreira_2023 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Moreno-Mencía_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Mseddi_2026 | irrelevant | 0 | 0 | The PBPK model and numeric exposures concern fludarabine, with no tralkoxydim values reported. |
| PGx | Mu_2025 | not_relevant | 0 | 0 | The paper models other drugs and does not report pharmacogenomic effects on tralkoxydim. |
| PGx | Mukherjee_2023 | not_relevant | 0 | 0 | The paper models a drug–drug interaction between glecaprevir/pibrentasvir and fentanyl, with no tralkoxydim or gene-variant/genotype/phenotype effect reported. |
| popPK | Murakami_2014 | irrelevant | 0 | 0 | The paper studies resveratrol, not tralkoxydim, and its metabolite levels are shown in figures not provided. |
| popPK | Mwando_2022 | irrelevant | 0 | 0 | The paper reports hot-water treatment times for western flower thrips eggs, not kinetic parameters for tralkoxydim. |
| PGx | Naderi_2025 | not_relevant | 0 | 0 | The text discusses pharmacogenomics in cardiovascular therapy but reports no gene-related PK or PD effect for tralkoxydim. |
| popPK | Nain_2023 | irrelevant | 0 | 0 | This review concerns malaria surveillance and reports no tralkoxydim kinetic values. |
| popPK | Nasirzadeh_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nicholson_1992 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Numis_2018 | not_relevant | 0 | 0 | The paper concerns KCNT1 variants and response to quinidine, not tralkoxydim. |
| popPK | Obse_2020 | irrelevant | 0 | 0 | This health-spending study reports no tralkoxydim toxicokinetic parameters or numeric values. |
| PGx | Ogungbenro_2015 | not_relevant | 0 | 0 | The paper concerns 6-mercaptopurine and TPMT, not tralkoxydim. |
| popPK | Okubo_2021 | irrelevant | 0 | 0 | The paper reports human apremilast kinetics, not tralkoxydim values. |
| popPK | Oteros_2019 | irrelevant | 0 | 0 | The paper concerns airborne pollen monitoring and reports no tralkoxydim toxicokinetic values. |
| popPK | Painter_1981 | irrelevant | 0 | 0 | Reports phenobarbital and phenytoin, not tralkoxydim; no tralkoxydim values are provided. |
| popPK | Papamichael_2019 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Papamichael_2020 | irrelevant | 0 | 0 | This review concerns biologic drug monitoring in IBD and reports no tralkoxydim kinetic values. |
| popPK | Park_2023 | irrelevant | 0 | 0 | The quantitative exposure–response parameters are for bevacizumab, not tralkoxydim. |
| popPK | Patrick_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Pearson_2003 | not_relevant | 0 | 0 | The text reviews voriconazole and reports no pharmacogenomic effect on a PK or PD parameter of tralkoxydim. |
| popPK | Pham_2020 | irrelevant | 0 | 0 | The paper reports SARS-CoV-2 diagnostic test performance, not tralkoxydim toxicokinetics. |
| PGx | Pierce_1987 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on indoramin, not tralkoxydim. |
| popPK | Pierre_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Podany_2017 | not_relevant | 0 | 0 | The review discusses pharmacokinetics and pharmacodynamics of HIV integrase inhibitors, not tralkoxydim or pharmacogenomic effects. |
| PGx | Porter_1988 | not_relevant | 0 | 0 | The paper does not discuss tralkoxydim, genetic variation, or pharmacokinetic or pharmacodynamic parameters. |
| popPK | Poudel_2018 | irrelevant | 0 | 0 | The paper reports docetaxel, not tralkoxydim; no tralkoxydim values are present. |
| PGx | Prieto_2018 | not_relevant | 0 | 0 | The paper models itraconazole and its metabolites but reports no pharmacogenomic effect on a tralkoxydim PK or PD parameter. |
| popPK | Prince_2022 | irrelevant | 0 | 0 | This study reports COVID-19 vaccination uptake among prison staff, not tralkoxydim toxicokinetics. |
| popPK | Pruvost-Couvreur_2020 | irrelevant | 0 | 0 | The paper models cadmium and PCBs, not tralkoxydim. |
| PGx | Pushpam_2020 | not_relevant | 0 | 0 | The review concerns tyrosine kinase inhibitors, not tralkoxydim, and reports no gene-dependent PK or PD parameter for tralkoxydim. |
| PGx | Qu_2026 | not_relevant | 0 | 0 | The review discusses NAC and NACA, not tralkoxydim, and reports no genotype-dependent PK or PD parameter. |
| popPK | Ranade_1989 | irrelevant | 0 | 0 | This review reports no quantitative toxicokinetic parameters for tralkoxydim. |
| popPK | Rivera-Lozada_2024 | irrelevant | 0 | 0 | This gender-gap study reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Rizwan_2021 | irrelevant | 0 | 0 | The paper studies consumer acceptance of zinc-fortified wheat and reports no tralkoxydim kinetic parameters. |
| PGx | Roden_1988 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects on encainide, not tralkoxydim. |
| popPK | Romoli_2024 | irrelevant | 0 | 0 | The evidence does not identify tralkoxydim or provide numeric tralkoxydim kinetic values. |
| popPK | Rowland_1990 | irrelevant | 0 | 0 | The paper reports teicoplanin, not tralkoxydim. |
| popPK | Ruanglertboon_2021 | irrelevant | 0 | 0 | The quantitative PBPK results are for sorafenib, not tralkoxydim. |
| popPK | Sablowski_1995 | irrelevant | 0 | 0 | This plant gene-expression study reports no tralkoxydim toxicokinetic values. |
| popPK | Sakares_2025 | irrelevant | 0 | 0 | The paper reports DFX parameters, not tralkoxydim values. |
| popPK | Saldanha_2024 | irrelevant | 0 | 0 | The numeric PBPK results are for peptide adjuvants, not tralkoxydim; no tralkoxydim values are reported. |
| popPK | Santos_2021 | irrelevant | 0 | 0 | The paper models latrepirdine, not tralkoxydim, and provides no tralkoxydim values. |
| popPK | Sawada_1991 | irrelevant | 0 | 0 | The numeric kinetic parameters are for cyclofoxy, not tralkoxydim. |
| popPK | Seiber_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Shang_2022 | irrelevant | 0 | 0 | The kinetic values and PBPK model are for FB2001, not tralkoxydim; some details are referenced in supplementary tables and figures not provided. |
| popPK | Shang_2026 | irrelevant | 0 | 0 | no_text gate: only 100 chars of text extracted (&lt; 400) |
| popPK | Shao_2022 | irrelevant | 0 | 0 | The paper studies working time and life satisfaction, with no tralkoxydim kinetic parameters reported. |
| PGx | Shebley_2017 | not_relevant | 0 | 0 | The paper concerns drug-drug interactions among hepatitis C antivirals, not pharmacogenomic effects on tralkoxydim. |
| popPK | Shen_2018 | irrelevant | 0 | 0 | This cancer review reports no quantitative toxicokinetic parameters for tralkoxydim. |
| popPK | Shen_2022 | irrelevant | 0 | 0 | The reported numeric kinetic values and PBPK model are for propylthiouracil, not tralkoxydim. |
| popPK | Sheng_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for other antibiotics, not tralkoxydim, and no tralkoxydim values are provided. |
| PGx | Shevrin_2016 | not_relevant | 0 | 0 | The text concerns genomic predictors of prostate cancer treatment and reports no pharmacogenomic effect on a PK or PD parameter of tralkoxydim. |
| popPK | Shi_2023 | irrelevant | 0 | 0 | The study reports hand-washing effectiveness in people and no toxicokinetic parameters for tralkoxydim. |
| popPK | Simone_2012 | irrelevant | 0 | 0 | The paper reports nanoparticle imaging in mice, not tralkoxydim toxicokinetics, and provides no tralkoxydim values. |
| popPK | Simões_2023 | irrelevant | 0 | 0 | The paper reports nirsevimab pharmacokinetics in infants, not tralkoxydim. |
| popPK | Singh_2016 | irrelevant | 0 | 0 | The kinetic parameters are for MYO-029, not tralkoxydim; no tralkoxydim values are provided. |
| PGx | Singkham_2022 | not_relevant | 0 | 0 | The paper reports a CYP3A5 genotype effect on atazanavir clearance, not on tralkoxydim. |
| popPK | Sivaganesan_2005 | irrelevant | 0 | 0 | The paper studies UV inactivation of Cryptosporidium oocysts, not tralkoxydim, and reports no tralkoxydim values. |
| PGx | Slob_2019 | not_relevant | 0 | 0 | The text does not discuss tralkoxydim or report a genetic effect on any pharmacokinetic or pharmacodynamic parameter. |
| PGx | Solhaug_2022 | not_relevant | 0 | 0 | The text concerns genotyping in patients treated with SSRIs and reports no pharmacogenomic effect on tralkoxydim PK or PD. |
| popPK | Song_2024 | irrelevant | 0 | 0 | The study reports urinary exposome measurements, not tralkoxydim toxicokinetic parameters, and no tralkoxydim values are provided. |
| PGx | Spears_1995 | not_relevant | 0 | 0 | The text does not mention tralkoxydim or report a gene-related effect on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Sprogøe_2017 | irrelevant | 0 | 0 | The paper concerns growth hormone, not tralkoxydim, and reports no tralkoxydim kinetic values. |
| PGx | Sridharan_2016 | not_relevant | 0 | 0 | The paper reports citrus juice effects on cyclosporine pharmacokinetics, not pharmacogenomic effects on tralkoxydim. |
| popPK | Srivastava_2016 | irrelevant | 0 | 0 | The paper does not report tralkoxydim kinetic parameters or numeric values. |
| PGx | Stehle_2008 | not_relevant | 0 | 0 | The paper discusses pharmacogenetic effects on oral anticoagulants, not tralkoxydim. |
| PGx | Stockmann_2014 | not_relevant | 0 | 0 | The paper discusses antifungal drugs, not tralkoxydim. |
| popPK | Stover_2022 | irrelevant | 0 | 0 | This HIV adherence study reports no toxicokinetic parameters for tralkoxydim. |
| popPK | Suazo-Hernández_2023 | irrelevant | 0 | 0 | This review concerns phosphate removal by iron nanomaterials and reports no tralkoxydim toxicokinetic values. |
| popPK | Sunny_2022 | irrelevant | 0 | 0 | The paper studies fertilizer adoption by farmers and reports no tralkoxydim toxicokinetic values. |
| popPK | Susanto_2023 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| PGx | Sutherland_2016 | not_relevant | 0 | 0 | The text is a review of psoriasis treatments and reports no genetic effect on any pharmacokinetic or pharmacodynamic parameter of tralkoxydim. |
| popPK | Suzuki_1995 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values. |
| PGx | Suzuki_1995 | not_relevant | 0 | 0 | The text discusses genetic polymorphism only as a general modeling consideration and reports no genotype effect on tralkoxydim PK or PD. |
| popPK | Tam_2021 | irrelevant | 0 | 0 | no_text gate: only 117 chars of text extracted (&lt; 400) |
| PGx | Tan_1995 | not_relevant | 0 | 0 | The text discusses amyloidosis treatments and reports no pharmacogenomic effect on any pharmacokinetic or pharmacodynamic parameter of tralkoxydim. |
| popPK | Tanaka_2012 | irrelevant | 0 | 0 | The paper concerns butanol fermentation and reports no toxicokinetic parameters for tralkoxydim. |
| PGx | Tani_2023 | not_relevant | 0 | 0 | The paper concerns clock genes, CYP2C19/CYP3A4, and benzodiazepines, not tralkoxydim. |
| popPK | Tetteh_2021 | irrelevant | 0 | 0 | This disability study reports no toxicokinetic parameters or numeric values for tralkoxydim. |
| PGx | Thummel_2014 | not_relevant | 0 | 0 | The text discusses pharmacogenomic variability generally but reports no gene-related PK or PD effect for tralkoxydim. |
| popPK | Trimboli_2024 | irrelevant | 0 | 0 | The quantitative values are for levothyroxine, not tralkoxydim. |
| PGx | Tsermpini_2023 | not_relevant | 0 | 0 | The text discusses pharmacogenomics of antidepressants, not tralkoxydim or its PK/PD parameters. |
| popPK | Tsugawa_2025 | irrelevant | 0 | 0 | The study reports alcohol-related data in humans, with no kinetic parameters or numeric values for tralkoxydim. |
| popPK | Turner_1990 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Turner_2021 | not_relevant | 0 | 0 | The text is an essay about cancer care and reports no tralkoxydim pharmacogenomic effects on PK or PD parameters. |
| popPK | Tverskoy_1989 | irrelevant | 0 | 0 | The paper studies midazolam and methohexitone dose-response, with no tralkoxydim kinetic parameters. |
| PGx | Twist_2016 | not_relevant | 0 | 0 | The paper describes CYP2D6 phenotype assignment but reports no pharmacogenomic effect on a tralkoxydim PK or PD parameter. |
| popPK | Vande_2017 | irrelevant | 0 | 0 | This review concerns golimumab and reports no tralkoxydim kinetic values. |
| popPK | Vinik_1989 | irrelevant | 0 | 0 | This paper studies midazolam and alfentanil in patients and reports no tralkoxydim kinetic values. |
| popPK | Vultaggio_2025 | irrelevant | 0 | 0 | The paper discusses benralizumab, not tralkoxydim, and reports no numeric tralkoxydim kinetic values. |
| popPK | Wan_2024 | irrelevant | 0 | 0 | The paper reports propofol pharmacodynamic EC50 values in hysteroscopy patients, not toxicokinetic parameters for tralkoxydim. |
| popPK | Wang_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper reports dexmedetomidine sedation doses, not tralkoxydim toxicokinetics. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The paper concerns montan resin modification and maize growth, with no tralkoxydim toxicokinetic values. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper reports computational peptide-generation properties, not tralkoxydim kinetic values. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The PBPK models concern other drugs, and no tralkoxydim values are reported. |
| PGx | Westergaard_2025 | not_relevant | 0 | 0 | The paper does not discuss tralkoxydim or report any gene-related effect on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Wetmore_2014 | irrelevant | 0 | 0 | Tralkoxydim-specific kinetic parameters are not reported in the provided evidence. |
| PGx | Wiss_2024 | not_relevant | 0 | 0 | The paper discusses implementation of pharmacist-led pharmacogenetic services and reports no tralkoxydim-related PK or PD effects. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | This household energy-use study reports no tralkoxydim toxicokinetic parameters or values. |
| PGx | Wyss-Spillmann_1995 | not_relevant | 0 | 0 | The paper describes health-monitoring procedures for SPF rodents and reports no tralkoxydim pharmacogenomic effects on PK or PD parameters. |
| popPK | Xia_2025 | irrelevant | 0 | 0 | This survey of eldercare use reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Xiong_2020 | irrelevant | 0 | 0 | The paper reports dexmedetomidine sedation doses in women, not tralkoxydim kinetic parameters. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper models population-level PM2.5 health impacts and reports no tralkoxydim kinetic parameters. |
| PGx | Xu_2021 | not_relevant | 0 | 0 | The paper reports CYP2D6 phenotype effects on tramadol and M1 pharmacokinetics, not tralkoxydim. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The paper studies household carbon emissions and reports no tralkoxydim toxicokinetic values. |
| PGx | Yan_2026 | not_relevant | 0 | 0 | The paper models rilzabrutinib interactions and hepatic impairment, not tralkoxydim or a pharmacogenomic effect of genotype or phenotype. |
| PGx | Yang_2018 | not_relevant | 0 | 0 | The paper reports UGT1A1-associated irinotecan toxicity, not a pharmacokinetic or pharmacodynamic effect for tralkoxydim. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper concerns PCNs, not tralkoxydim, and reports no tralkoxydim kinetic values. |
| popPK | Yang_2024_2 | irrelevant | 0 | 0 | The quantitative PBPK and clinical data are for meropenem, not tralkoxydim. |
| popPK | Yang_2024_3 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Yang_2024_4 | not_relevant | 0 | 0 | The paper reports CYP2D6 phenotype effects on codeine and morphine pharmacokinetics, not tralkoxydim. |
| PGx | Yasuhara_1994 | not_relevant | 0 | 0 | The text discusses ethnic differences and drug metabolism generally but reports no pharmacogenomic effect on a tralkoxydim PK or PD parameter. |
| popPK | Yee_2022 | irrelevant | 0 | 0 | This paper reports heat-treatment mortality for apple maggot fly puparia, not tralkoxydim toxicokinetics. |
| PGx | Yin_2024 | not_relevant | 0 | 0 | The paper models carbamazepine pharmacokinetics and enzyme induction, but reports no pharmacogenomic effect or results for tralkoxydim. |
| popPK | Ying_2019 | irrelevant | 0 | 0 | The paper studies childbirth choices and reports no tralkoxydim kinetic parameters or values. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The reported kinetic values and model are for cotadutide, not tralkoxydim. |
| popPK | Zebral_2024 | irrelevant | 0 | 0 | Tralkoxydim toxicokinetic parameters are not reported; the study assesses pollution biomarkers in fish. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | This review reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Zhang_2023_2 | irrelevant | 0 | 0 | This review reports no tralkoxydim kinetic parameters or numeric values for the substance. |
| PGx | Zhang_2023_3 | not_relevant | 0 | 0 | The paper models PB-201, not tralkoxydim, and reports no gene-variant/genotype/phenotype effect on a PK or PD parameter. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper reviews human azithromycin pharmacokinetics and reports no tralkoxydim values. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The quantitative PBPK parameters are for digoxin, not tralkoxydim. |
| popPK | Zhao_2015 | irrelevant | 0 | 0 | This microbiome methods paper reports no tralkoxydim toxicokinetic parameters or numeric values. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zhao_2023 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| PGx | Zheng_2024 | not_relevant | 0 | 0 | The paper concerns ritonavir–oxycodone drug interactions, not pharmacogenomic effects on tralkoxydim. |
| popPK | Zhiwei_2025 | irrelevant | 0 | 0 | The paper models secukinumab, not tralkoxydim, and provides no tralkoxydim values. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper studies fertilizer use by surveyed farmers and reports no tralkoxydim kinetic parameters or numeric values. |
| popPK | Zhu_2017 | irrelevant | 0 | 0 | no_text gate: only 168 chars of text extracted (&lt; 400) |
| popPK | de_2016 | irrelevant | 0 | 0 | The paper studies protein partitioning in aqueous two-phase systems and reports no tralkoxydim kinetics. |
| popPK | unknown_2015 | irrelevant | 0 | 0 | The kinetic values concern NEP and NMP, not tralkoxydim. |
| popPK | van_2025 | irrelevant | 0 | 0 | The paper models carbamazepine and valproic acid, not tralkoxydim, and reports no tralkoxydim values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btralkoxydim%5D&amp;body=Drug%3A%20tralkoxydim%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tralkoxydim%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
