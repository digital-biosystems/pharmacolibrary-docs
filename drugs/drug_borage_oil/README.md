<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Borage oil&quot;}]"></div>

# Borage oil

- **generic name:** Borage oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11238](https://go.drugbank.com/drugs/DB11238) · **PubChem:** none
- **groups:** approved

## About

**Description.** Borage oil, or borage seed oil, is a rich source of gamma-linolenic acid (GLA) that is obtained from the seeds of the Borago officinalis (borage). Borage oil is used as an herbal treatment of skin disorders including eczema, seborrheic dermatitis, and neurodermatitis as well as other inflammatory, cardiovascular and endocrine disorders, although its clinical efficacy and long-term effects are not fully elucidated yet. GLA, which accounts for approximately 24% of the oil, is converted to dihomo-γ-linolenic acid (DGLA) which acts as a precursor to anti-inflammatory mediators such as 1-series prostaglandins and the 3-series leukotrienes. Borage oil may be found in foods or in skin care products.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11238">DrugBank DB11238</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM popPK screen).">other animal</span> | [Tasset-Cuevas_2013_cell_viability_of_HL60_cells](drugs/drug_borage_oil/pd_Tasset_Cuevas_2013_cell_viability_of_HL60_cells.md) | cell viability of HL60 cells ← borage seed oil · direct Emax (saturable) effect | — | Tasset-Cuevas I et al., Protective effect of borage seed oil an…, PloS one (2013) | [10.1371/journal.pone.0056986](https://doi.org/10.1371/journal.pone.0056986) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **LTC4S** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Kazani_2014](drugs/drug_borage_oil/pgx_Kazani_2014_LTC4S_Q100.md) | Kazani S et al., LTC4 synthase polymorphism modifies eff…, SpringerPlus (2014) | [10.1186/2193-1801-3-661](https://doi.org/10.1186/2193-1801-3-661) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **FADS1** | `Q327` · kin | formation | [Sergeant_2020](drugs/drug_borage_oil/pgx_Sergeant_2020_FADS1_Q327.md) | Sergeant S et al., Prospective clinical trial examining th…, The American journal of cli… (2020) | [10.1093/ajcn/nqaa023](https://doi.org/10.1093/ajcn/nqaa023) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=borage_oil).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: FADS1 (formation), LTC4S (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 14:27 | 9:01 | 0/0/0 | 0/1/0 | 0/0/2 | 319,122/16,538 | einfracz / qwen3.8-27b | 8 | 4/4 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 35 matched, 101 returned
- **screened:** 8  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Abu-Qaoud_2018.pdf` | Abu-Qaoud H et al., Report: Comparison of qualitative, quan…, Pakistan journal of pharmac… (2018) | pd | 4 |  | [29716879](https://www.ncbi.nlm.nih.gov/pubmed/29716879) | metadata signals extractable PD data (IC50) |
| `Cai_2017.pdf` | Cai YS et al., Heliotropiumides A and B, new phenolami…, Bioorganic & medicinal chem… (2017) | pd | 4 | [10.1016/j.bmcl.2017.09.021](https://doi.org/10.1016/j.bmcl.2017.09.021) | [28927792](https://www.ncbi.nlm.nih.gov/pubmed/28927792) | metadata signals extractable PD data (IC50) |
| `Jena_2023.pdf` | Jena B et al., GC/MS Profiling and Evaluation of Leaf…, Chemistry & biodiversity (2023) | pd | 4 | [10.1002/cbdv.202200691](https://doi.org/10.1002/cbdv.202200691) | [36692091](https://www.ncbi.nlm.nih.gov/pubmed/36692091) | metadata signals extractable PD data (IC50) |
| `Marrelli_2014.pdf` | Marrelli M et al., In vitro investigation of the potential…, Journal of the science of f… (2014) | pd | 4 | [10.1002/jsfa.6544](https://doi.org/10.1002/jsfa.6544) | [24535986](https://www.ncbi.nlm.nih.gov/pubmed/24535986) | metadata signals extractable PD data (IC50) |
| `Rehman_2020.pdf` | Rehman A et al., Role of peppermint oil in improving the…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.02.292](https://doi.org/10.1016/j.ijbiomac.2020.02.292) | [32112831](https://www.ncbi.nlm.nih.gov/pubmed/32112831) | metadata signals extractable PD data (IC50) |
| `Surette_1996.pdf` | Surette ME et al., Metabolism of gammalinolenic acid in hu…, Journal of immunology (Balt… (1996) | pd | 4 |  | [8609415](https://www.ncbi.nlm.nih.gov/pubmed/8609415) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 14:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Becker_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin glargine, not borage oil. |
| popPK | Bell_1985 | irrelevant | 0 | 0 | The paper is a clinical study on the vitamin D-endocrine system in obesity and contains no pharmacokinetic data for borage oil. |
| popPK | Bell_1985_2 | irrelevant | 0 | 0 | The study investigates vitamin D-endocrine system differences in black and white subjects and does not involve borage oil or its pharmacokinetics. |
| popPK | Bell_1988 | irrelevant | 0 | 0 | The study focuses on vitamin D and mineral metabolism in response to exercise and does not involve borage_oil or its pharmacokinetics. |
| popPK | Boukharov_2024 | irrelevant | 0 | 0 | The study focuses on gene therapy for Fabry disease in mice and does not report any pharmacokinetic data or parameters for borage oil. |
| popPK | Caluwé_2016 | irrelevant | 0 | 0 | The paper is a protocol/review on vascular calcification in hemodialysis patients and does not involve the drug borage oil. |
| popPK | Choi_2023 | irrelevant | 0 | 0 | The paper focuses on the efficacy of fasudil in a Fabry disease mouse model and does not report pharmacokinetic parameters for borage oil. |
| popPK | Das_2023 | irrelevant | 0 | 0 | The paper is a review of the mechanisms of bioactive lipids in viral infections and does not report quantitative pharmacokinetic parameters for borage oil. |
| popPK | Duda_1988 | irrelevant | 0 | 0 | The paper studies bone biochemical markers (BGP and BAP) in metabolic bone disease and does not involve borage oil or its pharmacokinetics. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper assesses the toxicity of bromide, not the pharmacokinetics of borage oil. |
| popPK | Epstein_1985 | irrelevant | 0 | 0 | The paper studies osteocalcin levels in dialysis patients and does not involve borage_oil or its pharmacokinetics. |
| popPK | Fanti_1986 | irrelevant | 0 | 0 | The paper studies the effects of parathyroidectomy on vitamin D and bone Gla protein in dialysis patients, not the pharmacokinetics of borage oil. |
| popPK | Frustaci_2022 | irrelevant | 0 | 0 | The paper is a clinical study on Fabry disease and agalsidase-α therapy, not a pharmacokinetic study of borage oil. |
| popPK | Galli_1984 | irrelevant | 0 | 0 | The paper describes osteocalcin levels and is unrelated to borage_oil pharmacokinetics. |
| popPK | Geng_2017 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of TAM receptor activation by Gas6 and is completely unrelated to borage_oil pharmacokinetics. |
| popPK | Germain_2024 | irrelevant | 0 | 0 | The paper is a review of pegunigalsidase alfa for Fabry disease and does not contain pharmacokinetic data for borage oil. |
| popPK | Gulati_2019 | irrelevant | 0 | 0 | The paper describes a preclinical vaccine study for gonorrhea in mice and does not involve borage oil or report pharmacokinetic parameters. |
| popPK | Gutiérrez-Castrellón_2022 | irrelevant | 0 | 0 | The study is a clinical trial of probiotics in COVID-19 patients and does not involve borage oil or report pharmacokinetic parameters. |
| popPK | Hallows_2023 | irrelevant | 0 | 0 | The paper describes the optimization of alpha-galactosidase for Fabry disease treatment and does not involve the drug borage oil. |
| popPK | Healy_2017 | irrelevant | 0 | 0 | The paper studies the mechanistic effects of Activated Protein C (APC) on neutrophil extracellular traps and does not involve borage oil or report any pharmacokinetic parameters for it. |
| popPK | Hurren_2016 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of insulin glargine, not borage oil, which is the required subject drug. |
| popPK | Ino_2013 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of migalastat hydrochloride, not borage oil. |
| popPK | Ishida_1989 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of glycyrrhetic acid (a metabolite of glycyrrhizin), not borage oil. |
| popPK | Jeyakumar_2023 | irrelevant | 0 | 0 | The paper evaluates an AAV gene therapy for Fabry disease and does not report pharmacokinetic parameters for borage oil. |
| popPK | Jiang_2022 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics of Glaucocalyxin A (a diterpenoid) in a mouse sepsis model and does not study borage oil or its pharmacokinetics. |
| popPK | Johansen_1987 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bone Gla protein (BGP), not borage oil. |
| popPK | Jourdi_2021 | irrelevant | 0 | 0 | The study focuses on the anticoagulant properties of α2-macroglobulin and its effect on drugs like heparin and DOACs, not on the pharmacokinetics of borage oil. |
| popPK | Kaartinen_2007 | irrelevant | 0 | 0 | The study is a mechanistic pathological study of arterial calcification in mice and does not involve the drug borage oil or any pharmacokinetic parameters. |
| popPK | Kaneski_2010 | irrelevant | 0 | 0 | The paper describes a functional assay for alpha-galactosidase A in Fabry disease and does not study the pharmacokinetics of borage oil. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | The paper is a review of the gut-lung axis in mycobacterial infections and does not contain pharmacokinetic data for borage oil. |
| popPK | Kask_2004 | irrelevant | 0 | 0 | The paper investigates immunology and phagocytosis of apoptotic cells, containing no pharmacokinetic data for borage oil. |
| popPK | Laffer_2024 | irrelevant | 0 | 0 | The paper focuses on complement activation and inflammation in Fabry disease patients, not the pharmacokinetics of borage oil. |
| popPK | Lefranc_2026 | irrelevant | 0 | 0 | The paper is a review on the gut-lung axis in cystic fibrosis and does not mention borage oil or provide any pharmacokinetic parameters. |
| popPK | Lenders_2021 | irrelevant | 0 | 0 | The paper is a review of Fabry disease management (ERT and migalastat) and does not report any pharmacokinetic parameters for borage oil. |
| popPK | Lenders_2021_2 | irrelevant | 0 | 0 | The paper is a review of Fabry disease treatments (agalsidase, migalastat) and does not involve borage oil or its pharmacokinetics. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper is a bioinformatic study on gastric cancer biomarkers and does not involve borage oil or pharmacokinetic parameters. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes the generation of iPSCs from a Fabry disease patient and contains no pharmacokinetic data or parameters for borage oil. |
| popPK | Lukas_2013 | irrelevant | 0 | 0 | The paper focuses on Fabry disease and alpha-galactosidase A mutations, not the pharmacokinetics of borage oil. |
| popPK | Macrì_2003 | irrelevant | 0 | 0 | The study evaluates the effect of linoleic acid and gamma-linolenic acid on tear production and clearance after surgery, not the pharmacokinetic parameters of borage oil. |
| popPK | Mazzaferro_2011 | irrelevant | 0 | 0 | The paper is a review on vascular calcifications in uremia and does not contain any pharmacokinetic data for borage oil. |
| popPK | Morais_2008 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of angiokeratomas with intense pulsed light and contains no pharmacokinetic data for borage oil. |
| popPK | Morphake_1994 | irrelevant | 0 | 0 | The study investigates the protective effects of evening primrose oil and fish oil on cyclosporine-induced nephrotoxicity, not the pharmacokinetics of borage oil. |
| popPK | Ogawa_2024 | irrelevant | 0 | 0 | The paper focuses on radiogallium-labeled bone-imaging probes using oligo-gamma-carboxy glutamic acid peptides, not the pharmacokinetics of borage oil. |
| popPK | Olendzki_2011 | irrelevant | 0 | 0 | This is a clinical trial assessing the effect of borage oil on serum lipid profiles (cholesterol, triglycerides) in rheumatoid arthritis patients, and does not report pharmacokinetic parameters (CL, V, ka, etc.) for the oil itself. |
| popPK | Ormerod_1990 | irrelevant | 0 | 0 | The paper is a study on inflammatory and angiogenic responses in rabbit corneas (pharmacodynamics/toxicology) and does not report pharmacokinetic parameters for borage oil. |
| popPK | Owens_2016 | irrelevant | 0 | 0 | The paper discusses insulin glargine, not borage oil, and contains no PK parameters for the target drug. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review on marine bioactives for cosmetics and contains no pharmacokinetic data or quantitative disposition parameters for borage oil. |
| popPK | Ramaswami_2019 | irrelevant | 0 | 0 | The paper concerns agalsidase beta in Fabry disease and does not study borage oil pharmacokinetics. |
| popPK | Ramaswami_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of migalastat for Fabry disease, not borage oil. |
| popPK | Reed_2014 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the efficacy of borage oil for rheumatoid arthritis, reporting no pharmacokinetic parameters. |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The study evaluates agalsidase alfa, not borage oil. |
| popPK | Rennenberg_2008 | irrelevant | 0 | 0 | The study focuses on the renal clearance of matrix Gla-protein, not the pharmacokinetics of borage oil. |
| popPK | Rosselli_2015 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics and safety of insulin glargine (U300), which is a different drug from borage_oil. |
| popPK | Saeed_2022 | irrelevant | 0 | 0 | The paper is a review of Fabry disease and does not mention borage_oil or provide any pharmacokinetic data. |
| popPK | San_2023 | irrelevant | 0 | 0 | The paper is a histological and ultrastructural study of Fabry disease biopsies and contains no pharmacokinetic parameters for borage oil. |
| popPK | Sato_2017 | irrelevant | 0 | 0 | The paper studies immune reactions to enzyme replacement therapy (belimumab and GLA) in Fabry disease mice, not the pharmacokinetics of borage_oil. |
| popPK | Savoj_2019 | irrelevant | 0 | 0 | The paper is a review of cardiac biomarkers in chronic kidney disease and does not study borage_oil pharmacokinetics. |
| popPK | Saxena_2026 | irrelevant | 0 | 0 | The paper describes a gene therapy study for Fabry disease in mice and does not involve borage oil or its pharmacokinetics. |
| popPK | Shima_2024 | irrelevant | 0 | 0 | The paper is a case report on Fabry disease enzyme replacement therapy (agalsidase) and does not study borage oil or report its pharmacokinetic parameters. |
| popPK | Sim_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of CT-001 (Factor VIIa) in mice, not borage oil. |
| popPK | Song_2016 | irrelevant | 0 | 0 | The paper focuses on the in vitro pharmacokinetics of recombinant human alpha-galactosidase A (rhα-GLA) for Fabry disease, not the drug borage oil. |
| popPK | Song_2017 | irrelevant | 0 | 0 | The paper describes the development of herbicide-tolerant borage plants (genetics/agriculture) and does not involve pharmacokinetic studies of borage oil in humans or animals. |
| popPK | Spinella_2001 | irrelevant | 0 | 0 | The paper is a review discussing herbal medicines and epilepsy, mentioning borage only in the context of seizure threshold, with no pharmacokinetic data or parameters for borage oil. |
| popPK | Steinstraesser_2014 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of insulin glargine, not borage oil. |
| popPK | Stevens_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of methamphetamine (METH) in rats following vaccination, not borage oil. |
| popPK | Surette_2003 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of a GLA/EPA emulsion (PLT 3514) in humans, not borage oil specifically, and no quantitative borage oil parameters are reported. |
| popPK | Tian_2025 | irrelevant | 0 | 0 | The study focuses on Alzheimer's disease mechanisms in astrocytes and does not involve borage oil or pharmacokinetic modeling. |
| popPK | Vaou_2025 | irrelevant | 0 | 0 | The paper is a general review on natural products in drug discovery and contains no pharmacokinetic data for borage oil. |
| popPK | Visentin_2018 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for insulin glargine, not borage oil. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study focuses on the hepatoprotective effects of fisetinidin chloride in HepaRG cells and does not involve borage oil or report any pharmacokinetic parameters for it. |
| popPK | Yamagishi_2019 | irrelevant | 0 | 0 | The paper discusses warfarin in diabetic patients and does not mention borage oil. |
| popPK | Zhou_2019 | irrelevant | 0 | 0 | The study investigates glaucocalyxin A's effect on Alzheimer's disease pathways and does not involve borage oil or its pharmacokinetics. |
| popPK | Zhu_2019 | irrelevant | 0 | 0 | The paper investigates mRNA therapy for Fabry disease in mice and primates, unrelated to borage oil pharmacokinetics. |
| popPK | Ziboh_1992 | irrelevant | 0 | 0 | The study is an in-vitro/in-vivo mechanistic investigation of leukotriene biosynthesis effects, not a pharmacokinetic study of borage oil disposition. |
| popPK | Žuža_2026 | irrelevant | 0 | 0 | The paper is a clinical study on bone turnover markers and vascular calcification in kidney transplant recipients, with no pharmacokinetic data or mention of borage oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bborage_oil%5D&amp;body=Drug%3A%20borage_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_borage_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
