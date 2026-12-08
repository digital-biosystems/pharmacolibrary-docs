<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Tridecanoic acid&quot;}]"></div>

# Tridecanoic acid

- **generic name:** Tridecanoic acid
- **T3DB:** [T3D4604](http://www.t3db.ca/toxins/T3D4604) · **DrugBank:** [DB02448](https://go.drugbank.com/drugs/DB02448) · **PubChem:** [CID 12530](https://pubchem.ncbi.nlm.nih.gov/compound/12530)
- **groups:** experimental

## About

Tridecanoic acid is a short-chain fatty acid.

- **Category:** Plant Toxin, Animal Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4604">T3DB T3D4604</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 638-53-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:45919">ChEBI 45919</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tridecanoic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PLA2G1B (inhibitor), PLA2G2A (inhibitor), PLA2G2E (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 21:11 | 25:30 | 0/0/0 | 0/0/0 | 0/0/0 | 414,626/18,203 | ollama / glm-5.3-flash | 33 | 5/28 | 33/0 | 0 |

## Coverage

- **PubMed hits:** 33070 matched, 130 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Luo_2021.pdf` | Luo K et al., Environmental exposure to per- and poly…, Environment international (2021) | pd | 5 | [10.1016/j.envint.2021.106496](https://doi.org/10.1016/j.envint.2021.106496) | [33744484](https://www.ncbi.nlm.nih.gov/pubmed/33744484) | metadata signals extractable PD data (exposureresponse) |

<sub>queue written 2026-12-06 21:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | A_2024 | irrelevant | 0 | 0 | The paper is a systematic review of allopurinol pharmacokinetics; tridecanoic acid is never mentioned and no kinetic parameters for it exist. |
| popPK | Aguila_2024 | irrelevant | 0 | 0 | The paper reports kinetic parameters only for ent-polyalthic acid and dihydro-ent-agathic acid (diterpenes), not for tridecanoic acid, which does not appear at all. |
| popPK | Ajeeb_2026 | irrelevant | 0 | 0 | The paper describes pharmacokinetics of P(AAm-co-MAA) nanogels in mice, with no kinetic parameters for tridecanoic acid. |
| popPK | Al-Zubaydi_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for gabapentin only; tridecanoic acid does not appear as a subject of any kinetic measurement. |
| popPK | Alqahtani_2019 | irrelevant | 0 | 0 | The paper reports valproic acid pharmacokinetics; tridecanoic acid appears, if at all, only as an analytical internal standard, with no kinetic parameters for it. |
| popPK | Amore_2022 | irrelevant | 0 | 0 | The paper reports PK parameters (CL/F, V/F, AUC, t1/2) for bempedoic acid and its metabolite ESP15228, not for tridecanoic acid, which does not appear as the subject substance. |
| popPK | Anbarasi_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters (Cmax, Tmax, t1/2) for gallic acid in humans, not for tridecanoic acid; tridecanoic acid does not appear as the subject substance. |
| popPK | Bao_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters (CL, V, Ka) for ziprasidone, not tridecanoic acid, which does not appear in the study. |
| popPK | Barbeau_1982 | irrelevant | 0 | 0 | The paper reports kinetic parameters for nalidixic acid, not tridecanoic acid; tridecanoic acid is absent from the evidence. |
| popPK | Bialer_1991 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for valpromide and valproic acid, not tridecanoic acid. |
| popPK | Bisbee_2022 | irrelevant | 0 | 0 | The kinetic parameters (clearance, volume, absorption rate) belong to crenolanib, not tridecanoic acid; tridecanoic acid does not appear at all. |
| popPK | Blaszczyk_2020 | irrelevant | 0 | 0 | Tridecanoic acid is not mentioned; the kinetic parameters (clearance, t1/2) belong to arginase inhibitor compounds, not the subject substance. |
| popPK | Blumer_1985 | irrelevant | 0 | 0 | The paper reports ranitidine pharmacokinetics only; tridecanoic acid does not appear as a study substance. |
| popPK | Brazeau_2021 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of mycophenolic acid in kidney transplant recipients; tridecanoic acid does not appear at all. |
| popPK | Bryson_1983 | irrelevant | 0 | 0 | The paper reports kinetic parameters for valproic acid, with tridecanoic acid not appearing as a subject substance. |
| popPK | Cetin_2021 | irrelevant | 0 | 0 | Tridecanoic acid does not appear anywhere in the paper; the kinetic parameters reported are for ceftriaxone (with ketoprofen/tolfenamic acid as co-drugs) in sheep, so it is a different substance entirely. |
| popPK | Chabot_1998 | irrelevant | 0 | 0 | The paper reports irinotecan/SN38 pharmacokinetics, not tridecanoic acid; tridecanoic acid is not the subject substance. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters for omeprazole, not tridecanoic acid, so tridecanoic acid is absent entirely. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper's subject substance is valproic acid, not tridecanoic acid; tridecanoic acid plays no toxicokinetic role here. |
| popPK | Cloyd_1983 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of valproic acid in children, not tridecanoic acid, which appears in no capacity here. |
| popPK | Corum_2024 | irrelevant | 0 | 0 | The kinetic parameters (t1/2, clearance, Vd, bioavailability) reported are for tolfenamic acid, not tridecanoic acid, which appears nowhere as a subject substance. |
| popPK | Corum_2024_2 | irrelevant | 0 | 0 | The pharmacokinetic parameters (half-life, clearance, Vd, AUC, milk/plasma ratios) all belong to tolfenamic acid, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Corum_2025 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters (AUC, t1/2, Cl, Vd) but for tolfenamic acid, not tridecanoic acid, which is not the subject substance. |
| popPK | Cuypers_2024 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters for gamma-hydroxybutyric acid, not tridecanoic acid, which appears nowhere as the subject substance. |
| popPK | Dodin_2021 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics of lamotrigine, with tridecanoic acid not appearing as the subject substance in any kinetic parameter. |
| popPK | Durna_2025 | irrelevant | 0 | 0 | The kinetic parameters (clearance, half-life, bioavailability) belong to tolfenamic acid, not tridecanoic acid, so no toxicokinetic data for the subject substance is present. |
| popPK | Fernandez-Teruel_2024 | irrelevant | 0 | 0 | All kinetic parameters (clearance, half-life, volumes) belong to capivasertib, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Flores-Pérez_2022 | irrelevant | 0 | 0 | The paper reports midazolam pharmacokinetics; tridecanoic acid does not appear as the subject substance at all. |
| popPK | Foong_2024 | irrelevant | 0 | 0 | The paper concerns lidocaine pharmacokinetics only; tridecanoic acid does not appear as the subject substance. |
| popPK | Forrest_1982 | irrelevant | 0 | 0 | The paper reviews paracetamol pharmacokinetics with no kinetic parameters for tridecanoic acid at all. |
| popPK | Foster_2004 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for methadone, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Frymoyer_2013 | irrelevant | 0 | 0 | Kinetic parameters are for mycophenolic acid, not tridecanoic acid; tridecanoic acid does not appear. |
| popPK | Gertler_2017 | irrelevant | 0 | 10 | The paper reports pharmacokinetics of tranexamic acid (TXA), a different substance; tridecanoic acid is not the subject of study. |
| popPK | Gilliot_2020 | irrelevant | 0 | 0 | The substance is tranexamic acid, not tridecanoic acid; tridecanoic acid does not appear as a studied substance. |
| popPK | Gilliot_2022 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL, V1, half-life) for tranexamic acid, not for tridecanoic acid; tridecanoic acid does not appear as the subject substance. |
| popPK | Goobie_2013 | irrelevant | 0 | 0 | The paper reports kinetic parameters for tranexamic acid (TXA), a different substance; tridecanoic_acid does not appear at all. |
| popPK | Grasela_1999 | irrelevant | 0 | 0 | The paper reports lamotrigine pharmacokinetics, not tridecanoic_acid, which is absent as the subject substance. |
| popPK | Grassin-Delyle_2022 | irrelevant | 0 | 0 | The paper is about tranexamic acid (TXA), not tridecanoic acid; the substance of interest does not appear as a subject compound. |
| popPK | Green_1984 | irrelevant | 0 | 0 | The paper concerns theophylline, methylprednisolone, and cimetidine; tridecanoic acid is not mentioned and no kinetic parameters for it appear. |
| popPK | Gziut_2025 | irrelevant | 0 | 0 | The paper reports kinetic parameters only for L-carnitine and valproic acid; tridecanoic acid does not appear as a subject substance. |
| popPK | Heida_2026 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not tridecanoic acid; tridecanoic acid does not appear as the subject substance. |
| popPK | Henthorn_2026 | irrelevant | 0 | 0 | The paper is a population PK model of methadone and EDDP; tridecanoic acid does not appear as the subject substance anywhere in the evidence. |
| popPK | Hesse_2023 | irrelevant | 0 | 0 | This is a systematic review of penicillin PK in pregnant women; tridecanoic acid does not appear as a subject substance at all. |
| popPK | Holley_1982 | irrelevant | 0 | 0 | The paper concerns pharmacokinetics of drugs during cardiopulmonary bypass; tridecanoic acid is not mentioned and no kinetic parameters for it exist. |
| popPK | Isoherranen_2001 | irrelevant | 0 | 0 | Paper reports PK of levetiracetam/REV in dogs, not tridecanoic acid. |
| popPK | Jeong_2024 | irrelevant | 0 | 0 | All kinetic parameters (V/F, CL/F, T1/2, absorption rate constants) belong to morniflumate and its metabolite niflumic acid, not tridecanoic acid; tridecanoic acid does not appear in the evidence. |
| popPK | Jia_2008 | irrelevant | 0 | 0 | The paper concerns the peptide Phor21-betaCG(ala), not tridecanoic acid; no tridecanoic acid kinetic parameters are reported anywhere. |
| popPK | Joy_2009 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters (clearance, AUC) for mycophenolic acid, not tridecanoic acid, which does not appear in the study. |
| popPK | Jung_2022 | irrelevant | 0 | 0 | The paper reports full PK parameters (T1/2, CL, Vss, bioavailability) but for 13C-labeled succinic acid in mice, not tridecanoic acid; tridecanoic acid does not appear as the subject substance. |
| popPK | Kauv_2025 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL/F, V1, ka, tlag, Q) for mycophenolic acid, not tridecanoic acid, which does not appear as a subject substance. |
| popPK | Khurana_2003 | irrelevant | 0 | 2 | The paper concerns pharmacokinetics of centchroman and tetracycline in humans; tridecanoic acid does not appear as a subject substance anywhere in the evidence. |
| popPK | Kiang_2018 | irrelevant | 0 | 0 | The paper is a review of mycophenolic acid population pharmacokinetics; tridecanoic acid appears only possibly as an internal standard, with no kinetic parameters for it. |
| popPK | Kiang_2018_2 | irrelevant | 0 | 0 | no_text gate: only 96 chars of text extracted (&lt; 400) |
| popPK | Kilpatrick_1991 | irrelevant | 0 | 0 | A review of anticonvulsant pharmacokinetics in pregnancy; tridecanoic acid is not mentioned and no kinetic parameters for it appear. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters (CL/F, V/F, half-life, absorption constants) for baloxavir marboxil/baloxavir acid, not tridecanoic acid, which does not appear as a subject substance. |
| popPK | Koloskoff_2024 | irrelevant | 0 | 0 | The paper reports population PK of mycophenolic acid, not tridecanoic acid; tridecanoic acid is not the subject substance. |
| popPK | Koshimichi_2019 | irrelevant | 0 | 0 | The paper is a population PK study of baloxavir acid (a drug); tridecanoic acid does not appear as the subject substance. |
| popPK | Krarup-Hansen_1988 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of doxorubicin in humans; tridecanoic acid appears only as an internal standard/analytical reagent with no kinetic parameters of its own. |
| popPK | Lee_2022 | irrelevant | 1 | 1 | The paper reports quantitative PK parameters (CL/F, V/F, T1/2, Ka) but only for heptanoate, the metabolite of triheptanoin — tridecanoic acid (C13) appears only as a passing comparison ("&gt;12 carbons") and never as the subject substance with any parameters. |
| popPK | Lennernäs_2003 | irrelevant | 0 | 0 | The paper reports kinetic parameters for atorvastatin (atorvastatin acid), a different substance; tridecanoic acid is not the subject and does not appear as a measured analyte. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper reports population PK parameters for tranexamic acid, not tridecanoic acid, so the substance is entirely different. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper's kinetic parameters (CL 4.22 L/h, Vd 45.80 L) are for linezolid, not tridecanoic acid, which does not appear as a subject substance anywhere in the study. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper concerns ciprofol and its metabolite M4, not tridecanoic acid; no tridecanoic acid kinetic parameters appear. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL, V) for tranexamic acid, not tridecanoic acid; the subject substance is different. |
| popPK | Ludden_1983 | irrelevant | 0 | 0 | The paper reports kinetic parameters (clearance, Vd) for hydralazine, not tridecanoic acid, which does not appear at all in the evidence. |
| popPK | Luo_2021 | irrelevant | 0 | 0 | no_text gate: only 100 chars of text extracted (&lt; 400) |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for valproic acid in elderly patients, not for tridecanoic acid, which does not appear as the subject substance. |
| popPK | Madani_2014 | irrelevant | 0 | 0 | The paper reports PK parameters for famotidine and ranitidine in children, not tridecanoic acid, which is not referenced at all. |
| popPK | Mahar_2024 | irrelevant | 0 | 0 | The paper reports population PK of daprodustat, not tridecanoic_acid; tridecanoic_acid does not appear as a subject substance. |
| popPK | Maier_2024 | irrelevant | 0 | 0 | Paper reports population PK for cedirogant, not tridecanoic acid, so no tridecanoic acid kinetic parameters exist here. |
| popPK | Marsot_2017 | irrelevant | 0 | 0 | Kinetic parameters are for rifampicin; tridecanoic acid does not appear as subject substance. |
| popPK | McLean_1994 | irrelevant | 0 | 0 | The paper is about gabapentin's clinical pharmacokinetics; tridecanoic acid does not appear as the subject substance. |
| popPK | Methaneethorn_2017 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL/F, V/F) for valproic acid, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Methaneethorn_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of valproic acid, not tridecanoic acid; all numeric parameters (Vd, CL) belong to a different substance. |
| popPK | Minamijima_2024 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters (clearance, Vd, urine:plasma ratio) for tranexamic acid, not tridecanoic acid; tridecanoic acid is not the subject substance. |
| popPK | Miskolczi_1984 | irrelevant | 0 | 0 | The paper concerns pharmacokinetics of vinpocetine and apovincaminic acid; tridecanoic acid does not appear at all. |
| popPK | Mizaki_2023 | irrelevant | 0 | 0 | The paper reports PK parameters for mycophenolic acid (MMF), not tridecanoic acid, which does not appear anywhere in the evidence. |
| popPK | Nanga_2022 | irrelevant | 0 | 0 | The paper's kinetic parameters concern mycophenolic acid, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Nattel_1987 | irrelevant | 0 | 0 | Tridecanoic acid does not appear at all; the paper covers lidocaine and beta-blockers pharmacokinetics. |
| popPK | Nordell_2026 | irrelevant | 0 | 0 | The paper's kinetic parameters concern therapeutic peptides (liraglutide, semaglutide, etc.), not tridecanoic acid, which appears only as a fatty-acid conjugation concept at most. |
| popPK | Park_2002 | irrelevant | 0 | 0 | The paper reports kinetic parameters for valproic acid, not tridecanoic acid. |
| popPK | Petain_2008 | irrelevant | 0 | 0 | The paper concerns imatinib, not tridecanoic acid, so it has no tridecanoic acid kinetic parameters. |
| popPK | Pigeolet_2007 | irrelevant | 0 | 0 | The paper is about the population pharmacokinetics of levetiracetam; tridecanoic acid does not appear as the subject substance (valproic acid is only a covariate). |
| popPK | Prandota_1988 | irrelevant | 0 | 0 | Paper concerns pharmacokinetics of antibiotics/drugs in cystic fibrosis; tridecanoic acid does not appear as subject substance and no kinetic parameters are reported. |
| popPK | Reséndiz-Galván_2020 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not tridecanoic acid; tridecanoic acid does not appear as the subject substance. |
| popPK | Rexiti_2023 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not tridecanoic acid, which does not appear as the subject substance. |
| popPK | Rey_1992 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of vigabatrin, not tridecanoic acid; tridecanoic acid does not appear as a subject substance. |
| popPK | Roberts_1984 | irrelevant | 0 | 0 | The paper's kinetic parameters concern ranitidine, not tridecanoic acid, which does not appear at all. |
| popPK | Romano-Aguilar_2020 | irrelevant | 0 | 0 | Population PK model of mycophenolic acid (human subjects); tridecanoic acid appears (if at all) only as an analytical/internal standard, with no kinetic parameters for it. |
| popPK | Rong_2019 | irrelevant | 0 | 0 | The paper is a population PK study of mycophenolic acid with tacrolimus; tridecanoic acid does not appear anywhere as a subject substance. |
| popPK | Rong_2021 | irrelevant | 0 | 0 | The paper is a review of mycophenolic acid pharmacokinetics; tridecanoic acid does not appear as the subject substance, and no tridecanoic acid kinetic parameters are reported. |
| popPK | Routledge_1994 | irrelevant | 0 | 0 | Review of pediatric pharmacokinetics of drugs with no kinetic parameters for tridecanoic acid. |
| popPK | Sam_2009 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid and its glucuronide metabolites, not tridecanoic acid, which does not appear as a study substance. |
| popPK | Sam_2010 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid and its metabolites, not for tridecanoic acid, which does not appear in the evidence. |
| popPK | Saruwatari_2010 | irrelevant | 0 | 0 | The paper is a pharmacogenetics review of antiepileptic drugs; tridecanoic acid is not the subject and no kinetic parameters for it appear in the text. |
| popPK | Scott_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sumatriptan, not tridecanoic_acid, which does not appear at all. |
| popPK | Shanmugalingam_2019 | irrelevant | 0 | 0 | The paper reports PK parameters for aspirin/salicylic acid, not for tridecanoic acid. |
| popPK | Sher_2023 | irrelevant | 0 | 0 | The pharmacokinetic parameters (t½, Vd, clearance) belong to copper(II)-acetylsalicylate (CAS) in rabbits, not tridecanoic acid, which does not appear in the paper at all. |
| popPK | Sitaruno_2024 | irrelevant | 0 | 0 | The paper reports PK parameters for valproic acid, not tridecanoic acid; tridecanoic acid is absent. |
| popPK | Sokoro_2008 | irrelevant | 0 | 0 | The paper reports formate pharmacokinetics in swine; tridecanoic acid is not the subject substance and no parameters for it appear. |
| popPK | Sundell_2022 | irrelevant | 0 | 0 | Tridecanoic acid is not mentioned at all; kinetic parameters are for isoniazid and rifampin only. |
| popPK | Tao_2024 | irrelevant | 0 | 0 | The paper concerns PK parameters of efmarodocokin alfa (IL-22Fc), not tridecanoic acid, which does not appear as a subject substance. |
| popPK | Teixeira-da-Silva_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters (CL/F, V/F, Ka) for valproic acid, not tridecanoic acid, which does not appear as the subject substance at all. |
| popPK | Turk_2021 | irrelevant | 0 | 0 | The kinetic parameters belong to tolfenamic acid, not tridecanoic acid; tridecanoic acid is not the subject substance. |
| popPK | Usman_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters (CL, Vd) for valproic acid, not tridecanoic acid; tridecanoic acid does not appear at all. |
| popPK | Vegas_2021 | irrelevant | 0 | 0 | The paper reports population PK parameters (clearance, volumes) for amoxicillin in dogs; tridecanoic_acid does not appear at all. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports mycophenolic acid PK, not tridecanoic acid; no toxicokinetic parameters for tridecanoic acid are present. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolate mofetil/mycophenolic acid, not tridecanoic acid, which never appears as the subject substance. |
| popPK | Widmer_2006 | irrelevant | 0 | 0 | The paper reports imatinib pharmacokinetics; tridecanoic acid does not appear as a subject substance. |
| popPK | Willavize_2017 | irrelevant | 0 | 0 | The paper reports kinetic parameters for armodafinil and its metabolites, not for tridecanoic acid. |
| popPK | Woillard_2018 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| popPK | Wu_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of etelcalcetide, not tridecanoic acid, which does not appear in the evidence at all. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL, V, ka) for mezigdomide, not for tridecanoic acid; tridecanoic acid is not mentioned at all. |
| popPK | Würthwein_2025 | irrelevant | 0 | 0 | The paper concerns population PK of PEGylated asparaginase in children with ALL; tridecanoic acid does not appear at all, so no kinetic parameters for the subject substance exist. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The kinetic parameters (clearance, PPK model) belong to valproic acid, not tridecanoic acid, which does not appear in the paper. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | Tridecanoic acid appears only as a co-synthetic anion in ionic liquids; reported parameters (cmc, partition, association constants) are physicochemical, not toxicokinetic. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper's substance is oxcarbazepine/MHD, not tridecanoic acid; no tridecanoic acid kinetic parameters appear or are referenced. |
| popPK | Yang_2024 | irrelevant | 0 | 0 |  |
| popPK | Yu_2017 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not tridecanoic acid. |
| popPK | Zaccara_1988 | irrelevant | 0 | 0 | This is a review of valproic acid's clinical pharmacokinetics; tridecanoic acid is not the subject substance and no kinetic parameters for it are reported. |
| popPK | Zairol_2026 | irrelevant | 0 | 0 | The paper concerns oxypurinol (allopurinol metabolite) pharmacokinetics, not tridecanoic acid; tridecanoic acid does not appear at all. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper reports population PK for valproic acid; tridecanoic acid is not the subject substance and no parameters for it appear. |
| popPK | van_2005 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not tridecanoic acid, which at most would be an analytical internal standard; no parameters for the subject substance appear. |
| popPK | van_2010 | irrelevant | 0 | 0 | A systematic review of hypothermia effects on drug pharmacokinetics containing no tridecanoic_acid parameters or numeric data. |
| popPK | van_2022 | irrelevant | 0 | 0 | The paper reports population PK parameters for para-aminosalicylic acid, not tridecanoic acid, so no tridecanoic acid kinetic values are present. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btridecanoic_acid%5D&amp;body=Drug%3A%20tridecanoic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_tridecanoic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
