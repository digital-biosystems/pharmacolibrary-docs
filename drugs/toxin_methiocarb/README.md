<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Methiocarb&quot;}]"></div>

# Methiocarb

- **generic name:** Methiocarb
- **T3DB:** [T3D0981](http://www.t3db.ca/toxins/T3D0981) · **PubChem:** [CID 16248](https://pubchem.ncbi.nlm.nih.gov/compound/16248)

## About

Methiocarb is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Methiocarb is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Methiocarb is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Acute toxicity:** LD50: 52-58 mg/kg (Oral, Mouse) 
LD50: 350 mg/kg (Dermal, Rat)
LD50: 16 mg/kg (Intraperitoneal, Mouse)
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D0981">T3DB T3D0981</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 2032-65-7 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:38508">ChEBI 38508</a></small></p>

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
| 2026-12-06 12:44 | 26:44 | 0/0/0 | 0/0/0 | 0/0/0 | 548,200/13,970 | einfracz / qwen3.8-27b | 32 | 5/27 | 32/0 | 0 |

## Coverage

- **PubMed hits:** 125 matched, 97 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Usmani_2004.pdf` | Usmani KA et al., In vitro sulfoxidation of thioether com…, Drug metabolism and disposi… (2004) | popPK | 8 | [10.1124/dmd.32.3.333](https://doi.org/10.1124/dmd.32.3.333) | [14977868](https://pubmed.ncbi.nlm.nih.gov/14977868) | The paper provides in vitro kinetic parameters (intrinsic clearance rates and IC50 values) for the metabolism of methiocarb, but specific numeric values for methiocarb's clearance are described as lower than comparators rather than explicitly listed in the provided abstract text. |
| `Zhang_2023.pdf` | Zhang Y et al., Relationship between systemic inflammat…, Journal of hazardous materi… (2023) | pd | 5 | [10.1016/j.jhazmat.2023.131294](https://doi.org/10.1016/j.jhazmat.2023.131294) | [37023571](https://www.ncbi.nlm.nih.gov/pubmed/37023571) | metadata signals extractable PD data (exposure-response) |
| `Zhou_2020.pdf` | Zhou M et al., Cross-sectional and longitudinal associ…, Thorax (2020) | pd | 5 | [10.1136/thoraxjnl-2019-213909](https://doi.org/10.1136/thoraxjnl-2019-213909) | [32631935](https://www.ncbi.nlm.nih.gov/pubmed/32631935) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-12-06 12:43 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alsos_2018 | irrelevant | 0 | 0 | The paper is about plant DNA metabarcoding of lake sediments and contains no data regarding the substance methiocarb. |
| popPK | Andersson_2019 | irrelevant | 0 | 0 | The paper investigates respiratory health in iron foundry workers exposed to dust, quartz, and chemical binders, but contains no mention or kinetic data for methiocarb. |
| popPK | Arbo_2012 | irrelevant | 0 | 0 | The paper is a review of piperazine designer drugs (e.g., BZP, mCPP) and does not mention or provide data for methiocarb. |
| popPK | Arogundade_2023 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Bailey_2010 | not_relevant | 0 | 0 | The text is a conference summary discussing the methodology of GWAS in pharmacogenetics and does not report any specific drug-gene interaction or PK/PD data for methiocarb. |
| popPK | Baldwin_2026 | irrelevant | 0 | 0 | The paper studies CC16 biomarkers in human COVID-19 survivors and contains no data, parameters, or mentions of methiocarb. |
| popPK | Banerjee_1993 | irrelevant | 0 | 0 | The paper studies the histopathological effects of ammonium sulphate on catfish and does not contain any toxicokinetic parameters for methiocarb. |
| PGx | Benlian_1999 | not_relevant | 0 | 0 | The text is a conference summary on lipoprotein metabolism and genetics, with no mention of methiocarb or its PK/PD parameters. |
| popPK | Bennett_1989 | irrelevant | 0 | 0 | The paper reports behavioral discrimination and mortality data for birds exposed to methiocarb, but contains no quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for the substance. |
| popPK | Bray_2025 | irrelevant | 0 | 0 | The paper studies neuromuscular fatigue and creatine kinase markers in cricket fast bowlers and does not mention methiocarb or report any toxicokinetic parameters for it. |
| PGx | Burcelin_2010 | not_relevant | 0 | 0 | The paper discusses GLP-1 in the context of diabetes management and does not mention methiocarb or specific pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Calisi_2011 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Campbell_2015 | irrelevant | 0 | 0 | The paper presents a PBPK model for 1,3-butadiene, not methiocarb, and contains no kinetic parameters for the target substance. |
| PGx | Cheropkina_2023 | not_relevant | 0 | 0 | The paper reports in vitro enzymatic kinetics of methiocarb but does not investigate any gene variant, genotype, or pharmacogenomic effect. |
| popPK | Chiu_2026 | irrelevant | 0 | 0 | The paper is a study on canine longevity and mortality in dogs and contains no toxicokinetic data or parameters for methiocarb. |
| popPK | Deelen_2017 | irrelevant | 0 | 0 | The paper investigates the relationship between neighborhood characteristics and sports participation preferences in humans, containing no data regarding methiocarb or its toxicokinetics. |
| popPK | Downward_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Démarchez_1988 | irrelevant | 0 | 0 | The paper focuses on the toxicity of retinoids in chick embryos and contains no data for methiocarb. |
| popPK | Erban_2019 | irrelevant | 0 | 0 | The paper reports static residue concentrations in honey bees and does not contain any kinetic parameters (half-life, clearance, etc.) for methiocarb. |
| popPK | Espinosa_2002 | irrelevant | 0 | 0 | The paper reports insecticide efficacy and resistance ratios (LC50) in thrips, not toxicokinetic parameters for methiocarb in humans or relevant animal models. |
| PGx | Feldmann_2022 | not_relevant | 0 | 0 | The paper studies genetics associated with ACL rupture and does not involve methiocarb or any pharmacokinetic/pharmacodynamic parameters. |
| PGx | Font-Ribera_2019 | not_relevant | 0 | 0 | The paper studies the effects of disinfection by-products in swimming pools, not the drug methiocarb. |
| PGx | Fujino_2016 | not_relevant | 0 | 0 | The paper describes the metabolic pathways and enzyme activities for methiocarb but does not report on pharmacogenomic effects of gene variants on PK or PD parameters. |
| popPK | Gebel_2018 | irrelevant | 0 | 0 | The paper is a systematic review on balance training in youth and contains no information or kinetic parameters for methiocarb. |
| PGx | Giri_2018 | not_relevant | 0 | 0 | The paper reports in vitro drug-drug interaction potential (CYP inhibition) and metabolic fate, not a pharmacogenomic effect on a PK or PD parameter. |
| popPK | Godoy_2006 | irrelevant | 0 | 0 | The paper investigates nitric oxide metabolism and ADH3 enzyme activity in amphioxus, containing no kinetic parameters or data for methiocarb. |
| popPK | Goudarzi_2023 | irrelevant | 0 | 0 | The paper investigates the association of serum CC16 with asthma outcomes and contains no data regarding methiocarb toxicokinetics. |
| popPK | Guillén_2014 | irrelevant | 0 | 0 | The paper focuses on spirotetramat resistance in thrips, and methiocarb is only mentioned as a previous selection agent in resistance studies, providing no toxicokinetic parameters for methiocarb. |
| PGx | Halwachs_2016 | not_relevant | 0 | 0 | The paper investigates the interaction of pesticides with the ABCG2 transporter in an in vitro rabbit placenta model, not pharmacogenomic effects on human PK/PD parameters. |
| popPK | Herens_2015 | irrelevant | 0 | 0 | The paper studies willingness to pay for physical activity in humans and contains no data regarding the toxicokinetics of methiocarb. |
| PGx | Hill_2017 | not_relevant | 0 | 0 | The paper discusses the efficacy of generic DAA treatment for Hepatitis C and does not involve the drug methiocarb or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Hwang_2002 | irrelevant | 0 | 0 | The paper focuses on lysosomal destabilization in oysters due to PAHs, PCBs, TBT, and DDT, with no mention or data for methiocarb. |
| PGx | Jadoul_2017 | not_relevant | 0 | 0 | The paper discusses Hepatitis C treatment in Chronic Kidney Disease and does not mention methiocarb or pharmacogenomics. |
| popPK | Jung_2023 | irrelevant | 0 | 0 | The paper is a review on the toxicokinetics and toxicodynamics of gamma-hydroxybutyric acid (GHB) and its interaction with ethanol, containing no data for methiocarb. |
| popPK | Khoshnood_2015 | irrelevant | 0 | 0 | The paper investigates the histopathological effects of atrazine on fish gills and does not contain any toxicokinetic parameters for methiocarb. |
| popPK | Koretz_2025 | irrelevant | 0 | 0 | no_text gate: only 59 chars of text extracted (&lt; 400) |
| popPK | Kovalchuk_2022 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of paraquat, not methiocarb, and reports no kinetic parameters for the target substance. |
| PGx | Kuhnert_2020 | not_relevant | 0 | 0 | The paper does not report a pharmacogenomic effect (gene variant changes PK/PD), but rather measures the effect of a chemical pesticide (methiocarb) on gene expression and transporter activity in cell lines. |
| popPK | Kwatra_2021 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics of GHB and ketamine, not methiocarb. |
| popPK | Lee_2021 | irrelevant | 0 | 0 | The paper is about credit default risk prediction using Lending Club data and contains no toxicokinetic parameters for methiocarb. |
| popPK | McDaniel_2007 | irrelevant | 0 | 0 | The paper is an acute toxicity and behavioral study reporting ChE inhibition and activity endpoints, with no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for methiocarb. |
| popPK | Meyer_1997 | irrelevant | 0 | 0 | The paper reports on amphetamine toxicity and does not contain data for methiocarb. |
| popPK | Moser_2010 | irrelevant | 2 | 0 | The study reports time-course pharmacodynamics (ChE inhibition) rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, or concentration data) for methiocarb. |
| popPK | Mukerjee_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Nakamura_2001 | irrelevant | 0 | 0 | The paper studies galectins in conger eel and contains no data for methiocarb. |
| PGx | Nieto_2017 | not_relevant | 0 | 0 | The paper investigates the oncogenic role of BRAF mutations in lung adenocarcinoma and does not mention methiocarb or any pharmacokinetic/pharmacodynamic parameters for this specific drug. |
| popPK | Otaegi_2020 | irrelevant | 0 | 0 | The paper concerns perceived training load in basketball players and contains no data related to methiocarb. |
| popPK | Ozden_2013 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Palmer_2018 | irrelevant | 0 | 0 | The paper investigates hip morphology (cam deformity) in humans and contains no data regarding methiocarb or any toxicokinetic parameters. |
| PGx | Peer_2011 | not_relevant | 0 | 0 | The paper discusses CYP3A4 and anticancer agents generally but does not mention methiocarb or report any pharmacogenomic data for it. |
| popPK | Perry_1998 | irrelevant | 0 | 0 | The paper reports kinetic data for baclofen, not methiocarb. |
| popPK | Pleil_2012 | irrelevant | 0 | 0 | The paper is a foreword discussing submarine and spacecraft air monitoring and exhaled breath research, containing no toxicokinetic data for methiocarb. |
| popPK | Presno_2021 | irrelevant | 0 | 0 | The paper analyzes renewable energy convergence in the EU and contains no data related to methiocarb or toxicokinetics. |
| popPK | Rajan_1991 | irrelevant | 0 | 0 | The paper studies the histopathological effects of mercuric chloride on a fish species and does not mention methiocarb. |
| popPK | Reddy_1994 | irrelevant | 0 | 0 | The paper investigates the teratogenic effects of caffeine in mice and contains no data, kinetic parameters, or mention of methiocarb. |
| PGx | Rengasamy_2017 | not_relevant | 0 | 0 | The paper discusses the teratogenic effects of cyclophosphamide, not methiocarb, and does not report pharmacogenomic effects on PK or PD parameters. |
| PGx | Roque_2020 | not_relevant | 0 | 0 | The paper studies the hepatotoxicity of 5-APB and 6-APB, not methiocarb, and does not report pharmacogenomic effects on PK/PD. |
| popPK | Roy_1988 | irrelevant | 0 | 0 | The paper studies the impact of detergents on fish gills and does not report any kinetic parameters for methiocarb. |
| popPK | Roy_1989 | irrelevant | 0 | 0 | The paper investigates the effects of an anionic detergent on fish gill lipids and does not contain any data for methiocarb. |
| popPK | Roy_1990 | irrelevant | 0 | 0 | The paper studies the effects of a detergent on fish and does not involve methiocarb or any toxicokinetic parameters. |
| popPK | Saini_2013 | irrelevant | 0 | 0 | The paper reports the embryotoxic and teratogenic effects of nickel in mice, with no data or mention of methiocarb. |
| popPK | Schafer_1975 | irrelevant | 0 | 0 | The paper reports chronic toxicity and LC50 data for birds but contains no quantitative toxicokinetic parameters (half-life, rate constants, partition coefficients, etc.) for methiocarb. |
| PGx | Shah_2019 | not_relevant | 0 | 0 | The paper describes a transcriptome assembly for a grasshopper and does not mention methiocarb or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Singh_2025 | irrelevant | 0 | 0 | The paper studies the effects of a bacterial infection on fish skin and mucus, with no mention or data regarding methiocarb. |
| PGx | Szypuła_2026 | not_relevant | 0 | 0 | The paper studies huperzine biosynthesis in plant cultures and does not address methiocarb or pharmacogenomics. |
| PGx | Thewamit_2023 | not_relevant | 0 | 0 | The paper reports a case of nonketotic hyperglycinemia and cerebral thrombosis linked to GLDC and PROC variants, with no mention of methiocarb or its pharmacokinetics/pharmacodynamics. |
| popPK | Tonduli_2001 | irrelevant | 0 | 0 | The paper studies Huperzine A and Soman, with no mention of methiocarb or its kinetic parameters. |
| popPK | Usmani_2004 | relevant | 8 | 3 | The paper provides in vitro kinetic parameters (intrinsic clearance rates and IC50 values) for the metabolism of methiocarb, but specific numeric values for methiocarb's clearance are described as lower than comparators rather than explicitly listed in the provided abstract text. |
| PGx | Usmani_2004 | not_relevant | 2 | 0 | The paper reports in vitro enzyme isoform phenotypes (CYP2C9/19 variants) for methiocarb metabolism but provides no specific kinetic data, clearance rates, or quantitative effect sizes for methiocarb linked to these genotypes. |
| popPK | Ventura_2020 | irrelevant | 0 | 0 | The paper investigates the toxicity of phenolic compounds (specifically trichlorophenol derivatives) using a fungal bioluminescence assay and does not mention methiocarb or report kinetic parameters for it. |
| popPK | Verburgh_2016 | irrelevant | 0 | 0 | The paper investigates the association between physical activity and neurocognitive function in children and does not contain any data regarding the toxicokinetics or disposition of methiocarb. |
| popPK | Vijay_2014 | irrelevant | 0 | 0 | The paper investigates the toxicokinetics of γ-hydroxybutyric acid (GHB) and MDMA, not methiocarb. |
| PGx | Wang_2011 | not_relevant | 0 | 0 | The paper discusses clopidogrel and CYP2C19, not methiocarb. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The paper is a meta-analysis on the association between night shift work and breast cancer risk, containing no toxicokinetic parameters for methiocarb. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper investigates urinary cadmium in children and contains no data regarding the toxicokinetics of methiocarb. |
| popPK | Wang_2018 | irrelevant | 0 | 0 | The paper investigates diesel engine exhaust exposure and lung function in humans, with no mention of methiocarb or its toxicokinetic parameters. |
| popPK | Wang_2018_2 | irrelevant | 0 | 0 | The paper is an epidemiological study on PM2.5 exposure and pulmonary damage markers in humans, with no mention of methiocarb or its toxicokinetic parameters. |
| popPK | Whalen_2023 | irrelevant | 0 | 0 | The paper discusses phytoliths in a plant species and contains no data on the substance methiocarb or its toxicokinetics. |
| popPK | Yagi_1980 | irrelevant | 0 | 0 | The paper studies the teratogenicity of phthalates (DEHP/MEHP) in mice and does not contain data for methiocarb. |
| popPK | Younesi_2021 | irrelevant | 0 | 0 | The paper reports on physical fitness and training loads in soccer players and contains no data regarding the substance methiocarb. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Zammarchi_2020 | not_relevant | 0 | 0 | The paper describes an educational mobile app for pharmacology and contains no data on drug-specific pharmacokinetic or pharmacodynamic parameters. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper investigates hexavalent chromium exposure in humans and contains no data for methiocarb. |
| PGx | Zhang_2026 | not_relevant | 0 | 0 | The paper discusses predictive models for persistent HPV infection and sexual behavior, completely unrelated to pharmacogenomics or PK/PD parameters of the drug methiocarb. |
| popPK | Zhou_2020 | irrelevant | 0 | 0 | no_text gate: only 112 chars of text extracted (&lt; 400) |
| PGx | van_2004 | not_relevant | 0 | 0 | The paper discusses von Willebrand disease in dogs and is unrelated to methiocarb pharmacogenomics. |
| popPK | Åhlgren_2016 | irrelevant | 0 | 0 | The paper is a genetic study on heritability of hypothyroidism in dogs and contains no toxicokinetic parameters for methiocarb. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethiocarb%5D&amp;body=Drug%3A%20methiocarb%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_methiocarb%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
