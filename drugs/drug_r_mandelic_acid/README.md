<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Mandelic acid&quot;}]"></div>

# (R)-Mandelic acid

- **generic name:** (R)-Mandelic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02280](https://go.drugbank.com/drugs/DB02280) · **PubChem:** [CID 11914](https://pubchem.ncbi.nlm.nih.gov/compound/11914)
- **molar mass:** 152.1473 g/mol (C8H8O3) — DrugBank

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
| 2026-12-17 09:20 | 7:00 | 0/0/0 | 0/0/0 | 0/0/0 | 380,576/12,352 | einfracz / qwen4.0-35b | 9 | 8/1 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 74 matched, 72 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Amin_1975.pdf` | Amin YM et al., Utilization of model compounds to evalu…, Journal of pharmaceutical s… (1975) | popPK | 6 | [10.1002/jps.2600641112](https://doi.org/10.1002/jps.2600641112) | [1195111](https://pubmed.ncbi.nlm.nih.gov/1195111) | The paper studies pharmacokinetics of D-(-)-mandelic acid (IV) in rats using compartmental models, but no numeric parameter values (V1, V2, rate constants, etc.) are present in the provided evidence — they appear to be in tables/figures not included. |
| `Amin_1975_2.pdf` | Amin YM et al., Mechanistic evaluation of modifications…, Journal of pharmaceutical s… (1975) | popPK | 5 | [10.1002/jps.2600641113](https://doi.org/10.1002/jps.2600641113) | [1195112](https://pubmed.ncbi.nlm.nih.gov/1195112) | The paper studies distribution pharmacokinetic parameters of D-(-)-mandelic acid in rats using compartmental models, but no numeric parameter values are present in the provided evidence—only qualitative descriptions of changes. |
| `Fustinoni_2010.pdf` | Fustinoni S et al., Assessing variability and comparing sho…, Toxicology letters (2010) | pd | 5 | [10.1016/j.toxlet.2009.02.004](https://doi.org/10.1016/j.toxlet.2009.02.004) | [20117324](https://www.ncbi.nlm.nih.gov/pubmed/20117324) | metadata signals extractable PD data (exposure-response) |
| `Härkönen_1978.pdf` | Härkönen H et al., Exposure-response relationship between…, Scandinavian journal of wor… (1978) | pd | 5 | [10.5271/sjweh.2723](https://doi.org/10.5271/sjweh.2723) | [644267](https://www.ncbi.nlm.nih.gov/pubmed/644267) | metadata signals extractable PD data (Exposure-response) |
| `Kolstad_1999.pdf` | Kolstad HA et al., Change in semen quality and sperm chrom…, International archives of o… (1999) | pd | 5 |  | [10392560](https://www.ncbi.nlm.nih.gov/pubmed/10392560) | metadata signals extractable PD data (exposure-response) |
| `Liljelind_2003.pdf` | Liljelind I et al., Exposure assessment of monoterpenes and…, Occupational and environmen… (2003) | pd | 5 | [10.1136/oem.60.8.599](https://doi.org/10.1136/oem.60.8.599) | [12883022](https://www.ncbi.nlm.nih.gov/pubmed/12883022) | metadata signals extractable PD data (exposure-response) |
| `Mutti_1984.pdf` | Mutti A et al., Exposure-effect and exposure-response r…, American journal of industr… (1984) | pd | 5 | [10.1002/ajim.4700050404](https://doi.org/10.1002/ajim.4700050404) | [6720691](https://www.ncbi.nlm.nih.gov/pubmed/6720691) | metadata signals extractable PD data (exposure-response) |
| `Cipriani_2022.pdf` | Cipriani A et al., Phenolic compounds of Eugenia involucra…, Natural product research (2022) | pd | 4 | [10.1080/14786419.2020.1855640](https://doi.org/10.1080/14786419.2020.1855640) | [33280428](https://www.ncbi.nlm.nih.gov/pubmed/33280428) | metadata signals extractable PD data (IC50) |
| `Powis_1973.pdf` | Powis G, The accumulation and metabolism of (-)-…, British journal of pharmaco… (1973) | pd | 4 | [10.1111/j.1476-5381.1973.tb08187.x](https://doi.org/10.1111/j.1476-5381.1973.tb08187.x) | [4738384](https://www.ncbi.nlm.nih.gov/pubmed/4738384) | metadata signals extractable PD data (IC50) |
| `Prieto-Castelló_2010.pdf` | Prieto-Castelló MJ et al., Use of the CYP2E1 genotype and phenotyp…, Toxicology letters (2010) | pgx | 8 | [10.1016/j.toxlet.2009.01.011](https://doi.org/10.1016/j.toxlet.2009.01.011) | [20117323](https://www.ncbi.nlm.nih.gov/pubmed/20117323) | metadata signals extractable PGX data (CYP2E1, PK/PD-context) |
| `Marchand_2015.pdf` | Marchand A et al., Human inhalation exposures to toluene,…, Toxicological sciences : an… (2015) | pgx | 7 | [10.1093/toxsci/kfv009](https://doi.org/10.1093/toxsci/kfv009) | [25601989](https://www.ncbi.nlm.nih.gov/pubmed/25601989) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-17 09:20 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akhtar_2010 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about urease inhibitors derived from mandelic acid; no pharmacokinetic parameters are reported. |
| popPK | Amagaya_1990 | irrelevant | 0 | 0 | This is a behavioral pharmacology study of an herbal medicine on amnesia in rats; mandelic acid (vanillyl mandelic acid) is merely a brain metabolite measured as a biomarker, not a pharmacokinetic study. |
| popPK | Amin_1975 | relevant | 6 | 1 | The paper studies pharmacokinetics of D-(-)-mandelic acid (IV) in rats using compartmental models, but no numeric parameter values (V1, V2, rate constants, etc.) are present in the provided evidence — they appear to be in tables/figures not included. |
| popPK | Amin_1975_2 | relevant | 5 | 1 | The paper studies distribution pharmacokinetic parameters of D-(-)-mandelic acid in rats using compartmental models, but no numeric parameter values are present in the provided evidence—only qualitative descriptions of changes. |
| PGx | Caspar_2018 | not_relevant | 0 | 0 | Paper is about metabolite identification of 4-EA-NBOMe (a new psychoactive substance), not about pharmacogenomic effects on PK/PD parameters of mandelic acid; mandelic acid is only mentioned as a metabolite class in urine screening contexts. |
| popPK | Chen_2020 | irrelevant | 2 | 0 | This is a narrative review of stereoselective pharmacokinetics of chiral hydroxy drugs including mandelic acid; no original quantitative PK parameter values are reported in the evidence. |
| popPK | Chen_2021 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about mandelic acid peptidomimetic derivatives as APN inhibitors with in vitro IC50 values; no pharmacokinetic or disposition parameters are reported. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | This is a pesticide/agrochemical study on mandelic acid derivatives as antifungal agents against plant pathogens; no pharmacokinetic or disposition parameters for r_mandelic_acid are reported. |
| popPK | Cherry_1981 | irrelevant | 1 | 0 | This is a behavioral/toxicological study of styrene exposure; mandelic acid is merely a urinary biomarker of exposure, not a dosed drug with PK parameters reported. |
| popPK | Cipriani_2022 | irrelevant | 0 | 0 | Mandelic acid is merely one of 10 phenolic compounds identified in a plant extract; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Dimpfel_1994 | irrelevant | 0 | 0 | The study is about cyclandelate's pharmaco-EEG effects; mandelic acid is only mentioned as a metabolite with no quantitative PK parameters reported. |
| popPK | Duffin_2018 | irrelevant | 0 | 0 | This is a medicinal/inorganic chemistry study of antimony and bismuth complexes of mandelic acid for anti-leishmanial activity; no pharmacokinetic parameters are reported. |
| popPK | Duffin_2020 | irrelevant | 0 | 0 | This is a medicinal/inorganic chemistry paper about antileishmanial Sb(V) mandelate complexes; mandelic acid is merely a ligand, not a drug studied pharmacokinetically, and no PK parameters are reported. |
| popPK | Edwall_1993 | irrelevant | 1 | 0 | Mandelic acid appears only as a minor metabolite (glycine conjugate) of cefcanel daloxate, not as the subject drug; no PK parameters for mandelic acid itself are reported. |
| popPK | Elovaara_1991 | irrelevant | 0 | 0 | Mandelic acid is measured only as a urinary metabolite/biomarker of styrene exposure; no PK parameters (CL, V, Q, ka, half-life) are reported for r_mandelic_acid as a subject drug. |
| popPK | Fatmawati_2025 | irrelevant | 0 | 0 | This is a chromatographic separation/computational chemistry study of racemic mandelic acid enantiomers, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |
| PGx | Fustinoni_2008 | not_relevant | 1 | 2 | Mandelic acid is a styrene metabolite biomarker, not a drug; GSTM1 polymorphism is linked to mercapturic acids (M1+M2), not to mandelic acid PK/PD parameters. |
| popPK | Fustinoni_2010 | irrelevant | 0 | 0 | Mandelic acid is measured only as a urinary biomarker of styrene exposure in workers; no pharmacokinetic parameters (CL, V, Q, ka, half-life, compartmental model) are reported for mandelic acid as a drug. |
| popPK | Gobba_1993 | irrelevant | 0 | 0 | Mandelic acid is measured only as a urinary biomarker of styrene exposure; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for mandelic acid as the study drug. |
| popPK | Guha_2005 | irrelevant | 0 | 0 | This paper is about RISUG as an antimicrobial vas deferens implant for HIV prevention; mandelic acid is merely mentioned as a released byproduct with no pharmacokinetic parameters reported. |
| popPK | Ha_2026 | irrelevant | 0 | 0 | This is a phytochemistry/pharmacology paper on Ardisia sylvestris; mandelic acid is merely one of eight isolated compounds with no pharmacokinetic study or disposition parameters reported. |
| PGx | Hallier_1995 | not_relevant | 2 | 1 | R-mandelic acid here is a styrene exposure biomarker, not a drug; interindividual enantiomer ratio variation is only speculated to relate to enzyme polymorphisms with no genotype data or fitted pharmacogenomic effect size reported. |
| popPK | Han_2007 | irrelevant | 0 | 0 | This paper is about synthesis of chiral thiazolines and their anticancer activity; mandelic acid is only mentioned as a chiral binding target, not studied pharmacokinetically. |
| popPK | Hou_2021 | irrelevant | 0 | 0 | This is a medicinal chemistry paper about synthesizing novel mandelic acid derivatives as antifungal agents; no pharmacokinetic parameters are reported for mandelic acid itself. |
| popPK | Hou_2023 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about novel mandelic acid derivatives as antifungal agents, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | This is an epidemiological study linking urinary VOC metabolites (including mandelic acid as a biomarker of exposure) to systemic inflammation; no pharmacokinetic parameters are reported. |
| popPK | Härkönen_1978 | irrelevant | 0 | 0 | This is an occupational exposure-response study of styrene using urinary mandelic acid as a biomarker of exposure, not a pharmacokinetic study reporting disposition parameters for mandelic acid. |
| popPK | Jeyaraj_2025 | irrelevant | 0 | 0 | This paper is about AKT inhibitors from Pithecellobium dulce for cancer therapy; mandelic acid is not studied and no PK parameters are reported. |
| popPK | Karakaya_1997 | irrelevant | 0 | 0 | Mandelic acid is only mentioned as a urinary metabolic biomarker of styrene exposure; no pharmacokinetic parameters or compartmental modeling are reported. |
| PGx | Kim_2015 | not_relevant | 2 | 3 | Mandelic acid here is a styrene exposure biomarker (urinary metabolite), not a drug; the study examines gene polymorphisms affecting styrene metabolism ratios in occupationally exposed workers, not a pharmacokinetic or pharmacodynamic parameter of a therapeutic drug. |
| popPK | Kolstad_1999 | irrelevant | 0 | 0 | Mandelic acid is merely a urinary biomarker of styrene exposure; no pharmacokinetic parameters are reported. |
| popPK | Kwon_2025 | irrelevant | 0 | 0 | This is an occupational exposure/biomonitoring study measuring urinary mandelic acid as a biomarker of styrene exposure, not a pharmacokinetic study reporting disposition parameters (CL, V, Q, ka, half-life) for mandelic acid. |
| popPK | Li_2021 | irrelevant | 0 | 0 | This is a biosensor/analytical chemistry paper about chiral recognition using a GO@BSA-modified FET sensor; mandelic acid is merely one of several analytes detected, with no pharmacokinetic parameters reported. |
| popPK | Liljelind_2003 | irrelevant | 0 | 0 | no_text gate: only 95 chars of text extracted (&lt; 400) |
| popPK | Lin_2025 | irrelevant | 0 | 0 | The study is about ethylbenzene PBPK modeling; mandelic acid is merely a urinary metabolite/biomarker of EB exposure, not the subject drug being studied pharmacokinetically. |
| PGx | Ma_2005 | not_relevant | 0 | 0 | Mandelic acid here is a styrene exposure biomarker, not a drug under study; the paper examines genetic modifiers of styrene metabolism, not pharmacogenomic effects on a PK/PD parameter of mandelic acid as a therapeutic agent. |
| PGx | Manini_2002 | not_relevant | 3 | 4 | Mandelic acid is a styrene metabolite, not a drug; the GSTM1 effect is on mercapturic acid metabolites (not MA PK), and only a qualitative 5-fold difference is reported without fitted effect sizes in a pharmacogenomic PK/PD framework. |
| PGx | Marchand_2015 | not_relevant | 0 | 0 | No pharmacogenomic variable (gene variant/genotype/phenotype) is studied; the paper focuses on PBPK modeling of toluene/ethylbenzene/m-xylene exposure biomarkers including mandelic acid, with no genetic polymorphism effect on PK or PD parameters. |
| popPK | Mesquita_2008 | irrelevant | 0 | 0 | This paper studies PPCM (a microbicide derived from mandelic acid) for anti-HIV/HSV activity; mandelic acid is merely a chemical precursor, not a drug studied pharmacokinetically, and no PK parameters are reported. |
| PGx | Migliore_2006 | not_relevant | 1 | 2 | Mandelic acid here is an occupational styrene exposure biomarker, not a drug; no pharmacogenomic effect on a PK/PD parameter of a therapeutic agent is reported. |
| popPK | Mu_2025 | irrelevant | 0 | 0 | This is a wound-healing/pharmacodynamic study of asiaticoside-NO hydrogel in diabetic mice; mandelic acid appears only as a differential metabolite identified by metabolomics, with no pharmacokinetic parameters reported. |
| popPK | Mutti_1984 | irrelevant | 0 | 0 | Mandelic acid is measured only as a biomarker of styrene exposure in a neuropsychological study; no pharmacokinetic parameters are reported. |
| popPK | Nazir_2021 | irrelevant | 0 | 0 | Mandelic acid is merely one of several phytochemicals identified by HPLC in a plant extract; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for it. |
| PGx | Parodi_2010 | not_relevant | 0 | 0 | The paper studies MDM2 SNP309 genotype associations with tumor biomarkers (ferritin, LDH, VMA, HVA) in neuroblastoma; "mandelic acid" here refers to vanillyl mandelic acid (VMA), a tumor marker, not the drug r_mandelic_acid, and no PK/PD parameter of any drug is examined. |
| popPK | Powis_1973 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| PGx | Prieto-Castelló_2010 | not_relevant | 0 | 0 | Mandelic acid is measured as a styrene exposure biomarker, not as a drug; the study examines CYP2E1 genotype effects on styrene metabolite excretion, not on a pharmacokinetic or pharmacodynamic parameter of mandelic acid itself. |
| PGx | Rueff_2009 | not_relevant | 1 | 0 | Mandelic acid is mentioned only as a urinary metabolite biomarker of styrene exposure; no pharmacogenomic effect on a PK or PD parameter of mandelic acid as a drug is reported. |
| popPK | Seeber_2009 | irrelevant | 0 | 0 | This is a neurobehavioural/occupational exposure study of styrene; mandelic acid is merely a urinary biomarker of exposure, not a pharmacokinetic study of r_mandelic_acid. |
| popPK | Shi_2021 | irrelevant | 0 | 0 | Mandelic acid is merely listed as one of several isolated natural products from Astilbe grandis; no pharmacokinetic study or disposition parameters are reported. |
| popPK | Sisto_2020 | irrelevant | 0 | 0 | This is an occupational biomonitoring study measuring urinary metabolites (mandelic acid as an ethylbenzene exposure biomarker) in painters; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for mandelic acid or any drug. |
| popPK | Swanson_2011 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper about an NPY Y2 receptor antagonist; mandelic acid is merely a synthetic starting material, not a pharmacokinetic study. |
| popPK | Symanski_2001 | irrelevant | 0 | 0 | This is an occupational exposure biomonitoring study of urinary styrene metabolites (mandelic acid as a biomarker of styrene exposure), not a pharmacokinetic study reporting disposition parameters for mandelic acid as a drug. |
| popPK | Triebig_2009 | irrelevant | 0 | 0 | This is an occupational health study on styrene exposure and hearing loss; mandelic acid is merely a biomarker of styrene exposure, not a drug with pharmacokinetic parameters reported. |
| PGx | Verbeek_2008 | not_relevant | 0 | 0 | Paper describes sepiapterin reductase deficiency (a neurotransmitter metabolism disorder) and its treatment with L-dopa; it does not involve mandelic acid pharmacokinetics or pharmacodynamics, nor any pharmacogenomic effect on a PK/PD parameter of r_mandelic_acid. |
| popPK | Visser_1997 | irrelevant | 0 | 0 | Mandelic acid is only mentioned as a synthetic starting material for preparing radiolabeled PET ligands; no PK parameters for r_mandelic_acid are reported. |
| popPK | Wenker_2001 | irrelevant | 1 | 0 | Mandelic acid is merely a urinary metabolite biomarker of styrene exposure; no PK model or quantitative disposition parameters (CL, V, Q, ka) for mandelic acid as a drug are reported. |
| popPK | Zahoor_2018 | irrelevant | 0 | 0 | This is a phytochemical/pharmacological study of Aesculus indica fruit extract; mandelic acid is merely one of several phytochemicals identified and tested for antioxidant activity, with no pharmacokinetic parameters reported. |
| PGx | Zhang_2013 | not_relevant | 3 | 4 | Mandelic acid is an environmental biomarker of styrene exposure, not a drug; the study examines EPHX1 polymorphism effects on styrene metabolism, not a pharmacogenomic effect on a drug PK/PD parameter. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | This is a pesticide/fungicide design paper about mandelic acid derivatives as agricultural fungicides, with no pharmacokinetic parameters whatsoever. |
| popPK | de_2025 | irrelevant | 1 | 0 | This is a pharmaceutical co-amorphous formulation study; mandelic acid is merely a coformer, and any ADME data are in-silico predictions with no quantitative PK parameters reported. |
| popPK | unknown_2016 | irrelevant | 0 | 0 | no_text gate: only 115 chars of text extracted (&lt; 400) |
| popPK | unknown_2021 | irrelevant | 0 | 0 | no_text gate: only 24 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_mandelic_acid%5D&amp;body=Drug%3A%20r_mandelic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_mandelic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
