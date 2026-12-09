<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;ranitidine bismuth citrate&quot;}]"></div>

# ranitidine bismuth citrate

- **generic name:** ranitidine bismuth citrate
- **ATC codes:** `A02BA07`
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## About

Ranitidine bismuth citrate is an H2-receptor antagonist used for acid-related disorders such as peptic ulcers. The drug is not currently authorized by the European Medicines Agency.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3930120](https://www.wikidata.org/wiki/Q3930120) and the WHO ATC classification; not checked by a person.</small>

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
| 2026-12-08 10:07 | 0:01 | 0/0/0 | 0/0/0 | 0/0/0 | 1,400/99 | einfracz / qwen3.8-27b | 21 | 5/16 | 19/2 | 0 |

## Coverage

- **PubMed hits:** 935 matched, 69 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bennet_1995_PAGE.pdf` | J. Bennet et al., Determination of the Population Pharmac…, PAGE (1995) | popPK | 8 |  |  | The paper presents a population pharmacokinetic model for bismuth derived from the parent drug ranitidine bismuth citrate (GR122311X) in humans, reporting specific parameters like half-life, Cmax, and absorption rate, although clearance and volume values are not explicitly stated in the text. |

<sub>queue written 2026-12-08 10:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Applefeld_2020 | irrelevant | 0 | 0 | The paper focuses on red blood cell storage lesion and shock models in dogs, with no mention of ranitidine bismuth citrate or its pharmacokinetics. |
| popPK | Arese_1989 | irrelevant | 0 | 0 | The paper discusses the pathophysiology of favism and red blood cell clearance, with no mention of ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Asaro_2021 | irrelevant | 0 | 0 | The paper discusses the mechanistic clearance of red blood cells in the spleen and does not involve the drug ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Ashfaq_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pitavastatin, not ranitidine_bismuth_citrate. |
| popPK | Ban_2024 | irrelevant | 0 | 0 | The paper focuses on the delivery of uricase for hyperuricemia and gout, not the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Bennet_1995_PAGE | relevant | 8 | 3 | The paper presents a population pharmacokinetic model for bismuth derived from the parent drug ranitidine bismuth citrate (GR122311X) in humans, reporting specific parameters like half-life, Cmax, and absorption rate, although clearance and volume values are not explicitly stated in the text. |
| popPK | Borges_2025 | irrelevant | 0 | 0 | The paper investigates monocyte phenotype and RBC clearance in sickle cell anemia and does not contain any pharmacokinetic data for ranitidine_bismuth_citrate. |
| popPK | Brès_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulpiride, not ranitidine_bismuth_citrate. |
| PGx | Buzás_2010 | not_relevant | 0 | 0 | The paper is a review of H. pylori eradication therapies and does not report pharmacogenomic effects on the PK or PD of ranitidine bismuth citrate. |
| popPK | Canny_2023 | irrelevant | 0 | 0 | The paper is a review of immune mechanisms in inflammatory anemia and does not contain any pharmacokinetic data for ranitidine_bismuth_citrate. |
| popPK | Combie_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of morphine in horses, not ranitidine_bismuth_citrate. |
| popPK | Copp_2014 | irrelevant | 0 | 0 | The paper describes a biomimetic nanoparticle therapy for antibody-induced anemia and does not involve ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Czejka_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of epirubicin (epidoxorubicin) and its interaction with quinine, not ranitidine_bismuth_citrate. |
| popPK | Derijks_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 6-thioguanine, not ranitidine_bismuth_citrate. |
| popPK | Descombes_1993 | irrelevant | 0 | 0 | The paper studies the diffusion kinetics of urea, creatinine, and uric acid during hemodialysis and does not involve ranitidine_bismuth_citrate. |
| popPK | Di_2025 | irrelevant | 0 | 0 | The paper describes an in vitro model for human erythropoiesis and does not involve the drug ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Donnenberg_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of biotinylated red blood cells, not ranitidine_bismuth_citrate. |
| popPK | Feldman_1981 | irrelevant | 0 | 0 | The paper studies ferrokinetics in dogs and does not involve ranitidine_bismuth_citrate. |
| popPK | Ferron_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lithium, not ranitidine_bismuth_citrate. |
| popPK | Hod_2019 | irrelevant | 0 | 0 | The paper is a review of hemolysis and cytokine responses in sickle cell disease and does not contain any pharmacokinetic data for ranitidine_bismuth_citrate. |
| popPK | Ibrahim_2014 | irrelevant | 0 | 0 | The paper studies erythrocyte phosphatidylserine exposure in beta-thalassemia and does not involve ranitidine bismuth citrate or pharmacokinetics. |
| popPK | Jaiswal_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cardamonin, not ranitidine_bismuth_citrate. |
| popPK | Jajosky_2024 | irrelevant | 0 | 0 | The paper studies antibody engagement dynamics on red blood cells in mice and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Kanne_2021 | irrelevant | 0 | 0 | The study investigates the rheological effects of GBT1118 (a voxelotor analog) in sickle cell mice and does not involve ranitidine_bismuth_citrate. |
| popPK | Khopade_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of paclitaxel, not ranitidine_bismuth_citrate. |
| popPK | Kuck_2022 | irrelevant | 0 | 0 | The paper studies blood rheology and erythrocyte mechanics, not the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Lam_2021 | irrelevant | 0 | 0 | The paper investigates the immunological role of red blood cells and TLR9, containing no pharmacokinetic data for ranitidine_bismuth_citrate. |
| popPK | Lam_2024 | irrelevant | 0 | 0 | The paper investigates red blood cell-mediated immune responses in sepsis and contains no pharmacokinetic data for ranitidine_bismuth_citrate. |
| popPK | Lenders_2022 | irrelevant | 0 | 0 | The paper investigates nanoparticle adsorption to red blood cells and does not study the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Liang_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of PIEZO1-TMEM16F coupling in red blood cells and hereditary xerocytosis, with no mention of ranitidine bismuth citrate or pharmacokinetic parameters. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The paper investigates the mechanism of anti-KEL immunoprophylaxis in mice and does not involve ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of chloroquine, not ranitidine_bismuth_citrate. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper describes an immunotherapy study using Listeria monocytogenes and does not involve ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Madarasz_2024 | irrelevant | 0 | 0 | The paper investigates the clearance of red blood cells from the subarachnoid space in mice and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Marafante_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of arsenite in rats and rabbits, not ranitidine_bismuth_citrate. |
| PD | McColm_1996 | not_relevant | 2 | 1 | The paper reports in vitro MICs and a single-dose efficacy comparison in a mouse model, but does not provide a concentration-effect curve, dose-response relationship, or numeric PD parameters (e.g., Emax, EC50) for ranitidine bismuth citrate. |
| popPK | McCullough_2014 | irrelevant | 0 | 0 | The paper discusses red blood cells as targets of infection and contains no pharmacokinetic data for ranitidine bismuth citrate. |
| popPK | Neilan_1980 | irrelevant | 0 | 0 | The paper discusses hematologic and immunologic sequelae of splenectomy and does not contain any pharmacokinetic data for ranitidine bismuth citrate. |
| popPK | Ningtyas_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of red blood cell clearance by platelets and does not involve ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Ojemann_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of zonisamide, not ranitidine_bismuth_citrate. |
| popPK | Peltier_2024 | irrelevant | 0 | 0 | The paper investigates the storage lesion and clearance of red blood cells (RBCs) and does not involve the drug ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Peltier_2025 | irrelevant | 0 | 0 | The paper investigates the proteostasis and metabolic dysfunction of storage-induced senescent erythrocytes (RBCs) and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Pierson_1978 | irrelevant | 0 | 0 | The study investigates bromide and sucrose tracer kinetics for extracellular water volume, not the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Poust_1976 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lithium, not ranitidine_bismuth_citrate. |
| popPK | Roussel_2021 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of red blood cells (specifically storage-induced micro-erythrocytes) and does not mention or study the drug ranitidine_bismuth_citrate. |
| popPK | Scheithauer_1990 | irrelevant | 0 | 0 | The study investigates the effect of interferon-alpha on reticuloendothelial function in patients with thrombocytosis and does not involve ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Sissoko_2024 | irrelevant | 0 | 0 | The paper investigates the clearance of red blood cells in sickle cell disease and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Smith_1982 | irrelevant | 0 | 0 | The study investigates the clearance of malaria-infected erythrocytes in mice and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Smith_2021 | irrelevant | 0 | 0 | The paper focuses on the engineering of butyrylcholinesterase onto red blood cells for organophosphate detoxification and does not mention ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Snoeck_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of draflazine, not ranitidine_bismuth_citrate. |
| popPK | Straat_2015 | irrelevant | 0 | 0 | The paper investigates the clearance of human red blood cells in a rat transfusion model and does not involve the drug ranitidine_bismuth_citrate. |
| popPK | Thomas_2023 | irrelevant | 0 | 0 | The paper is a study on red blood cell alloimmunization in mice and does not involve the drug ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Tobin_1989 | irrelevant | 0 | 0 | The study investigates ferrokinetics in rats and does not involve ranitidine_bismuth_citrate. |
| popPK | Toboz_2022 | irrelevant | 0 | 0 | The paper studies the role of the GCN2 protein in red blood cell clearance and iron metabolism in mice, and does not involve the drug ranitidine_bismuth_citrate or its pharmacokinetics. |
| popPK | Vermorken_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cisplatin, not ranitidine_bismuth_citrate. |
| popPK | Virtanen_1980 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxepin, not ranitidine_bismuth_citrate. |
| popPK | Wastney_2011 | irrelevant | 0 | 0 | The paper studies selenium metabolism, not ranitidine_bismuth_citrate pharmacokinetics. |
| popPK | Waterman_2015 | irrelevant | 0 | 0 | The study analyzes red blood cell recovery in mice and does not involve ranitidine_bismuth_citrate or any pharmacokinetic parameters. |
| popPK | Woodworth_1991 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of isomazole, not ranitidine_bismuth_citrate. |
| popPK | Wu_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IR780 (a near-infrared dye) in mice, not ranitidine_bismuth_citrate. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and safety of FLT3L-Fc, not ranitidine_bismuth_citrate. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nirmatrelvir/ritonavir, not ranitidine_bismuth_citrate. |
| popPK | Yoshikawa_2020 | irrelevant | 0 | 0 | The study investigates the distribution of cyclosporine and tacrolimus in red blood cells, not the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Zaghloul_1987 | irrelevant | 0 | 0 | The study investigates the blood protein binding of cyclosporine, not the pharmacokinetics of ranitidine_bismuth_citrate. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The study investigates the metabolite profiling of dihydroartemisinin (DHA) in mice, not ranitidine bismuth citrate. |
| popPK | Zheng_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ivermectin (IVM) nanoparticles, not ranitidine_bismuth_citrate. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Branitidine_bismuth_citrate%5D&amp;body=Drug%3A%20ranitidine_bismuth_citrate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ranitidine_bismuth_citrate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
