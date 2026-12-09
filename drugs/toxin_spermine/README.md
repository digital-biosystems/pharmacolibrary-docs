<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Spermine&quot;}]"></div>

# Spermine

- **generic name:** Spermine
- **T3DB:** [T3D4166](http://www.t3db.ca/toxins/T3D4166) · **DrugBank:** [DB00127](https://go.drugbank.com/drugs/DB00127) · **PubChem:** [CID 1103](https://pubchem.ncbi.nlm.nih.gov/compound/1103)
- **groups:** investigational, nutraceutical

## About

Spermine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Drug, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** For nutritional supplementation, also for treating dietary shortage or imbalance
- **Mechanism of toxicity:** Uremic toxins such as spermine are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4166">T3DB T3D4166</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 71-44-3 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:15746">ChEBI 15746</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| spermine | parent | 202.346 | C10H26N4 | PubChem | [1103](https://pubchem.ncbi.nlm.nih.gov/compound/1103) | Akanuma_2017 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Akanuma_2017_reference](drugs/toxin_spermine/Spermine_Akanuma2017_reference.md) | — | 1-compartment (no model) | 2 | Akanuma SI et al., Involvement of Carrier-Mediated Transpo…, Biological & pharmaceutical… (2017) | [10.1248/bpb.b17-00394](https://doi.org/10.1248/bpb.b17-00394) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (fish), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">fish</span> | [Lasater_2002_Ca2_current](drugs/toxin_spermine/pd_Lasater_2002_Ca2_current.md) | Ca2+ current ← spermine · direct sigmoid Emax (Hill) effect | — | Lasater EM et al., Regulation of voltage-sensitive Ca2+ ch…, Advances in experimental me… (2002) | [10.1007/978-1-4615-0121-3_16](https://doi.org/10.1007/978-1-4615-0121-3_16) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=spermine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` inhibitor | DrugBank actor |
| metabolism | liver | `SLC22A1` substrate, `XDH` inhibitor | DrugBank actor |
| metabolism | small intestine | `XDH` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRB1 (unknown), ADRB2 (unknown), CA14 (inhibitor), CA4 (inhibitor), CA6 (inhibitor), CA9 (inhibitor), CASR (unknown), DNA (binder), GRIN1 (inhibitor), GRIN2A (inhibitor), ODC1 (product), SAT1 (substrate), SAT2 (substrate), SMOX (target), SMS (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 20:09 | 40:41 | 0/1/0 | 1/0/0 | 0/0/0 | 616,893/28,796 | einfracz / qwen3.8-27b | 51 | 4/36 | 51/0 | 0 |

## Coverage

- **PubMed hits:** 226 matched, 168 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Wills_1980.pdf` | Wills MR et al., Clearance of [14C] polyamines from plas…, Research communications in… (1980) | popPK | 6 |  | [7367756](https://pubmed.ncbi.nlm.nih.gov/7367756) | The paper reports qualitative clearance data (percentages decrease) for spermine in rats, but no specific quantitative kinetic parameters (e.g., t1/2, CL, Vd) are provided in the evidence. |
| `Bergeron_2001.pdf` | Bergeron RJ et al., Polyamine analogue antidiarrheals: a st…, Journal of medicinal chemis… (2001) | popPK | 5 | [10.1021/jm000277+](https://doi.org/10.1021/jm000277+) | [11170633](https://pubmed.ncbi.nlm.nih.gov/11170633) | The paper describes the synthesis and antidiarrheal evaluation of spermine analogues, and the abstract mentions that formal acute/chronic toxicity and tissue distribution studies were conducted (which would generate kinetic parameters), but no specific numeric toxicokinetic values are present in the provided text or evidence. |
| `Calderón_1999.pdf` | Calderón F et al., [3H]Spermine binding to synaptosomal me…, Brain research (1999) | pd | 4 | [10.1016/s0006-8993(99)01866-1](https://doi.org/10.1016/s0006-8993(99)01866-1) | [10536271](https://www.ncbi.nlm.nih.gov/pubmed/10536271) | metadata signals extractable PD data (sigmoid) |
| `Lasater_2002.pdf` | Lasater EM et al., Regulation of voltage-sensitive Ca2+ ch…, Advances in experimental me… (2002) | pd | 4 | [10.1007/978-1-4615-0121-3_16](https://doi.org/10.1007/978-1-4615-0121-3_16) | [12596927](https://www.ncbi.nlm.nih.gov/pubmed/12596927) | metadata signals extractable PD data (EC50) |
| `Duan_2024.pdf` | Duan Y et al., Toxic effects of three variants of micr…, Aquatic toxicology (Amsterd… (2024) | pgx | 5 | [10.1016/j.aquatox.2023.106809](https://doi.org/10.1016/j.aquatox.2023.106809) | [38183775](https://www.ncbi.nlm.nih.gov/pubmed/38183775) | metadata signals extractable PGX data (CYP450) |

<sub>queue written 2026-12-08 19:57 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2011 | irrelevant | 0 | 0 | The paper identifies spermine as a substrate for OAT1 using qualitative omics and functional assays but does not report quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for spermine. |
| PGx | Alet_2011 | not_relevant | 0 | 0 | The paper concerns plant biology (Arabidopsis) and the physiological role of the polyamine spermine in salt stress, not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Amendola_2005 | not_relevant | 0 | 0 | The paper describes the role of the endogenous enzyme spermine oxidase (SMO) in cellular DNA damage and radio-sensitivity, not the pharmacokinetics or pharmacodynamics of spermine as an administered drug in the context of human genetic variants. |
| PGx | Amini_2021 | not_relevant | 0 | 0 | The study investigates polyamine metabolism in chickpeas (plants) under cold stress, which is unrelated to human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Antoniou_2021 | not_relevant | 0 | 0 | The study investigates plant physiological responses to salt stress, not the pharmacokinetics or pharmacodynamics of spermine as a drug. |
| popPK | Azizan_2026 | irrelevant | 0 | 0 | The paper is a metabolomic profiling study of oral candidiasis that identifies spermine as a significantly altered metabolite (biomarker) but provides no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients for spermine. |
| popPK | Bergeron_1995 | irrelevant | 1 | 0 | The study focuses on the pharmacokinetics of N1,N11-diethylnorspermine (DENSPM), not spermine, and no kinetic parameters for spermine itself are reported. |
| popPK | Bergeron_1996 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for N1,N14-diethylhomospermine, a different substance, not spermine. |
| popPK | Bergeron_2001 | relevant | 5 | 0 | The paper describes the synthesis and antidiarrheal evaluation of spermine analogues, and the abstract mentions that formal acute/chronic toxicity and tissue distribution studies were conducted (which would generate kinetic parameters), but no specific numeric toxicokinetic values are present in the provided text or evidence. |
| popPK | Bhupathiraju_2019 | irrelevant | 0 | 0 | The paper reports the chemical synthesis of a chelator attached to a spermine backbone, not the toxicokinetics of spermine itself. |
| popPK | Biedermann_1998 | irrelevant | 0 | 0 | The paper investigates the physiological role of spermine as a modulator of potassium channels in Müller cells, not its toxicokinetic parameters. |
| popPK | Bove_2001 | irrelevant | 0 | 0 | The paper uses spermine-NONOATE as a nitric oxide donor for mechanistic studies on endothelial permeability, not to report toxicokinetic parameters for spermine itself. |
| PGx | Boyer_2006 | not_relevant | 0 | 0 | The paper identifies genes associated with response to chemotherapy (5-FU/oxaliplatin), not spermine pharmacokinetics or pharmacodynamics. |
| popPK | Brzozowski_1998 | irrelevant | 0 | 0 | The paper focuses on the gastroprotective and healing effects of spermine in stressed rats, reporting lesion counts and blood flow rather than toxicokinetic parameters like half-life, clearance, or distribution. |
| popPK | Bucki_2000 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of spermine in inducing phospholipid scrambling in erythrocyte membranes and does not report any toxicokinetic parameters (e.g., half-life, clearance, volume of distribution) for spermine. |
| PGx | Cai_2020 | not_relevant | 0 | 0 | The paper focuses on optimizing nitric oxide donors for Pseudomonas aeruginosa biofilm dispersal and does not report any human pharmacogenomic effects on pharmacokinetics or pharmacodynamics. |
| popPK | Carneiro_2022 | irrelevant | 0 | 0 | The paper is a metabolomics study assessing metabolic disturbances in mouse brain tissue induced by a palladium-spermine complex, reporting changes in endogenous metabolites rather than quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for spermine itself. |
| PGx | Chao_2020 | not_relevant | 0 | 0 | The paper investigates the impact of OPA1 gene variants on cellular metabolism (including spermine levels as a metabolite), not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chauhan_2024 | irrelevant | 0 | 0 | The paper reports that arginase inhibition increases the concentration of the polyamine spermine in mice, but it provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for spermine itself. |
| PGx | Chen_1991 | not_relevant | 0 | 0 | The paper investigates polyamine metabolism in neuroblastoma cell lines, not the pharmacokinetics or pharmacodynamics of spermine as a drug in the context of a pharmacogenomic variant. |
| popPK | Chern_2026 | irrelevant | 0 | 0 | The paper studies spermine oxidase (an enzyme) as a biomarker for peripheral arterial disease, providing no kinetic parameters for the substance spermine itself. |
| popPK | Creaven_1997 | irrelevant | 2 | 1 | The study reports kinetic parameters (half-life) for N1N11 diethylnorspermine (a spermine analog), not for spermine itself. |
| popPK | Crowther_2026 | irrelevant | 0 | 0 | The paper focuses on antimicrobial efficacy against biofilms, not the toxicokinetic disposition of spermine, and spermine appears only as part of a chemical agent (spermine NONOate). |
| PGx | Cvikrová_2013 | not_relevant | 0 | 0 | The paper investigates plant biology (tobacco drought/heat stress responses) and polyamine metabolism, not human pharmacogenomics or drug PK/PD. |
| popPK | Della_2026 | irrelevant | 0 | 0 | The paper focuses on the development and in vitro efficiency of an siRNA delivery vector using genipin-spermine nanoparticles, providing no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for spermine itself. |
| popPK | Dewangan_2022 | irrelevant | 0 | 0 | The paper studies spermine-conjugated lipopeptides as antimicrobial agents and reports efficacy data (MIC, bacterial clearance), but provides no toxicokinetic parameters (half-life, clearance, distribution, etc.) for spermine itself. |
| PGx | Douglas_2022 | not_relevant | 0 | 0 | The paper reports antibacterial activity and resistance mechanisms in Staphylococcus aureus, not human pharmacogenomics or PK/PD parameters for spermine. |
| popPK | Du_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug remdesivir, and spermine is only mentioned as a metabolite biomarker correlated with drug exposure, not as the subject of kinetic analysis. |
| PGx | Duan_2024 | not_relevant | 0 | 0 | The study investigates the toxicological effects of microcystins on shrimp metabolism and does not report a pharmacogenomic effect on the PK/PD of spermine. |
| popPK | Durgin_2026 | irrelevant | 0 | 0 | The paper reports spermine accumulation as a metabolomic marker in CAR T cells but provides no quantitative toxicokinetic parameters (half-life, clearance, partition coefficient) for spermine disposition. |
| PGx | Ellis_2018 | not_relevant | 0 | 0 | The paper studies chronological lifespan and polyamine metabolism in fission yeast, not human pharmacogenomics or PK/PD parameters for spermine. |
| PGx | Eren_2023 | not_relevant | 0 | 0 | The paper investigates plant tissue culture and DNA methylation in wheat, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Fang_2018 | irrelevant | 0 | 0 | The paper reports on antioxidant status and gene expression (toxicodynamics) but contains no quantitative toxicokinetic parameters such as half-life, clearance, or bioaccumulation rates for spermine. |
| PGx | Fatima_2016 | not_relevant | 0 | 0 | The paper studies the endogenous metabolic response of spermine in transgenic tomato plants, not the pharmacokinetic or pharmacodynamic effect of gene variants on a drug. |
| PGx | Fiori_2010 | not_relevant | 0 | 0 | The study investigates genetic associations with psychiatric disorders (anxiety, mood, suicide) involving polyamine metabolism genes, but does not report pharmacokinetic or pharmacodynamic parameters of a drug. |
| PGx | Fiori_2010_2 | not_relevant | 0 | 0 | The paper investigates the genetic and epigenetic regulation of endogenous enzyme expression (Spermine Synthase/Oxidase) in suicide, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Goyal_2013 | irrelevant | 0 | 0 | The paper reports kinetic parameters for DENSPM, a synthetic analog, not for the naturally occurring substance spermine. |
| PGx | Guo_2019 | not_relevant | 0 | 0 | The paper investigates the endogenous metabolic regulation of polyamines (spermine) in ovarian cancer, not the pharmacokinetics or pharmacodynamics of an exogenous drug named spermine. |
| PGx | Hasan_2021 | not_relevant | 0 | 0 | The paper studies the plant physiological response of wheat to selenium stress and spermine application, not human pharmacogenomics or the PK/PD of spermine as a drug. |
| popPK | Heinert_1999 | irrelevant | 0 | 0 | Spermine is used only as a reagent to generate nitric oxide (Spermine-NO), and the paper studies cerebral hemodynamics, not the toxicokinetics of spermine. |
| popPK | Huang_1998 | irrelevant | 0 | 0 | The paper describes the enzymatic regulation of pyruvate dehydrogenase phosphatase by spermine, which is a mechanistic interaction study, not a toxicokinetic study reporting disposition parameters (half-life, clearance, etc.) for spermine. |
| PGx | Hyvönen_2011 | not_relevant | 0 | 0 | The study investigates the biochemical properties of synthetic spermidine analogs and their metabolic pathways, but does not report pharmacogenomic effects of genetic variants on the PK or PD of spermine. |
| PGx | Ioannidis_1996 | not_relevant | 0 | 0 | The paper studies NO release from chemical compounds under hypoxic/normoxic conditions and does not investigate any genetic variants or pharmacogenomic effects on the PK/PD of spermine. |
| popPK | Ke_2018 | relevant | 4 | 0 | The paper reports the use of a PBPK model to characterize the fate of spermine in humans, but the specific quantitative kinetic parameters (rate constants, partition coefficients) are not provided in the extracted text. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of methamphetamine and ethanol, mentioning spermine only as a metabolite marker for neurotoxicity, not as the subject of toxicokinetic parameter extraction. |
| popPK | Kobayashi_1997 | irrelevant | 2 | 0 | The paper investigates the renal excretion mechanism of trientine, with spermine used only as a physiological comparator for transporter specificity, and no quantitative kinetic parameters for spermine are provided. |
| popPK | Kobayashi_2005 | irrelevant | 2 | 0 | The paper measures tissue concentrations of spermine in rats to study the physiological regulation of polyamine levels via enzyme inhibition, but it does not report kinetic parameters (half-life, clearance, rate constants) for spermine itself. |
| popPK | Konturek_1998 | irrelevant | 0 | 0 | The paper is a mechanistic study on gastric ulcer healing in rats that uses spermine as a gastroprotective agent, reporting outcomes like lesion count and blood flow rather than quantitative toxicokinetic parameters (e.g., half-life, clearance, or tissue concentrations). |
| PGx | Kraemer_2026 | not_relevant | 0 | 0 | The paper discusses metabolic pathways involving polyamines (spermine) as a result of ALDH4A1 deficiency, but it does not report the pharmacokinetics or pharmacodynamics of spermine as a drug, nor does it link a gene variant to the PK/PD of a specific pharmaceutical agent. |
| PGx | Kramer_1983 | not_relevant | 0 | 0 | The paper characterizes cellular resistance mechanisms to a drug (MGBG) by measuring changes in metabolite pools (including spermine) in cell lines, but it does not report a pharmacogenomic effect of a gene variant on the PK or PD of spermine itself. |
| PGx | Kramer_1995 | not_relevant | 0 | 0 | The paper describes cellular resistance to an AdoMetDC inhibitor and resulting polyamine metabolism changes, not the pharmacokinetics or pharmacodynamics of spermine as a drug. |
| popPK | Kvietys_1992 | irrelevant | 0 | 0 | The paper is a mechanistic study on the protective effects of spermidine on jejunal mucosa in rats, with no quantitative toxicokinetic parameters (half-life, clearance, etc.) reported for spermine. |
| popPK | Leber_2017 | irrelevant | 0 | 0 | The paper uses a spermine analogue as a comparator for a novel nanohydrogel carrier, but does not report quantitative toxicokinetic parameters for spermine itself. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review of polyamine metabolism in neurological disorders and does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for spermine. |
| popPK | Lu_2010 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for triethylenetetramine (TETA) and its metabolites, not for spermine; spermine is only mentioned in the context of potential enzyme activity. |
| popPK | Ma_2026 | irrelevant | 0 | 0 | The paper investigates the mechanistic interaction between spermine and 2'3'-cGAMP in immune signaling (STING pathway) and does not report toxicokinetic parameters (e.g., half-life, clearance, distribution) for spermine. |
| popPK | Mariggiò_2004 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on apoptosis in polymorphonuclear cells and does not report quantitative toxicokinetic parameters for spermine. |
| PGx | Marverti_2001 | not_relevant | 0 | 0 | The paper studies polyamine catabolism and cisplatin resistance mechanisms in cancer cells, not a pharmacogenomic effect on the PK/PD of spermine. |
| PGx | Matsunami_2020 | not_relevant | 0 | 0 | The paper studies the metabolic response of rice cultivars to osmotic stress and does not involve human pharmacogenomics or the pharmacokinetics/pharmacodynamics of spermine as a drug. |
| PGx | Michael_2016 | not_relevant | 0 | 0 | This paper is a review on the evolutionary biosynthesis of polyamines and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of spermine as a drug. |
| popPK | Mokhtari_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for donepezil (DNP), while spermine is used solely as a functional chemical component of the delivery hydrogel system, not as the subject substance for kinetic analysis. |
| popPK | Mssillou_2026 | irrelevant | 0 | 0 | The paper focuses on kukoamine A and B, which are spermine alkaloids (metabolites/derivatives), and does not report quantitative kinetic parameters for spermine itself. |
| PGx | Nahar_2016 | not_relevant | 0 | 0 | The paper investigates plant physiology and cadmium toxicity in mung beans, not human pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| popPK | Nazeam_2023 | irrelevant | 0 | 0 | The paper identifies macrocyclic spermine alkaloids (ephedradines) as plant constituents but reports no quantitative toxicokinetic parameters for spermine itself, focusing instead on the cytotoxicity of other compounds. |
| PGx | Niechcial_2020 | not_relevant | 5 | 0 | The paper reports a pharmacogenomic effect on a pharmacodynamic endpoint (inflammation/PD activity) for the drug spermidine, not spermine; furthermore, no quantitative effect sizes (e.g., IC50, EC50, or specific parameter changes) are extracted from the text. |
| popPK | Patel_1990 | irrelevant | 0 | 0 | The paper reports kinetic parameters (MCR, PR) for calcitriol in rats, not for spermine, which was used only as a co-exposure/comparator to test its effect on calcitriol synthesis. |
| popPK | Phadwal_2018 | irrelevant | 0 | 0 | The paper describes the mechanism of spermine-induced autophagy for clearing prion aggregates in cell lines, but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for spermine. |
| popPK | Poduslo_1998 | irrelevant | 0 | 0 | The paper reports the kinetics of a putrescine-modified nerve growth factor (PUT-NGF) conjugate, not spermine itself, which is only mentioned as a related polyamine in the introduction. |
| PGx | Poyraz_2026 | not_relevant | 0 | 0 | The paper focuses on metabolic adaptations in chemotherapy-resistant breast cancer cells, specifically polyamine metabolism changes; it does not investigate pharmacogenomic effects on the PK/PD of spermine as a therapeutic drug. |
| PGx | Qiu_2023 | not_relevant | 0 | 0 | The paper investigates plant genetics and drought tolerance in barley, not human pharmacogenomics or drug PK/PD. |
| PGx | Raj_2013 | not_relevant | 0 | 0 | The study analyzes dietary spermine intake and ODC1 genotype effects on adenoma recurrence, not the pharmacokinetic or pharmacodynamic parameters of the drug spermine. |
| popPK | Ranxhi_2026 | irrelevant | 0 | 0 | The paper is a review synthesizing mechanistic and clinical associations of polyamines (including spermine) in neurodegenerative diseases, reporting no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Regina_1993 | irrelevant | 0 | 0 | The paper reports on methionine toxicity and mentions spermine synthase activity repression but does not provide any quantitative toxicokinetic parameters (half-life, clearance, etc.) for spermine. |
| popPK | Rollins-Smith_2019 | irrelevant | 0 | 0 | The paper focuses on the immunological mechanism of spermidine produced by a fungus, with spermine mentioned only as a comparative agent for inhibitory effects, and contains no toxicokinetic parameters. |
| popPK | Rudnicki_2024 | irrelevant | 0 | 0 | The paper investigates the electrochemical analysis of phenylethylamine and other biogenic amines in milk, with no toxicokinetic parameters reported for spermine. |
| PGx | Santos-Gómez_2025 | not_relevant | 0 | 0 | The paper studies the pharmacodynamic effect of spermidine/spermine on NMDAR function, but does not report how a gene variant changes the PK or PD of the drug itself (i.e., no pharmacogenomic analysis of the compound's disposition or effect size by genotype). |
| popPK | Schophuizen_2013 | irrelevant | 1 | 0 | The paper reports in vitro transport inhibition kinetics (IC50/Ki) for ASP(+) by spermine, which is a mechanistic interaction study rather than the toxicokinetic disposition (absorption, distribution, metabolism, excretion) of spermine itself, and specific numeric values for spermine are not provided in the evidence. |
| popPK | Sengupta_2004 | irrelevant | 0 | 0 | The paper uses spermine NONOate as a nitric oxide donor to modulate angiogenesis, providing no toxicokinetic parameters for spermine itself. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The paper studies spermine-modified nanoparticles as a drug delivery vehicle for conjugation to cells, not the toxicokinetics of spermine itself. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The paper focuses on the mechanistic role of the enzyme spermine oxidase (SMOX) in traumatic brain injury and does not report any quantitative toxicokinetic parameters (e.g., clearance, half-life, partition coefficients) for spermine itself. |
| PGx | Tajti_2019 | not_relevant | 0 | 0 | The paper studies plant hormonal responses to exogenous polyamines in Arabidopsis, not human pharmacogenomics of spermine as a drug. |
| popPK | Tao_2023 | irrelevant | 0 | 0 | The paper investigates the role of spermine synthase in autophagy and Tau clearance in Drosophila and human cells, but does not report quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for the substance spermine itself. |
| PGx | Tao_2026 | not_relevant | 0 | 0 | The paper investigates the impact of a genetic variant on cellular metabolism and the response to a therapeutic compound (phenylbutyrate), not the PK/PD of spermine itself. |
| popPK | Thorup_2026 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study reporting static concentrations and dietary associations, with no kinetic parameters (half-life, rate constants, clearance) for spermine. |
| PGx | Vaquero-Lorenzo_2014 | not_relevant | 0 | 0 | The paper reports an association between a SSAT1 genotype and alcohol use disorder risk, not a pharmacokinetic or pharmacodynamic parameter of spermine. |
| PGx | Vemula_2019 | not_relevant | 0 | 0 | The study investigates metabolic changes in a tauopathy mouse model, not the pharmacokinetics or pharmacodynamics of spermine as a therapeutic drug. |
| PGx | Vemula_2020 | not_relevant | 0 | 0 | The paper studies endogenous polyamine metabolism (spermine) in an Alzheimer's disease mouse model, not the PK/PD of a drug. |
| popPK | Villarreal_1995 | irrelevant | 0 | 0 | The paper investigates the physiological effects of a spermine conjugate (spermine NO) on gut function, not the toxicokinetic parameters (half-life, clearance, etc.) of spermine itself. |
| popPK | Vojtek_2021 | irrelevant | 1 | 0 | The paper reports pharmacokinetic parameters for palladium and platinum in a palladium-spermine complex, not for spermine itself; spermine acts as a ligand for the metal ions being studied. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper investigates retinal neurodegeneration mechanisms in Alzheimer's models, measuring only static tissue concentrations of polyamines without providing any toxicokinetic parameters (half-life, clearance, rate constants) for spermine. |
| popPK | Wills_1980 | relevant | 6 | 1 | The paper reports qualitative clearance data (percentages decrease) for spermine in rats, but no specific quantitative kinetic parameters (e.g., t1/2, CL, Vd) are provided in the evidence. |
| popPK | Wolosiuk_1986 | irrelevant | 0 | 0 | The paper studies enzyme kinetics in spinach chloroplasts where spermine acts as an inhibitor, not as the subject substance in a toxicokinetic context. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper focuses on the use of spermine oxidase to generate acrolein for cancer therapy and does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, volume of distribution) for spermine itself. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper studies plant physiology (heat stress in turfgrass), not human pharmacogenomics or drug metabolism. |
| PGx | Yorgan_2024 | not_relevant | 0 | 0 | The paper discusses the physiological role of the SMS gene in bone metabolism and osteopenia, not the pharmacokinetics or pharmacodynamics of spermine as a drug. |
| PGx | Zahedi_2012 | not_relevant | 0 | 0 | The paper investigates the role of the SSAT gene in toxicity mechanisms and liver injury severity following CCl4 exposure, not the pharmacokinetics or pharmacodynamics of spermine as a drug. |
| popPK | Zakirova_2024 | irrelevant | 0 | 0 | The paper investigates the effect of HCV infection on polyamine metabolism in Huh7.5 cells (in vitro) and does not report quantitative toxicokinetic parameters (half-life, clearance, partition coefficients, etc.) for spermine as a subject substance. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper investigates the chemical adduction of biological amines by a reactive metabolite of a hepatotoxin, not a pharmacogenomic effect of spermine as a drug. |
| popPK | Zhang_2022_2 | irrelevant | 0 | 0 | The paper focuses on drug delivery carriers (DOX) where spermine acts as a targeting ligand, not as the subject of toxicokinetic analysis; no kinetic parameters for spermine are reported. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper studies physiological responses (polyamine concentrations) of maize to cold stress, not pharmacokinetics/pharmacodynamics of drugs. |
| popPK | Zlotnikov_2025 | irrelevant | 1 | 0 | The paper focuses on the mechanism of L-asparaginase internalization mediated by polyamine transporters, using spermine as a conjugate or competitive inhibitor rather than characterizing its systemic toxicokinetics. |
| PGx | de_2020 | not_relevant | 0 | 0 | The paper focuses on plant physiology and metabolic responses to salinity in sorghum genotypes, not human pharmacogenomics or drug PK/PD. |
| popPK | de_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of a hypericin-loaded liposomal formulation where spermine acts only as a targeting ligand (covalently linked to the polymer) rather than the subject toxicant, and no specific toxicokinetic parameters for spermine itself are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bspermine%5D&amp;body=Drug%3A%20spermine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_spermine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 19:57 UTC</sub>
