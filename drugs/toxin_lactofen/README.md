<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Lactofen&quot;}]"></div>

# Lactofen

- **generic name:** Lactofen
- **T3DB:** [T3D3869](http://www.t3db.ca/toxins/T3D3869) · **PubChem:** [CID 62276](https://pubchem.ncbi.nlm.nih.gov/compound/62276)

## About

Lactofen is a complex ester of acifluorfen and is a nitrophenyl ether selective herbicide. It is used in postemergence applications to certain crops which are resistant to its action. The name 'Lactofen' is approved by the American National Standards Institute and the Weed Science Society of America, and is also approved in China (乳氟禾草灵).

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3869">T3DB T3D3869</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 77501-63-4</small></p>

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A5** | `Q27` · CL/F | metabolism | [Komenkul_2026](drugs/toxin_lactofen/pgx_Komenkul_2026_CYP3A5_Q27.md) | Komenkul V et al., Precision Dosing of Tacrolimus in Liver…, CPT: pharmacometrics & syst… (2026) | [10.1002/psp4.70339](https://doi.org/10.1002/psp4.70339) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lactofen).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | kidney | `CYP3A5` metabolism | PGx paper |
| metabolism | liver | `CYP3A5` metabolism | PGx paper |
| metabolism | small intestine | `CYP3A5` metabolism | PGx paper |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 15:53 | 1:15:55 | 0/0/0 | 0/0/0 | 0/0/1 | 1,070,245/33,977 | einfracz / qwen3.8-27b | 83 | 5/78 | 83/0 | 0 |

## Coverage

- **PubMed hits:** 625 matched, 260 returned
- **screened:** 30  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hu_2011.pdf` | Hu C et al., Informative dropout modeling of longitu…, Journal of pharmacokinetics… (2011) | pd | 5 | [10.1007/s10928-011-9191-7](https://doi.org/10.1007/s10928-011-9191-7) | [21327538](https://www.ncbi.nlm.nih.gov/pubmed/21327538) | metadata signals extractable PD data (exposure-response) |
| `Singh_2019.pdf` | Singh R et al., Population pharmacokinetics and exposur…, Cancer chemotherapy and pha… (2019) | pd | 5 | [10.1007/s00280-018-3731-4](https://doi.org/10.1007/s00280-018-3731-4) | [30456480](https://www.ncbi.nlm.nih.gov/pubmed/30456480) | metadata signals extractable PD data (exposure-response) |
| `Fang_2024.pdf` | Fang Y et al., Association Study of Esomeprazole Pharm…, Clinical pharmacology in dr… (2024) | pgx | 8 | [10.1002/cpdd.1334](https://doi.org/10.1002/cpdd.1334) | [37772804](https://www.ncbi.nlm.nih.gov/pubmed/37772804) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Hakamata_2026.pdf` | Hakamata J et al., Population Pharmacokinetic Analysis of…, Modern rheumatology (2026) | pgx | 8 | [10.1093/mr/roag063](https://doi.org/10.1093/mr/roag063) | [42593763](https://www.ncbi.nlm.nih.gov/pubmed/42593763) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `He_2023.pdf` | He S et al., Population pharmacokinetics and pharmac…, Cancer chemotherapy and pha… (2023) | pgx | 8 | [10.1007/s00280-023-04581-0](https://doi.org/10.1007/s00280-023-04581-0) | [37624393](https://www.ncbi.nlm.nih.gov/pubmed/37624393) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Li_2023.pdf` | Li S et al., Prediction of Omeprazole Pharmacokineti…, Pharmaceutical research (2023) | pgx | 8 | [10.1007/s11095-023-03531-y](https://doi.org/10.1007/s11095-023-03531-y) | [37226024](https://www.ncbi.nlm.nih.gov/pubmed/37226024) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Lin_2018.pdf` | Lin XB et al., Population pharmacokinetics of voricona…, British journal of clinical… (2018) | pgx | 8 | [10.1111/bcp.13595](https://doi.org/10.1111/bcp.13595) | [29607533](https://www.ncbi.nlm.nih.gov/pubmed/29607533) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `Kimura_2025.pdf` | Kimura S et al., Simulation of perioperative Ibrutinib w…, Cancer chemotherapy and pha… (2025) | pgx | 7 | [10.1007/s00280-025-04816-2](https://doi.org/10.1007/s00280-025-04816-2) | [41264019](https://www.ncbi.nlm.nih.gov/pubmed/41264019) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Kokubun_2020.pdf` | Kokubun H et al., Population Pharmacokinetics of Methadon…, Journal of pain & palliativ… (2020) | pgx | 7 | [10.1080/15360288.2020.1785070](https://doi.org/10.1080/15360288.2020.1785070) | [32870067](https://www.ncbi.nlm.nih.gov/pubmed/32870067) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Zhang_2022.pdf` | Zhang Q et al., The impact of rifampicin on the pharmac…, British journal of clinical… (2022) | pgx | 7 | [10.1111/bcp.14926](https://doi.org/10.1111/bcp.14926) | [34033139](https://www.ncbi.nlm.nih.gov/pubmed/34033139) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Xu_2022.pdf` | Xu L et al., Combined influence of ABCB1 genetic pol…, Acta neurologica Belgica (2022) | pgx | 5 | [10.1007/s13760-021-01714-1](https://doi.org/10.1007/s13760-021-01714-1) | [34089489](https://www.ncbi.nlm.nih.gov/pubmed/34089489) | metadata signals extractable PGX data (ABCB1) |

<sub>queue written 2026-12-07 15:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abass_2017 | not_relevant | 0 | 0 | The paper is about genotoxicity in plant tissue culture and does not involve the drug lactofen or pharmacogenomics. |
| popPK | Akter_2019 | irrelevant | 0 | 0 | The paper focuses on the immunology of malaria (Plasmodium) antibody-mediated parasite clearance in mice and does not contain any data or parameters related to the toxicokinetics of the herbicide lactofen. |
| PGx | Al-Mssallem_2013 | not_relevant | 0 | 0 | The paper reports the genome sequence of the date palm plant and contains no information regarding the drug lactofen, its pharmacokinetics, or pharmacodynamics. |
| popPK | Alshehri_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ivermectin, not lactofen. |
| PGx | Alshehri_2026 | not_relevant | 0 | 0 | The paper investigates the population pharmacokinetics of albendazole, not lactofen, and identifies demographic covariates (sex) rather than genetic variants as drivers of variability. |
| popPK | Ayatollahi_2022 | irrelevant | 0 | 0 | The paper describes a clinical trial for a topical date palm leaf ointment for warts and contains no data, parameters, or mention of the herbicide lactofen. |
| popPK | Bala_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Diethylcarbamazine, not lactofen. |
| popPK | Bao_2024 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of ziprasidone, a psychiatric drug, and does not report any toxicokinetic parameters for the substance lactofen. |
| popPK | Bartolotti_1978 | irrelevant | 0 | 0 | The paper studies the clearance of BSA (Bovine Serum Albumin) in rabbits, not lactofen. |
| PGx | Bazakos_2024 | not_relevant | 0 | 0 | The paper focuses on the genomics and metabolomics of fig trees, not the pharmacogenomics of a drug named "lactofen". |
| popPK | Bermejo_2020 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics and biopharmaceutics of ibuprofen, not lactofen. |
| popPK | Bogers_1993 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of soluble IgG aggregates (AIgG) in rats, not the herbicide lactofen. |
| popPK | Bowes_2022 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Brown_1983 | irrelevant | 0 | 0 | The paper discusses the clearance of pneumococci in guinea pigs and does not mention lactofen or provide any kinetic parameters for it. |
| popPK | Casasola_2009 | irrelevant | 0 | 0 | The paper studies snake venom and antiserum neutralization, unrelated to the toxicokinetics of lactofen. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for streptomycin, not lactofen. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for meloxicam in pigeons, not lactofen. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for danofloxacin, not lactofen. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for constituents of Baihe Dihuang Decoction (e.g., catalpol, rehmanniosides), not for the herbicide lactofen. |
| popPK | Chenarides_2021 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Chityala_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for irinotecan and its metabolite SN-38, not lactofen. |
| popPK | Dai_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for albendazole, not lactofen. |
| PGx | Deng_2023 | not_relevant | 0 | 0 | The paper studies drug-drug interaction (SHR2554 and itraconazole) and is not related to lactofen or pharmacogenomics. |
| popPK | Deng_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for magnesium sulfate (MgSO4), not lactofen. |
| PGx | Dobbin-Sears_2018 | not_relevant | 0 | 0 | The paper is a review of ustekinumab in psoriatic arthritis and does not mention the drug lactofen or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for bromhexine hydrochloride, not lactofen. |
| popPK | Edwards_1983 | irrelevant | 0 | 0 | The paper studies group B streptococcal infection in mice and does not contain any toxicokinetic parameters for lactofen. |
| popPK | Eldougdoug_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ceftriaxone, not lactofen. |
| PGx | Enan_2016 | not_relevant | 0 | 0 | The paper concerns plant genetics and date palm classification, unrelated to lactofen pharmacology. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper investigates dexmedetomidine, not lactofen. |
| popPK | Fang_2024 | irrelevant | 0 | 0 | no_text gate: only 81 chars of text extracted (&lt; 400) |
| PGx | Fang_2024 | not_relevant | 0 | 0 | The paper studies Esomeprazole and CYP2C19, not lactofen. |
| popPK | Fasinu_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for primaquine, not lactofen. |
| PGx | Feigal_2005 | not_relevant | 0 | 0 | This is a general meeting report about oncogenomics and lacks specific data or findings regarding lactofen. |
| popPK | Ferro_2020 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of conbercept, a different substance, and does not report kinetic parameters for lactofen. |
| PGx | Field_1991 | not_relevant | 0 | 0 | The paper discusses the virulence and clearance of Campylobacter jejuni in chicken embryos and mice, which is unrelated to the pharmacogenomics of lactofen. |
| popPK | Fike_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for L-citrulline, not lactofen. |
| popPK | Flippin_2022 | irrelevant | 0 | 0 | The paper is a criminological study on gun intelligence centers and contains no toxicokinetic data or parameters for lactofen. |
| popPK | Fogueri_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rituximab, not lactofen. |
| popPK | Franquiz_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lacosamide, not lactofen. |
| popPK | Gao_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mycophenolic acid (MPA), not lactofen. |
| popPK | Giroux_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tobramycin, not lactofen. |
| PGx | Grausa_2022 | not_relevant | 0 | 0 | The paper describes a bioinformatics tool (IgemRNA) for transcriptome analysis using genome-scale metabolic models and contains no information regarding the drug lactofen or pharmacogenomics. |
| PGx | Guan_2020 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of yimitasvir and contains no data on the drug lactofen or any pharmacogenomic analysis. |
| popPK | Guckian_1980 | irrelevant | 0 | 0 | The paper studies pneumococcal pneumonia in rabbits and does not mention lactofen or report any toxicokinetic parameters for it. |
| PGx | Hakamata_2026 | not_relevant | 0 | 0 | The paper studies methotrexate pharmacokinetics, not lactofen. |
| popPK | Hamimed_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for vinorelbine, not lactofen. |
| PGx | Harkiss_1983 | not_relevant | 0 | 0 | The paper studies immunology and antigen clearance in rabbits, not the pharmacogenomics of the drug lactofen. |
| popPK | Harmon_1996 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Hay_2014 | not_relevant | 0 | 0 | The paper reports metabolic modeling and flux analysis in Brassica napus and does not involve the drug lactofen or its pharmacokinetics/pharmacodynamics. |
| PGx | He_2023 | not_relevant | 0 | 0 | The study reports that no genetic factors were significant covariates for dasatinib, meaning no pharmacogenomic effect was found or reported. |
| PGx | He_2023_2 | not_relevant | 0 | 0 | The paper investigates imatinib, not lactofen. |
| popPK | Herrera_2015 | irrelevant | 0 | 0 | The paper investigates PPAR-gamma expression and methylation in canine lung cancer and does not contain any toxicokinetic parameters for lactofen. |
| PGx | Hertz_2017 | not_relevant | 0 | 0 | The study focuses on aromatase inhibitors (exemestane/letrozole), not lactofen, and reports no pharmacogenomic effects. |
| PGx | Hikino_2025 | not_relevant | 0 | 0 | The paper discusses voriconazole and CYP2C19, not lactofen. |
| popPK | Hou_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tacrolimus, not lactofen. |
| popPK | Hu_2009 | irrelevant | 0 | 0 | The paper investigates the mechanism of action of alemtuzumab in a transgenic mouse model and does not mention lactofen or provide any toxicokinetic parameters for it. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | The paper concerns exposure-response modeling of ustekinumab in psoriasis patients and does not contain any data for lactofen. |
| popPK | Huang_2014 | irrelevant | 0 | 0 | The paper focuses on gene expression and DNA methylation in cattle and does not contain any data related to the toxicokinetics of lactofen. |
| popPK | Huang_2017 | irrelevant | 0 | 0 | The paper studies DNA methylation in cattle and contains no toxicokinetic data for lactofen. |
| popPK | Huo_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lamotrigine, not lactofen. |
| popPK | Ismail_1996 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cobra venoms and toxins in rabbits, with no mention or data for the herbicide lactofen. |
| popPK | Jang_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cefprozil, not lactofen. |
| PGx | Jeong_2020 | not_relevant | 0 | 0 | The paper studies tiropramide, not lactofen, and reports that genetic variants had no significant association with PK parameters. |
| PGx | Jeong_2022 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for Torsemide, not Lactofen. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for 3-fluoroamphetamine (PAL-353), not lactofen. |
| popPK | Jin_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the antibiotic difloxacin, not the substance lactofen. |
| popPK | Joh_2001 | irrelevant | 0 | 0 | The paper investigates gastric mucosal damage in rats using a different tracer (51Cr-EDTA) and does not mention or measure toxicokinetic parameters for lactofen. |
| popPK | Johnson_1987 | irrelevant | 0 | 0 | The paper investigates the effects of cobra venom factor on lung physiology in sheep and does not contain any toxicokinetic data for lactofen. |
| popPK | Joshi_2015 | irrelevant | 0 | 0 | The paper is a review of intraarterial drug delivery for glioblastoma and does not report any kinetic parameters for lactofen. |
| popPK | Kalaria_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tazobactam, not lactofen. |
| PGx | Kimura_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of ibrutinib, not lactofen, and does not report pharmacogenomic effects. |
| popPK | Klausner_1989 | irrelevant | 0 | 0 | The paper studies leukotrienes and complement in sheep and mice and does not mention or measure lactofen. |
| popPK | Kobuchi_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics and toxicodynamics of oxaliplatin (L-OHP), not lactofen. |
| PGx | Kokubun_2020 | not_relevant | 0 | 0 | The paper studies the pharmacokinetics of methadone, not lactofen, and reports no genetic variants. |
| popPK | Kong_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for acetaminophen (APAP), not lactofen. |
| popPK | Korah_2022 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of anti-snake venom IgY, not the pesticide lactofen. |
| popPK | Kuang_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for flumatinib, not lactofen. |
| popPK | Kubica_2024 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of cangrelor, not lactofen. |
| PGx | Kura_2018 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (aprepitant affecting gliclazide PK/PD) in animals, not a pharmacogenomic effect (gene variant/genotype) on lactofen. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fenofibrate, not lactofen. |
| PGx | Lewis_2012 | not_relevant | 0 | 0 | The paper describes constraint-based reconstruction methods for microbial metabolic networks and does not report any pharmacogenomic effect on a PK or PD parameter of lactofen. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ganciclovir, not lactofen. |
| PGx | Li_2021 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects of CYP2C19 on Voriconazole, not Lactofen. |
| popPK | Li_2021_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not lactofen. |
| popPK | Li_2022_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for budesonide, not lactofen. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for omeprazole, not lactofen. |
| PGx | Li_2023 | not_relevant | 0 | 0 | The paper focuses on omeprazole and CYP2C19 polymorphisms, not lactofen. |
| popPK | Li_2023_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for granisetron, not lactofen. |
| popPK | Li_2023_3 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lubiprostone, not lactofen. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not lactofen. |
| popPK | Li_2024_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ORIN1001, not lactofen. |
| popPK | Lim_2025 | irrelevant | 0 | 0 | The paper focuses on small molecule inhibitors for cobra venom cytotoxins and does not contain any toxicokinetic data for lactofen. |
| PGx | Lin_2018 | not_relevant | 0 | 0 | The paper focuses on voriconazole, not lactofen. |
| popPK | Lin_2024 | irrelevant | 0 | 0 | The paper focuses on cobra venom cytotoxin (CTX) and liposome delivery, with no mention of lactofen or its kinetic parameters. |
| PGx | Lip_2026 | not_relevant | 0 | 0 | This is a study protocol for a clinical trial assessing the efficacy of pharmacogenomic panel testing in preventing adverse drug reactions, not a study reporting specific pharmacogenomic effects on the PK/PD of lactofen. |
| popPK | Liu_1995 | irrelevant | 0 | 0 | The paper studies liposome clearance and contains no data or parameters for lactofen. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tranexamic acid (TXA), not lactofen. |
| PGx | Maghari_2023 | not_relevant | 0 | 0 | The paper discusses the prevalence of medications with actionable pharmacogenomic recommendations in a general population and does not contain data for the drug 'lactofen'. |
| PGx | Maistry_2018 | not_relevant | 0 | 0 | The paper investigates genetic associations with metabolic syndrome components, not the pharmacokinetics or pharmacodynamics of a specific drug like lactofen. |
| popPK | Mathison_1980 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for lipopolysaccharide (LPS), not lactofen. |
| popPK | Mehkri_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lutein and zeaxanthin, not lactofen. |
| popPK | Mei_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for valsartan and amlodipine, not lactofen. |
| popPK | Mensah_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of antiseizure drugs (clobazam, carbamazepine, valproate, levetiracetam) and does not mention lactofen. |
| popPK | Mensah_2024 | irrelevant | 0 | 0 | The paper studies pharmacokinetics of antiepileptic drugs (clobazam, valproate, stiripentol, etc.) in mice and does not mention or measure lactofen. |
| popPK | Mizaki_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mycophenolic acid (MPA), not lactofen. |
| popPK | Mohammad_2022 | irrelevant | 0 | 0 | The paper focuses on a PBPK model for ROS toxins (H2O2, superoxide) in autism spectrum disorder and does not contain any data or parameters for the substance lactofen. |
| popPK | Molina_2017 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for benznidazole, not lactofen. |
| PGx | Morozova_2026 | not_relevant | 0 | 0 | The paper discusses a genetic variant (VPS13B) in the context of a cell line model for Cohen syndrome, not a pharmacogenomic effect on a drug's PK or PD parameters. |
| popPK | Morris_2022 | irrelevant | 0 | 0 | The paper develops a pharmacokinetic model for snake venom toxins and antivenoms, not for the herbicide lactofen. |
| PGx | Muller_2021 | not_relevant | 4 | 7 | The paper reports a pharmacogenomic association with a clinical efficacy endpoint (DAS44), not a specific pharmacokinetic (PK) or pharmacodynamic (PD) parameter (e.g., plasma concentration, AUC, or direct receptor binding). |
| popPK | Nashimoto_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for voriconazole, not lactofen. |
| PGx | Navid_2022 | not_relevant | 0 | 0 | The text is a tutorial for a systems biology software toolbox (COBRA) and contains no information regarding lactofen, pharmacogenomics, or PK/PD parameters. |
| popPK | Newman_2024 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of tranexamic acid, not lactofen. |
| PGx | Ng_2022 | not_relevant | 0 | 0 | The paper reviews Python tools for constraint-based metabolic modeling in cancer and does not report pharmacogenomic effects on the PK or PD of lactofen. |
| PGx | Nogueira_2020 | not_relevant | 0 | 0 | The paper studies photosynthesis and defense mechanisms in grapevines infected by a pathogen, which is unrelated to the pharmacokinetics or pharmacodynamics of lactofen. |
| PGx | ONeill_1996 | not_relevant | 0 | 0 | The paper reports on plant regeneration in Brassica napus, which is a plant biology study and not related to human pharmacogenomics or the drug lactofen. |
| popPK | Okumu_2020 | irrelevant | 0 | 0 | The paper investigates the enzymatic activity and toxicity of Naja ashei snake venom, not the toxicokinetics of the herbicide lactofen. |
| popPK | Owens_2012 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for paracetamol, not lactofen. |
| popPK | Owens_2014 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for acetaminophen, not lactofen. |
| popPK | Pawestri_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ibuprofen, not lactofen. |
| PGx | Pelkonen_1989 | not_relevant | 0 | 0 | The paper studies the protective properties of anti-lipopolysaccharide antibodies in an E. coli infection model and does not involve the drug lactofen or any pharmacogenomic analysis. |
| popPK | Pi_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not lactofen. |
| popPK | Pyrialakou_2020 | irrelevant | 0 | 0 | The paper is a survey on perceptions of autonomous vehicle safety and contains no toxicokinetic data for lactofen. |
| popPK | Ratcliffe_1989 | irrelevant | 0 | 0 | The paper studies the nephrotoxicity of Russell's viper venom, not the substance lactofen. |
| popPK | Rexiti_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mycophenolic acid, not lactofen. |
| PGx | Rexiti_2023 | not_relevant | 0 | 0 | The study reports pharmacokinetics for mycophenolic acid, not lactofen, and identifies albumin (not a gene) as the primary covariate. |
| popPK | Richard_1999 | irrelevant | 0 | 0 | The paper investigates the immunological interaction between IgG-coated erythrocytes and LPS, containing no data or parameters for lactofen. |
| popPK | San_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for p-acetaminophen, not lactofen. |
| popPK | Schirmer_1988 | irrelevant | 0 | 0 | The paper studies hepatic blood flow in rats using complement activation and does not report any toxicokinetic parameters for lactofen. |
| popPK | Schultz_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of cannabidiol (CBD), not lactofen. |
| popPK | Sgheiza_2026 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Shaik_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for gliclazide, not lactofen. |
| popPK | Shang_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for kokusaginine, not lactofen. |
| popPK | Sheng_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for huperzine A, not lactofen. |
| popPK | Shenoy_2018 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and anti-cancer mechanisms of ascorbic acid (vitamin C), and does not contain any data or parameters for lactofen. |
| popPK | Shoji_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the antibiotic vancomycin, not the pesticide lactofen. |
| popPK | Sible_2017 | irrelevant | 0 | 0 | The paper is a review of cangrelor pharmacokinetics and has no mention or data for lactofen. |
| PGx | Sindeldecker_2020 | not_relevant | 0 | 0 | The paper studies bacterial resistance phenotypes to tobramycin and contains no information regarding lactofen or human pharmacogenomics. |
| popPK | Singh_2008 | irrelevant | 0 | 0 | The paper studies the effects of a plant lectin on a fruit fly, and the subject substance lactofen is not mentioned or studied. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for veliparib, not for lactofen. |
| popPK | Skogh_1983 | irrelevant | 0 | 0 | The paper studies immune complex clearance using DNP-conjugated human serum albumin and rabbit IgG in mice, with no mention of lactofen. |
| popPK | Small_2017 | irrelevant | 0 | 0 | The paper focuses on modeling liver volume in humans for scaling drug clearance and does not contain any toxicokinetic parameters or data for the substance lactofen. |
| PGx | Smith_2016 | not_relevant | 0 | 0 | The paper discusses FOXA2 mutations in endometrial cancer and has no connection to lactofen pharmacokinetics or pharmacodynamics. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of bromocriptine mesylate, not lactofen. |
| popPK | Souza_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for acetaminophen, not lactofen. |
| popPK | Srinivasan_2023 | irrelevant | 0 | 0 | The paper studies phytoconstituents of Phoenix pusilla fruit and does not mention lactofen or report any toxicokinetic parameters for it. |
| popPK | Stach_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fentanyl and norfentanyl in rats, not lactofen. |
| popPK | Stalin_2013 | irrelevant | 0 | 0 | The paper focuses on radiation-induced morphological and histological changes in prawns and does not report any toxicokinetic parameters for lactofen. |
| popPK | Sturkenboom_2021 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics for anti-tuberculosis drugs (e.g., rifampicin, isoniazid) and does not mention lactofen or provide parameters for it. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rotigotine, not lactofen. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for upadacitinib, not lactofen. |
| popPK | Tempestilli_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tecovirimat, not lactofen. |
| popPK | Thinh_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Doxycycline in snakehead fish, not for lactofen. |
| popPK | Thomas_2024 | irrelevant | 0 | 0 | The paper investigates macrophage senescence induced by particulate matter and contains no data on the substance lactofen or its toxicokinetic parameters. |
| popPK | Thomas_2024_2 | irrelevant | 0 | 0 | The paper studies urban particulate matter (PM) and macrophage senescence, containing no data or parameters for lactofen. |
| popPK | Thompson_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of cisplatin (platinum) and does not contain any data for lactofen. |
| popPK | Thompson_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of cisplatin (platinum) in cancer patients and contains no data for lactofen. |
| popPK | Trumbull_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for meloxicam, not lactofen. |
| popPK | Tuomanen_1986 | irrelevant | 0 | 0 | The paper focuses on the role of complement in pneumococcal meningitis in rabbits and contains no data regarding the toxicokinetics of lactofen. |
| popPK | Vuu_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for topiramate (TPM) in dogs, not for lactofen. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper studies the accelerated blood clearance of PEGylated nanoemulsions and the effects of cobra venom factor on complement activity in rats, with no mention of lactofen. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not lactofen. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not lactofen. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for polymyxin B, not lactofen. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fluconazole, not lactofen. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Fospropofol and propofol, not lactofen. |
| popPK | Weiner_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for rivaroxaban, not lactofen. |
| popPK | Wiles_2015 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for lindane, not lactofen. |
| popPK | Wilton_2016 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the FAK scaffold inhibitor C4, not for lactofen. |
| popPK | Wu_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for dexlansoprazole and lansoprazole, not lactofen. |
| popPK | Xie_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for colistin sulfate, not lactofen. |
| popPK | Xiuyan_2024 | irrelevant | 0 | 0 | The paper studies aloe-emodin, not lactofen. |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for Wuzhuyu Decoction components (e.g., rutaecarpine, evodiamine), not lactofen. |
| PGx | Xu_2022 | not_relevant | 0 | 0 | The paper studies aspirin, not lactofen. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for linezolid, not lactofen. |
| popPK | Yang_2023_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for valsartan, not lactofen. |
| PGx | Yao_2025 | not_relevant | 0 | 0 | The study reports pharmacogenomic effects of Flurbiprofen, not Lactofen. |
| popPK | Yap_2013 | irrelevant | 0 | 0 | The paper reports toxicokinetics of Naja sputatrix venom in rabbits, not lactofen. |
| PGx | Ye_2025 | not_relevant | 1 | 0 | The paper studies mycophenolic acid (MPA), not lactofen. |
| popPK | Yousaf_1999 | irrelevant | 0 | 0 | The paper studies the kinetics of monoclonal antibodies and lymphocytes in rats and does not contain any data for the substance lactofen. |
| popPK | Yu_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ilaprazole, not for the subject substance lactofen. |
| popPK | Yu_2024 | irrelevant | 0 | 0 | The paper studies acetaminophen (APAP) toxicokinetics in an organ-on-chip model, with no mention of lactofen. |
| PGx | Zaban_2019 | not_relevant | 0 | 0 | The paper investigates the synthesis of silver nanoparticles by Aspergillus species and their antifungal/anti-aflatoxin properties, unrelated to the pharmacogenomics or PK/PD of lactofen. |
| popPK | Zaghloul_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenylbutazone, not lactofen. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for linezolid, not lactofen. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper studies fuzuloparib, not lactofen. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for azithromycin, not lactofen. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for venetoclax, not lactofen. |
| popPK | Zhou_2010 | irrelevant | 0 | 0 | The paper concerns the pharmacokinetics/pharmacodynamics of ustekinumab, not lactofen. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tigecycline, not lactofen. |
| popPK | Zhou_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cetagliptin, not lactofen. |
| popPK | Zhuang_2017 | irrelevant | 0 | 0 | The paper focuses on the pathogenesis of lupus in mice using pristane, with no data regarding the kinetic parameters of lactofen. |
| popPK | van_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for doravirine (an antiretroviral), not lactofen. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactofen%5D&amp;body=Drug%3A%20lactofen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_lactofen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
