<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;miglustat&quot;}]"></div>

# miglustat

- **generic name:** miglustat
- **ATC codes:** `A16AX06`
- **DrugBank:** [DB00419](https://go.drugbank.com/drugs/DB00419) · **PubChem:** [CID 51634](https://pubchem.ncbi.nlm.nih.gov/compound/51634)
- **molar mass:** 219.278 g/mol (C10H21NO4) — DrugBank
- **groups:** approved, investigational

## About

Miglustat is an enzyme inhibitor that treats Gaucher disease and Pompe disease. The medication is taken by mouth in capsule or powder form. It is authorised in the European Union for this use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q425911](https://www.wikidata.org/wiki/Q425911), [Wikipedia](https://en.wikipedia.org/wiki/Miglustat?oldid=1385797222) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| miglustat | parent | 219.278 | C10H21NO4 | DrugBank | [51634](https://pubchem.ncbi.nlm.nih.gov/compound/51634) | Hajjar_2018 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Hajjar_2018_nlmixr2lib](drugs/drug_miglustat/Miglustat_Hajjar2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Hajjar (2018) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=miglustat).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: UGCG (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-05 11:52 | 2:41 | 1/0/0 | 0/0/0 | 0/0/0 | 70,784/2,478 | ollama / qwen3.8:27b-mtp-q8_0 | 7 | 1/12 | 6/1 | 0 |

## Coverage

- **PubMed hits:** 110 matched, 61 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Maegawa_2009.pdf` | Maegawa GH et al., Pharmacokinetics, safety and tolerabili…, Molecular genetics and meta… (2009) | popPK | 8 | [10.1016/j.ymgme.2009.04.013](https://doi.org/10.1016/j.ymgme.2009.04.013) | [19447653](https://pubmed.ncbi.nlm.nih.gov/19447653) | The study reports a 2-compartmental model and specific PK parameters (Tmax, t1/2, accumulation index) for miglustat in humans, but lacks detailed numeric values for clearance (CL) and volume (V). |
| `Treiber_2007.pdf` | Treiber A et al., The pharmacokinetics and tissue distrib…, Xenobiotica; the fate of fo… (2007) | popPK | 8 | [10.1080/00498250601094543](https://doi.org/10.1080/00498250601094543) | [17624027](https://pubmed.ncbi.nlm.nih.gov/17624027) | The paper describes a pharmacokinetic study of miglustat in rats with qualitative descriptions of clearance and bioavailability, but specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| `Pollock_2008.pdf` | Pollock S et al., N-Butyldeoxynojirimycin is a broadly ef…, AIDS (London, England) (2008) | pd | 4 | [10.1097/QAD.0b013e32830efd96](https://doi.org/10.1097/QAD.0b013e32830efd96) | [18753929](https://www.ncbi.nlm.nih.gov/pubmed/18753929) | metadata signals extractable PD data (IC50) |
| `Almeida-Calpe_2021.pdf` | Almeida-Calpe A et al., Metabolizing profile of the cytochrome…, Chemico-biological interact… (2021) | pgx | 5 | [10.1016/j.cbi.2021.109527](https://doi.org/10.1016/j.cbi.2021.109527) | [34058179](https://www.ncbi.nlm.nih.gov/pubmed/34058179) | metadata signals extractable PGX data (CYP2D6) |
| `Belmatoug_2017.pdf` | Belmatoug N et al., Management and monitoring recommendatio…, European journal of interna… (2017) | pgx | 5 | [10.1016/j.ejim.2016.07.011](https://doi.org/10.1016/j.ejim.2016.07.011) | [27522145](https://www.ncbi.nlm.nih.gov/pubmed/27522145) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-10-05 11:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abian_2011 | not_relevant | 0 | 0 | The paper investigates the biophysical interaction of miglustat with glucocerebrosidase enzymes (stability/binding) but does not report pharmacogenomic effects on PK or PD parameters in patients. |
| popPK | Aguilar_2014 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study comparing synthetic peptides to miglustat, reporting no pharmacokinetic parameters. |
| PD | Aguilar_2014 | not_relevant | 3 | 2 | The paper reports in vitro IC50 values for analogs and compares them to miglustat, but does not provide a quantitative exposure-response or dose-response curve with derivable PD parameters (like Emax or slope) for miglustat itself. |
| PGx | Alfonso_2005 | not_relevant | 0 | 0 | The paper reports in vitro enzyme activity changes (PD mechanism) for specific GBA mutations, but does not report pharmacokinetic parameters or clinical pharmacodynamic endpoints in humans. |
| PGx | Almeida-Calpe_2021 | not_relevant | 0 | 0 | The study focuses on the pharmacogenomics of eliglustat (CYP2D6/3A4/ABCB1) and only mentions miglustat as a background therapy without analyzing its PK/PD parameters. |
| popPK | Alonzi_2008 | irrelevant | 0 | 0 | The paper focuses on biomarkers of ER alpha-glucosidase inhibition by imino sugars (NB-DNJ) and does not report pharmacokinetic parameters for miglustat. |
| PGx | Amartino_2023 | not_relevant | 0 | 0 | The paper is a clinical consensus on the diagnosis and treatment of Niemann-Pick Disease Type C and does not report pharmacogenomic studies or genotype-specific PK/PD data for miglustat. |
| popPK | Anding_2023 | irrelevant | 0 | 0 | The study focuses on the efficacy of enzyme replacement therapy (ERT) in Pompe mice, with miglustat serving only as a co-administered agent to test stability, not as the subject of pharmacokinetic analysis. |
| PGx | Belmatoug_2017 | not_relevant | 0 | 0 | The paper focuses on management recommendations for eliglustat, not miglustat, and does not report pharmacogenomic effects on miglustat PK/PD parameters. |
| popPK | Butt_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of novel cholic acid-based hydrazone conjugates (MEBCH/DFBCH), using miglustat only as an in vitro comparator for enzyme inhibition. |
| PD | Butt_2026 | not_relevant | 0 | 0 | The paper studies cholic acid-based hydrazone conjugates; miglustat is only mentioned as a standard comparator for beta-glucosidase inhibition, and no PD or exposure-response relationship for miglustat is reported. |
| popPK | Byrne_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and mechanism of action of cipaglucosidase alfa (an enzyme replacement therapy), with miglustat serving only as a co-administered stabilizer; no quantitative PK parameters (CL, V, ka) for miglustat itself are reported. |
| popPK | Byrne_2024_2 | irrelevant | 2 | 0 | The study reports efficacy and safety data for a combination therapy, and while PK is mentioned in the abstract, no quantitative PK parameters (CL, V, etc.) for miglustat are provided in the evidence. |
| PD | Byrne_2024_2 | not_relevant | 2 | 1 | The paper reports descriptive changes in biomarkers (CK, Hex4) and efficacy endpoints over time but does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., Emax, EC50) for miglustat. |
| popPK | Casazza_2025 | irrelevant | 0 | 0 | The paper is a review on biomarkers for Niemann-Pick Type C1 disease and does not report any pharmacokinetic parameters for miglustat. |
| PD | Casazza_2025 | not_relevant | 0 | 0 | The text is a review of biomarkers for NPC1 and mentions miglustat only as an approved therapy, without reporting any pharmacodynamic, exposure-response, or dose-response data or numeric parameters. |
| PGx | Darling_2021 | not_relevant | 0 | 0 | The paper describes a clinical case of Gaucher disease and its response to levodopa, but does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of miglustat. |
| popPK | Esposito_2020 | irrelevant | 0 | 0 | The paper is a review of iminosugars in cystic fibrosis and does not report pharmacokinetic parameters for miglustat. |
| PD | Esposito_2020 | not_relevant | 1 | 0 | The text is a review of iminosugars in cystic fibrosis and does not contain specific pharmacodynamic data, exposure-response analysis, or numeric PD parameters for miglustat. |
| popPK | Gamberucci_2006 | irrelevant | 0 | 0 | The paper investigates the effect of green tea flavonols on glucosidase II activity in rat liver microsomes and does not involve miglustat or report any pharmacokinetic parameters. |
| PD | Gamberucci_2006 | not_relevant | 0 | 0 | The paper investigates the effect of green tea flavonols on glucosidase II, not miglustat. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The paper studies an Elovl1 inhibitor in a mouse model of adrenoleukodystrophy and does not involve miglustat or its pharmacokinetics. |
| PD | Huang_2025 | not_relevant | 0 | 0 | The paper discusses an Elovl1 inhibitor in a mouse model, not miglustat, and does not report any exposure-response or dose-response analysis with numeric PD parameters. |
| PGx | Jamrozik_2013 | not_relevant | 0 | 0 | The paper is a case report describing the clinical response to miglustat in a patient with specific NPC1 mutations, but it does not report pharmacokinetic or pharmacodynamic parameters or a pharmacogenomic effect on drug metabolism. |
| popPK | Johnson_2024 | irrelevant | 0 | 0 | The study investigates migalastat, not miglustat. |
| PD | Johnson_2024 | not_relevant | 3 | 1 | The paper focuses on PK and PBPK modeling to select dose regimens based on time above EC50, but does not report a PD model or provide the numeric value for the EC50 or other PD parameters. |
| popPK | Lachmann_2001 | irrelevant | 0 | 0 | The paper is a review of substrate reduction therapy using NB-DNJ (miglustat) and does not report quantitative pharmacokinetic parameters such as clearance or volume. |
| PD | Lachmann_2001 | not_relevant | 1 | 0 | The text is a review of substrate reduction therapy and NB-DNJ (miglustat) that discusses mechanisms and clinical proof-of-principle but does not report specific numeric PD parameters or exposure-response curves. |
| popPK | Le_2014 | irrelevant | 0 | 0 | The study investigates the therapeutic effect of miglustat on bone pathology in mice and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The paper is a mechanistic study on iminosugar analogues as enzyme inhibitors and does not involve miglustat or report any pharmacokinetic parameters. |
| PD | Lee_2012 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition data (IC50) for iminosugar analogues, not pharmacodynamic or exposure-response relationships for miglustat in vivo. |
| popPK | Lipiński_2026 | irrelevant | 0 | 0 | The paper is a narrative review of clinical evidence and biological rationale for miglustat in lysosomal storage disorders, containing no original quantitative pharmacokinetic parameter values. |
| PD | Lipiński_2026 | not_relevant | 1 | 0 | The text is a narrative review summarizing clinical evidence and biological rationale without reporting specific numeric pharmacodynamic parameters or exposure-response models. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on cardiac fibrosis and does not report any pharmacokinetic parameters for miglustat. |
| PD | Liu_2025 | not_relevant | 2 | 1 | The paper reports qualitative dose-response effects (e.g., 100 vs 200 μM) and mechanistic pathways but does not provide numeric PD parameters (Emax, EC50) or a fitted concentration-effect curve. |
| PGx | Machaczka_2012 | not_relevant | 0 | 0 | The paper reports clinical outcomes and adverse events in a small cohort but does not analyze how GBA1 genotypes affect the pharmacokinetics or pharmacodynamics of miglustat. |
| popPK | Maegawa_2009 | relevant | 8 | 3 | The study reports a 2-compartmental model and specific PK parameters (Tmax, t1/2, accumulation index) for miglustat in humans, but lacks detailed numeric values for clearance (CL) and volume (V). |
| popPK | Marshall_2010 | irrelevant | 0 | 0 | The study is a pharmacodynamic efficacy study in a mouse model using a different substrate reduction therapy (Genz-112638) and does not report pharmacokinetic parameters for miglustat. |
| PD | Marshall_2010 | not_relevant | 1 | 0 | The paper describes a qualitative comparison of therapeutic efficacy in a mouse model using a different substrate reduction therapy (Genz-112638) rather than miglustat, and does not provide numeric PD parameters or exposure-response data for miglustat. |
| popPK | Mendelsohn_2026 | irrelevant | 0 | 0 | The study is a clinical efficacy analysis of enzyme replacement therapy in Pompe disease and does not report pharmacokinetic parameters for miglustat. |
| popPK | Mengel_2026 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of arimoclomol, with miglustat serving only as a concomitant standard-of-care medication. |
| popPK | Platt_1994 | irrelevant | 0 | 0 | The paper focuses on the in-vitro mechanism of action of N-butyldeoxynojirimycin (miglustat) as a biosynthesis inhibitor and does not report any pharmacokinetic parameters. |
| PD | Platt_1994 | not_relevant | 0 | 0 | The paper describes the mechanism of action and qualitative inhibition of glycolipid biosynthesis by N-butyldeoxynojirimycin (miglustat) in an in vitro model, but it does not report any quantitative exposure-response or dose-response analysis with numeric PD parameters (e.g., IC50, Emax). |
| popPK | Platt_1997 | irrelevant | 0 | 0 | The study focuses on N-butyldeoxynojirimycin, not miglustat, and reports biological effects rather than pharmacokinetic parameters. |
| PD | Platt_1997 | not_relevant | 0 | 0 | The paper studies N-butyldeoxynojirimycin, not miglustat, and reports only qualitative/percentage depletion without numeric PD parameters or exposure-response modeling. |
| popPK | Pollock_2008 | irrelevant | 0 | 0 | The study focuses on the antiviral efficacy of N-Butyldeoxynojirimycin (NB-DNJ) in vitro, not the pharmacokinetics of miglustat. |
| PD | Pollock_2008 | not_relevant | 0 | 0 | The paper reports pharmacodynamic data for N-Butyldeoxynojirimycin (NB-DNJ), not miglustat. |
| popPK | Ranes_2001 | irrelevant | 0 | 0 | The study investigates the anti-tumor effects of N-butyldeoxynojirimycin (miglustat) in mice and does not report pharmacokinetic parameters. |
| PD | Ranes_2001 | not_relevant | 0 | 0 | The paper studies N-butyldeoxynojirimycin (NB-DNJ), not miglustat, and reports only qualitative/percentage effects without a formal PD model or derivable numeric PD parameters for the target drug. |
| popPK | Remenova_2015 | irrelevant | 2 | 0 | The study reports no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for miglustat, only stating there were no differences in PK between treatments. |
| popPK | Roberts_2025 | irrelevant | 0 | 0 | The paper is an indirect treatment comparison of efficacy outcomes (FVC, 6MWT) and does not report any pharmacokinetic parameters for miglustat. |
| PD | Roberts_2025 | not_relevant | 0 | 0 | The paper is an indirect treatment comparison of clinical efficacy outcomes (FVC, 6MWT) and does not report any pharmacokinetic or pharmacodynamic modeling, exposure-response relationships, or numeric PD parameters for miglustat. |
| PGx | Schoser_2021 | not_relevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy and safety of a drug combination, not a pharmacogenomic study investigating how genetic variants affect miglustat's PK or PD parameters. |
| popPK | Schoser_2026 | irrelevant | 0 | 0 | The paper is a clinical review of Pompe disease treatments where miglustat is a co-administered pharmacological chaperone, and it reports clinical efficacy outcomes (FVC, 6MWT) rather than pharmacokinetic parameters for miglustat. |
| PGx | Schoser_2026 | not_relevant | 0 | 0 | The paper discusses clinical therapeutic stability thresholds for Pompe disease treatments, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Shunnarah_2021 | irrelevant | 0 | 0 | The paper is a systematic review of natural products for male contraception and does not report pharmacokinetic parameters for miglustat. |
| PD | Shunnarah_2021 | not_relevant | 0 | 0 | The paper is a systematic review of natural products for male contraception and does not report any pharmacokinetic or pharmacodynamic data, exposure-response relationships, or numeric PD parameters for miglustat. |
| PGx | Sperb-Ludwig_2023 | not_relevant | 0 | 0 | The study investigates the therapeutic efficacy of miglustat in reducing substrate accumulation in mucolipidosis III fibroblasts, not the impact of genetic variants on the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Steiner_2026 | irrelevant | 0 | 0 | The study focuses on the mechanism of action of sinbaglustat (a different drug) in mice, not the pharmacokinetics of miglustat. |
| popPK | Svensson_2003 | irrelevant | 0 | 0 | The study focuses on the antimicrobial mechanism of NB-DNJ (a different drug) in urinary tract infections and does not report pharmacokinetic parameters for miglustat. |
| PD | Svensson_2003 | not_relevant | 0 | 0 | The paper studies NB-DNJ (not miglustat) and provides only qualitative dose-dependent observations without numeric PD parameters. |
| PGx | Tallaksen_2009 | not_relevant | 0 | 0 | The paper is a clinical case report on the efficacy of miglustat in Sandhoff disease and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Taylor_1991 | irrelevant | 0 | 0 | The paper studies the antiviral activity of MDL 28,574 (a castanospermine derivative) in vitro and does not involve miglustat or report any pharmacokinetic parameters. |
| PD | Taylor_1991 | not_relevant | 0 | 0 | The paper studies MDL 28,574 (a castanospermine derivative), not miglustat, and reports in vitro IC50 values for an unrelated compound. |
| PGx | Torralba-Cabeza_2022 | not_relevant | 0 | 0 | The paper is a clinical guideline review comparing miglustat and eliglustat, mentioning CYP2D6 only in the context of eliglustat dosing, with no data on pharmacogenomic effects on miglustat PK/PD. |
| popPK | Treiber_2007 | relevant | 8 | 2 | The paper describes a pharmacokinetic study of miglustat in rats with qualitative descriptions of clearance and bioavailability, but specific numeric parameter values (CL, V, etc.) are not present in the provided evidence. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a mini-review of 1-Deoxynojirimycin and its derivatives, mentioning miglustat only as a clinical derivative without providing original quantitative PK parameters. |
| popPK | Wolthuis_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of eliglustat, not miglustat. |
| PD | Wolthuis_2025 | not_relevant | 0 | 0 | The paper focuses on PK modeling (PopPK and PBPK) to determine dosing regimens that achieve predefined exposure targets (Cavg/Cmax) for safety and efficacy, but it does not report a pharmacodynamic model, concentration-effect curve, or numeric PD parameters (e.g., Emax, EC50) for the drug. |
| popPK | Woodhouse_2008 | irrelevant | 0 | 0 | The study is an in-vitro virology experiment using iminosugars (including NB-DNJ, a miglustat analog) to treat bovine viral diarrhea virus, and it does not report pharmacokinetic parameters for miglustat. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on astrocyte polarization in subarachnoid hemorrhage where miglustat is used as a therapeutic agent, not a pharmacokinetic study reporting disposition parameters. |
| PD | Wu_2025 | not_relevant | 0 | 0 | The paper reports qualitative effects of miglustat on neurological scores and inflammation in a mouse model but provides no concentration-effect data, dose-response curve, or numeric PD parameters. |
| PGx | Xiang_2026 | not_relevant | 0 | 0 | The paper is a case report on the misdiagnosis of Niemann-Pick disease type C as Wilson disease and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of miglustat. |
| popPK | Yue_2019 | irrelevant | 0 | 0 | The paper is a review of substrate reduction therapy for inborn errors of metabolism and does not report quantitative pharmacokinetic parameters for miglustat. |
| PD | Yue_2019 | not_relevant | 1 | 0 | The text is a general review of substrate reduction therapy for inborn errors of metabolism and does not contain specific pharmacodynamic data, exposure-response analysis, or numeric PD parameters for miglustat. |
| popPK | Zamoner_2019 | irrelevant | 0 | 0 | The paper is a mechanistic/in-vitro study on glucosidase inhibition (IC50 values) and does not report pharmacokinetic parameters for miglustat. |
| PD | Zamoner_2019 | not_relevant | 2 | 2 | The paper reports in vitro enzyme inhibition IC50 values for miglustat and analogues, which are pharmacological potency metrics, but does not report in vivo pharmacodynamic (exposure-response) or dose-response relationships with numeric PD parameters (e.g., Emax, EC50 in a biological system). |
| popPK | van_2007 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| PGx | van_2008 | not_relevant | 0 | 0 | The paper discusses NB-DNJ (a different drug) and mouse genetics, not miglustat. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmiglustat%5D&amp;body=Drug%3A%20miglustat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_miglustat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
