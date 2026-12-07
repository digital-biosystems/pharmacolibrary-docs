<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Phytanic acid&quot;}]"></div>

# Phytanic acid

- **generic name:** Phytanic acid
- **T3DB:** [T3D4454](http://www.t3db.ca/toxins/T3D4454) · **PubChem:** [CID 26840](https://pubchem.ncbi.nlm.nih.gov/compound/26840)

## About

Phytanic acid is a 20-carbon branched chain fatty acid, Phytanic acid is present in animal (primarily herbivores or omnivores) tissues where it may be derived from the chlorophyll in consumed plant material. Phytanic acid derives from the corresponding alcohol, phytol, and is ultimately oxidized into pristanic acid. In phytanic acid storage disease (Refsum disease) this lipid may comprise as much as 30% of the total fatty acids in plasma. …

- **Category:** Plant Toxin, Animal Toxin, Food Toxin, Natural Toxin
- **Sources and uses:** This is an endogenously produced metabolite found in the human body. It is used in metabolic reactions, catabolic reactions or waste generation.
- **Detected in:** blood

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4454">T3DB T3D4454</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 14721-66-5 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:16285">ChEBI 16285</a></small></p>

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
| 2026-12-06 01:40 | 16:17 | 0/0/0 | 0/0/0 | 0/0/0 | 301,568/13,614 | ollama / glm-5.3-flash | 20 | 3/17 | 20/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 89 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Komen_2005.pdf` | Komen JC et al., Characterization of phytanic acid omega…, Molecular genetics and meta… (2005) | popPK | 6 | [10.1016/j.ymgme.2005.02.005](https://doi.org/10.1016/j.ymgme.2005.02.005) | [15979030](https://pubmed.ncbi.nlm.nih.gov/15979030) | Reports phytanic acid omega-hydroxylation kinetics (Vmax/Km likely) in human liver microsomes, but numeric values are not present in the evidence — they appear to live in figures/tables not provided; only a 15:1 ratio is stated. |

<sub>queue written 2026-12-06 01:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | A_2024 | irrelevant | 0 | 0 | The paper concerns allopurinol/oxypurinol pharmacokinetics and SNPs, not phytanic acid, so phytanic acid is absent entirely. |
| popPK | Al-Zubaydi_2024 | irrelevant | 0 | 0 | The paper is a population PK model of gabapentin, not phytanic acid; phytanic acid never appears. |
| popPK | Alqahtani_2019 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters (Vmax, Km, V) for phenytoin, a different substance — phytanic acid does not appear as the subject. |
| popPK | Bao_2024 | irrelevant | 0 | 0 | The paper's kinetic parameters (CL, V, Ka) belong to ziprasidone, not phytanic acid; phytanic acid is not mentioned at all. |
| PGx | Bassett_2026 | not_relevant | 0 | 0 | Case report of skeletal phenotype in Adult Refsum disease; no phytanic acid PK/PD parameter quantified by genotype. |
| PGx | Bird_1989 | not_relevant | 0 | 0 | Mentions only a genetic defect of phytanic acid metabolism in Refsum's disease; no variant effect on any PK/PD parameter of phytanic acid is quantified or reported. |
| popPK | Bisbee_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics of crenolanib, not phytanic acid; phytanic acid does not appear as the subject substance. |
| popPK | Bryson_1983 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of valproic acid, not phytanic acid; no phytanic acid parameters are present. |
| popPK | Cetin_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for meloxicam, ketoprofen and tolfenamic acid, not phytanic acid. |
| popPK | Chabot_1998 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of irinotecan (CPT11) and its metabolite SN38, not phytanic acid; phytanic acid is not mentioned at all. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of omeprazole, not phytanic acid; phytanic acid does not appear at all. |
| popPK | Corum_2024 | irrelevant | 0 | 0 | All reported kinetic parameters (half-life, clearance, bioavailability) belong to tolfenamic acid, not phytanic acid. |
| popPK | Cuypers_2024 | irrelevant | 0 | 0 | The paper reports quantitative PK parameters for gamma-hydroxybutyric acid (GHB), a different substance; phytanic acid does not appear at all. |
| PGx | Demaret_2020 | not_relevant | 2 | 2 | Phytanic acid is an endogenous metabolite in a ZSD mouse model, not a drug with a PK/PD parameter; no pharmacogenomic effect reported. |
| popPK | English_1997 | irrelevant | 1 | 0 | In vitro bacterial (Bacillus megaterium) study of P-450 hydroxylation with no quantitative toxicokinetic parameters for phytanic acid provided in the evidence. |
| popPK | Fernandez-Teruel_2024 | irrelevant | 0 | 0 | The paper reports kinetic parameters for capivasertib, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Flores-Pérez_2022 | irrelevant | 0 | 0 | The paper is a systematic review about midazolam pharmacokinetics; phytanic acid is not the subject substance and no phytanic acid parameters appear anywhere in the evidence. |
| popPK | Foong_2024 | irrelevant | 0 | 0 | The paper reports lidocaine population pharmacokinetics, not phytanic acid toxicokinetics; phytanic acid is not the subject substance and no numeric parameters for it appear. |
| popPK | Forrest_1982 | irrelevant | 0 | 0 | Paper reports pharmacokinetic parameters for paracetamol, not phytanic acid; phytanic acid does not appear as the subject substance. |
| PGx | Gao_2026 | not_relevant | 4 | 5 | Phytanic acid levels are reported as disease biomarkers normalized by gene correction, but phytanic acid is not a drug and no PK/PD parameters (AUC, clearance, dose-response) are modeled. |
| popPK | Gilliot_2020 | irrelevant | 0 | 0 | The paper is a pharmacokinetic dataset for tranexamic acid, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Gilliot_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tranexamic acid, not phytanic acid; phytanic acid does not appear as a study subject. |
| popPK | Grasela_1999 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lamotrigine (and effects on phenytoin/carbamazepine), not phytanic acid. |
| popPK | Green_1984 | irrelevant | 0 | 0 | The paper studies theophylline, methylprednisolone and cimetidine; phytanic acid appears nowhere in the evidence. |
| popPK | Gutknecht_1988 | irrelevant | 3 | 2 | An in vitro biophysical study of proton conductance in artificial bilayer membranes; quantified partition/adsorption and flip-flop rate parameters are given only for palmitic and oleic acids, with phytanic acid as one fatty acid but no phytanic-specific numeric TK values. |
| popPK | Gwilt_1991 | irrelevant | 0 | 0 | The paper is a review of drug pharmacokinetics in diabetes; phytanic acid is not mentioned and no phytanic acid kinetic parameters are reported. |
| popPK | Gziut_2025 | irrelevant | 0 | 0 | The paper reviews pharmacokinetics of L-carnitine and valproic acid; phytanic acid is not the subject substance and no phytanic acid kinetic parameters appear. |
| popPK | Henthorn_2026 | irrelevant | 0 | 0 | The paper is a population PK model of methadone enantiomers and EDDP in humans; phytanic acid does not appear in any kinetic role. |
| popPK | Hesse_2023 | irrelevant | 0 | 0 | The paper is a review of penicillin pharmacokinetics in pregnancy; phytanic acid does not appear at all. |
| popPK | Holley_1982 | irrelevant | 0 | 0 | Review of drug pharmacokinetics during cardiopulmonary bypass; phytanic acid is not mentioned and no numeric parameters for it appear. |
| popPK | Huber_1996 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters of pantoprazole, not phytanic acid; phytanic acid does not appear as the subject substance at all. |
| popPK | Huber_1996_2 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for pantoprazole, not phytanic acid, which does not appear as a subject substance. |
| popPK | Islam_2018 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Jung_2022 | irrelevant | 0 | 0 | The paper reports full PK parameters, but for 13C-labeled succinic acid, not phytanic acid; phytanic acid does not appear at all. |
| popPK | Kauv_2025 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL/F, V1, ka, tlag) for mycophenolic acid (MPA), not phytanic acid, so the subject substance differs entirely. |
| popPK | Kilpatrick_1991 | irrelevant | 0 | 0 | This review of anticonvulsant drugs in pregnancy reports no kinetic parameters for phytanic acid (likely a match on "phenytoin/phosphatidic" confusion); no numeric toxicokinetic values appear in the evidence. |
| popPK | Koloskoff_2024 | irrelevant | 0 | 0 | The paper reports population PK of mycophenolic acid — a different substance, not phytanic acid, which appears nowhere as the subject. |
| popPK | Komen_2005 | relevant | 6 | 2 | Reports phytanic acid omega-hydroxylation kinetics (Vmax/Km likely) in human liver microsomes, but numeric values are not present in the evidence — they appear to live in figures/tables not provided; only a 15:1 ratio is stated. |
| popPK | Koshimichi_2019 | irrelevant | 0 | 0 | The paper reports population PK parameters for baloxavir acid, not phytanic acid; phytanic acid is absent. |
| popPK | Krauß_2016 | irrelevant | 0 | 0 | Food composition study of phytyl esters with no kinetic parameters for phytanic acid; phytanic acid appears only as a TDI context reference. |
| popPK | Krauß_2017 | irrelevant | 0 | 2 | In vitro digestion food-analysis study focusing on trans-phytol release from PFAE in vegetables; no kinetic parameters (half-life, rate constants, partition coefficients, clearances) for phytanic acid are reported, only dietary contents and TDI context. |
| popPK | Lennernäs_2003 | irrelevant | 0 | 0 | The paper's kinetic parameters (half-life, clearance, volume of distribution) belong to atorvastatin acid, a different substance; phytanic acid does not appear at all. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper reports PK parameters for tranexamic acid, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper reports population PK of linezolid (CL 4.22 L/h, Vd 45.80 L) in older humans; phytanic acid is not the subject substance anywhere in the evidence. |
| PGx | Little_2002 | not_relevant | 2 | 3 | Reports UGT-mediated glucuronidation kinetics of phytanic acid and interindividual variability, but no gene variant/genotype/phenotype effect on a PK/PD parameter. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper reports PK/PD parameters for ciprofol and its metabolite M4, not phytanic acid; no phytanic acid kinetic parameters appear. |
| popPK | Ludden_1983 | irrelevant | 0 | 0 | The paper reports kinetic parameters for hydralazine, not phytanic acid; phytanic acid appears only as an unrelated name with no parameters. |
| popPK | Mahar_2024 | irrelevant | 0 | 0 | The paper's pharmacokinetic parameters concern daprodustat, not phytanic acid, which plays no role in the study. |
| popPK | Methaneethorn_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of valproic acid, not phytanic acid, which does not appear as subject substance. |
| popPK | Min_2025 | irrelevant | 0 | 0 | The paper reviews pharmacokinetics of GLP-1 receptor agonists (exenatide, liraglutide, dulaglutide, semaglutide, tirzepatide) — phytanic acid does not appear anywhere in the evidence. |
| popPK | Minamijima_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tranexamic acid, not phytanic acid; phytanic acid does not appear as the subject substance. |
| popPK | Nanga_2022 | irrelevant | 0 | 0 | The kinetic parameters belong to mycophenolic acid, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Nattel_1987 | irrelevant | 0 | 0 | The paper concerns lignocaine and beta-blockers; phytanic acid does not appear at all. |
| popPK | Nordell_2026 | irrelevant | 0 | 0 | The paper concerns pharmacokinetics/allometric scaling of therapeutic peptides (semaglutide, liraglutide, etc.), not phytanic acid, which appears nowhere. |
| popPK | Pigeolet_2007 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for levetiracetam, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Rexiti_2023 | irrelevant | 0 | 0 | The paper reports population PK of mycophenolic acid, not phytanic acid; no phytanic acid kinetic parameters are present. |
| popPK | Rey_1992 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of vigabatrin, not phytanic acid; the substance appears nowhere. |
| popPK | Rodin_1988 | irrelevant | 0 | 0 | The paper concerns digoxin pharmacokinetic interactions; phytanic acid does not appear as the subject substance and no kinetic parameters for it are reported. |
| popPK | Romano-Aguilar_2020 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics of mycophenolic acid, not phytanic acid; phytanic acid does not appear as the subject substance. |
| popPK | Routledge_1994 | irrelevant | 0 | 0 | The paper is a general review of drug pharmacokinetics in children; phytanic acid does not appear anywhere as the subject substance. |
| popPK | Saruwatari_2010 | irrelevant | 0 | 0 | The paper concerns antiepileptic drugs and drug-metabolizing enzyme polymorphisms; phytanic acid does not appear as subject substance and no phytanic acid kinetic parameters are present. |
| popPK | Scott_1994 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sumatriptan, not phytanic acid; no phytanic acid data appear at all. |
| popPK | Sellem_2022 | irrelevant | 1 | 1 | Narrative review of dairy-fat biomarkers; only concentrations/correlations for phytanic acid in populations, no kinetic parameters (half-life, rates, partitioning, clearance) of its own. |
| popPK | Sitaruno_2024 | irrelevant | 0 | 0 | The paper reports population PK parameters for valproic acid, not phytanic acid; phytanic acid does not appear at all. |
| popPK | Staunton_1989 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Steinberg_2009 | not_relevant | 2 | 2 | PEX10 mutations affect phytanic acid metabolism (endogenous metabolite), not a drug's PK/PD parameter. |
| popPK | Taburet_1990 | irrelevant | 0 | 0 | The paper is a review of pharmacokinetics of respiratory drugs; phytanic acid is not mentioned at all, and no kinetic parameters for it are present. |
| popPK | Teixeira-da-Silva_2022 | irrelevant | 0 | 0 | The paper's kinetic parameters (CL/F, V/F, Ka, half-life) belong entirely to valproic acid, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | Venkatachalam_2021 | irrelevant | 0 | 0 | The paper reports kinetic parameters for articaine (and its metabolite articainic acid), not phytanic acid, which does not appear as a study substance. |
| PGx | Verhoeven_1998 | not_relevant | 3 | 5 | Enzyme deficiencies (e.g., phytanoyl-CoA hydroxylase deficiency) alter phytanic acid levels, but phytanic acid is a dietary fatty acid metabolite, not a drug, and no fitted pharmacogenomic PK/PD effect sizes are reported. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper reports population PK parameters for mycophenolic acid, not phytanic acid; phytanic acid does not appear in the study at all. |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The paper reports population PK parameters (CL/F, Ka, Vc/F, Vp/F, Q/F) for mycophenolate mofetil/mycophenolic acid, not phytanic acid, which does not appear as a subject substance. |
| popPK | Widmer_2006 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of imatinib, not phytanic acid, which does not appear at all. |
| PGx | Wierzbicki_2002 | not_relevant | 2 | 3 | Mentions mutant PAHX causing phytanic acid accumulation, but no quantitative PK/PD effect of a gene variant on a phytanic acid parameter is reported. |
| popPK | Willavize_2017 | irrelevant | 0 | 0 | The paper concerns armodafinil and its metabolites, not phytanic acid, which does not appear as the subject substance anywhere. |
| popPK | Woillard_2018 | irrelevant | 0 | 0 | no_text gate: only 72 chars of text extracted (&lt; 400) |
| PGx | Wright_2011 | not_relevant | 0 | 0 | Reports AMACR polymorphism associations with prostate cancer risk, not any PK/PD parameter of phytanic acid. |
| popPK | Wu_2018 | irrelevant | 0 | 0 | The paper reports kinetic parameters for etelcalcetide, not phytanic acid; phytanic acid does not appear at all. |
| PGx | Xu_2005 | not_relevant | 0 | 0 | No gene variant effect on phytanic acid PK/PD reported; only diet and disease associations. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper reports population PK of oxcarbazepine's metabolite MHD, not phytanic acid, so it contains no kinetic parameters for the subject substance. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetics of lamotrigine and its N2-glucuronide metabolite, not phytanic acid; phytanic acid never appears as the subject substance. |
| popPK | Yao_1987 | irrelevant | 2 | 2 | This is an analytical tissue-distribution study of phytanic acid in a human family with Refsum's disease, reporting concentrations and lipid-fraction localization but no kinetic parameters (half-life, rate constants, clearance, Vd, or model of disposition). |
| popPK | Zamek-Gliszczynski_2021 | irrelevant | 0 | 0 | All kinetic parameters belong to linerixibat, not phytanic acid; phytanic acid does not appear as subject substance. |
| popPK | Zang_2022 | irrelevant | 0 | 0 | The paper reports kinetic parameters for valproic acid, not phytanic acid; phytanic acid is not the subject substance. |
| popPK | da_2021 | irrelevant | 0 | 0 | The paper concerns essential oil constituents (phytol, caryophyllene) of Ipomoea species with only in silico P450/P-gp inhibition and absorption predictions, with no quantitative toxicokinetic parameters for phytanic acid. |
| popPK | van_2010 | irrelevant | 0 | 0 | This is a review of hypothermia effects on pharmacokinetics of various drugs with no kinetic parameters for phytanic acid. |
| popPK | van_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for para-aminosalicylic acid in children, not for phytanic acid, so phytanic acid never appears as the subject substance. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphytanic_acid%5D&amp;body=Drug%3A%20phytanic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phytanic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
