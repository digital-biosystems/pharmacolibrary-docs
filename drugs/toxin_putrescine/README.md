<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Putrescine&quot;}]"></div>

# Putrescine

- **generic name:** Putrescine
- **T3DB:** [T3D4169](http://www.t3db.ca/toxins/T3D4169) · **DrugBank:** [DB01917](https://go.drugbank.com/drugs/DB01917) · **PubChem:** [CID 1045](https://pubchem.ncbi.nlm.nih.gov/compound/1045)
- **groups:** investigational

## About

Putrescine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** Naturally produced by the body (endogenous).
- **Mechanism of toxicity:** Uremic toxins such as putrescine are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Carcinogenicity:** Not listed by IARC.
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4169">T3DB T3D4169</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 110-60-1 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:17148">ChEBI 17148</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Suh_2007_KCNQ_current](drugs/toxin_putrescine/pd_Suh_2007_KCNQ_current.md) | KCNQ current biomarker turnover ← putrescine | — | Suh BC et al., Electrostatic interaction of internal M…, The Journal of general phys… (2007) | [10.1085/jgp.200709821](https://doi.org/10.1085/jgp.200709821) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=putrescine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRB1 (unknown), ADRB2 (unknown), AMD1 (inhibitor), ODC1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 18:19 | 39:51 | 0/0/0 | 1/0/0 | 0/0/0 | 684,925/29,498 | einfracz / qwen3.8-27b | 39 | 5/34 | 39/0 | 0 |

## Coverage

- **PubMed hits:** 188 matched, 168 returned
- **screened:** 28  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dunbar_1988.pdf` | Dunbar JR et al., Prolonged, intravenous paraquat infusio…, Toxicology and applied phar… (1988) | popPK | 9 | [10.1016/0041-008x(88)90262-1](https://doi.org/10.1016/0041-008x(88)90262-1) | [3388418](https://pubmed.ncbi.nlm.nih.gov/3388418) | The paper reports qualitative kinetic behavior (steady-state blood levels and tissue-to-blood ratios) for putrescine in rats, but specific numeric parameter values are not present in the evidence provided. |
| `Patel_1985.pdf` | Patel EK et al., Rat gastrointestinal transglutaminase:…, Cell biochemistry and funct… (1985) | popPK | 8 | [10.1002/cbf.290030307](https://doi.org/10.1002/cbf.290030307) | [2872978](https://pubmed.ncbi.nlm.nih.gov/2872978) | Reports the Michaelis constant (Km) for putrescine as a substrate for transglutaminase in rats. |
| `Wills_1980.pdf` | Wills MR et al., Clearance of [14C] polyamines from plas…, Research communications in… (1980) | popPK | 8 |  | [7367756](https://pubmed.ncbi.nlm.nih.gov/7367756) | Reports rapid clearance of putrescine from rat plasma and erythrocytes with specific percentage decrease values at 10 minutes, but lacks explicit rate constants or half-lives. |
| `Lasater_2002.pdf` | Lasater EM et al., Regulation of voltage-sensitive Ca2+ ch…, Advances in experimental me… (2002) | pd | 4 | [10.1007/978-1-4615-0121-3_16](https://doi.org/10.1007/978-1-4615-0121-3_16) | [12596927](https://www.ncbi.nlm.nih.gov/pubmed/12596927) | metadata signals extractable PD data (EC50) |
| `Reguera_1994.pdf` | Reguera R et al., Putrescine uptake inhibition by aromati…, Biochemical pharmacology (1994) | pd | 4 | [10.1016/0006-2952(94)90316-6](https://doi.org/10.1016/0006-2952(94)90316-6) | [8204103](https://www.ncbi.nlm.nih.gov/pubmed/8204103) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-08 18:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akanuma_2017 | irrelevant | 0 | 0 | The paper reports quantitative toxicokinetic parameters exclusively for spermine, while putrescine is mentioned only as a precursor or an inhibitor of spermine transport, not as the subject substance. |
| PGx | Alet_2011 | not_relevant | 0 | 0 | The paper investigates physiological responses to salt stress in plants, not pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Alhonen-Hongisto_1985 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Alhonen-Hongisto_1987 | irrelevant | 0 | 0 | The paper reports static intracellular concentrations and enzyme activities in cell lines regarding resistance mechanisms, but provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| popPK | Alhonen-Hongisto_1987_2 | irrelevant | 0 | 0 | The paper is a cellular biology study on gene expression in mouse leukaemia cells and does not report any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| PGx | Amini_2021 | not_relevant | 0 | 0 | The paper studies polyamine metabolism in chickpea plants under stress and is not a human pharmacogenomics study. |
| popPK | Andersson_1980 | irrelevant | 2 | 0 | The paper describes the biosynthesis and accumulation of putrescine as a response to hormonal stimulation, but it does not report specific quantitative kinetic parameters such as elimination rate constants, half-lives, or clearance values. |
| popPK | Ando_1994 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Antoniou_2021 | not_relevant | 0 | 0 | The study investigates plant polyamine metabolism and genotype differences in Medicago truncatula response to salt stress, not pharmacogenomics of a drug. |
| popPK | Asioli_2011 | irrelevant | 0 | 0 | The paper studies transglutaminase 2 expression in gingival overgrowth; putrescine is mentioned only as a potential therapeutic agent without any kinetic parameter data. |
| popPK | Balaña-Fouce_2012 | irrelevant | 0 | 0 | The paper is a review of arginase biology in parasites and hosts, focusing on biosynthetic pathways and immune mechanisms rather than reporting quantitative toxicokinetic parameters for putrescine disposition. |
| popPK | Bayoumi_2000 | irrelevant | 0 | 0 | The paper reports qualitative changes in intracellular polyamine pools in response to paraquat exposure in cell cultures, but provides no quantitative toxicokinetic parameters (half-life, clearance, etc.) for putrescine. |
| popPK | Benvenuto_1993 | irrelevant | 0 | 0 | The paper studies amonafide's pharmacokinetics and uses putrescine as a pharmacodynamic biomarker/correlate of response, not reporting kinetic parameters for putrescine itself. |
| PGx | Berková_2022 | not_relevant | 0 | 0 | The paper investigates the response of flax plants to cadmium toxicity, not the pharmacokinetics or pharmacodynamics of putrescine in humans or animals. |
| popPK | Bhalla_2024 | irrelevant | 0 | 0 | The paper investigates the role of ODC1 inhibition in Alzheimer's disease pathology (Aβ clearance) and putrescine is mentioned only as an intermediate metabolite in the urea cycle, not as the subject substance for which toxicokinetic parameters (half-life, clearance, etc.) are reported. |
| PGx | Botini_2021 | not_relevant | 0 | 0 | The paper investigates proteomics in papaya somatic embryos and mentions putrescine as a metabolite, but does not report pharmacogenomic effects on PK or PD parameters for a drug. |
| popPK | Brunharo_2017 | irrelevant | 0 | 0 | The paper studies paraquat resistance in Lolium perenne, and putrescine is used only as a transporter inhibitor/substrate analog to probe paraquat uptake mechanisms, not as the subject of toxicokinetic analysis. |
| popPK | Brzozowski_1998 | irrelevant | 2 | 1 | The study reports ODC enzyme activity and lesion healing kinetics in response to putrescine administration, but does not provide quantitative toxicokinetic parameters (such as half-life, clearance, or volume of distribution) for the disposition of putrescine itself. |
| popPK | Calabrese_2023 | irrelevant | 0 | 0 | The paper is a review of hormetic dose-response effects and does not contain quantitative toxicokinetic parameters for putrescine. |
| popPK | Carbone_1998 | irrelevant | 0 | 0 | The paper is a clinical Phase I trial of piroxicam and DFMO that measures baseline and endpoint polyamine concentrations in a population to assess drug effects, but it does not report any quantitative pharmacokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| popPK | Carmichael_1990 | irrelevant | 0 | 0 | The paper studies the toxicokinetics/toxicity of the drug 8-methyl-8-acetylenic-putrescine (MAP), not putrescine itself, and reports clinical renal function markers rather than kinetic parameters for putrescine. |
| popPK | Carrier_1990 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Ceballos_1990 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Cetin_2021 | not_relevant | 0 | 0 | The paper describes a biosensing platform for cell growth and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of putrescine. |
| popPK | Chang_2017 | irrelevant | 0 | 0 | The paper reports changes in serum putrescine levels in hepatitis C patients but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants). |
| PGx | Chang_2017 | not_relevant | 0 | 0 | The paper studies metabolic changes in hepatitis C patients, where 'genotype' refers to HCV viral genotype, not human pharmacogenomics, and putrescine is a metabolite, not a drug. |
| PGx | Chen_1991 | not_relevant | 0 | 0 | The paper investigates the effect of an ODC gene amplification on neuroblastoma differentiation and polyamine levels, not a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of putrescine as a drug. |
| PGx | Colonna_2023 | not_relevant | 1 | 2 | The paper reports a change in the endogenous metabolic level of putrescine due to a genetic variant, not the pharmacokinetic or pharmacodynamic effect of a gene variant on putrescine as a therapeutic agent. |
| popPK | Cui_2025 | irrelevant | 0 | 0 | The paper describes putrescine as a bacterial constituent depleted by acetoacetate, not as a subject of toxicokinetic measurement. |
| popPK | Das_2016 | irrelevant | 0 | 0 | The paper focuses on enzyme inhibition (Ki/IC50) of Leishmania ODC and intracellular putrescine depletion, not on the toxicokinetic disposition parameters (e.g., half-life, clearance, bioaccumulation) of putrescine as a subject substance. |
| popPK | Dasgupta_2026 | irrelevant | 0 | 0 | The paper is a computational study on a bacterial transporter mechanism and does not report any toxicokinetic parameters for putrescine in humans or animals. |
| popPK | Delis_2006 | irrelevant | 0 | 0 | The paper focuses on plant development and gene expression in soybean, not toxicokinetic parameters for putrescine in humans or animals. |
| PGx | Doneva_2021 | not_relevant | 0 | 10 | The paper investigates physiological responses in wheat cultivars (plants), not human pharmacogenomics or pharmacokinetics/pharmacodynamics of putrescine as a drug. |
| popPK | Dong_2016 | irrelevant | 0 | 0 | The paper studies paraquat resistance and polyamine transporters in Arabidopsis plants, focusing on paraquat toxicity and transporter function rather than quantitative toxicokinetic parameters (half-life, clearance, etc.) for putrescine. |
| popPK | Dunbar_1988 | relevant | 9 | 1 | The paper reports qualitative kinetic behavior (steady-state blood levels and tissue-to-blood ratios) for putrescine in rats, but specific numeric parameter values are not present in the evidence provided. |
| PGx | Eren_2023 | not_relevant | 0 | 0 | The paper studies the effect of exogenous putrescine on plant tissue culture and DNA methylation using machine learning, not the pharmacogenomic effect of human gene variants on putrescine PK/PD parameters. |
| popPK | Ezov_1997 | irrelevant | 0 | 0 | Putrescine is used as an analytical reagent (14C-putrescine) to demonstrate accessibility of Gln-3, not as the subject of toxicokinetic study; the kinetic data reported are for the FBD polypeptides. |
| PGx | Favre_1998 | not_relevant | 0 | 0 | The paper reports a physiological effect of putrescine on CYP3A4 levels, not a pharmacogenomic effect of a gene variant on the PK/PD of putrescine. |
| popPK | Feige_1986 | irrelevant | 1 | 1 | The paper is an in vitro cellular mechanism study reporting relative changes in polyamine uptake and ODC activity in bovine adrenocortical cells, lacking the quantitative toxicokinetic parameters (e.g., half-life, clearance) required for screening. |
| popPK | Fernandes_2018 | irrelevant | 0 | 0 | The paper reports putrescine concentrations in a cellular dose-response study of manganese neurotoxicity, providing no kinetic parameters such as half-life, clearance, or partition coefficients. |
| PGx | Ferreira_2018 | not_relevant | 0 | 0 | The paper is about plant metabolomics in sugarcane (using putrescine as a metabolic marker) and does not report any pharmacogenomic effects on the PK/PD of putrescine. |
| popPK | Feurle_1990 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Fialkovskaia_2009 | irrelevant | 0 | 0 | The paper studies the kinetics of enzyme activity (ODC) and organ mass changes following radiation, not the toxicokinetic parameters (half-life, clearance, distribution) of the substance putrescine itself. |
| popPK | Fonzi_1989 | irrelevant | 0 | 0 | The paper studies the regulation of ornithine decarboxylase (the enzyme producing putrescine) in yeast, reporting the half-life of the enzyme itself, not the toxicokinetic parameters (disposition, clearance, etc.) of putrescine. |
| popPK | Frölich_2007 | irrelevant | 0 | 0 | The paper studies pyrrolizidine alkaloid biosynthesis in plants, using putrescine only as a radioactive tracer precursor, not as a subject substance for toxicokinetic parameter extraction. |
| popPK | Fuller_1987 | irrelevant | 1 | 0 | The paper describes in vitro cellular experiments with a polyamine synthesis inhibitor and qualitative observations of putrescine pool depletion, containing no quantitative toxicokinetic parameters (half-life, rate constants, partition coefficients, etc.) for putrescine. |
| popPK | Gamet_1991 | irrelevant | 0 | 0 | The paper investigates enzyme regulation in cell lines and does not report quantitative toxicokinetic parameters (e.g., half-life, clearance) for putrescine. |
| popPK | Gibson_1984 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Gillis_2017 | irrelevant | 0 | 0 | The study focuses on triclosan toxicity to earthworms, and putrescine is only listed as a metabolite associated with mortality/decomposition, not as the subject substance for which kinetic parameters are measured. |
| popPK | Gimelli_2002 | irrelevant | 1 | 0 | The paper reports qualitative accumulation of putrescine in a specific genetic disorder patient and a mouse model but provides no quantitative kinetic parameters (such as half-life, rate constants, or clearance). |
| popPK | Goracke-Postle_2007 | irrelevant | 0 | 0 | The study investigates the transport mechanism of agmatine in synaptosomes using putrescine as an inhibitor/comparator, rather than reporting kinetic disposition parameters for putrescine itself. |
| popPK | Gosland_1996 | irrelevant | 0 | 0 | The paper describes putrescine uptake as a mechanism for a spermine polymer's effect on multidrug resistance in cells, but does not provide quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for putrescine itself as the subject substance. |
| popPK | Grabie_1993 | irrelevant | 0 | 0 | The paper focuses on paraquat uptake kinetics, and putrescine is only used as a substrate in competition experiments to characterize the paraquat transporter, not as the subject of kinetic profiling. |
| popPK | Gu_2024 | irrelevant | 0 | 0 | The paper uses putrescine as a biomarker of metabolic perturbation in response to paraquat exposure, rather than reporting toxicokinetic parameters for putrescine itself. |
| popPK | Guevara-Balcázar_2003 | irrelevant | 0 | 0 | The paper reports pharmacological dose-response effects (inotropic activity) in isolated rat hearts but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for putrescine. |
| popPK | Gunnia_1991 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of ODC inhibition (DFMO) in MRL-lpr/lpr mice for lupus nephritis and reports histological outcomes and lifespan changes, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for putrescine itself. |
| PGx | Gupta_2012 | not_relevant | 0 | 0 | The paper investigates the plant physiological response of wheat to drought stress and putrescine treatment, which is not a human pharmacogenomic study. |
| popPK | Haarstad_1989 | irrelevant | 0 | 0 | The paper measures putrescine concentration as a marker of pancreatic growth in response to CCK-LP, but does not report toxicokinetic parameters (half-life, clearance, etc.) for putrescine itself. |
| PGx | Helfrich_2021 | not_relevant | 0 | 0 | The paper focuses on the structural biology and catalytic mechanism of bacterial homospermidine synthases acting on putrescine, not on the pharmacogenomics of a drug. |
| popPK | Hernandiz_2022 | irrelevant | 0 | 0 | The paper reports agronomic effects of putrescine application on maize (growth, yield, mineral content) but contains no toxicokinetic parameters (half-life, clearance, etc.). |
| popPK | Hervé_2001 | irrelevant | 0 | 0 | Putrescine is used as a reagent for antibody cationization, not studied as a toxicokinetic subject. |
| popPK | Hunt_1992 | irrelevant | 0 | 0 | The paper focuses on ornithine decarboxylase activity in T cells and uses putrescine only as a substrate or additive to test metabolic bypass, reporting no kinetic parameters for putrescine disposition. |
| popPK | Hölttä_1973 | irrelevant | 2 | 0 | The paper reports qualitative changes in polyamine levels and enzyme activities (e.g., "marked accumulation," "decreased activity") in response to a drug treatment, but provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, or rate constants) for putrescine itself. |
| popPK | Iyer_2002 | irrelevant | 1 | 0 | The paper focuses on the cloning and molecular characterization of the human agmatinase gene and enzyme, providing no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| PGx | Jahan_2021 | not_relevant | 0 | 0 | The paper focuses on agricultural plant biology and stress tolerance in canola, not pharmacogenomics or human pharmacokinetics/pharmacodynamics. |
| popPK | Kanapka_1983 | irrelevant | 0 | 0 | The paper studies the microbiological catabolism of arginine to putrescine by oral bacteria, reporting no pharmacokinetic or toxicokinetic parameters for putrescine disposition in an organism. |
| PGx | Kapfhamer_2020 | not_relevant | 0 | 0 | The study investigates the physiological role of a metabolic enzyme (ODC) and its product (putrescine) in a disease model, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Ke_2018 | irrelevant | 0 | 0 | The paper is an exposure survey and risk assessment modeling study that does not report or extract specific quantitative toxicokinetic parameters (e.g., half-life, rate constants) for putrescine in the provided evidence. |
| popPK | Keinänen_1994 | irrelevant | 0 | 0 | The paper studies synthetic derivatives of 1-aminooxy-3-aminopropane as enzyme inhibitors in cell culture, with putrescine used only as a rescue compound, and reports no kinetic parameters for putrescine. |
| PGx | Khan_2019 | not_relevant | 0 | 0 | The paper focuses on plant physiology and metabolic responses to drought stress in chickpeas, not on the pharmacokinetic or pharmacodynamic effects of putrescine in humans or animals, nor does it discuss any gene variants affecting these parameters. |
| popPK | Kim_2024 | irrelevant | 0 | 0 | The paper studies astrocytic autophagy and Aβ clearance, mentioning putrescine only as a metabolite in a pathway, but provides no quantitative toxicokinetic parameters (half-life, clearance, etc.) for putrescine. |
| popPK | Kirk_1997 | irrelevant | 0 | 0 | The paper reports kinetic parameters for DNA cleavage by the drug C-1027, where putrescine is used only as an experimental reagent to modify the reaction environment, not as the subject substance for toxicokinetic analysis. |
| popPK | Konturek_1998 | irrelevant | 0 | 0 | The paper studies the gastroprotective effects of polyamines (putrescine/spermine) on gastric lesion healing in rats, reporting lesion counts and blood flow rather than toxicokinetic parameters (half-life, clearance, etc.) for putrescine. |
| PGx | Kramer_1995 | not_relevant | 0 | 0 | The paper reports on polyamine metabolism and gene amplification in a cell line, not pharmacogenomic effects on the PK/PD of putrescine as a drug. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper investigates the signaling mechanisms regulating putrescine biosynthesis in atherosclerosis but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for putrescine. |
| popPK | Kvietys_1992 | irrelevant | 0 | 0 | The paper reports on the protective effects of polyamines on mucosal injury but does not provide quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for putrescine. |
| popPK | Käpyaho_1984 | irrelevant | 0 | 0 | The paper reports changes in putrescine concentrations as a result of enzyme inhibition by drugs, but does not provide quantitative toxicokinetic parameters (e.g., half-life, clearance, rate constants) for putrescine itself. |
| popPK | Larenkov_2020 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of 68Ga-labelled folic acid conjugates, not putrescine; putrescine is not mentioned in the provided text. |
| popPK | Lasater_2002 | irrelevant | 0 | 0 | The paper describes the pharmacological effect of putrescine on ion channels in retinal cells, not its toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The paper focuses on the biosynthesis of 5-aminopentanol in E. coli and does not report toxicokinetic parameters for putrescine. |
| PGx | Lennen_2023 | not_relevant | 0 | 0 | The study describes the genetic mechanisms of microbial tolerance to putrescine, not a pharmacogenomic effect on its human PK or PD parameters. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper studies plant salt stress physiology and putrescine metabolism in clover, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review of molecular mechanisms and therapeutic opportunities in neurological disorders, containing no quantitative toxicokinetic parameters (half-lives, rate constants, partition coefficients) for putrescine. |
| popPK | Liu_2004 | irrelevant | 0 | 0 | This is an analytical method paper describing the detection of putrescine in cell extracts, with no toxicokinetic parameters such as half-life, clearance, or distribution reported. |
| popPK | Logsdon_1992 | irrelevant | 0 | 0 | The paper is a review of cellular mechanisms (glucocorticoids and ODC) in cell lines and does not report toxicokinetic parameters (half-life, clearance, partition coefficients) for putrescine. |
| popPK | Lores_2023 | irrelevant | 0 | 0 | The paper uses putrescine as a structural component of a nanocarrier for gene delivery, not as the subject substance for toxicokinetic analysis, and reports no kinetic parameters for putrescine itself. |
| popPK | Löser_1996 | irrelevant | 0 | 0 | The paper investigates the effect of dimethylhydrazine (DMH) on polyamine metabolism, reporting changes in ODC activity and metabolite levels rather than toxicokinetic parameters (half-life, clearance, etc.) for putrescine as the subject substance. |
| popPK | Löser_1997 | irrelevant | 2 | 0 | The paper describes the uptake and metabolism of putrescine but does not report specific quantitative kinetic parameters (e.g., rate constants, half-lives, clearance) in the provided text. |
| PGx | Mahatma_2021 | not_relevant | 0 | 0 | The paper reports metabolic profiling in plants, where putrescine is a polyamine involved in disease resistance, not a drug with pharmacogenomic effects. |
| PGx | Mametja_2025 | not_relevant | 0 | 0 | The paper investigates the metabolic profile of saliva in children with rotavirus infection and does not report on the pharmacokinetics or pharmacodynamics of putrescine as a drug or its modification by gene variants. |
| popPK | Mariggiò_2004 | irrelevant | 0 | 0 | The paper investigates the in vitro effects of polyamines on cell apoptosis and does not report any quantitative toxicokinetic parameters for putrescine. |
| popPK | Matters_2005 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | McConlogue_1983 | not_relevant | 1 | 2 | The paper studies the effect of DFMO resistance on ornithine decarboxylase synthesis, not a pharmacogenomic effect on the PK/PD of putrescine. |
| popPK | Mendonca_2015 | irrelevant | 0 | 0 | The paper describes an analytical enzymatic assay for measuring putrescine levels in vaginal fluid but does not report any pharmacokinetic or toxicokinetic parameters such as clearance, half-life, or distribution volumes. |
| PGx | Michael_2016 | not_relevant | 0 | 0 | This is a review of polyamine biosynthesis pathways and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of putrescine. |
| popPK | Mutsaers_2011 | irrelevant | 0 | 0 | Putrescine is tested as a potential inhibitor of transporters but found to have no effect, and the paper reports no toxicokinetic parameters (clearance, half-life, etc.) for putrescine itself. |
| PGx | Nahar_2016 | not_relevant | 0 | 0 | The paper studies plant physiology and cadmium toxicity in mung beans, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of putrescine as a drug in humans. |
| PGx | Nasizadeh_2005 | not_relevant | 0 | 0 | The paper studies the role of polyamines in cell cycle kinetics using a transgenic cell model, not the pharmacogenomics of putrescine metabolism or action. |
| PGx | Niechcial_2020 | not_relevant | 4 | 1 | The drug of interest is putrescine, but the paper reports pharmacogenomic effects specifically for spermidine, noting only that spermidine is more potent than putrescine without providing quantitative PK/PD data for putrescine itself. |
| popPK | ODwyer_1992 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for the platinum analogue CI-973, not for putrescine. |
| popPK | Oon_1989 | irrelevant | 2 | 0 | The paper describes in vitro metabolism of putrescine to GABA in rat adrenal slices but does not report quantitative toxicokinetic parameters (e.g., rate constants, half-lives, or partition coefficients) for putrescine itself. |
| PGx | Pagès_2007 | not_relevant | 0 | 0 | The paper studies bacterial adaptation to cadmium toxicity and mentions putrescine metabolism as a tolerance mechanism, but does not report pharmacogenomic effects on PK/PD parameters of putrescine as a drug. |
| popPK | Park_2023 | irrelevant | 0 | 0 | The paper describes an in vitro enzyme assay for measuring ODC activity and does not report any toxicokinetic parameters (half-life, clearance, partition coefficients) for putrescine in an organism. |
| popPK | Pavlov_2002 | irrelevant | 0 | 0 | The paper studies the cytotoxicity of oxa-spermine derivatives and only mentions putrescine as a product of enzymatic deamination without providing any kinetic parameters (half-life, clearance, etc.) for putrescine itself. |
| PGx | Peng_2022 | not_relevant | 0 | 0 | The study analyzes gene expression and metabolite levels in plant cell lines (Korean pine), which is not a pharmacogenomic study of a drug's PK or PD parameters. |
| popPK | Pera_1986 | irrelevant | 0 | 0 | The paper studies the effects of ornithine decarboxylase inhibitors on cell growth and polyamine pools (including putrescine) in vitro, but does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for putrescine itself. |
| popPK | Poduslo_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetics for a conjugated protein (putrescine-modified NGF), not the toxicokinetic parameters for putrescine itself as a subject substance. |
| popPK | Poduslo_1999 | irrelevant | 0 | 0 | The paper studies the kinetics of a beta-sheet breaker peptide modified with putrescine, not putrescine itself, and reports no kinetic parameters for putrescine. |
| popPK | Porter_1994 | irrelevant | 1 | 0 | The paper focuses on the cytotoxicity and collateral sensitivity of the polyamine analogue DENSPM, and putrescine is only mentioned as a metabolic pool component without any quantitative toxicokinetic parameters (half-life, clearance, etc.) reported. |
| PGx | Poulin_1989 | not_relevant | 0 | 0 | The paper studies the effects of a chemical inhibitor (AOAP) on cell growth and polyamine metabolism, not the pharmacokinetics or pharmacodynamics of putrescine itself modulated by a genetic variant. |
| PGx | Pál_2019 | not_relevant | 0 | 0 | The paper discusses putrescine as a plant polyamine/growth regulator in wheat, not as a drug, and does not report human pharmacogenomic PK/PD effects. |
| PGx | Pál_2025 | not_relevant | 0 | 0 | The paper concerns polyamine metabolism in wheat plants (plants are not human subjects for pharmacogenomics), not the PK/PD of a drug in humans based on genetic variants. |
| PGx | Rahman_2023 | not_relevant | 0 | 0 | The paper investigates the influence of a phyA mutation on polyamine metabolism (including putrescine content) in Arabidopsis, which is a plant biological study, not a pharmacogenomic study of a drug's PK/PD parameters in humans. |
| PGx | Raj_2013 | not_relevant | 2 | 5 | The study investigates the interaction between dietary polyamines and treatment efficacy (adenoma recurrence) and genotypes ODC1, but does not report gene-based changes in the PK or PD parameters (concentration/response) of putrescine. |
| popPK | Ranxhi_2026 | irrelevant | 0 | 0 | The paper is a narrative review of polyamine biology in neurodegeneration and contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| PGx | Rastogi_1991 | not_relevant | 0 | 0 | Putrescine is a natural polyamine involved in plant physiology, not a drug, and the paper describes natural metabolic differences in tomatoes, not pharmacogenomic effects on drug PK/PD. |
| popPK | Reguera_1994 | irrelevant | 0 | 0 | The study measures putrescine uptake in Leishmania (an in vitro protozoan model) and reports inhibition constants (Ki) for test compounds, not the toxicokinetic parameters of putrescine itself in humans or mammals. |
| popPK | Reguera_1995 | irrelevant | 1 | 0 | The paper studies putrescine only as a rescue agent for ODC inhibition, reporting kinetic parameters for the inhibitors (DFMO, MFMO) rather than putrescine itself. |
| popPK | Reinholz_1999 | irrelevant | 0 | 0 | The study examines the pharmacokinetics of putrescine-modified catalase (a protein), not putrescine itself. |
| PGx | Rohloff_2012 | not_relevant | 0 | 0 | The paper studies metabolic cold acclimation in strawberries, not the pharmacokinetics or pharmacodynamics of putrescine as a drug in humans. |
| popPK | Rollins-Smith_2019 | irrelevant | 0 | 0 | The paper focuses on the immunomodulatory effects of fungal metabolites and does not report any quantitative toxicokinetic parameters (half-life, clearance, etc.) for putrescine. |
| popPK | Rudnicki_2024 | irrelevant | 0 | 0 | The paper focuses on the electrochemical characterization of phenylethylamine and uses putrescine only as a co-exposed biogenic amine to check for signal interference, providing no toxicokinetic parameters for putrescine. |
| PGx | Saunders_1979 | not_relevant | 0 | 0 | The paper discusses plant genetics and nicotine biosynthesis, not the pharmacogenomics of putrescine as a human drug. |
| PGx | Saxer_2014 | not_relevant | 0 | 0 | The paper is about microbial evolution and putrescine production in bacteria, not pharmacogenomics or drug PK/PD. |
| popPK | Scheinman_1977 | irrelevant | 2 | 0 | The paper reports in vitro changes in putrescine concentration in rat thyroids due to enzyme induction, but does not provide quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for the disposition of putrescine. |
| popPK | Schophuizen_2013 | irrelevant | 1 | 0 | The paper measures the inhibitory potency (IC50/Ki) of putrescine on the transporter OCT2 in human cells, which is a mechanism of toxicity/interaction parameter rather than a toxicokinetic disposition parameter (half-life, clearance, volume of distribution, etc.) for putrescine itself. |
| popPK | Schultz_2021 | irrelevant | 2 | 0 | The paper reports kinetic parameters for the drug DFMO (Eflornithine), while putrescine is only mentioned as a downstream polyamine metabolite whose levels were observed, not as the subject of a kinetic model. |
| popPK | Seidenfeld_1985 | irrelevant | 0 | 0 | The paper reports intracellular polyamine depletion levels and dose-response curves for chemosensitization, but contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| popPK | Seidenfeld_1986 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of adriamycin cytotoxicity using putrescine only as a rescue agent, with no quantitative toxicokinetic parameters (half-life, clearance, etc.) reported for putrescine. |
| popPK | Senekowitsch_2023 | irrelevant | 4 | 2 | The study investigates putrescine as a secondary analyte to spermidine supplementation and reports no significant changes or specific kinetic parameters (like half-life or clearance) for putrescine in the provided text, with values relegated to supplementary tables. |
| popPK | Seppänen_1981 | irrelevant | 0 | 0 | The paper focuses on the kinetics of methylglyoxal bis(guanylhydrazone), with putrescine only mentioned as a polyamine whose depletion was induced to study the drug's uptake. |
| popPK | Shah_2020 | irrelevant | 0 | 0 | The paper is a plant tissue culture study on Hyoscyamus niger, and putrescine is mentioned only as a precursor in the biosynthetic pathway, with no kinetic parameters reported for it. |
| popPK | Subbaiah_1982 | irrelevant | 2 | 0 | The study examines the time course of putrescine uptake in cultured cells (in vitro) in response to mitogens, reporting qualitative dynamics (peak at 16h) and stimulation effects, but does not provide quantitative toxicokinetic parameters such as rate constants, partition coefficients, or volumes of distribution for whole-body disposition. |
| popPK | Suh_2007 | irrelevant | 0 | 0 | The paper investigates the electrostatic interaction of putrescine with PIP2 in ion channels (in vitro cell study) and reports binding constants (Ki), but does not report toxicokinetic parameters such as half-life, clearance, or partition coefficients for putrescine disposition. |
| popPK | Sánchez-Sevilla_2016 | irrelevant | 2 | 1 | The paper measures tissue concentrations of putrescine over time after administration, which is an exposure/pharmacodynamic study, but it does not report any quantitative kinetic parameters such as half-life, clearance, rate constants, or partition coefficients. |
| PGx | Tajti_2019 | not_relevant | 0 | 0 | This is a plant physiology study on Arabidopsis mutants, not a human pharmacogenomic study involving a drug. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The paper is a review on astrocytic GABAergic signaling in perioperative neurocognitive disorders, discussing putrescine only as a metabolic precursor in the context of GABA synthesis mechanisms, without reporting any quantitative toxicokinetic parameters for putrescine itself. |
| PGx | Tardast_2023 | not_relevant | 0 | 0 | The paper investigates the effect of carbon nanotubes on plant metabolism and atropine production, not the effect of human gene variants on putrescine pharmacokinetics or pharmacodynamics. |
| PGx | Tardast_2023_2 | not_relevant | 0 | 0 | The paper reports plant bioengineering (plasma treatment affecting atropine production) and does not discuss pharmacogenomics or human PK/PD parameters for the drug putrescine. |
| popPK | Til_1997 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Tkachenko_2017 | not_relevant | 0 | 0 | The paper discusses bacterial persister cells and polyamine effects on gene expression, not human pharmacogenomics of putrescine PK/PD. |
| PGx | Twentyman_1992 | not_relevant | 0 | 0 | The paper investigates the cytotoxic effects of cyclosporin A on lung cancer cells and rules out polyamine synthesis inhibition, but does not report any pharmacogenomic effect of a gene variant on the PK/PD of putrescine. |
| PGx | VanSickle_2025 | not_relevant | 0 | 0 | The paper describes sample collection and biobanking protocols for rare genetic disorders (polyaminopathies) and does not report any pharmacogenomic effects of gene variants on the pharmacokinetics or pharmacodynamics of putrescine. |
| PGx | Vemula_2019 | not_relevant | 0 | 0 | The paper studies metabolic changes (polyamines including putrescine) in a tauopathy mouse model, but putrescine is a natural metabolite here, not a drug being administered, and there is no pharmacokinetic or pharmacodynamic analysis of a drug. |
| popPK | Wahlfors_1995 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper studies retinal pathology in Alzheimer's disease models and measures putrescine levels as a biomarker of metabolic dysregulation, but it does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for putrescine. |
| PGx | Wilson_2009 | not_relevant | 0 | 0 | The paper describes plant physiology and genetics in Arabidopsis, not pharmacogenomic effects on human pharmacokinetics or pharmacodynamics of putrescine as a drug. |
| popPK | Wolosker_1992 | irrelevant | 0 | 0 | Putrescine is used only as an antagonist/chemical probe in a mechanistic study of local anesthetics and calcium transport, with no kinetic parameters for putrescine itself. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper studies heat stress tolerance in creeping bentgrass, not the pharmacogenomics of putrescine as a drug in humans. |
| popPK | Yarrington_1983 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Yu_2022 | irrelevant | 0 | 0 | The paper studies atrazine degradation and its effect on E. coli metabolome, with putrescine only mentioned as a biomarker, not as the subject of toxicokinetic parameterization. |
| popPK | Yurdagul_2020 | irrelevant | 0 | 0 | The paper describes the metabolic role of putrescine in efferocytosis mechanisms but does not report quantitative toxicokinetic parameters (e.g., half-life, clearance, concentration-time profiles) for putrescine. |
| popPK | Yurdagul_2021 | irrelevant | 0 | 0 | The paper describes a mechanistic signaling pathway (ODC/Putrescine/MerTK) in macrophages regarding inflammation resolution, but reports no quantitative toxicokinetic parameters (half-life, clearance, partitioning, etc.) for putrescine. |
| popPK | Zarza_2019 | irrelevant | 0 | 0 | The paper describes plant signaling mechanisms in Arabidopsis and does not report toxicokinetic parameters for putrescine. |
| popPK | Zhang_2002 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper investigates chemical adducts formed by a reactive metabolite of 8-epidiosbulbin E acetate with biologic amines like putrescine, but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of putrescine. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is a review of anisodamine pharmacokinetics, and putrescine is mentioned only as a biosynthetic precursor to anisodamine, not as the subject of toxicokinetic analysis. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper studies putrescine as a polyamine metabolite in maize plant stress response, not as a drug with pharmacokinetic or pharmacodynamic parameters influenced by human genotypes. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper focuses on the therapeutic mechanism of exosome nanoparticles in atherosclerosis, mentioning putrescine only as a metabolic product of arginase, without reporting any toxicokinetic parameters for putrescine itself. |
| PGx | Zhong_2023 | not_relevant | 0 | 0 | The paper focuses on plant biology (tomato) and cadmium tolerance mechanisms, not the pharmacokinetics or pharmacodynamics of putrescine in humans or the effect of human genetic variants on its metabolism. |
| popPK | Zhou_2014 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Zlotnikov_2025 | irrelevant | 0 | 0 | The paper focuses on the conjugation of L-asparaginase with putrescine for drug delivery and enzyme activity, not on the toxicokinetic parameters (half-life, clearance, etc.) of putrescine itself. |
| popPK | de_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | de_2020 | not_relevant | 0 | 0 | The paper describes metabolic changes in sorghum plants under salt stress, not pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of putrescine as a drug. |
| PGx | van_2026 | not_relevant | 0 | 0 | The study uses Mendelian randomization to identify metabolic enzyme-metabolite pairs and mentions putrescine only in the context of a disease tissue correlation, not as a drug with altered PK/PD due to a specific variant. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bputrescine%5D&amp;body=Drug%3A%20putrescine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_putrescine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
