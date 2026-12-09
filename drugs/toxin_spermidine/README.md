<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Spermidine&quot;}]"></div>

# Spermidine

- **generic name:** Spermidine
- **T3DB:** [T3D4167](http://www.t3db.ca/toxins/T3D4167) · **DrugBank:** [DB03566](https://go.drugbank.com/drugs/DB03566) · **PubChem:** [CID 1102](https://pubchem.ncbi.nlm.nih.gov/compound/1102)
- **groups:** investigational

## About

Spermidine is a uremic toxin. Uremic toxins can be subdivided into three major groups based upon their chemical and physical characteristics: 1) small, water-soluble, non-protein-bound compounds, such as urea; 2) small, lipid-soluble and/or protein-bound compounds, such as the phenols and 3) larger so-called middle-molecules, such as beta2-microglobulin. Chronic exposure of uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease. …

- **Category:** Uremic Toxin, Food Toxin, Natural Toxin
- **Route of exposure:** endogenous, Ingestion, Dermal (contact)
- **Sources and uses:** Naturally produced by the body (endogenous).
- **Mechanism of toxicity:** Uremic toxins such as spermidine are actively transported into the kidneys via organic ion transporters (especially OAT3). Increased levels of uremic toxins can stimulate the production of reactive oxygen species. …
- **Health effects:** Chronic exposure to uremic toxins can lead to a number of conditions including renal damage, chronic kidney disease and cardiovascular disease.
- **Treatment:** Kidney dialysis is usually needed to relieve the symptoms of uremic syndrome until normal kidney function can be restored.
- **Detected in:** blood, cerebrospinal fluid, saliva, urine

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4167">T3DB T3D4167</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 124-20-9 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:16610">ChEBI 16610</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 0.00).">in vitro</span> | [Suh_2007_KCNQ_current](drugs/toxin_spermidine/pd_Suh_2007_KCNQ_current.md) | KCNQ current ← spermidine · inhibition effect | — | Suh BC et al., Electrostatic interaction of internal M…, The Journal of general phys… (2007) | [10.1085/jgp.200709821](https://doi.org/10.1085/jgp.200709821) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=spermidine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A4` inhibitor | DrugBank actor |
| metabolism | liver | `SLC22A1` substrate | DrugBank actor |
| excretion | kidney | `SLC22A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRB1 (unknown), ADRB2 (unknown), TXNRD1 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 19:28 | 1:09:02 | 0/0/0 | 1/0/0 | 0/0/0 | 944,452/34,714 | einfracz / qwen3.8-27b | 71 | 11/60 | 71/0 | 0 |

## Coverage

- **PubMed hits:** 437 matched, 230 returned
- **screened:** 38  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ke_2018.pdf` | Ke R et al., Profiling wines in China for the biogen…, Food chemistry (2018) | popPK | 9 | [10.1016/j.foodchem.2018.01.040](https://doi.org/10.1016/j.foodchem.2018.01.040) | [29412921](https://pubmed.ncbi.nlm.nih.gov/29412921) | The paper uses a physiologically based pharmacokinetic (PBPK) model for spermidine and other biogenic amines, but the specific numeric kinetic parameters or model outputs are not present in the provided text. |
| `Wills_1980.pdf` | Wills MR et al., Clearance of [14C] polyamines from plas…, Research communications in… (1980) | popPK | 9 |  | [7367756](https://pubmed.ncbi.nlm.nih.gov/7367756) | The paper reports quantitative clearance data (percent decrease at specific time points) for intravenously administered [14C]spermidine in rats, specifically detailing the rapid removal from plasma and erythrocytes. |
| `Driessen_1986.pdf` | Driessen O et al., The influence of anaesthesia on plasma…, Methods and findings in exp… (1986) | popPK | 6 |  | [3762267](https://pubmed.ncbi.nlm.nih.gov/3762267) | The paper reports on the qualitative effect of anaesthesia on spermidine plasma clearance in rats, but the extracted evidence contains no specific numeric values for clearance rates or half-lives. |
| `Calderón_1999.pdf` | Calderón F et al., [3H]Spermine binding to synaptosomal me…, Brain research (1999) | pd | 4 | [10.1016/s0006-8993(99)01866-1](https://doi.org/10.1016/s0006-8993(99)01866-1) | [10536271](https://www.ncbi.nlm.nih.gov/pubmed/10536271) | metadata signals extractable PD data (sigmoid) |
| `Gullis_1975.pdf` | Gullis RJ et al., The stimulation by transmitter substanc…, The Biochemical journal (1975) | pd | 4 | [10.1042/bj1480197](https://doi.org/10.1042/bj1480197) | [239707](https://www.ncbi.nlm.nih.gov/pubmed/239707) | metadata signals extractable PD data (sigmoid) |
| `Palmer_2000.pdf` | Palmer AM, Preservation of N-methyl-D-aspartate re…, The journals of gerontology… (2000) | pd | 4 | [10.1093/gerona/55.11.b530](https://doi.org/10.1093/gerona/55.11.b530) | [11078085](https://www.ncbi.nlm.nih.gov/pubmed/11078085) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-08 19:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Akinyele_2024 | not_relevant | 0 | 10 | The paper describes a genetic mutation affecting endogenous polyamine metabolism (spermidine levels) in a disease model, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Al-Jehani_2026 | irrelevant | 0 | 0 | The paper is a mechanistic review discussing spermidine as a signaling modulator in brain aging without reporting any quantitative toxicokinetic parameters. |
| PGx | Amini_2021 | not_relevant | 0 | 0 | The paper studies plant physiology and cold stress responses in chickpeas, not human pharmacogenomics or drug metabolism. |
| PGx | Anaia_2026 | not_relevant | 0 | 0 | The paper describes plant metabolomics and developmental dynamics in Solanum dulcamara, not the pharmacogenetics of spermidine pharmacokinetics or pharmacodynamics. |
| PGx | Anaia_2026_2 | not_relevant | 0 | 0 | The paper analyzes plant metabolism in Solanum dulcamara, not pharmacogenomic effects of human variants on drug PK/PD. |
| PGx | Antoniou_2021 | not_relevant | 0 | 0 | The study examines the effect of salinity stress on endogenous polyamine levels in plants, not the pharmacokinetics or pharmacodynamics of exogenous spermidine administration influenced by genetic variation. |
| popPK | Ariki_2012 | irrelevant | 0 | 0 | The paper is a review on pulmonary collectins (surfactant proteins A and D) and their role in host defense, containing no data or parameters for spermidine. |
| popPK | Arroyo_2020 | irrelevant | 0 | 0 | The paper investigates the functional activity of Surfactant Protein D (SP-D) oligomers in bacteria binding assays and contains no data on spermidine. |
| PGx | Arvanitakis_1976 | not_relevant | 0 | 0 | The paper investigates glucose transport in the context of cystic fibrosis and spermidine metabolism, but does not report how a gene variant affects the pharmacokinetics or pharmacodynamics of spermidine as a drug. |
| popPK | Balaña-Fouce_2012 | irrelevant | 0 | 0 | The paper is a review of arginase and polyamine biosynthesis in parasites and hosts, containing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for spermidine. |
| popPK | Barreira_2011 | irrelevant | 0 | 0 | The paper is a review of pulmonary surfactant in RSV bronchiolitis and contains no toxicokinetic parameters for spermidine. |
| PGx | Beard_2026 | not_relevant | 0 | 0 | The paper reports that specific disease genotypes (MPS III) have altered endogenous spermidine levels, but it does not study a pharmacogenomic variant's effect on the PK/PD of exogenous spermidine as a drug. |
| popPK | Bergeron_1995 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the distinct chemical compound N1,N11-diethylnorspermine, not spermidine (which is only mentioned as a metabolite name or part of an enzyme name). |
| popPK | Bergeron_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of N1,N14-diethylhomospermine, not spermidine; spermidine is only mentioned as an enzyme name in the metabolic pathway context. |
| PGx | Botini_2021 | not_relevant | 0 | 0 | The paper is a plant proteomics study of papaya somatic embryogenesis, not a pharmacogenomic study of drug PK/PD. |
| PGx | Boyer_2006 | not_relevant | 0 | 0 | The paper identifies SSAT (a gene involved in polyamine metabolism) as a gene associated with drug resistance, but it does not report a specific pharmacogenomic effect of a genotype on a pharmacokinetic or pharmacodynamic parameter of the drug spermidine itself. |
| popPK | Brinker_2001 | irrelevant | 0 | 0 | The paper focuses on Surfactant Protein D (SP-D) and its interaction with dendritic cells; spermidine is not mentioned or studied as the subject substance. |
| popPK | Cao_2004 | irrelevant | 0 | 0 | The paper investigates the regulation of surfactant protein D by IL-4 in rat cells and does not contain any toxicokinetic data for spermidine. |
| popPK | Carreto-Binaghi_2016 | irrelevant | 0 | 0 | The paper is a review of surfactant proteins in fungal infections and does not report any toxicokinetic parameters for spermidine. |
| popPK | Casals_2018 | irrelevant | 0 | 0 | The paper is a review on the role of collectins and galectins in lung innate immune defense and does not contain any kinetic parameters or data for spermidine. |
| popPK | Chaib_2026 | irrelevant | 0 | 0 | The paper investigates the role of PD-L2 in cellular senescence and does not report any toxicokinetic parameters for spermidine. |
| popPK | Chang_2021 | irrelevant | 0 | 0 | The paper focuses on the immunology of Hepatitis B infection (IL-17, Th17 cells, HBV clearance) and contains no data or parameters regarding the toxicokinetics of spermidine. |
| PGx | Chen_1991 | not_relevant | 0 | 0 | The paper studies cellular differentiation and polyamine metabolism in a cell line model, not the pharmacokinetics or pharmacodynamics of spermidine as a drug in a pharmacogenomic context. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper investigates soluble PD-1 and PD-L1 in hepatitis B patients and does not contain any data on spermidine. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper focuses on plant genetics (rice resistance) and natural metabolite accumulation, not human pharmacogenomics of spermidine as a drug. |
| popPK | Chrisam_2015 | irrelevant | 0 | 0 | The paper is a therapeutic study on autophagy induction in mice and reports no quantitative toxicokinetic parameters (half-life, clearance, volume of distribution) for spermidine. |
| popPK | Conway_2020 | irrelevant | 2 | 0 | The paper reports the enzymatic activity of NAT2 on spermidine and metabolite concentrations in cell lines and plasma, but lacks quantitative toxicokinetic parameters (half-life, clearance, rate constants) for whole-body or tissue disposition. |
| popPK | Crouch_1998 | irrelevant | 0 | 0 | The paper describes the biologic properties of surfactant protein D and does not report any toxicokinetic parameters for spermidine. |
| popPK | Dai_2026 | irrelevant | 0 | 0 | The paper focuses on nerve regeneration biomaterials where spermidine is a therapeutic cargo; it reports drug release kinetics from the scaffold, not the toxicokinetic parameters (half-life, clearance, etc.) of spermidine disposition in the organism. |
| popPK | Deng_2026 | irrelevant | 0 | 0 | The paper focuses on the protective mechanism of a spermidine derivative (SPDD) in mice using an outcome model, providing no quantitative toxicokinetic parameters (half-life, clearance, etc.) for spermidine or the derivative. |
| popPK | Di_2024 | irrelevant | 0 | 0 | The paper is a review on lung antimicrobial proteins and peptides and contains no kinetic parameters for spermidine. |
| PGx | Diao_2024 | not_relevant | 0 | 0 | The paper studies the physiological and molecular response of melon genotypes to chilling stress, not the pharmacokinetics or pharmacodynamics of spermidine in humans. |
| popPK | Driessen_1986 | relevant | 6 | 0 | The paper reports on the qualitative effect of anaesthesia on spermidine plasma clearance in rats, but the extracted evidence contains no specific numeric values for clearance rates or half-lives. |
| PGx | Ellis_2018 | not_relevant | 1 | 5 | The paper investigates genetic variants affecting yeast chronological lifespan and reports growth phenotypes in the presence of exogenous spermidine, but it does not measure the pharmacokinetics (absorption, distribution, metabolism, excretion) or specific pharmacodynamic response parameters of spermidine as a drug. |
| PGx | Eren_2023 | not_relevant | 0 | 0 | The paper is about plant biology (wheat tissue culture and DNA methylation) and does not involve human pharmacogenomics or the pharmacokinetics/pharmacodynamics of spermidine as a drug. |
| popPK | Esteves_2014 | irrelevant | 0 | 0 | The paper focuses on Parkinson's disease mechanisms involving alpha-synuclein and mitochondrial function in cybrids and rat neurons, with no mention of spermidine or its kinetic parameters. |
| popPK | Fernandes_2023 | irrelevant | 0 | 0 | The paper focuses on peritoneal dialysis clinical outcomes and renal function in humans, with no mention or kinetic data for spermidine. |
| popPK | Frölich_2007 | irrelevant | 0 | 0 | The paper studies pyrrolizidine alkaloid biosynthesis in plants, using spermidine only as a labeled precursor amine for tracer studies, with no toxicokinetic parameters reported for spermidine as the subject substance. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The paper is a plant biology study on citrus somatic embryogenesis where spermidine is used as a signaling agent to induce autophagy, not a subject of toxicokinetic characterization. |
| popPK | Gow_2020 | irrelevant | 0 | 0 | The paper investigates the S-nitrosylation of Dectin-1 and its effect on macrophage fungal clearance in mice, with no mention or kinetic data for spermidine. |
| popPK | Guagliardo_2018 | irrelevant | 0 | 0 | The paper focuses on pulmonary surfactant proteins and drug delivery mechanisms, with no mention of spermidine or its toxicokinetic parameters. |
| PGx | Guo_2019 | not_relevant | 0 | 0 | The paper describes PGC-1α silencing (genetic manipulation of a pathway regulator) affecting intracellular spermidine levels in cancer cells, which is a disease mechanism study, not a pharmacogenomic analysis of a drug's PK/PD parameter based on human germline genetic variants. |
| popPK | Gupta_2007 | irrelevant | 0 | 0 | The paper is a review on collectins and innate immunity, containing no toxicokinetic parameters for spermidine. |
| popPK | Haataja_2002 | irrelevant | 0 | 0 | The paper focuses on the genetics of pulmonary surfactant proteins (SP-A, SP-B, SP-C, SP-D) and does not contain any data, kinetic parameters, or mention of spermidine. |
| popPK | Han_2015 | irrelevant | 0 | 0 | The paper is a review on pulmonary surfactant composition and disease, and does not contain any kinetic parameters for spermidine. |
| popPK | Hawgood_2001 | irrelevant | 0 | 0 | The paper is a review of lung surfactant and collectins (SP-A and SP-D) with no mention of spermidine or its toxicokinetic parameters. |
| popPK | Helfgott_2016 | irrelevant | 0 | 0 | The paper describes a police crisis response team program and contains no toxicokinetic data or parameters for spermidine. |
| popPK | Hillaire_2013 | irrelevant | 0 | 0 | The paper focuses on pulmonary surfactant protein D and influenza A virus, with no mention of spermidine or its toxicokinetics. |
| PGx | Hyvönen_2006 | not_relevant | 0 | 0 | The paper describes the regulation of the SSAT enzyme by intracellular polyamine levels, not the effect of a genetic variant (pharmacogenomics) on the pharmacokinetics or pharmacodynamics of spermidine. |
| popPK | Håkansson_2000 | irrelevant | 0 | 0 | The paper is a structural biology review of collectin proteins (lectins) and contains no toxicokinetic data for spermidine. |
| popPK | Ikegami_2000 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for surfactant protein D and lipids, not spermidine. |
| popPK | Inayatullah_2026 | irrelevant | 0 | 0 | The paper focuses on cancer biomarkers and chemoresistance mechanisms involving the gene SRM (Spermidine Synthase), not on the toxicokinetic parameters of the substance spermidine. |
| PGx | Ishii_2018 | not_relevant | 0 | 0 | The study focuses on microbial metabolism and gene regulation in bacteria, not human pharmacogenomics or the PK/PD of spermidine as a therapeutic agent. |
| popPK | Jakel_2013 | irrelevant | 0 | 0 | The paper is a review of Surfactant Protein A and D (SP-A/SP-D) and does not mention or report kinetic parameters for the substance spermidine. |
| popPK | Jia_1995 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of GP-7 (a podophyllotoxin derivative), not spermidine. |
| popPK | Jindal_2024 | irrelevant | 0 | 0 | no_text gate: only 130 chars of text extracted (&lt; 400) |
| popPK | Jürgensen_2019 | irrelevant | 0 | 0 | The paper studies the immune clearance of surfactant proteins (SP-D, MBL) and does not report any toxicokinetic parameters for spermidine. |
| popPK | Kaur_2016 | irrelevant | 0 | 0 | Spermidine is used as a pharmacological agonist to modulate NMDA receptors in a study on curcumin's protective effects, with no kinetic parameters reported for spermidine. |
| popPK | Kawabata_2012 | irrelevant | 0 | 0 | The paper is a surgical oncology study on pancreatic head carcinoma and contains no data or parameters related to spermidine or its toxicokinetics. |
| popPK | Ke_2018 | relevant | 9 | 0 | The paper uses a physiologically based pharmacokinetic (PBPK) model for spermidine and other biogenic amines, but the specific numeric kinetic parameters or model outputs are not present in the provided text. |
| popPK | Kendall_2004 | irrelevant | 0 | 0 | The paper studies the adsorption of bronchoalveolar lining fluid components (proteins and lipids) onto particulate matter surfaces and does not report any toxicokinetic parameters for spermidine. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper focuses on methamphetamine pharmacokinetics and identifies spermidine only as a metabolite associated with behavioral changes in rats, without reporting any kinetic parameters for spermidine itself. |
| popPK | Kishore_2006 | irrelevant | 0 | 0 | The paper is a review of surfactant proteins SP-A and SP-D and does not report any kinetic parameters for spermidine. |
| PGx | Kiyota_2025 | not_relevant | 2 | 5 | The paper describes a genetic variant affecting T-cell metabolism and spermidine rescue in a cellular model, but does not report a pharmacokinetic parameter (ADME) or a standardized pharmacodynamic parameter of spermidine as a therapeutic agent in a pharmacogenomic context. |
| popPK | Kobayashi_2005 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamic effects of 4-methylcyclohexylamine (4MCHA) on endogenous polyamine levels and does not report quantitative toxicokinetic parameters (half-life, clearance, etc.) for spermidine itself. |
| PGx | Kramer_1995 | not_relevant | 0 | 0 | The paper describes a cell line study on polyamine metabolism and enzyme amplification, not a pharmacogenomic effect on the PK/PD of spermidine. |
| popPK | Kvietys_1992 | irrelevant | 0 | 0 | The paper investigates the protective mechanism of spermidine against lipid-induced injury and does not report any toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | LeVine_2001 | irrelevant | 0 | 0 | The paper focuses on pulmonary collectins and innate immune defense in mice, with no data on spermidine toxicokinetics. |
| popPK | Ledford_2014 | irrelevant | 0 | 0 | The paper is a review on surfactant proteins in eosinophil-associated lung diseases and does not mention spermidine or provide any toxicokinetic parameters. |
| popPK | Lee_1993 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for nitroglycerin and its dinitrate metabolites in dogs, with no mention of spermidine. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper studies endogenous polyamine metabolism and salt tolerance in plants, not pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The paper focuses on the kinetics of Hepatitis B surface antigen (HBsAg) decline in HIV/HBV coinfection and contains no data or parameters for spermidine. |
| PGx | Liu_2014 | not_relevant | 0 | 0 | The paper describes a metabolic phenotype linked to a gene knockout (SSAT) regarding fat accumulation, not a pharmacokinetic or pharmacodynamic effect of spermidine administration. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The paper investigates the toxicity of nano-indium-tin oxide in rats and does not report any kinetic parameters for spermidine. |
| PGx | Liu_2024 | not_relevant | 0 | 0 | The study reports genetic causal associations with epilepsy using metabolites (including spermidine) as exposures, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of spermidine as a drug. |
| popPK | Lv_2025 | irrelevant | 0 | 0 | The paper is a review on collectins (MBL, SP-A, SP-D, CL-11) and does not mention or report any toxicokinetic parameters for spermidine. |
| popPK | Madan_2020 | irrelevant | 0 | 0 | The paper is a review of Surfactant Protein D (SP-D) and its interactions with fungal pathogens, containing no toxicokinetic parameters for spermidine. |
| popPK | Madhukaran_2016 | irrelevant | 0 | 0 | The paper is a review of collectins and C1q in pregnancy and does not mention spermidine or report any kinetic parameters for it. |
| popPK | Mapindra_2025 | irrelevant | 0 | 0 | The paper is a review of Surfactant Protein-A and RSV infection in infants and contains no kinetic parameters for spermidine. |
| PGx | Matsunami_2020 | not_relevant | 0 | 0 | The study analyzes metabolic responses to osmotic stress in plants and does not involve human pharmacogenomics or drug PK/PD. |
| popPK | McGrath_2026 | irrelevant | 0 | 0 | The paper is a review of sorbent peritoneal dialysis devices and does not contain any kinetic parameters or data for spermidine. |
| PGx | Michael_2016 | not_relevant | 0 | 0 | The paper is a review on the biosynthesis and evolution of polyamines, not a pharmacogenomic study on spermidine pharmacokinetics or pharmacodynamics. |
| popPK | Milad_2021 | irrelevant | 0 | 0 | The paper investigates surfactant homeostasis and inflammation in mice following cigarette smoke exposure and contains no data or parameters regarding spermidine toxicokinetics. |
| PGx | Miolo_2016 | not_relevant | 0 | 0 | The study identifies a metabolite (spermidine) as a biomarker for treatment response to trastuzumab-paclitaxel and does not report a pharmacogenomic effect (gene variant -&gt; PK/PD change) for spermidine as a drug. |
| popPK | Miyamura_1994 | irrelevant | 0 | 0 | The paper focuses on surfactant proteins A and D in human amniotic fluid and does not report any kinetic parameters for spermidine. |
| PGx | Montesinos-Pereira_2014 | not_relevant | 0 | 0 | The study investigates plant physiology and polyamine metabolism in tomato cultivars under water stress, not human pharmacogenomics of spermidine as a drug. |
| popPK | Nabipur_2025 | irrelevant | 0 | 0 | The paper is a review on bioaerosols and airway diseases and does not contain any toxicokinetic parameters for spermidine. |
| PGx | Nahar_2016 | not_relevant | 0 | 0 | The paper studies cadmium toxicity and polyamine effects in mung bean plants, not human pharmacogenomics of spermidine. |
| PGx | Nakanishi_2024 | not_relevant | 1 | 0 | The paper is a review of the hypusine circuit and eIF5A, discussing genetic variants in hypusination enzymes, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of spermidine itself. |
| PGx | Naveed_2025 | not_relevant | 0 | 0 | The study investigates the effects of plant extracts on hyperuricemia in mice and does not report any pharmacogenomic associations (gene variants changing PK/PD) for spermidine or any other drug. |
| PGx | Niechcial_2020 | not_relevant | 4 | 5 | The paper reports a pharmacodynamic enhancement of the drug's effect based on genotype, but does not report a change in the pharmacokinetic parameters of the drug itself nor a precise quantitative effect size for the PD parameter change. |
| popPK | Ostermann_2021 | irrelevant | 0 | 0 | The paper focuses on the immunology of Alpha-1 antitrypsin deficiency in mice and does not report toxicokinetic parameters for spermidine. |
| PGx | Pagès_2007 | not_relevant | 0 | 0 | The paper studies bacterial adaptation to cadmium toxicity and mentions spermidine metabolism, but does not report a pharmacogenomic effect on the PK or PD of spermidine as a drug. |
| popPK | Patel_1990 | irrelevant | 0 | 0 | The paper reports kinetic parameters (MCR, PR) for the substance calcitriol, not spermidine; spermidine is a co-exposure used to test effects on calcitriol metabolism. |
| PGx | Poulin_1989 | not_relevant | 0 | 0 | The paper studies the effect of the drug AOAP on cell growth and polyamine metabolism in different cell lines (L1210 vs D-R), but it does not report pharmacogenomic effects of gene variants on the PK/PD parameters of spermidine itself. |
| PGx | Poyraz_2026 | not_relevant | 0 | 0 | The paper investigates metabolic and transcriptional adaptations in chemoresistant breast cancer cells, not the pharmacogenomic impact of specific gene variants on the pharmacokinetics or pharmacodynamics of spermidine. |
| PGx | Pál_2019 | not_relevant | 0 | 0 | The paper studies plant biology and the role of Rht genes on polyamine metabolism in wheat, which is not a human pharmacogenomic study of a drug. |
| PGx | Pál_2025 | not_relevant | 0 | 0 | The study investigates polyamine metabolism in wheat plants (botany) and does not report on human pharmacogenomics or the PK/PD of spermidine as a drug. |
| popPK | Quero_2021 | irrelevant | 0 | 0 | The paper discusses surgical outcomes for ampullary carcinomas and contains no kinetic data for spermidine. |
| PGx | Raj_2013 | not_relevant | 1 | 2 | The paper analyzes the interaction between dietary polyamines and treatment efficacy, but does not report how a gene variant (ODC1) alters the PK or PD of spermidine. |
| popPK | Ranxhi_2026 | irrelevant | 0 | 0 | The paper is a narrative review of polyamine roles in neurodegenerative diseases and contains no quantitative toxicokinetic parameters (half-life, clearance, partition coefficients) for spermidine. |
| PGx | Rastogi_1991 | not_relevant | 0 | 0 | The paper studies polyamine metabolism in tomato fruit, which is a botanical/agricultural study and not a clinical pharmacogenomic study of human drug pharmacokinetics or pharmacodynamics. |
| popPK | Rathe_2017 | irrelevant | 0 | 0 | The paper investigates surfactant protein-D in children with leukemia and does not contain any data regarding spermidine. |
| popPK | Reid_1994 | irrelevant | 0 | 0 | The paper discusses mammalian lectins and complement activation mechanisms and does not mention spermidine or provide any toxicokinetic parameters for it. |
| popPK | Ren_2018 | irrelevant | 0 | 0 | The paper is a review discussing autophagy and cardiovascular aging, mentioning spermidine only as an autophagy inducer without reporting any quantitative toxicokinetic parameters. |
| popPK | Rollins-Smith_2019 | irrelevant | 0 | 0 | The paper focuses on the immunomodulatory effects of spermidine produced by a fungus, containing no quantitative toxicokinetic parameters (e.g., half-life, clearance) for the substance. |
| popPK | Rollins-Smith_2022 | irrelevant | 0 | 0 | The paper focuses on the immunological effect of fungal metabolites (including spermidine) on lymphocytes, not on the pharmacokinetic or toxicokinetic disposition of spermidine. |
| popPK | Rudnicki_2024 | irrelevant | 0 | 0 | The study focuses on the electrochemical analysis of phenylethylamine and uses spermidine only as a co-exposure to check for interference, providing no toxicokinetic parameters for spermidine. |
| popPK | Sano_2005 | irrelevant | 0 | 0 | The paper discusses pulmonary collectins (SP-A and SP-D) and innate immunity, containing no data or kinetic parameters for spermidine. |
| popPK | Sano_2006 | irrelevant | 0 | 0 | The paper investigates the immunological function of lung collectins (SP-A and SP-D) and contains no data or parameters related to the toxicokinetics of spermidine. |
| PGx | Santos-Gómez_2025 | not_relevant | 0 | 0 | The paper reports the pharmacodynamic efficacy of spermidine treatment in GRIN2B variants but does not report pharmacogenomic effects on PK or PD parameters of spermidine itself. |
| popPK | Schophuizen_2013 | irrelevant | 1 | 2 | The paper reports inhibitory kinetics (Ki/IC50) for spermidine acting on an organic cation transporter, not the toxicokinetic disposition parameters (clearance, half-life, distribution) of spermidine itself. |
| popPK | Schultz_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of DFMO (eflornithine), and spermidine is only mentioned as a polyamine metabolite whose levels decreased due to DFMO treatment, without providing kinetic parameters for spermidine itself. |
| popPK | Shekh-Ahmad_2015 | irrelevant | 0 | 0 | The paper studies sec-butylpropylacetamide (SPD), which is a different chemical substance, not the polyamine spermidine. |
| popPK | Sherman_1982 | irrelevant | 0 | 0 | The paper focuses on the toxicokinetics of fibronectin, and spermidine is only mentioned as a substance tested for its lack of effect on fibronectin clearance. |
| PGx | Signoretti_2026 | not_relevant | 0 | 0 | The paper reports that a G6PD variant alters spermidine levels in the context of lung fibrosis, but it does not report a pharmacokinetic or pharmacodynamic effect of spermidine itself being modified by the genotype. |
| popPK | Silveyra_2012 | irrelevant | 0 | 0 | The paper is a review on genetic variants of surfactant proteins A and D (collectins) and their association with lung disease, containing no data on the polyamine spermidine or its toxicokinetics. |
| popPK | Sorensen_2007 | irrelevant | 0 | 0 | The paper is a review on surfactant proteins A and D in pulmonary disease and contains no kinetic data for spermidine. |
| PGx | Stewart_2023 | not_relevant | 1 | 0 | The paper describes a therapeutic intervention for a monogenic disease (SRS) and the resulting phenotypic reversal, rather than reporting a pharmacogenomic effect where a variant alters the PK/PD of a specific drug in the general population. |
| PGx | Su_2025 | not_relevant | 0 | 0 | The paper studies the toxicity of spermidine in yeast models based on mitochondrial genetics and strain differences, not human pharmacogenomics affecting PK/PD parameters. |
| PGx | Tajti_2019 | not_relevant | 0 | 0 | The paper investigates the effects of polyamine treatment on plant hormone levels in Arabidopsis mutants, not a pharmacogenomic effect on a human pharmacokinetic or pharmacodynamic parameter for spermidine. |
| popPK | Tao_2023 | irrelevant | 0 | 0 | The paper investigates the role of spermine synthase and polyamine levels in Tauopathy using Drosophila and cell models, but reports no quantitative toxicokinetic parameters (half-life, clearance, distribution) for spermidine. |
| PGx | Tao_2026 | not_relevant | 2 | 5 | The study investigates metabolic phenotypes and the therapeutic effect of phenylbutyrate in Snyder-Robinson syndrome, but does not report pharmacokinetic parameters (like AUC, CL) or specific pharmacodynamic effect sizes for spermidine itself. |
| popPK | Tati_2014 | irrelevant | 0 | 0 | The paper studies the fungicidal efficacy of a histatin-spermidine conjugate as a drug, not the toxicokinetic parameters of spermidine itself. |
| popPK | Thorup_2026 | irrelevant | 0 | 0 | The paper is a cross-sectional exposure study reporting static concentrations of spermidine in plasma and muscle, containing no quantitative kinetic parameters such as half-life, clearance, or rate constants. |
| PGx | Tkachenko_2017 | not_relevant | 0 | 0 | The paper describes bacterial genetics and antibiotic tolerance mechanisms in E. coli, not human pharmacogenomics of spermidine. |
| popPK | Ul_2026 | irrelevant | 0 | 0 | The paper is an epidemiological survey analyzing associations between psychological distress and cannabis use modalities; it contains no kinetic parameters for spermidine. |
| PGx | VanSickle_2025 | not_relevant | 0 | 0 | The paper describes specimen collection and biobanking protocols for polyaminopathies and does not report any pharmacogenomic effects on the PK or PD of spermidine. |
| PGx | Vaquero-Lorenzo_2014 | not_relevant | 0 | 0 | The paper investigates the association between a gene polymorphism and a disease state (alcohol use disorder), not the effect of genotype on the pharmacokinetic or pharmacodynamic parameters of spermidine. |
| popPK | Varghese_2020 | irrelevant | 0 | 0 | The paper is a narrative review on dietary polyphenols and mitophagy mechanisms that does not report any quantitative toxicokinetic parameters for spermidine. |
| popPK | Vasiliu_2023 | irrelevant | 0 | 0 | The paper is a review of the pharmacogenetics of antipsychotics and does not contain any data, parameters, or even a mention of spermidine. |
| PGx | Vemula_2019 | not_relevant | 0 | 0 | The paper investigates arginine metabolism in a tauopathy mouse model, not the pharmacokinetics or pharmacodynamics of spermidine as a drug. |
| PGx | Vemula_2020 | not_relevant | 0 | 0 | The paper studies arginine metabolism and polyamine levels in Alzheimer's mouse models, not the pharmacokinetics or pharmacodynamics of spermidine as a drug in relation to specific gene variants. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper reports on the immunological effects of spermidine (enhancing T cell immunity) and qualitative accumulation sites, but provides no quantitative toxicokinetic parameters such as half-life, clearance, or partition coefficients. |
| popPK | Watson_2019 | irrelevant | 0 | 0 | The paper is a review on the structure and immune function of surfactant proteins A and D, and contains no kinetic data for spermidine. |
| popPK | Watson_2020 | irrelevant | 0 | 0 | The paper is a review of surfactant proteins A and D and contains no information on spermidine. |
| PGx | Wen_2026 | not_relevant | 0 | 0 | The paper reports plant physiology and carbon metabolism in wheat, not human pharmacogenomics or drug PK/PD. |
| popPK | Whitsett_2005 | irrelevant | 0 | 0 | The paper discusses surfactant proteins in lung host defense and does not mention spermidine or any of its kinetic parameters. |
| popPK | Willemsen_2019 | irrelevant | 0 | 0 | The paper investigates drug-induced interstitial lung disease and reports pharmacokinetics for everolimus, but contains no kinetic parameters for spermidine. |
| popPK | Wortha_2024 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study associating static plasma spermidine levels with sleep and brain health markers, reporting no kinetic parameters such as half-life, clearance, or distribution volume. |
| popPK | Wright_1995 | irrelevant | 0 | 0 | The paper investigates surfactant lipids and proteins in alveolar macrophages in vitro and does not report any kinetic parameters for spermidine. |
| popPK | Wright_2005 | irrelevant | 0 | 0 | The paper is a review of surfactant proteins SP-A and SP-D and does not contain any toxicokinetic data for spermidine. |
| popPK | Wyatt_2012 | irrelevant | 0 | 0 | The paper studies lung injury caused by MAA-adducted proteins (BSA and surfactant proteins) in mice and does not report any toxicokinetic parameters for spermidine. |
| PGx | Yang_2025 | not_relevant | 0 | 0 | The paper concerns plant physiology (creeping bentgrass heat tolerance) and endogenous polyamine levels, not human pharmacogenomics or drug pharmacokinetics. |
| popPK | Yeter_2024 | irrelevant | 0 | 0 | The paper is a clinical study on peritoneal dialysis outcomes in humans and does not report any toxicokinetic parameters for spermidine. |
| PGx | Yorgan_2024 | not_relevant | 0 | 0 | The paper studies a genetic variant affecting bone biology and polyamine metabolism, not the PK/PD parameters of spermidine as a drug. |
| popPK | Yu_2025_2 | irrelevant | 0 | 0 | The paper investigates surfactant protein D and ovalbumin in mice, with no mention of spermidine or its kinetic parameters. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper investigates the clearance of Staphylococcus aureus bacteria from the ocular surface, not the toxicokinetics of spermidine. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper describes chemical adduct formation and cytotoxicity of EEA, not the impact of genetic variants on spermidine pharmacokinetics or pharmacodynamics. |
| PGx | Zhao_2022 | not_relevant | 0 | 0 | The paper focuses on plant physiology and cold resistance in maize, investigating polyamine (spermidine) levels as physiological markers of stress response rather than as pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Zlotnikov_2025 | irrelevant | 0 | 0 | The paper studies L-asparaginase conjugated with spermidine for targeted delivery; spermidine acts as a ligand for the conjugate, not as the subject of toxicokinetic analysis, and no kinetic parameters (half-life, clearance, etc.) for spermidine itself are reported. |
| PGx | de_2020 | not_relevant | 0 | 0 | The paper investigates metabolic responses in sorghum plants (botany), not human pharmacogenomics or pharmacokinetics of spermidine as a drug. |
| popPK | de_2021 | irrelevant | 0 | 0 | The paper investigates cellular autophagy flux and protein receptor clearance in mouse cells, reporting no pharmacokinetic parameters (half-life, clearance, volume of distribution) for the substance spermidine. |
| popPK | le_2004 | irrelevant | 0 | 0 | The paper is a clinical study on peritoneal dialysis regimens and does not report any toxicokinetic parameters for spermidine. |
| popPK | van_2001 | irrelevant | 0 | 0 | The paper focuses on the function and localization of pulmonary surfactant proteins A and D (collectins), which are unrelated to the polyamine spermidine. |
| popPK | van_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for sulfasalazine, methotrexate, and GLPG3970, but does not report any kinetic parameters for spermidine. |
| PGx | van_2026 | not_relevant | 2 | 5 | The paper reports how the ATP13A4 gene variant affects the pharmacokinetics (extracellular levels/uptake) and pharmacodynamics (synaptogenesis) of spermidine, but the text provided does not specify that spermidine is treated as a drug in the context of standard pharmacogenomic studies, nor does it quantify the effect on standard PK parameters (like AUC) or PD parameters (like receptor affinity) in the way typical pharmacogenomics papers do for approved drugs. It focuses on endogenous levels and developmental biology rather than drug response. |
| PGx | von_2026 | not_relevant | 0 | 0 | The paper is a perspective on plant breeding and precision agriculture, discussing genetic variation in rice enzymes, not human pharmacogenomics or clinical PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bspermidine%5D&amp;body=Drug%3A%20spermidine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_spermidine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
