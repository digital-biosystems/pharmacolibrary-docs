<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nitrate&quot;}]"></div>

# Nitrate

- **generic name:** Nitrate
- **T3DB:** [T3D0216](http://www.t3db.ca/toxins/T3D0216) · **PubChem:** [CID 943](https://pubchem.ncbi.nlm.nih.gov/compound/943)
- **groups:** investigational

## About

In inorganic chemistry, a nitrate is a salt of nitric acid. In organic chemistry the esters of nitric acid and various alcohols are called nitrates. The nitrate ion is a polyatomic anion with the empirical formula NO3- and a molecular mass of 62.01 daltons; it consists of one central nitrogen atom surrounded by three identical oxygen atoms in a trigonal planar arrangement. …

- **Category:** Pesticide, Household Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** oral, inhalation
- **Sources and uses:** Nitrates and nitrites are naturally produced and may also be found in pesticides. Exposure usually occurs from contact with contaminated soil, food water. …
- **Mechanism of toxicity:** Nitrate's toxicity is a result of it's conversion to nitrite once in the body. Nitrite causes the autocatalytic oxidation of oxyhemoglobin to hydrogen peroxide and methemoglobin. …
- **Health effects:** Nitrate and nitrite poisoning causes methemoglobinemia. Nitrites may cause pregnancy complications and developmental effects. …
- **Carcinogenicity:** Ingested nitrate or nitrite under conditions that result in endogenous nitrosation is probably carcinogenic to humans (Group 2A).
- **Acute toxicity:** LD50: 138 ppm over 30 minutes (Inhalation, Rat)
- **Treatment:** Methemoglobinemia can be treated with supplemental oxygen and methylene blue 1% solution administered intravenously slowly over five minutes followed by IV flush with normal saline. …
- **Detected in:** blood, cerebrospinal fluid, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0216">T3DB T3D0216</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 14797-55-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:17632">ChEBI 17632</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| Nitrate | parent | 62.004 | NO3- | PubChem | [943](https://pubchem.ncbi.nlm.nih.gov/compound/943) | Vega-Villa_2013 |
| Methemoglobin | metabolite | — (mass units only) | — | — | — | — |
| Nitric Oxide | metabolite | 30.006 | NO | PubChem | [145068](https://pubchem.ncbi.nlm.nih.gov/compound/145068) | Vega-Villa_2013 |
| Nitrite | metabolite | 46.005 | NO2- | PubChem | [946](https://pubchem.ncbi.nlm.nih.gov/compound/946) | Vega-Villa_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Vega-Villa_2013_reference](drugs/toxin_nitrate/Nitrate_VegaVilla2013_reference.md) | — | general linear (no model) | 11 | Vega-Villa K et al., Quantitative Systems Pharmacology Model…, CPT: pharmacometrics & syst… (2013) | [10.1038/psp.2013.35](https://doi.org/10.1038/psp.2013.35) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Vega-Villa_2013_kMR_t](drugs/toxin_nitrate/pd_Vega_Villa_2013_kMR_t.md) | Methemoglobin reductase activity ← Methemoglobin · indirect response — drug stimulates the production of Methemoglobin reductase activity | — | Vega-Villa K et al., Quantitative Systems Pharmacology Model…, CPT: pharmacometrics & syst… (2013) | [10.1038/psp.2013.35](https://doi.org/10.1038/psp.2013.35) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Zhuang_2026_in_hospital_death](drugs/toxin_nitrate/pd_Zhuang_2026_in_hospital_death.md) | in-hospital death ← nitrate · direct linear effect | — | Zhuang Y et al., Short-Term Exposure to Ambient Ozone an…, Journal of the American Hea… (2026) | [10.1161/JAHA.125.046055](https://doi.org/10.1161/JAHA.125.046055) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Temkin_2019_colorectal_cancer_risk](drugs/toxin_nitrate/pd_Temkin_2019_colorectal_cancer_risk.md) | colorectal cancer risk ← nitrate · categorical (graded) response model | — | Temkin A et al., Exposure-based assessment and economic…, Environmental research (2019) | [10.1016/j.envres.2019.04.009](https://doi.org/10.1016/j.envres.2019.04.009) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 17:38 | 59:24 | 0/1/0 | 3/0/0 | 0/0/0 | 1,260,602/67,483 | einfracz / qwen3.8-27b | 74 | 17/57 | 74/0 | 0 |

## Coverage

- **PubMed hits:** 1116 matched, 252 returned
- **screened:** 38  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_23 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Andriamasinoro_2023.pdf` | Andriamasinoro SN et al., Toxicokinetics of silver element follow…, Archives of toxicology (2023) | popPK | 10 | [10.1007/s00204-022-03424-w](https://doi.org/10.1007/s00204-022-03424-w) | [36436015](https://pubmed.ncbi.nlm.nih.gov/36436015) | The paper reports quantitative toxicokinetic parameters (MRT, half-life, AUC) for silver derived from silver nitrate exposure in rats. |
| `Chiu_2023.pdf` | Chiu YM et al., Prenatal ambient air pollutant mixture…, Environmental research (2023) | pd | 5 | [10.1016/j.envres.2023.116394](https://doi.org/10.1016/j.envres.2023.116394) | [37315758](https://www.ncbi.nlm.nih.gov/pubmed/37315758) | metadata signals extractable PD data (exposure-response) |
| `Fang_2024.pdf` | Fang L et al., Long-term effect of fine particulate ma…, Ecotoxicology and environme… (2024) | pd | 5 | [10.1016/j.ecoenv.2024.116915](https://doi.org/10.1016/j.ecoenv.2024.116915) | [39178764](https://www.ncbi.nlm.nih.gov/pubmed/39178764) | metadata signals extractable PD data (exposure-response) |
| `Fouladi_2016.pdf` | Fouladi Fard R et al., The assessment of health impacts and ex…, Environmental science and p… (2016) | pd | 5 | [10.1007/s11356-016-7258-0](https://doi.org/10.1007/s11356-016-7258-0) | [27488708](https://www.ncbi.nlm.nih.gov/pubmed/27488708) | metadata signals extractable PD data (exposure-response) |
| `Houthuijs_2022.pdf` | Houthuijs D et al., Assessment of drinking water safety in…, Environment international (2022) | pd | 5 | [10.1016/j.envint.2022.107356](https://doi.org/10.1016/j.envint.2022.107356) | [35760029](https://www.ncbi.nlm.nih.gov/pubmed/35760029) | metadata signals extractable PD data (exposureresponse) |
| `Keddari_2026.pdf` | Keddari NEH et al., Individual and co-exposure to perchlora…, Ecotoxicology and environme… (2026) | pd | 5 | [10.1016/j.ecoenv.2026.119909](https://doi.org/10.1016/j.ecoenv.2026.119909) | [41734623](https://www.ncbi.nlm.nih.gov/pubmed/41734623) | metadata signals extractable PD data (exposure-response) |
| `Li_2024.pdf` | Li D et al., An association between PM2.5 components…, Acta tropica (2024) | pd | 5 | [10.1016/j.actatropica.2024.107193](https://doi.org/10.1016/j.actatropica.2024.107193) | [38604327](https://www.ncbi.nlm.nih.gov/pubmed/38604327) | metadata signals extractable PD data (exposure-response) |
| `Lin_2025.pdf` | Lin X et al., Loss of survivorship in nasopharyngeal…, Ecotoxicology and environme… (2025) | pd | 5 | [10.1016/j.ecoenv.2025.118041](https://doi.org/10.1016/j.ecoenv.2025.118041) | [40096766](https://www.ncbi.nlm.nih.gov/pubmed/40096766) | metadata signals extractable PD data (exposure-response) |
| `Lippmann_2000.pdf` | Lippmann M et al., Development of a continuous monitoring…, Applied occupational and en… (2000) | pd | 5 | [10.1080/104732200301854](https://doi.org/10.1080/104732200301854) | [10660989](https://www.ncbi.nlm.nih.gov/pubmed/10660989) | metadata signals extractable PD data (exposure-response) |
| `Lippmann_2009.pdf` | Lippmann M, Semi-continuous speciation analyses for…, Journal of exposure science… (2009) | pd | 5 | [10.1038/jes.2008.65](https://doi.org/10.1038/jes.2008.65) | [18957993](https://www.ncbi.nlm.nih.gov/pubmed/18957993) | metadata signals extractable PD data (exposure-response) |
| `Liu_2025.pdf` | Liu X et al., Long-term effects of PM2.5 and its comp…, BMC public health (2025) | pd | 5 | [10.1186/s12889-025-21494-0](https://doi.org/10.1186/s12889-025-21494-0) | [40069632](https://www.ncbi.nlm.nih.gov/pubmed/40069632) | metadata signals extractable PD data (Exposure-response) |
| `Lu_2023.pdf` | Lu H et al., Long-term exposure to the components of…, Journal of hazardous materi… (2023) | pd | 5 | [10.1016/j.jhazmat.2023.132244](https://doi.org/10.1016/j.jhazmat.2023.132244) | [37611391](https://www.ncbi.nlm.nih.gov/pubmed/37611391) | metadata signals extractable PD data (exposure-response) |
| `Song_2024.pdf` | Song Y et al., Associations of incident female breast…, Journal of hazardous materi… (2024) | pd | 5 | [10.1016/j.jhazmat.2024.134614](https://doi.org/10.1016/j.jhazmat.2024.134614) | [38761767](https://www.ncbi.nlm.nih.gov/pubmed/38761767) | metadata signals extractable PD data (Exposure-response) |
| `Stayner_2021.pdf` | Stayner LT et al., Exposure to nitrate from drinking water…, Environment international (2021) | pd | 5 | [10.1016/j.envint.2021.106613](https://doi.org/10.1016/j.envint.2021.106613) | [33965769](https://www.ncbi.nlm.nih.gov/pubmed/33965769) | metadata signals extractable PD data (exposure-response) |
| `Sun_2026.pdf` | Sun L et al., Association of long-term exposure to am…, Environmental pollution (Ba… (2026) | pd | 5 | [10.1016/j.envpol.2026.129120](https://doi.org/10.1016/j.envpol.2026.129120) | [42705519](https://www.ncbi.nlm.nih.gov/pubmed/42705519) | metadata signals extractable PD data (exposure-response) |
| `Wang_2024.pdf` | Wang Y et al., PM2.5 constituents associated with chil…, Environment international (2024) | pd | 5 | [10.1016/j.envint.2024.108417](https://doi.org/10.1016/j.envint.2024.108417) | [38199130](https://www.ncbi.nlm.nih.gov/pubmed/38199130) | metadata signals extractable PD data (exposure-response) |
| `Wu_2024.pdf` | Wu H et al., Fine particulate matter components asso…, The Science of the total en… (2024) | pd | 5 | [10.1016/j.scitotenv.2024.174228](https://doi.org/10.1016/j.scitotenv.2024.174228) | [38914329](https://www.ncbi.nlm.nih.gov/pubmed/38914329) | metadata signals extractable PD data (exposure-response) |
| `Xue_2021.pdf` | Xue T et al., A component-specific exposure-mortality…, Faraday discussions (2021) | pd | 5 | [10.1039/d0fd00093k](https://doi.org/10.1039/d0fd00093k) | [33237089](https://www.ncbi.nlm.nih.gov/pubmed/33237089) | metadata signals extractable PD data (exposure-response) |
| `Zeng_2025.pdf` | Zeng HX et al., Long-term effects of PM2.5 constituents…, Environmental research (2025) | pd | 5 | [10.1016/j.envres.2025.121641](https://doi.org/10.1016/j.envres.2025.121641) | [40250580](https://www.ncbi.nlm.nih.gov/pubmed/40250580) | metadata signals extractable PD data (exposure-response) |
| `Zhang_2025.pdf` | Zhang Q et al., Associations of prenatal and postnatal…, Ecotoxicology and environme… (2025) | pd | 5 | [10.1016/j.ecoenv.2025.118942](https://doi.org/10.1016/j.ecoenv.2025.118942) | [40882396](https://www.ncbi.nlm.nih.gov/pubmed/40882396) | metadata signals extractable PD data (exposureresponse) |
| `Bailey_2004.pdf` | Bailey DG et al., Interactions between grapefruit juice a…, American journal of cardiov… (2004) | pgx | 7 | [10.2165/00129784-200404050-00002](https://doi.org/10.2165/00129784-200404050-00002) | [15449971](https://www.ncbi.nlm.nih.gov/pubmed/15449971) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Goldenberg_1998.pdf` | Goldenberg MM, Safety and efficacy of sildenafil citra…, Clinical therapeutics (1998) | pgx | 7 | [10.1016/s0149-2918(98)80103-3](https://doi.org/10.1016/s0149-2918(98)80103-3) | [9916601](https://www.ncbi.nlm.nih.gov/pubmed/9916601) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Moon_2003.pdf` | Moon YJ et al., Effects of acute renal failure on the p…, Drug metabolism and disposi… (2003) | pgx | 7 | [10.1124/dmd.31.6.776](https://doi.org/10.1124/dmd.31.6.776) | [12756212](https://www.ncbi.nlm.nih.gov/pubmed/12756212) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |

<sub>queue written 2026-12-06 17:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Aci_2021 | not_relevant | 0 | 0 | This paper discusses agricultural biology and nitrogen utilization in tomato plants, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Ahmed_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of the drug miconazole, where nitrate is merely the salt counter-ion, not the subject substance. |
| PGx | Alañón_2020 | not_relevant | 0 | 0 | The study investigates the physiological effects of the dietary flavanol (-)-epicatechin on vascular function in healthy volunteers, not the pharmacogenomics of nitrate. |
| PGx | Anwar_2019 | not_relevant | 0 | 0 | The paper investigates the antiamoebic activity of CNS drugs and their silver nanoparticles; it does not report pharmacogenomic effects on PK or PD parameters of nitrate. |
| PGx | Asins_2023 | not_relevant | 0 | 0 | The paper investigates genetic factors for salt tolerance in citrus plants, not the pharmacogenomics of nitrate drugs in humans. |
| popPK | Aspin_2020 | irrelevant | 0 | 0 | The paper is an ecological study on macroinvertebrates in streams and does not report any toxicokinetic parameters for nitrate in animals or humans. |
| PGx | Bailey_2004 | not_relevant | 0 | 0 | The paper discusses grapefruit juice-drug interactions and mentions nitrates only in the context of sildenafil interactions, without reporting any genetic variants or pharmacogenomic effects on nitrate pharmacokinetics or pharmacodynamics. |
| popPK | Bao_2018 | irrelevant | 0 | 0 | The study focuses on silver nanoparticles and silver nitrate (Ag) in snails, not nitrate as the subject substance. |
| popPK | Bartsch_1991 | irrelevant | 0 | 0 | The paper is a review on N-nitroso compounds and cancer etiology that mentions nitrate only as a precursor for nitrosation, without reporting any quantitative toxicokinetic parameters for nitrate itself. |
| popPK | Belaid_2024 | irrelevant | 0 | 0 | The paper measures nitrate concentrations in water samples for environmental quality assessment but does not report any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate in biological organisms. |
| PGx | Bell_2024 | not_relevant | 0 | 0 | The paper studies microbial denitrification genotypes in the nitrogen cycle, not human pharmacogenomics of nitrate drugs. |
| popPK | Bernstein_2000 | irrelevant | 0 | 0 | The paper reports kinetic parameters for gallium, not nitrate; nitrate is mentioned only as a precursor or comparator compound. |
| popPK | Berry_2004 | irrelevant | 0 | 0 | The paper is a review on xanthine oxidoreductase and mentions nitrate only as a substrate for nitrate reductase activity, without providing any toxicokinetic parameters for nitrate. |
| popPK | Blount_2007 | irrelevant | 0 | 0 | The paper focuses on perchlorate biomonitoring and exposure assessment, with nitrate mentioned only as a related anion measured analytically, without providing any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for nitrate. |
| PGx | Bohlinger_1995 | not_relevant | 0 | 0 | The paper studies the protective effect of IL-1 and NO donors on TNF-induced liver injury in mice, but does not report a pharmacogenomic effect on the PK or PD of a nitrate drug. |
| popPK | Brousseau_2000 | irrelevant | 0 | 0 | The paper is an ecotoxicological study using silver nitrate solely as a heavy metal exposure to measure phagocytosis effects in clams, containing no toxicokinetic parameters for nitrate. |
| popPK | Cai_2025 | irrelevant | 0 | 0 | The paper assesses the toxicity of silver (as AgNO3), not nitrate, and does not report toxicokinetic parameters for nitrate as the subject substance. |
| popPK | Chavez-Ruiz_2026 | irrelevant | 0 | 0 | The paper focuses on mercury analysis, and nitrate is only mentioned as an analytical reagent (nitric acid), with no kinetic parameters for nitrate reported. |
| popPK | Chen_1999 | irrelevant | 0 | 0 | The paper focuses on the analytical method for determining arsenic in nails, and nitrate is only mentioned as nitric acid used for sample digestion. |
| popPK | Chen_2015 | irrelevant | 1 | 0 | The paper reports PBPK parameters for zinc (as zinc oxide nanoparticles or zinc nitrate), where nitrate is an anionic counter-ion and not the subject substance being kinetically tracked. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The paper focuses on chromium toxicity in moss, with nitrate appearing only as part of a chromium salt name (chromic nitrate) and not as the subject of toxicokinetic analysis. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper studies the toxicological effects of environmental nitrate exposure on toad embryos, not the pharmacokinetics or pharmacodynamics of therapeutic nitrate drugs in humans influenced by genetic variants. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study analyzing the association between drinking water nitrate levels and BMI, containing no toxicokinetic parameters for nitrate. |
| PGx | Chen_2025 | not_relevant | 0 | 0 | The study investigates agricultural plant genetics (watermelon rootstocks) and microbiome, not human pharmacogenomics or drug pharmacokinetics. |
| PGx | Chirkov_1999 | not_relevant | 0 | 0 | The paper describes a disease-state-associated pharmacodynamic resistance to nitrates in stable angina patients, but does not report any gene variants, genotypes, or pharmacogenomic factors influencing PK or PD parameters. |
| popPK | Chiu_2023 | irrelevant | 0 | 0 | no_text gate: only 120 chars of text extracted (&lt; 400) |
| PGx | Claure_2025 | not_relevant | 0 | 0 | The paper studies local adaptation in fish and mentions nitrate only as an environmental variable, not as a drug subject to pharmacokinetic or pharmacodynamic analysis. |
| popPK | Coffman_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the association between nitrate exposure and preterm birth risk, reporting odds ratios but no quantitative toxicokinetic parameters (e.g., half-life, clearance) for nitrate. |
| popPK | Cressey_2022 | irrelevant | 1 | 0 | The paper is an exposure assessment and review of toxicokinetics that concludes on the similarity of food and water nitrate intake, but it does not report specific quantitative kinetic parameters (e.g., half-life, rate constants) in the provided evidence. |
| PGx | Das_2018 | not_relevant | 0 | 0 | The paper describes the synthesis and general biological activity of nitrate ester analogs, not pharmacogenomics. |
| popPK | David_2023 | irrelevant | 0 | 0 | The paper studies metal concentrations in human hair using LA-ICP-MS and does not report any toxicokinetic parameters (half-lives, clearance, partition coefficients) for nitrate; nitrate (as nitric acid) is mentioned only as a pre-cleaning reagent. |
| PGx | Degawa_1994 | not_relevant | 0 | 0 | The paper investigates the inhibitory effect of lead on CYP1A2 expression, using lead nitrate merely as a source of lead ions, and does not report a genetic effect on nitrate pharmacokinetics or pharmacodynamics. |
| PGx | Degawa_1995 | not_relevant | 0 | 0 | The provided text contains only software metadata and headers for GROBID, with no scientific content, data, or discussion regarding pharmacogenomics or nitrate pharmacokinetics. |
| PGx | Degawa_1996 | not_relevant | 0 | 0 | The paper studies the effect of lead nitrate on CYP1A gene expression, which does not report a pharmacogenomic effect on the PK/PD of a nitrate drug. |
| PGx | Deliktaş_2019 | not_relevant | 0 | 0 | The paper investigates the neuroprotective effects of caffeine on bilirubin-induced toxicity in rat astrocytes and does not study nitrate pharmacokinetics or pharmacodynamics. |
| popPK | Di_2023 | irrelevant | 0 | 0 | The paper reports trace metal concentrations in ducks for environmental biomonitoring, with no toxicokinetic parameters for nitrate. |
| popPK | Doleželová_2008 | irrelevant | 0 | 0 | The paper reports acute toxicity (LC50) of silver nitrate, not toxicokinetic parameters (half-life, clearance, etc.) for nitrate. |
| popPK | Dong_2026 | irrelevant | 0 | 0 | The paper is an environmental science study on atmospheric nitrogen deposition and regional fate, containing no toxicokinetic parameters for nitrate in biological systems. |
| popPK | Doulia_2016 | irrelevant | 0 | 0 | The paper concerns pesticide removal from wine using membranes and does not study the toxicokinetics of the substance nitrate. |
| popPK | Drobyshev_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Díaz_2025 | not_relevant | 0 | 0 | The paper focuses on plant biology (maize stress response) and does not report human pharmacogenomics or PK/PD effects. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment reporting BMDL/NOAEL toxicity thresholds and exposure estimates, but contains no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Edegbene_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Egan_2004 | not_relevant | 0 | 0 | The paper investigates vascular pathophysiology in a rat arthritis model and does not involve human pharmacogenomics or gene variants affecting the PK/PD of nitrate drugs. |
| popPK | Eisenbrand_2016 | irrelevant | 2 | 0 | The paper is a review focusing on mode of action and benchmark dose derivation (TDI/BMD) rather than reporting specific quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for nitrate. |
| popPK | Eisenbrand_2024 | irrelevant | 2 | 1 | The paper discusses nitrate metabolism qualitatively but provides no quantitative kinetic parameters for nitrate itself, focusing instead on the toxicokinetics of its metabolite NDMA. |
| PGx | Ellard_1993 | not_relevant | 0 | 0 | The paper investigates the genotoxic potential of the specific drug 'econazole nitrate' using cytochrome P450-expressing cells, but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of the drug class 'nitrate' (e.g., nitroglycerin). |
| PGx | Ericsson_2022 | not_relevant | 0 | 0 | The paper investigates the role of the VPAC1 receptor and VIP peptide in gut microbiota homeostasis, not the pharmacokinetics or pharmacodynamics of the drug nitrate. |
| PGx | Erradhouani_2025 | not_relevant | 0 | 0 | The study focuses on the transcriptional regulation of Cyp3a65 in zebrafish using chemical agonists/antagonists, not on the pharmacokinetic or pharmacodynamic effects of nitrates in humans or animals based on genetic variants. |
| popPK | Espejo-Herrera_2016 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study assessing cancer risk associated with nitrate exposure, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients). |
| popPK | Estevan_2026 | irrelevant | 0 | 0 | The paper is a marketing and regulatory content analysis of nitrate supplement claims, reporting no quantitative toxicokinetic parameters (half-life, clearance, etc.) for nitrate. |
| popPK | Fang_2024 | irrelevant | 0 | 0 | no_text gate: only 186 chars of text extracted (&lt; 400) |
| popPK | Farahat_2009 | irrelevant | 0 | 0 | The study investigates mercury toxicity and immunological outcomes; nitrate is measured only as a biomarker of nitric oxide pathway activity, not as the subject substance for toxicokinetic parameter estimation. |
| popPK | Feio_2016 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Feng_2024 | not_relevant | 0 | 0 | The paper studies nitrogen metabolism and uptake in tobacco plants, not the pharmacogenomics of nitrate as a drug in humans. |
| popPK | Fewtrell_2004 | irrelevant | 0 | 0 | The paper is an epidemiological review discussing the global burden of disease and exposure levels related to nitrate, but it does not report any quantitative toxicokinetic parameters such as half-life, clearance, or rate constants. |
| popPK | Fouladi_2016 | irrelevant | 0 | 0 | The paper is an epidemiological/health economics study estimating health damages (restricted activity days) from pollutant exposure, with no toxicokinetic parameters for nitrate. |
| PGx | Frampton_1992 | not_relevant | 0 | 0 | The paper is a pharmacological review of nicorandil and discusses its clinical efficacy in angina, but it contains no information on pharmacogenomics or the effect of gene variants on PK/PD parameters. |
| popPK | Gangolli_1994 | irrelevant | 0 | 0 | The paper is a risk assessment and review of exposure and epidemiological data without reporting specific quantitative toxicokinetic parameters for nitrate. |
| popPK | Garris_2018 | irrelevant | 0 | 0 | The paper is an ecological study on microbial communities in a mine tailings spill, reporting environmental nitrate concentrations but no toxicokinetic parameters (half-life, clearance, etc.) for humans or animals. |
| popPK | Gayen_2023 | irrelevant | 0 | 0 | The paper investigates the toxic effects of aspirin in fish, and nitrate is mentioned only as a measured biochemical marker (total nitrate content) rather than the subject substance for toxicokinetic analysis. |
| popPK | Genkina_1994 | irrelevant | 0 | 0 | The paper reports the partition coefficient of nitrate between water and a food matrix (milk proteins/polysaccharides), not a biological toxicokinetic parameter in a living organism. |
| popPK | Gharred_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ghasemi_2024 | irrelevant | 0 | 0 | The paper is a systematic review protocol for an epidemiological study on the association between dietary nitrate exposure and cancer risk, containing no quantitative toxicokinetic parameters. |
| popPK | Ghasemi_2026 | irrelevant | 0 | 0 | The paper is a review discussing mechanistic transport proteins without reporting any original quantitative kinetic parameters (half-life, rate constants, etc.) for nitrate. |
| PGx | Gladkov_2025 | not_relevant | 0 | 0 | The paper discusses the metagenomics of a microbial biofertilizer and nitrate reduction, not pharmacogenomics or pharmacokinetics of nitrate drugs. |
| PGx | Goldenberg_1998 | not_relevant | 0 | 0 | The paper discusses sildenafil (a PDE5 inhibitor) for erectile dysfunction, not a nitrate, and does not report pharmacogenomic effects on its PK/PD parameters. |
| PGx | Gonnella_2019 | not_relevant | 0 | 0 | The study examines iodine biofortification and nitrate content in Brassica vegetable genotypes, not pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of nitrate drugs. |
| popPK | González-Vázquez_2025 | irrelevant | 0 | 0 | The paper reports acute toxicity endpoints (LC50, EC50) and mixture effects for salamanders, but contains no toxicokinetic parameters (half-life, rate constants, etc.) for nitrate. |
| popPK | Groten_2000 | irrelevant | 0 | 0 | The paper is a qualitative risk assessment of interactions between food additives and contains no quantitative toxicokinetic parameters for nitrate. |
| popPK | Gröcke_2017 | irrelevant | 0 | 0 | The paper studies isotope ratios (biogeochemical flux/assimilation) in macroalgae, not toxicokinetic parameters (half-life, clearance, partition coefficients) for nitrate as a xenobiotic. |
| popPK | Guieysse_2001 | irrelevant | 0 | 0 | Nitrate is used as an electron acceptor (co-exposure/reagent) for phenol degradation in a bioreactor, and no kinetic parameters for nitrate as a toxicokinetic subject are reported. |
| popPK | Guilmette_1988 | irrelevant | 0 | 0 | The subject substance is Curium-244 (a radionuclide), and nitrate is merely the chemical form of the compound used, not the substance being studied for toxicokinetics. |
| PGx | Gupta_2020 | not_relevant | 0 | 0 | The paper investigates bacterial genetics (M. tuberculosis) and drug resistance to ofloxacin, not human pharmacogenomics or PK/PD parameters. |
| popPK | Ha_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Haber_2001 | irrelevant | 0 | 0 | This is a review paper discussing the general use of mechanistic data in risk assessment without providing specific quantitative toxicokinetic parameters for nitrate. |
| PGx | Hajibarat_2025 | not_relevant | 0 | 0 | The paper concerns plant biology (potato nitrogen metabolism) and does not involve human pharmacokinetics or pharmacodynamics of nitrate drugs. |
| PGx | Hakeem_2017 | not_relevant | 0 | 0 | The paper discusses nitrate in the context of environmental and agricultural science, not pharmacogenomics of a specific drug's PK/PD parameters. |
| PGx | Hashimoto_1995 | not_relevant | 0 | 0 | The paper discusses the induction of CYP1A2 by aromatic amines and carcinogenic susceptibility, and "lead nitrate" is used only as a chemical inducer to model liver pathology, not as a drug whose pharmacokinetics are affected by a genetic variant. |
| popPK | He_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting odds ratios for PM2.5 nitrate exposure and health outcomes, containing no toxicokinetic parameters. |
| popPK | Hejtmancik_1982 | irrelevant | 0 | 0 | The paper reports kinetic parameters for lead (Pb), while nitric acid is only mentioned as an analytical reagent for sample digestion. |
| popPK | Hilhorst_1990 | irrelevant | 0 | 0 | The paper focuses on plant seed germination and nitrate receptor dynamics, not on toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) in animal or human subjects. |
| popPK | Hirasawa_1994 | irrelevant | 0 | 0 | The subject substance is silver (administered as silver nitrate), not nitrate itself, which is merely the chemical vehicle. |
| popPK | Horak_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Hou_2005 | not_relevant | 0 | 0 | The paper describes the efficacy of a nitric oxide-eluting stent in a porcine model and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Houthuijs_2022 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| popPK | Hsu_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study examining the association between prenatal exposure to a mixture of air pollutants (including nitrate as a particulate component) and childhood lung function outcomes; it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, distribution) for nitrate. |
| PGx | Hu_2022 | not_relevant | 0 | 0 | The paper describes fungal genetics and pathogen biology (Fusarium graminearum), which is unrelated to human pharmacogenomics of nitrate drugs. |
| popPK | Joshi_2026 | irrelevant | 0 | 0 | The paper is an ecological epidemiological study examining the association between county-level nitrogen fertilizer application and infant brain cancer incidence/mortality, containing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| popPK | Kalčíková_2012 | irrelevant | 0 | 0 | The paper is an acute toxicity (immobilization) study that identifies nitrate as the least toxic inorganic substance but reports no kinetic parameters (half-life, rate constants, etc.) for nitrate. |
| PGx | Kan_2016 | not_relevant | 0 | 0 | The paper studies nitrate reductase and cadmium accumulation in plants (Panax notoginseng), which is unrelated to human pharmacogenomics of nitrate drugs. |
| PGx | Kaur_2021 | not_relevant | 0 | 0 | The paper studies nitrogen metabolism in oat plants under different sowing dates, not the pharmacogenomics of nitrate drugs in humans. |
| popPK | Keddari_2026 | irrelevant | 0 | 0 | no_text gate: only 144 chars of text extracted (&lt; 400) |
| PGx | Khokhlova_2018 | not_relevant | 0 | 0 | The paper discusses the effect of magnetic fields on bacteria, not a pharmacogenomic effect of a drug. |
| PGx | Kiefl_2023 | not_relevant | 0 | 0 | The paper investigates microbial population genetics and protein evolution in the context of nitrate concentrations as a nutrient, not human pharmacogenomics of nitrate drug therapy. |
| popPK | Konrádsdóttir_2009 | irrelevant | 1 | 0 | The paper reports a dermal permeability coefficient for sodium nitrate across catfish skin, but this is in a non-pharmacological, non-toxicokinetic context (drug formulation/membrane characterization) and lacks quantitative time-course or disposition data for nitrate. |
| popPK | Kostial_1994 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for mercury (203Hg), and nitrate is mentioned only as the chemical form of the mercury salt (mercuric nitrate) used for administration, not as the subject substance. |
| popPK | Krapf_1988 | irrelevant | 0 | 0 | The paper focuses on the structure-activity relationships of fluorescent indicators, and nitrate is mentioned only as a non-reactive anion in a quenching assay, providing no toxicokinetic parameters. |
| popPK | Krystek_2014 | irrelevant | 0 | 0 | The paper focuses on the analysis of titanium dioxide nanoparticles in rats, and nitrate is only mentioned as nitric acid (HNO3) used in the sample digestion process. |
| PGx | LASCELLES_1956 | not_relevant | 0 | 0 | The paper describes a bioassay for iron protoporphyrin using bacteria to reduce nitrate, which is unrelated to human pharmacogenomics or the pharmacokinetics/pharmacodynamics of nitrate drugs. |
| PGx | Langasco_2022 | not_relevant | 0 | 0 | The paper focuses on arsenic speciation in rice and soil, not on nitrate pharmacokinetics or pharmacodynamics. |
| popPK | Laumbach_2014 | irrelevant | 0 | 0 | The paper measures nitrite and nitrate in exhaled breath condensate as biomarkers of oxidative stress/NO production, not as toxicokinetic parameters (half-life, clearance, etc.) for nitrate as a subject substance. |
| popPK | Lee_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of adriamycin and its metabolite in rats, using uranyl nitrate solely as an inducer of renal failure rather than as the subject substance for kinetic parameter extraction. |
| popPK | Lee_2006 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Levallois_2000 | irrelevant | 2 | 0 | The paper reports population-level exposure and urinary excretion totals (mg N) rather than specific toxicokinetic rate constants, half-lives, or clearance parameters. |
| popPK | Lewandowski_2015 | irrelevant | 0 | 0 | The paper focuses on iodine and perchlorate toxicodynamics; nitrate is mentioned only as a co-exposure goitrogen in a modeling context without specific kinetic parameter values. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study analyzing the association between PM2.5 components (including nitrate) and disease incidence, containing no toxicokinetic parameters or quantitative kinetic data for nitrate. |
| popPK | Li_2024_2 | irrelevant | 0 | 0 | The paper is an epidemiological study associating ambient air concentrations of PM2.5 constituents (including nitrate) with myocardial infarction mortality, reporting risk odds ratios and exposure levels, but it contains no toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for nitrate. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the association between PM2.5 constituents (including nitrate) and gestational diabetes mellitus risk, with no toxicokinetic parameters reported. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper investigates the cellular mechanism of nitrate signaling in stress granules and neuroprotection in an ALS model, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a specific nitrate drug. |
| popPK | Lin_1990 | irrelevant | 0 | 0 | The paper investigates the brain uptake of benzodiazepines in rats, and nitrate is only mentioned as a vehicle for inducing renal failure, not as the subject of kinetic analysis. |
| popPK | Lin_2025 | irrelevant | 0 | 0 | no_text gate: only 109 chars of text extracted (&lt; 400) |
| popPK | Lippmann_2000 | irrelevant | 0 | 0 | The paper describes a monitoring system for ambient particulate matter (PM10/PM2.5) where nitrate is measured as an environmental component, not as a subject substance for toxicokinetic analysis in humans or animals. |
| popPK | Lippmann_2009 | irrelevant | 0 | 0 | The paper is an exposure and monitoring review of ambient particulate matter nitrate concentrations, with no toxicokinetic parameters for nitrate. |
| popPK | Liu_2005 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Liu_2011 | irrelevant | 0 | 0 | Nitrate is used solely as an analytical reagent (copper nitrate) in a chromatography study, with no kinetic parameters reported. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper discusses plant physiology and heavy metal toxicity in Brassica napus, not human pharmacogenomics of nitrate drugs. |
| PGx | Liu_2025_2 | not_relevant | 0 | 0 | The paper investigates rice rhizosphere microbiomes and is unrelated to human pharmacogenomics of nitrate. |
| popPK | Liu_2025_3 | irrelevant | 0 | 0 | The paper is an epidemiological cohort study assessing the association between PM2.5 components (including nitrate) and hypertension risk; it reports hazard ratios for health outcomes but contains no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| PGx | Loros_2007 | not_relevant | 0 | 0 | The paper discusses circadian rhythms in Neurospora and nitrate reductase as an oscillator, but does not report pharmacogenomic effects on the PK/PD of nitrate drugs. |
| popPK | Lu_2023 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the association between ambient PM2.5 component concentrations (including nitrate) and stroke disability scores, providing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| PGx | Mai_1978 | not_relevant | 0 | 0 | The paper concerns agricultural soil fertilization and microbiology, not human pharmacogenomics or the pharmacokinetics of nitrate drugs. |
| popPK | Manassaram_2006 | irrelevant | 0 | 0 | The paper is a review of epidemiological and reproductive outcome studies concerning nitrate exposure, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| popPK | Manassaram_2007 | irrelevant | 1 | 0 | The paper is a review of epidemiological and toxicological studies focusing on reproductive and developmental outcomes, without reporting original quantitative toxicokinetic parameters (such as half-life, clearance, or rate constants) for nitrate. |
| PGx | Meng_2022 | not_relevant | 0 | 0 | The paper focuses on plant stress physiology and GWAS in Arabidopsis, not human pharmacogenomics or drug PK/PD. |
| popPK | Michalak_2026 | irrelevant | 0 | 0 | The paper focuses on perchlorate toxicokinetics and only mentions nitrate as a co-exposure or NIS inhibitor without providing kinetic parameters for nitrate itself. |
| popPK | Mitra_1988 | irrelevant | 0 | 0 | The paper investigates the transcorneal permeation of pilocarpine, and nitrate is mentioned only as a counter-ion in a mechanism hypothesis, not as the subject substance with kinetic parameters. |
| popPK | Mondino_2025 | irrelevant | 0 | 0 | The paper focuses on environmental photochemistry of pollutants in water, using nitrate only as a photosensitizer source for hydroxyl radicals, not as a substance for toxicokinetic analysis. |
| PGx | Moon_2003 | not_relevant | 0 | 0 | The study investigates pharmacokinetics of chlorzoxazone in acute renal failure and does not involve nitrates or pharmacogenomic effects. |
| popPK | Mortensen_2016 | irrelevant | 0 | 0 | The study measures exposure biomarkers (urinary nitrate) and thyroid outcomes but reports no quantitative toxicokinetic parameters (e.g., half-life, clearance) for nitrate. |
| popPK | Munzi_2009 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Munzi_2019 | irrelevant | 0 | 0 | The paper studies the effects of nitrogen deposition on lichens (ecological/biomonitoring) and does not report toxicokinetic parameters for nitrate in humans or animals. |
| PGx | Müller_2019 | not_relevant | 0 | 0 | The paper concerns plant defense mechanisms in Arabidopsis thaliana, not human pharmacogenomics or the pharmacokinetics of nitrate drugs. |
| popPK | Niemeier_2022 | irrelevant | 0 | 0 | The paper reviews dermal penetration of inorganic lead compounds, specifically lead nitrate, rather than reporting kinetic parameters for nitrate itself. |
| popPK | Niepsch_2021 | irrelevant | 0 | 0 | The paper describes a method for extracting and quantifying nitrogen compounds in lichens for biomonitoring, which is an exposure analysis study with no toxicokinetic parameters for nitrate disposition. |
| popPK | Nivinskas_2008 | irrelevant | 0 | 0 | The paper studies the enzymatic reduction of explosive organic nitrate esters (nitroesters) in vitro, not the toxicokinetics of inorganic nitrate or nitrate disposition in an organism. |
| popPK | Ochoa-Hueso_2014 | irrelevant | 0 | 0 | The paper is an ecological study on the effects of nitrogen deposition on soil and cryptogams, containing no toxicokinetic parameters for nitrate in an animal or human subject. |
| popPK | Ohshima_1986 | irrelevant | 0 | 0 | The paper focuses on endogenous N-nitrosamine formation and epidemiological risk assessment, reporting no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for nitrate itself. |
| popPK | Onwona_2021 | irrelevant | 0 | 0 | The paper is an environmental water quality assessment reporting ambient nitrate concentrations in river water, not toxicokinetic parameters (e.g., half-life, clearance) for a biological subject. |
| PGx | Ortiz_2019 | not_relevant | 0 | 0 | The paper investigates sRNA-mediated regulation of apomixis in Paspalum notatum, unrelated to nitrate pharmacogenomics. |
| popPK | Padhy_2001 | irrelevant | 0 | 0 | The paper reports toxicity of carbamate insecticides to cyanobacteria, and nitrate is mentioned only as a nitrogen source/supplement, not as the subject substance for toxicokinetic parameters. |
| PGx | Palmer_1992 | not_relevant | 0 | 0 | The paper is a plant biology study on tissue culture using silver nitrate as a reagent, not a human pharmacogenomic study of a nitrate drug. |
| popPK | Palmer_2006 | irrelevant | 0 | 0 | The paper reports metal concentrations in amphipods and uses nitric acid as a reagent for sample digestion; it does not study nitrate as a toxicokinetic subject. |
| popPK | Picault_2002 | irrelevant | 0 | 0 | The paper investigates mitochondrial transporters for organic acids in plants and uses nitrate only as an experimental stimulus to induce gene expression, providing no toxicokinetic parameters for nitrate itself. |
| popPK | Priest_2021 | irrelevant | 0 | 1 | The study measures the toxicokinetic parameters of aluminium, not nitrate; nitrate appears only as a counterion in the aluminium salt (aluminium nitrate) vehicle. |
| popPK | Prole_2026 | irrelevant | 0 | 0 | The paper is an epidemiological and environmental impact assessment that uses published odds ratios for cancer risk associated with nitrate exposure, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| popPK | Pérez-Rodríguez_1996 | irrelevant | 0 | 0 | The paper reports the chemical transformation and stability of nitrate/nitrite residues in food (frankfurters) during processing, not biological toxicokinetic parameters in any species. |
| popPK | Rajala_2017 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of silver (Ag) nanoparticles and ions in oligochaetes and sediments, with nitrate mentioned only as a source for silver nitrate, containing no parameters for nitrate itself. |
| popPK | Rashid_2001 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Reed_1980 | not_relevant | 0 | 0 | The paper discusses nitrate metabolism in maize plants, which is unrelated to human pharmacogenomics or the PK/PD of nitrate drugs. |
| popPK | Renedo_2017 | irrelevant | 0 | 0 | The paper focuses on mercury speciation and quantification in seabird feathers, with nitrate used only as an analytical reagent (nitric acid) for extraction. |
| popPK | SCHUBERT_1960 | irrelevant | 0 | 0 | no_text gate: only 77 chars of text extracted (&lt; 400) |
| PGx | Sayyadi_2023 | not_relevant | 0 | 0 | The paper describes the effect of sodium nitroprusside on rice plant physiology and gene expression, which is a botanical/physiological study, not a pharmacogenomic study of drug PK/PD in humans or animal models. |
| PGx | Scardi_1989 | not_relevant | 0 | 0 | The paper is a clinical review of nitrate therapy in post-AMI patients and does not report any pharmacogenomic effects (gene variants) on pharmacokinetics or pharmacodynamics. |
| PGx | Schlindwein_1990 | not_relevant | 0 | 0 | The paper describes bacterial gene expression and formate dehydrogenase, unrelated to human pharmacogenomics or nitrate drug kinetics/dynamics. |
| PGx | Schröder_1988 | not_relevant | 0 | 0 | The study investigates pharmacological tolerance (desensitization) of guanylate cyclase in cell culture, not a pharmacogenomic effect driven by a specific gene variant or genotype. |
| PGx | Semenova_2017 | not_relevant | 0 | 0 | The paper investigates catechol-O-methyltransferase (COMT) and catecholamine metabolism in zebrafish, not the pharmacokinetics or pharmacodynamics of nitrate. |
| PGx | Silveira_2017 | not_relevant | 0 | 0 | The paper studies nitric oxide signaling in plant drought tolerance, not human pharmacogenomics of nitrate drugs. |
| PGx | Singh_2024 | not_relevant | 0 | 0 | The paper studies hydrogen sulfide and nitric oxide signaling in cyanobacteria under nickel stress, not human pharmacogenomics of nitrate drugs. |
| popPK | Song_2024 | irrelevant | 0 | 0 | no_text gate: only 159 chars of text extracted (&lt; 400) |
| PGx | Spero_2018 | not_relevant | 0 | 0 | The study investigates the antibacterial mechanism of chlorate in P. aeruginosa, not the impact of human genetic variants on nitrate pharmacokinetics or pharmacodynamics. |
| popPK | Spriestersbach_1995 | irrelevant | 2 | 1 | The paper focuses on nitric oxide (NO) generation and metabolism in rabbit lungs, reporting NOx accumulation as a downstream metabolite, but does not provide kinetic parameters (half-life, clearance, partition coefficients) for nitrate as the subject substance. |
| popPK | Srinivas_2010 | irrelevant | 0 | 0 | Nitrate is used only as the inducing agent (uranyl nitrate) for acute renal failure models, not as the subject substance for kinetic parameter extraction. |
| PGx | Starek_2009 | not_relevant | 0 | 0 | The paper discusses nitrate content in tobacco as a carcinogenic factor, not nitrate as a drug or its pharmacokinetics/pharmacodynamics. |
| popPK | Stayner_2021 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| popPK | Stayner_2022 | irrelevant | 0 | 0 | The paper is an epidemiological cohort study reporting odds ratios for birth defects associated with nitrate exposure, and contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for nitrate. |
| popPK | Stojković_2023 | irrelevant | 0 | 0 | This is an ecological study on fish community structure where nitrate is mentioned only as an environmental variable influencing species distribution, with no toxicokinetic parameters reported. |
| popPK | Sueda_2014 | irrelevant | 0 | 0 | The paper reports kinetic parameters for the chelating agent DTPA penta-ethyl ester, not for nitrate (which appears only as a form of the americium contaminant). |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The paper reports ambient atmospheric concentrations and health impacts of nitrate (NO3-) from fires, which is an environmental exposure study containing no toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the substance. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The study is an epidemiological investigation of the association between ambient air pollution (including nitrate as a PM component) and myopia, containing no toxicokinetic parameters. |
| popPK | Sun_2026_2 | irrelevant | 0 | 0 | The paper is an epidemiological study reporting hazard ratios and odds ratios for the association between ambient PM2.5 nitrate exposure and dyslipidemia, containing no toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.). |
| popPK | Sweeney_2022 | irrelevant | 0 | 0 | The paper is a biomonitoring study of N-nitroso compounds where nitrate appears only as a co-exposure/reactant, with no quantitative kinetic parameters reported for nitrate itself. |
| popPK | Taylor_1989 | irrelevant | 0 | 0 | The paper studies the subcellular localization and tissue distribution of the enzyme organic nitrate reductase using glyceryl trinitrate as a probe, but it does not report kinetic parameters for inorganic nitrate as a toxic substance. |
| popPK | Temkin_2019 | irrelevant | 0 | 0 | The paper is an exposure and epidemiological risk assessment study that reports disease incidence and economic costs, but contains no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for nitrate. |
| popPK | Themba_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Thirugnanasambantham_2020 | not_relevant | 0 | 0 | The paper studies the physiological effects of potassium nitrate on tea plants (Camellia sinensis), not human pharmacogenomics. |
| PGx | Tian_2007 | not_relevant | 0 | 0 | The paper studies plant physiology and nitric oxide signaling in Hibiscus moscheutos, not human pharmacogenomics or nitrate drug metabolism. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | This is a narrative review of beetroot composition and fermentation that describes the general nitrate-nitrite-NO pathway but does not report any specific quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for nitrate. |
| popPK | Tzeng_1992 | irrelevant | 0 | 0 | The paper discusses structure-activity relationships and partition coefficients for organic nitrates (drugs), not toxicokinetic parameters for inorganic nitrate. |
| popPK | Valavanidis_2008 | irrelevant | 0 | 0 | This is a review of particulate matter toxicity where nitrate is listed only as a minor chemical component of the particles, and no toxicokinetic parameters for nitrate itself are reported. |
| PGx | Verma_2021 | not_relevant | 0 | 0 | The study examines the effect of nitric oxide and calcium on cyanobacterial stress tolerance, not the pharmacogenomics of a nitrate drug. |
| popPK | Verrey_2019 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Wacharanad_2021 | not_relevant | 0 | 0 | The paper investigates the antimicrobial activity of silver nanochips in dentistry and does not report on pharmacogenomic effects on the PK/PD of nitrate. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| PGx | Wang_2025 | not_relevant | 0 | 0 | This paper studies soil microbiome and plant metabolomics in rice varieties, specifically mentioning "nitrate nitrogen" as a soil nutrient, not the pharmacokinetics or pharmacodynamics of nitrate drugs. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study examining the association between ambient air pollution (PM2.5 components, including nitrate) and tuberculosis risk; it reports incidence rate ratios, not toxicokinetic parameters for nitrate. |
| PGx | Waqas_2018 | not_relevant | 0 | 0 | The paper studies nitrogen metabolism and utilization efficiency in rice plants, not the pharmacogenomics of nitrate drugs in humans. |
| popPK | Warren_2026 | irrelevant | 0 | 0 | The paper is an ecological study using machine learning to identify microbial bioindicators of nitrate in river biofilms, containing no toxicokinetic parameters (half-lives, clearance, partition coefficients) for nitrate in organisms. |
| popPK | Wen_2009 | irrelevant | 0 | 0 | The paper describes a chemical separation technique (HSCCC) using silver nitrate as an analytical reagent, containing no toxicokinetic data for nitrate. |
| popPK | Willemin_2019 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and mode of action of thiocyanate, with nitrate mentioned only as a co-exposure in the context of cumulative risk assessment, providing no kinetic parameters for nitrate itself. |
| popPK | Wilson_2022 | irrelevant | 0 | 0 | The paper is a statistical methods study analyzing the association between ambient air pollutant exposure (including nitrate) and birth weight, containing no toxicokinetic parameters such as half-life, clearance, or partition coefficients for nitrate. |
| PGx | Wu_2020 | not_relevant | 0 | 0 | The study investigates nitrate tolerance in bacteria (Desulfovibrio vulgaris) via experimental evolution and is unrelated to human pharmacogenomics or nitrate drug therapy. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | This is an epidemiological study examining the association between ambient PM2.5 nitrate exposure and depressive symptoms, containing no toxicokinetic parameters. |
| PGx | Wu_2025 | not_relevant | 0 | 0 | The paper studies nitrogen use efficiency and nitrate uptake in rice plants, not human pharmacogenomics for a nitrate-based drug. |
| PGx | Xiong_2024 | not_relevant | 0 | 0 | The paper discusses antibiotic resistance in Mycobacterium tuberculosis, not the pharmacokinetics or pharmacodynamics of nitrate in humans. |
| popPK | Xue_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study on mortality risks associated with PM2.5 components and does not report any toxicokinetic parameters for nitrate. |
| popPK | Yamal_2025 | irrelevant | 0 | 0 | The study investigates silver toxicity and its biotransformation into nanoparticles in plants, not the toxicokinetics of nitrate. |
| popPK | Yu_2012 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Yu_2018 | not_relevant | 0 | 0 | The study concerns plant gene expression (PAL family) in response to chromium nitrate exposure, not human pharmacogenomics of a nitrate drug. |
| PGx | Zaban_2019 | not_relevant | 0 | 0 | The paper studies the production of silver nanoparticles by fungi and their antifungal properties, unrelated to human pharmacogenomics or nitrate PK/PD. |
| popPK | Zeng_2025 | irrelevant | 0 | 0 | This is an epidemiological study assessing the association between environmental PM2.5 nitrate concentrations and ADHD risk, containing no toxicokinetic parameters for nitrate. |
| PGx | Zerbe_1985 | not_relevant | 0 | 0 | The paper focuses on formulation design and in vitro/in vivo correlations for a sustained-release dosage form, reporting no pharmacogenomic data. |
| PGx | Zhang_2018 | not_relevant | 0 | 0 | The paper studies the environmental toxicity of an ionic liquid in soil, not the pharmacogenomics of human nitrate pharmacokinetics or pharmacodynamics. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper discusses nitrogen metabolism in maize plants, not human pharmacogenomics or the PK/PD of nitrate drugs. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zhou_2003 | irrelevant | 0 | 0 | The paper focuses on trace metal distribution in estuarine water and particulate matter, with no kinetic data or toxicokinetic parameters for nitrate. |
| popPK | Zhuang_2024 | irrelevant | 0 | 0 | The paper studies imidaclothiz (a neonicotinoid insecticide), not nitrate; nitrate is only mentioned as part of a reaction type ("nitrate ester hydrolysis") or potentially as a metabolite product, but no kinetic parameters for nitrate as the subject substance are reported. |
| popPK | Zhuang_2026 | irrelevant | 0 | 0 | This is an epidemiological study of air pollution (ozone and PM2.5 components including nitrate) and in-hospital mortality, containing no toxicokinetic parameters (half-lives, clearance, partition coefficients, etc.) for nitrate. |
| PGx | Zou_2025 | not_relevant | 0 | 0 | The paper studies nitrogen stress and gene expression in rice plants, not the pharmacokinetics or pharmacodynamics of the drug nitrate in humans. |
| popPK | de_2023 | irrelevant | 0 | 0 | The paper reports environmental concentrations of nitrate in fish farm water as a water quality parameter, but contains no toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for nitrate as a subject substance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrate%5D&amp;body=Drug%3A%20nitrate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nitrate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-06 17:27 UTC</sub>
