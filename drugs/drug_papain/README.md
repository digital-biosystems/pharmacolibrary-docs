<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Papain&quot;}]"></div>

# Papain

- **generic name:** Papain
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11193](https://go.drugbank.com/drugs/DB11193) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Papain">Wikipedia</a></small></p>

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
| 2026-12-14 18:39 | 32:02 | 0/0/0 | 0/0/0 | 0/0/0 | 1,041,242/35,263 | einfracz / qwen3.8-27b | 28 | 3/25 | 28/0 | 0 |

## Coverage

- **PubMed hits:** 629 matched, 260 returned
- **screened:** 17  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_16 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `He_2023.pdf` | He L et al., Production and identification of dipept…, Food chemistry (2023) | pd | 5 | [10.1016/j.foodchem.2022.134793](https://doi.org/10.1016/j.foodchem.2022.134793) | [36335727](https://www.ncbi.nlm.nih.gov/pubmed/36335727) | metadata signals extractable PD data (IC50) |
| `Tan_2024.pdf` | Tan B et al., Structure-Based Design of Covalent SARS…, Journal of medicinal chemis… (2024) | pd | 5 | [10.1021/acs.jmedchem.4c01872](https://doi.org/10.1021/acs.jmedchem.4c01872) | [39499574](https://www.ncbi.nlm.nih.gov/pubmed/39499574) | metadata signals extractable PD data (IC50) |
| `Beil_1992.pdf` | Beil W et al., Pantoprazole: a novel H+/K(+)-ATPase in…, European journal of pharmac… (1992) | pd | 4 | [10.1016/0014-2999(92)90178-7](https://doi.org/10.1016/0014-2999(92)90178-7) | [1330598](https://www.ncbi.nlm.nih.gov/pubmed/1330598) | metadata signals extractable PD data (IC50) |
| `Choudhary_2024.pdf` | Choudhary S et al., Unraveling antiviral efficacy of multif…, IUBMB life (2024) | pd | 4 | [10.1002/iub.2793](https://doi.org/10.1002/iub.2793) | [38059400](https://www.ncbi.nlm.nih.gov/pubmed/38059400) | metadata signals extractable PD data (IC50) |
| `Herwald_1995.pdf` | Herwald H et al., Identification of an endothelial cell b…, The Journal of biological c… (1995) | pd | 4 |  | [7540175](https://www.ncbi.nlm.nih.gov/pubmed/7540175) | metadata signals extractable PD data (IC50) |
| `Kamarudheen_2021.pdf` | Kamarudheen N et al., Unraveling a natural protease inhibitor…, Microbiological research (2021) | pd | 4 | [10.1016/j.micres.2021.126858](https://doi.org/10.1016/j.micres.2021.126858) | [34509708](https://www.ncbi.nlm.nih.gov/pubmed/34509708) | metadata signals extractable PD data (EC50) |
| `Li_2023.pdf` | Li Z et al., Purification identification and functio…, Food chemistry (2023) | pd | 4 | [10.1016/j.foodchem.2022.134127](https://doi.org/10.1016/j.foodchem.2022.134127) | [36096005](https://www.ncbi.nlm.nih.gov/pubmed/36096005) | metadata signals extractable PD data (IC50) |
| `Liu_2022.pdf` | Liu FF et al., Physicochemical, functional and antioxi…, Food chemistry (2022) | pd | 4 | [10.1016/j.foodchem.2022.133397](https://doi.org/10.1016/j.foodchem.2022.133397) | [35679704](https://www.ncbi.nlm.nih.gov/pubmed/35679704) | metadata signals extractable PD data (IC50) |
| `Park_2016.pdf` | Park JY et al., Chalcones isolated from Angelica keiske…, Journal of enzyme inhibitio… (2016) | pd | 4 | [10.3109/14756366.2014.1003215](https://doi.org/10.3109/14756366.2014.1003215) | [25683083](https://www.ncbi.nlm.nih.gov/pubmed/25683083) | metadata signals extractable PD data (IC50) |
| `Popovic_2013.pdf` | Popovic M et al., Biochemical and immunological character…, Phytochemistry (2013) | pd | 4 | [10.1016/j.phytochem.2013.06.006](https://doi.org/10.1016/j.phytochem.2013.06.006) | [23830694](https://www.ncbi.nlm.nih.gov/pubmed/23830694) | metadata signals extractable PD data (EC50) |
| `Suleria_2017.pdf` | Suleria HAR et al., In vitro anti-thrombotic and anti-coagu…, Analytical and bioanalytica… (2017) | pd | 4 | [10.1007/s00216-017-0367-x](https://doi.org/10.1007/s00216-017-0367-x) | [28493022](https://www.ncbi.nlm.nih.gov/pubmed/28493022) | metadata signals extractable PD data (IC50) |
| `Szymanski_1999.pdf` | Szymanski PT et al., Calponin binds to the 20-kilodalton reg…, Biochemistry (1999) | pd | 4 | [10.1021/bi981394y](https://doi.org/10.1021/bi981394y) | [10090767](https://www.ncbi.nlm.nih.gov/pubmed/10090767) | metadata signals extractable PD data (EC50) |
| `Vischer_1987.pdf` | Vischer U et al., Hexokinase isoenzymes of RIN-m5F insuli…, The Biochemical journal (1987) | pd | 4 | [10.1042/bj2410249](https://doi.org/10.1042/bj2410249) | [3032155](https://www.ncbi.nlm.nih.gov/pubmed/3032155) | metadata signals extractable PD data (sigmoid) |
| `Wang_2016.pdf` | Wang Z et al., Inhibitory effects of small molecular p…, Food & function (2016) | pd | 4 | [10.1039/c5fo01186h](https://doi.org/10.1039/c5fo01186h) | [26584028](https://www.ncbi.nlm.nih.gov/pubmed/26584028) | metadata signals extractable PD data (IC50) |
| `Wilson_1984.pdf` | Wilson PT et al., Binding of alpha-bungarotoxin to proteo…, Proceedings of the National… (1984) | pd | 4 | [10.1073/pnas.81.8.2553](https://doi.org/10.1073/pnas.81.8.2553) | [6371817](https://www.ncbi.nlm.nih.gov/pubmed/6371817) | metadata signals extractable PD data (IC50) |
| `You_2022.pdf` | You H et al., Preparation and identification of dipep…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111176](https://doi.org/10.1016/j.foodres.2022.111176) | [35651037](https://www.ncbi.nlm.nih.gov/pubmed/35651037) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 18:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdulkareem_2025 | not_relevant | 0 | 0 | The paper is a molecular docking study of conessine against viral targets and does not report pharmacogenomic effects on the PK/PD of papain. |
| popPK | Adegbola_2021 | irrelevant | 0 | 0 | The paper focuses on molecular docking of plant isolates against SARS-CoV-2 proteases (including Papain-like protease), not the pharmacokinetics of the drug papain. |
| popPK | Ahmed_2003 | irrelevant | 0 | 0 | Papain is used as a reagent to digest IgG for Western blot analysis, not as the subject drug for pharmacokinetic evaluation. |
| popPK | Al-Homoudi_2026 | irrelevant | 0 | 0 | The paper focuses on the design of inhibitors for the viral enzyme papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| popPK | Al-Kuraishy_2021 | irrelevant | 0 | 0 | The paper is a review of Levamisole therapy in COVID-19 and mentions papain-like protease only as a mechanism of action, containing no pharmacokinetic data for papain. |
| popPK | Altyar_2022 | irrelevant | 0 | 0 | The paper is an in silico study on cannabinoids targeting SARS-CoV-2 proteins, and "papain-like protease" is a viral enzyme, not the drug papain. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of anti-inflammatory dietary supplements in pregnancy and does not report pharmacokinetic parameters for papain. |
| popPK | Arámburo-Gálvez_2024 | irrelevant | 0 | 0 | The study is an in silico analysis of lupin protein hydrolysis where papain is used as a digestive enzyme, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a new antifungal peptide (edaphochelin A) and does not contain any pharmacokinetic data for papain. |
| popPK | Bollhöner_2013 | irrelevant | 0 | 0 | The paper is a plant biology study on xylem cell death in Arabidopsis, where papain is mentioned only as a type of protease, not as a subject drug for pharmacokinetic analysis. |
| popPK | Bueter_2018 | irrelevant | 0 | 0 | The paper is an immunology study using papain as an allergen to induce a Th2 response in mice, not a pharmacokinetic study of papain. |
| popPK | Burnett_2009 | irrelevant | 0 | 0 | The paper is a review of cnidarian envenomation treatment where papain is only mentioned as a topical counter-irritant, with no pharmacokinetic data for papain itself. |
| popPK | Byler_2020 | irrelevant | 0 | 0 | The paper is a computational study on SARS-CoV-2 proteases (specifically papain-like protease), not a pharmacokinetic study of the drug papain. |
| PGx | CHANG_1962 | not_relevant | 0 | 0 | The paper characterizes a transmissible agent (lipovirus) and mentions papain only as a negative control in an enzymatic stability assay, containing no pharmacogenomic data. |
| popPK | Calzada_2016 | irrelevant | 0 | 0 | Papain is used as a reagent to digest the antibody, not as the subject drug for pharmacokinetic analysis. |
| popPK | Camacho_2021 | irrelevant | 0 | 0 | Papain is used as a reagent to digest the antibody Tocilizumab, not as the subject drug for pharmacokinetic analysis. |
| popPK | Camacho_2024 | irrelevant | 0 | 0 | Papain is used as a reagent to digest bevacizumab, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chakravarty_2023 | irrelevant | 0 | 0 | Papain is used as a reagent to digest antibodies, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chang_2025 | irrelevant | 0 | 0 | The paper is an ecological momentary assessment study on physical activity and knee pain in osteoarthritis, containing no pharmacokinetic data for papain. |
| popPK | Chaves_2022 | irrelevant | 0 | 0 | The paper investigates agathisflavone as an antiviral agent and mentions papain-like protease only as a viral target, not as the subject drug for pharmacokinetic analysis. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the design and activity of inhibitors for viral proteases (PLpro and Mpro) of PEDV, not the pharmacokinetics of the enzyme papain. |
| popPK | Chi_2015 | irrelevant | 0 | 0 | The paper investigates the antioxidant properties of protein hydrolysates from skipjack tuna, using papain only as one of several proteases for hydrolysis, and contains no pharmacokinetic data for papain. |
| PGx | Cho_2023 | not_relevant | 0 | 0 | The paper describes in vitro metabolic characterization of SARS-CoV-2 protease inhibitors, not the pharmacogenomics of the enzyme papain itself. |
| popPK | Chojnacka_2020 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for Covid-19 and does not contain any pharmacokinetic data for papain. |
| popPK | Choudhary_2024 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| popPK | Crudele_2022 | irrelevant | 0 | 0 | The paper studies the SARS-CoV-2 papain-like protease (PLpro) in cell lines, not the pharmacokinetics of the drug papain. |
| popPK | Cígler_2005 | irrelevant | 0 | 0 | The paper focuses on metallacarboranes as HIV protease inhibitors and mentions papain only as a negative control for enzyme specificity, containing no pharmacokinetic data for papain. |
| popPK | DI_2021_2 | irrelevant | 0 | 0 | The paper discusses quercetin as an inhibitor of the viral enzyme papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| PGx | Daans_2011 | not_relevant | 0 | 0 | The paper studies GDF5 deficiency in mice and uses papain as a model to induce arthritis, not as a drug for which pharmacokinetic or pharmacodynamic parameters are being analyzed in relation to a gene variant. |
| popPK | Das_2022 | irrelevant | 0 | 0 | The paper is an in-silico study on phytocompounds as inhibitors of SARS-CoV-2 proteins (including Papain-Like protease), not a pharmacokinetic study of the drug papain. |
| popPK | Dewulf_2022 | irrelevant | 0 | 0 | Papain is used as a reagent to cleave the antibody denosumab, not as the subject drug for pharmacokinetic analysis. |
| popPK | Dhanavade_2016 | irrelevant | 0 | 0 | The paper is a molecular modeling study of cathepsin B (a papain superfamily enzyme) degrading Aβ peptides, not a pharmacokinetic study of the drug papain. |
| popPK | Di_2021 | irrelevant | 0 | 0 | The paper focuses on the identification of SARS-CoV-2 protease inhibitors and uses papain-like protease (PLpro) as a target for in-vitro enzymatic assays, not as a drug subject for pharmacokinetic analysis. |
| PGx | Dinda_2023 | not_relevant | 0 | 0 | The paper discusses the pharmacokinetics of EGCG and its interaction with viral proteases (including papain-like protease), but does not report pharmacogenomic effects on the PK/PD of the drug papain. |
| popPK | Ding_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of adalimumab, not papain. |
| popPK | Dobretsov_2007 | irrelevant | 0 | 0 | The study investigates papain as an antifouling agent in bryozoans, not its pharmacokinetics. |
| popPK | Dos_2026 | irrelevant | 0 | 0 | The paper focuses on computational docking of antimicrobial peptides against SARS-CoV-2 papain-like protease, not the pharmacokinetics of the drug papain. |
| popPK | Fan_2024 | irrelevant | 0 | 0 | The study investigates myricetin as an inhibitor of the viral papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Fei_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for drug-target binding affinity prediction and does not contain any pharmacokinetic data or parameters for papain. |
| popPK | Feldman_1983 | irrelevant | 0 | 0 | The study measures the clearance of alpha 2-macroglobulin complexes, not the pharmacokinetics of papain itself. |
| popPK | Flemström_1999 | irrelevant | 0 | 0 | Papain is used as a tool to remove the mucus layer, not as the subject of a pharmacokinetic study. |
| popPK | Freire_2021 | irrelevant | 0 | 0 | The paper studies peptides that inhibit the SARS-CoV-2 Papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| popPK | Garad_2025 | irrelevant | 0 | 0 | The paper studies SARS-CoV-2 Papain-Like Protease (PLpro) inhibitors, not the pharmacokinetics of the drug papain. |
| popPK | Garnsey_2024 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| PGx | Gawriljuk_2025 | not_relevant | 0 | 0 | The paper reports the discovery of inhibitors for SARS-CoV-2 Papain-like Protease (PLpro), not the pharmacogenomics of the enzyme papain itself. |
| popPK | Ghosh_2007 | irrelevant | 0 | 0 | The paper discusses SARS-CoV protease inhibitors and in-vitro antiviral activity, not the pharmacokinetics of the drug papain. |
| popPK | Ghosh_2009 | irrelevant | 0 | 0 | The paper describes the design and biological evaluation of inhibitors for the SARS-CoV papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Ghosh_2010 | irrelevant | 0 | 0 | The paper describes the design and biological evaluation of SARS-CoV papain-like protease inhibitors, not the pharmacokinetics of the drug papain. |
| popPK | Gomez_2025 | irrelevant | 0 | 0 | The paper focuses on cocaine chemogenetics and addiction mechanisms in rats, with no mention of papain or its pharmacokinetics. |
| popPK | Goyzueta-Mamani_2021 | irrelevant | 0 | 0 | The paper is an in silico study on Rutin's antiviral activity against SARS-CoV-2 and does not involve papain or pharmacokinetic parameters. |
| popPK | Gutiérrez_2011 | irrelevant | 0 | 0 | The paper is a review of antivenoms where papain is mentioned only as a reagent for protein digestion, not as the subject drug for pharmacokinetic analysis. |
| PGx | Hersi_2023 | not_relevant | 0 | 0 | The paper reports the discovery of a novel inhibitor (SIMR3030) for SARS-CoV-2 PLpro and its general ADME properties, but it does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Hleihil_2025 | irrelevant | 0 | 0 | The paper focuses on neuroprotective peptides for cerebral ischemia in mice and does not involve papain or its pharmacokinetics. |
| popPK | Hodyna_2025 | irrelevant | 0 | 0 | The study focuses on SARS-CoV-2 protease inhibitors and uses papain only as a comparator enzyme in in-vitro screening, not as a subject drug for pharmacokinetic analysis. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | Papain is used only as a reagent to digest IgG into Fab fragments; the study reports pharmacokinetics of the labeled antibodies, not papain. |
| popPK | Huang_2009 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of quercetin on guinea-pig colon smooth muscle, using papain only as a reagent for cell isolation, and contains no pharmacokinetic data for papain. |
| PGx | Hyafil_1979 | not_relevant | 0 | 0 | The paper investigates the structural biology of HLA antigens and uses papain as a reagent for solubilization, not as a drug subject to pharmacogenomic analysis. |
| popPK | Ibraheem_2023 | irrelevant | 0 | 0 | The paper studies pemetrexed-antibody conjugates and does not involve papain or its pharmacokinetics. |
| popPK | Ibrahim_2026 | irrelevant | 0 | 0 | The paper describes a computational algorithm for fragment-based drug design and does not contain any pharmacokinetic data for papain. |
| popPK | Iuga_2026 | irrelevant | 0 | 0 | The paper focuses on the inhibition of the SARS-CoV-2 papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| PGx | Jadhav_2025 | not_relevant | 0 | 0 | The paper describes the design and preclinical evaluation of a new drug candidate (Jun13296) targeting SARS-CoV-2 PLpro, but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Jian_2025 | irrelevant | 0 | 0 | The paper focuses on SARS-CoV-2 monoclonal antibodies and viral evolution, with no mention of papain or its pharmacokinetics. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper studies a Cryptosporidium parvum protease (CpDPP1) that is structurally similar to papain, but it does not report pharmacokinetic parameters for the drug papain. |
| popPK | Jin_2019 | irrelevant | 0 | 0 | The paper is a food science study on antioxidant peptides from sea cucumber collagen, where papain is used only as a hydrolyzing enzyme, not as a drug subject for pharmacokinetic analysis. |
| popPK | Kamarudheen_2021 | irrelevant | 0 | 0 | no_text gate: only 119 chars of text extracted (&lt; 400) |
| popPK | Kandeel_2021 | irrelevant | 0 | 0 | The paper focuses on in silico docking of drugs against the SARS-CoV-2 papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Kano-Kameyama_1983 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on glucose transporters where papain is used as a reagent for protein purification, not as the subject drug for pharmacokinetic analysis. |
| popPK | Khalili_2012 | irrelevant | 0 | 0 | The paper studies the PEGylation and binding affinity of antibody fragments (Fabs), using papain only as a proteolytic enzyme for digestion, not as the subject drug for pharmacokinetic analysis. |
| PGx | Khalili_2012 | not_relevant | 0 | 0 | The paper reports on the chemical modification (PEGylation) of antibody fragments and their binding affinity, not on pharmacogenomic effects on the PK/PD of papain. |
| PGx | Khan_2009 | not_relevant | 0 | 0 | The paper investigates the protective effects of curcumin and quercetin on goat lung cystatin against nitric oxide damage, using papain only as a substrate to measure enzyme activity, and does not report any pharmacogenomic effects on the PK or PD of papain. |
| popPK | Khatua_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro activity of SARS-CoV-2 main protease inhibitors, not the pharmacokinetics of the drug papain. |
| popPK | Khera_2024 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of an antibody-drug conjugate (DYP688) and its payload FR900359, not the drug papain. |
| popPK | Kim_2013 | irrelevant | 0 | 0 | The paper studies antiviral inhibitors of feline coronavirus proteases (including papain-like protease) in vitro, not the pharmacokinetics of the drug papain. |
| popPK | Koike_1990 | irrelevant | 0 | 0 | The study is a pharmacological investigation of muscarinic receptors in guinea pig smooth muscle cells, where papain is used only as a tissue preparation enzyme, not as the subject drug for pharmacokinetic analysis. |
| popPK | Komoda_1981 | irrelevant | 0 | 0 | The paper studies the inhibition of alkaline phosphatase by bismuth, using papain only as a reagent for enzyme digestion, not as the subject drug for pharmacokinetic analysis. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is a computational study on phytochemical inhibitors of furin for COVID-19 and does not involve papain or pharmacokinetic parameters. |
| popPK | Kuo_2021 | irrelevant | 0 | 0 | The paper characterizes the enzymatic kinetics of SARS-CoV-2 proteases (3CLpro and PLpro) and screens for inhibitors, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the drug papain. |
| popPK | Lakhera_2022 | irrelevant | 0 | 0 | The paper is an in-silico study of feverfew constituents against SARS-CoV-2, where papain-like protease is a viral target, not the drug papain. |
| popPK | Liang_2019 | irrelevant | 0 | 0 | The paper is an in-vitro food science study on Moringa oleifera seed peptides where papain is used merely as a hydrolysis enzyme, not as the subject drug for pharmacokinetic analysis. |
| popPK | Lin_2018 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study where papain is used as a reagent for cell dissociation, not as the subject drug for pharmacokinetic analysis. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sinomenine (SN) and its conjugate, using papain only as an agent to induce osteoarthritis in rabbits, not as the subject drug. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| PGx | Liu_2024_2 | not_relevant | 0 | 0 | The paper investigates the physical properties of protein fibrils (bromelain vs papain) for food formulation and obesity control, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of papain. |
| popPK | Lu_2024 | irrelevant | 0 | 0 | The paper studies a synthetic inhibitor of the SARS-CoV-2 papain-like protease (PLpro), not the pharmacokinetics of the enzyme papain itself. |
| popPK | López-Abán_2025 | irrelevant | 0 | 0 | The paper is a review of natural products for treating strongyloidiasis and does not contain pharmacokinetic data for papain. |
| popPK | Maier_2025 | irrelevant | 0 | 0 | The paper focuses on machine learning models for monoclonal antibody purification and does not involve the drug papain or its pharmacokinetics. |
| PGx | Maiti_2024 | not_relevant | 0 | 0 | The paper reports in silico screening of phytochemicals against SARS-CoV-2 proteins and does not involve human pharmacogenomics or PK/PD parameters of papain. |
| popPK | Makhafola_2026 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 Papain-like Protease (PLpro) enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Marquis_2001 | irrelevant | 0 | 0 | The paper focuses on the structural chemistry and inhibition of cathepsin K, a member of the papain superfamily, rather than the pharmacokinetics of the drug papain itself. |
| popPK | Martin_1980 | irrelevant | 0 | 0 | The study is a pathological investigation of emphysema in rats using papain as an injury agent, not a pharmacokinetic study of papain's disposition. |
| popPK | Martinez_2005 | irrelevant | 0 | 0 | The paper describes a strawberry phytocystatin that inhibits papain in vitro; it is not a pharmacokinetic study of papain. |
| popPK | McEvoy_2026 | irrelevant | 0 | 0 | The paper describes the generation of pediatric tumor models and cell lines and contains no pharmacokinetic data for papain. |
| popPK | Mellott_2020 | irrelevant | 0 | 0 | The paper studies the antiviral mechanism of K777 against SARS-CoV-2 and mentions papain-like protease only as a negative control for enzyme inhibition, containing no pharmacokinetic data for the drug papain. |
| popPK | Mellott_2021 | irrelevant | 0 | 0 | The paper studies the antiviral mechanism of K777 against SARS-CoV-2 and mentions papain-like protease only as a viral enzyme that is not inhibited, not as a drug subject to pharmacokinetic analysis. |
| popPK | Mohapatra_2022 | irrelevant | 0 | 0 | The paper is an in silico study of anti-Covid-19 compounds targeting Papain-like protein (PLpro), not a pharmacokinetic study of the drug papain. |
| popPK | Morgan_1984 | irrelevant | 0 | 0 | The paper is a structural biology study of rabbit hemopexin where papain is used only as a proteolytic enzyme for digestion, not as the subject drug for pharmacokinetic analysis. |
| PGx | Nan_2026 | not_relevant | 0 | 0 | The paper describes the antiviral activity and PK of a SARS-CoV-2 protease inhibitor, not the pharmacogenomics of the enzyme papain. |
| PGx | Negru_2025 | not_relevant | 0 | 0 | The paper reports in silico molecular docking of compounds against SARS-CoV-2 proteases and does not investigate pharmacogenomic effects on the PK or PD of the drug papain. |
| PGx | Nelson_2001 | not_relevant | 0 | 0 | The paper discusses the mechanism of a tumor-derived factor in oncogenic osteomalacia and mentions papain only as a protease used to characterize the factor's stability, not as a drug subject to pharmacogenomic analysis. |
| popPK | Oláh_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of GABA release and NMDAR subunits in mice and does not involve the drug papain or its pharmacokinetics. |
| popPK | Omage_2023 | irrelevant | 0 | 0 | The paper investigates the inhibition of SARS-CoV-2 proteases (including papain-like protease) by diphenyl diselenide using in silico and in vitro methods, and does not report pharmacokinetic parameters for the drug papain. |
| popPK | Pandey_2025 | irrelevant | 0 | 0 | The paper investigates 9-aminominocycline as an inhibitor of the SARS-CoV-2 papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Persliden_1980 | irrelevant | 0 | 0 | Papain is used as a reagent for digesting cartilage to measure proteoglycans, not as the subject drug for pharmacokinetic analysis. |
| popPK | Popovic_2013 | irrelevant | 0 | 0 | no_text gate: only 158 chars of text extracted (&lt; 400) |
| popPK | Preitner_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of ACI-16664 in a tauopathy mouse model and does not involve papain or its pharmacokinetics. |
| popPK | Qin_2024 | irrelevant | 0 | 0 | The paper studies synthetic inhibitors of the SARS-CoV-2 papain-like protease (PLpro), not the pharmacokinetics of the enzyme papain itself. |
| popPK | Qiu_2019 | irrelevant | 0 | 0 | The paper is a food science study on antioxidant peptides from fish gelatin, where papain is used only as a hydrolyzing enzyme, not as a subject drug for pharmacokinetic analysis. |
| popPK | Quah_2019 | irrelevant | 0 | 0 | The paper uses papain as a proteolytic enzyme for peptide purification and does not report any pharmacokinetic parameters for papain itself. |
| popPK | Rabie_2021 | irrelevant | 0 | 0 | The paper discusses computational docking and in vitro antiviral activity of oxadiazole compounds against SARS-CoV-2, with no mention of papain or pharmacokinetic parameters. |
| popPK | Ramos_2025 | irrelevant | 0 | 0 | The paper focuses on in silico screening and in vitro assays for SARS-CoV-2 inhibitors and does not report pharmacokinetic parameters for papain. |
| popPK | Rashid_1995 | irrelevant | 0 | 0 | Papain is used as a proteolytic enzyme for digesting haemoglobins, not as the subject drug for pharmacokinetic analysis. |
| popPK | Rathore_2022 | irrelevant | 0 | 0 | Papain is used as a reagent for protein digestion, not as the subject drug for pharmacokinetic analysis. |
| popPK | Rathore_2024 | irrelevant | 0 | 0 | Papain is used only as a reagent for antibody digestion, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ratia_2008 | irrelevant | 0 | 0 | The paper describes the inhibition of the SARS-CoV papain-like protease enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Razzaq_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paclitaxel, using papain only as a functional component of the delivery vehicle (micelle) to enhance permeation, not as the subject drug for PK parameter estimation. |
| popPK | Rivier_2003 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on somatostatin analogues where papain is only mentioned as a reagent for chiral resolution, not as the subject drug for pharmacokinetic analysis. |
| popPK | Roche_1988 | irrelevant | 0 | 0 | The study uses papain as a proteolytic enzyme to digest alpha 2-macroglobulin, not as the subject drug for pharmacokinetic analysis. |
| popPK | Samrat_2024 | irrelevant | 0 | 0 | The paper describes an in-vitro screening assay for SARS-CoV-2 papain-like protease inhibitors, not the pharmacokinetics of the drug papain. |
| popPK | Sanders_2022 | irrelevant | 0 | 0 | The paper describes the inhibition of the SARS-CoV-2 papain-like protease (PLpro) enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Sanders_2023 | irrelevant | 0 | 0 | The paper studies the SARS-CoV-2 papain-like protease (PLpro) as a drug target, not the pharmacokinetics of the enzyme papain as a drug. |
| popPK | Saranya_2023 | irrelevant | 0 | 0 | The paper is an in-silico docking study targeting the SARS-CoV-2 papain-like protease (PLpro) enzyme, not a pharmacokinetic study of the drug papain. |
| popPK | Sawyer_1990 | irrelevant | 0 | 0 | The paper studies Candida albicans adherence in mouse livers and uses papain only as a pretreatment enzyme, not as a subject drug for pharmacokinetic analysis. |
| popPK | Selis_2016 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of PEGylated Trastuzumab Fab fragments, not papain. |
| PGx | Sharma_2022 | not_relevant | 0 | 0 | The paper focuses on computational screening of plant compounds against SARS-CoV-2 proteins and does not report pharmacogenomic effects on the PK/PD of papain. |
| popPK | Sheng_2023 | irrelevant | 0 | 0 | The study uses papain as a proteolytic enzyme to hydrolyze fish proteins for peptide production, not as a drug subject to pharmacokinetic analysis. |
| popPK | Shi_2002 | irrelevant | 0 | 0 | The paper is a case report on mushroom poisoning treatment where papain is mentioned only as a toxin component, not as a drug subject to pharmacokinetic analysis. |
| popPK | Shi_2015 | irrelevant | 0 | 0 | Papain is used only as a reagent for enzymatic digestion to generate the antibody Fab fragment, not as the subject drug for pharmacokinetic analysis. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro inhibition of falcipain-2 (a papain-family protease) by quinoline-triazole compounds, not the pharmacokinetics of the drug papain. |
| PGx | Singh_2021 | not_relevant | 0 | 0 | The paper discusses amentoflavone as a potential antiviral and its interaction with CYP enzymes, but does not report pharmacogenomic effects on the PK/PD of papain. |
| PGx | Singh_2025 | not_relevant | 0 | 0 | The paper discusses the inhibition of the viral enzyme papain-like protease (PLpro) by a small molecule, not the pharmacogenomics of the drug papain. |
| popPK | Singh_2025_2 | irrelevant | 0 | 0 | The paper is an in-silico study on phytoconstituents of spices targeting SARS-CoV-2 proteins, where papain-like protease is a viral target, not the drug papain. |
| popPK | Sleisenger_1977 | irrelevant | 0 | 0 | The study investigates amino acid absorption in guinea pigs where papain is used only as a reagent to create a casein hydrolysate, not as the subject drug for PK analysis. |
| popPK | Snoussi_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of emetine and its molecular docking with SARS-CoV-2 proteins (including papain-like protease), not the pharmacokinetics of the drug papain. |
| popPK | Song_2008 | irrelevant | 0 | 0 | The study investigates the antioxidant activity of protein hydrolysates produced by papain, not the pharmacokinetics of papain itself. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper studies chemogenetic inhibition in songbirds and does not involve the drug papain or any pharmacokinetic parameters. |
| popPK | Song_2026_2 | irrelevant | 0 | 0 | The paper describes an immunological study on a vaccine and antibody against Neisseria gonorrhoeae, with no mention of papain or its pharmacokinetics. |
| popPK | Stalcup_1981 | irrelevant | 0 | 0 | Papain is used as an agent to induce emphysema in dogs, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sueldo_2017 | irrelevant | 0 | 0 | The paper is a review of plant cell death mechanisms and does not contain pharmacokinetic data for papain. |
| popPK | Suman_2019 | irrelevant | 0 | 0 | The study focuses on the development of radiolabeled rituximab fragments, using papain only as a reagent for protein digestion, and does not report pharmacokinetic parameters for papain itself. |
| popPK | Suman_2019_2 | irrelevant | 0 | 0 | Papain is used as a reagent to digest Rituximab, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sun_2012 | irrelevant | 0 | 0 | The study focuses on the antioxidant activity of chicken breast protein hydrolysates produced by papain, not the pharmacokinetics of papain itself. |
| popPK | Sureja_2022 | irrelevant | 0 | 0 | The paper is an in-silico study on lignan derivatives for SARS-CoV-2 and does not involve papain or pharmacokinetic parameters. |
| popPK | Swaim_2021 | irrelevant | 0 | 0 | The paper studies 6-Thioguanine as an inhibitor of SARS-CoV-2 PLpro, not the pharmacokinetics of the drug papain. |
| popPK | Szymanski_1999 | irrelevant | 0 | 0 | no_text gate: only 68 chars of text extracted (&lt; 400) |
| PGx | Tan_2022 | not_relevant | 0 | 0 | The paper discusses the SARS-CoV-2 Papain-like Protease (PLpro) as a drug target, not the pharmacogenomics of the enzyme papain. |
| popPK | Tan_2023 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 papain-like protease (PLpro) enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Tan_2024 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 papain-like protease (PLpro), not the pharmacokinetics of the drug papain. |
| popPK | Tan_2024_2 | irrelevant | 0 | 0 | no_text gate: only 77 chars of text extracted (&lt; 400) |
| PGx | Tan_2024_2 | not_relevant | 0 | 0 | The paper describes the structural design of inhibitors for the viral enzyme SARS-CoV-2 Papain-like Protease, not the pharmacogenomics of the drug papain. |
| PGx | Tanabe_2012 | not_relevant | 0 | 0 | The paper analyzes genetic polymorphism in a malaria vaccine candidate gene (SERA5) and does not report pharmacogenomic effects on the PK or PD of the drug papain. |
| popPK | Tanigawa_2026 | irrelevant | 0 | 0 | The paper is a computational study on coronavirus G-quadruplex structures and contains no pharmacokinetic data for papain. |
| popPK | Theakston_1997 | irrelevant | 0 | 0 | The paper discusses the use of papain as an enzymatic reagent for producing antivenoms, not the pharmacokinetics of papain as a drug. |
| popPK | Thomsen_2001 | irrelevant | 0 | 0 | The study is a behavioral pharmacology model for pruritus in rats where papain is used as a comparator irritant, not a pharmacokinetic study of papain. |
| popPK | Thurakkal_2021 | irrelevant | 0 | 0 | The paper is an in-silico study on organosulfur compounds for SARS-CoV-2 and does not involve papain or its pharmacokinetics. |
| popPK | Tian_2022 | irrelevant | 0 | 0 | The study investigates the enzymatic hydrolysis of wheat germ albumin using papain as a reagent, not the pharmacokinetics of papain itself. |
| popPK | Tucci_2023 | irrelevant | 0 | 0 | The paper studies antiviral compounds against SARS-CoV-2 and mentions papain-like protease (PLpro) only as a target for molecular docking, not as the subject drug for pharmacokinetic analysis. |
| popPK | Valentine_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phencyclidine (PCP), not papain; papain is only mentioned as the enzyme used to digest immunoglobulins to create Fab fragments. |
| popPK | Vasović_2026 | irrelevant | 0 | 0 | The paper is a review on oral peptide delivery technologies and does not report pharmacokinetic parameters for papain. |
| popPK | Veerasamy_2022 | irrelevant | 0 | 0 | The study is an in silico molecular docking analysis of andrographolide derivatives against SARS-CoV-2 enzymes, where papain-like protease is a target protein, not the subject drug for pharmacokinetic parameter extraction. |
| popPK | Vischer_1987 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| popPK | Väänänen_2008 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (cathepsin B and papain) by nitroxyl, not a pharmacokinetic study of papain as a drug. |
| popPK | Wahyuningsih_2026 | irrelevant | 0 | 0 | The paper is a review on nanocarrier delivery systems for diabetic wound healing and does not report pharmacokinetic parameters for papain. |
| popPK | Wang_2012 | irrelevant | 0 | 0 | The paper is a food science study on antioxidant peptides where papain is used as a hydrolytic enzyme, not as a subject drug for pharmacokinetic analysis. |
| popPK | Wang_2013 | irrelevant | 0 | 0 | The paper is a food science study on antioxidant peptides where papain is used only as a hydrolyzing enzyme, not as the subject drug for pharmacokinetic analysis. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study uses papain as an enzyme to induce disc degeneration in an ex vivo model, not as a drug subject to pharmacokinetic analysis. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a review of structural biology and drug discovery for SARS-CoV-2 and does not contain pharmacokinetic data for papain. |
| popPK | Wang_2022_2 | irrelevant | 0 | 0 | The paper studies bismuth and NAC as anti-coronavirus agents, and papain is only mentioned as a viral enzyme (papain-like protease) targeted by the drugs, not as the subject drug for PK analysis. |
| PGx | Wang_2022_2 | not_relevant | 0 | 0 | The paper discusses bismuth and NAC as a therapy and mentions papain-like protease as a viral target, but does not report pharmacogenomic effects on the PK/PD of the drug papain. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper describes the design of inhibitors for the SARS-CoV-2 Papain-like Protease (PLpro) enzyme, not the pharmacokinetics of the drug papain. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The paper investigates molecular docking and dynamics of SARS-CoV-2 protease inhibitors (Nirmatrelvir, etc.) and contains no data regarding papain pharmacokinetics. |
| popPK | Wang_2024_3 | irrelevant | 0 | 0 | The paper investigates SARS-CoV-2 protease inhibitors and does not report pharmacokinetic parameters for the drug papain. |
| popPK | Wang_2024_4 | irrelevant | 0 | 0 | The paper describes a method for analyzing antibody-drug conjugates where papain is used as a reagent for deconjugation, not as the subject drug for pharmacokinetic study. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The paper studies inhibitors of the SARS-CoV-2 Papain-like Protease (PLPro), not the pharmacokinetics of the drug papain. |
| popPK | Wu_2015 | irrelevant | 0 | 0 | The paper describes the use of papain as an enzyme in an in-vitro extraction process for phenolics, not a pharmacokinetic study of papain as a drug. |
| popPK | Yang_2019 | irrelevant | 0 | 0 | The paper is an in-vitro food science study on antioxidant peptides from fish protein hydrolysates, where papain is used as a hydrolyzing enzyme, not as the subject drug for pharmacokinetic analysis. |
| popPK | Yi_2022 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of schaftoside, not papain, and "papain-like protease" is a viral enzyme target, not the drug papain. |
| PGx | Yin_2023 | not_relevant | 0 | 0 | The paper describes a bioanalytical method for an antibody drug conjugate where papain is used as a reagent for sample preparation, not as the drug of interest, and reports no pharmacogenomic effects. |
| PGx | Yusuf_2022 | not_relevant | 0 | 0 | The paper reports in silico docking and ADMET predictions for plant compounds against SARS-CoV-2 targets, not pharmacogenomic effects on the PK/PD of the drug papain. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a food science study on antioxidant peptides from Antarctic krill, where papain is used only as a hydrolyzing enzyme, not as the subject drug for pharmacokinetic analysis. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The paper focuses on SARS-CoV-2 papain-like protease (PLpro) inhibitors, not the pharmacokinetics of the drug papain. |
| popPK | Zhou_2012 | irrelevant | 0 | 0 | The study uses papain as a reagent for enzymatic hydrolysis in an in vitro food science context, not as a subject drug for pharmacokinetic analysis. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | The paper studies the SARS-CoV-2 papain-like protease (PLpro) enzyme in the context of viral immunity and metabolism, not the pharmacokinetics of the drug papain. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The paper discusses the SARS-CoV-2 papain-like protease (PLpro) as a viral enzyme, not the drug papain, and contains no pharmacokinetic data. |
| popPK | Zrieq_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of anisomycin and oleandomycin, not papain, and papain-like protease is only a target protein. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper studies benzocarbazoledinones as SARS-CoV-2 inhibitors, where papain-like protease is only a target enzyme, not the subject drug for PK analysis. |
| PGx | van_1992 | not_relevant | 0 | 0 | The paper investigates proteoglycan synthesis in murine joints using papain as an inducer of disease, not the pharmacokinetics or pharmacodynamics of papain itself, and contains no pharmacogenomic data. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpapain%5D&amp;body=Drug%3A%20papain%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_papain%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
