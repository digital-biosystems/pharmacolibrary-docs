<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Bufuralol&quot;}]"></div>

# Bufuralol

- **generic name:** Bufuralol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06726](https://go.drugbank.com/drugs/DB06726) · **PubChem:** [CID 71733](https://pubchem.ncbi.nlm.nih.gov/compound/71733)
- **molar mass:** 261.3593 g/mol (C16H23NO2) — DrugBank
- **groups:** experimental

## About

**Description.** Bufuralol is a new, non-selective -adrenoceptor blocking agent.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB06726">DrugBank DB06726</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=bufuralol).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRB1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 17:39 | 0:02 | 0/0/0 | 0/0/0 | 0/0/0 | 2,210/152 | einfracz / qwen3.8-27b | 23 | 4/12 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 551 matched, 233 returned
- **screened:** 12  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_40 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chatterjee_2003.pdf` | Chatterjee P et al., Human cytochrome p450 inhibition and me…, Drug metabolism and disposi… (2003) | pd | 5 | [10.1124/dmd.31.11.1391](https://doi.org/10.1124/dmd.31.11.1391) | [14570772](https://www.ncbi.nlm.nih.gov/pubmed/14570772) | metadata signals extractable PD data (IC50) |
| `Hu_2016.pdf` | Hu SX et al., Assessment of inhibition of porcine hep…, Veterinary journal (London,… (2016) | pd | 5 | [10.1016/j.tvjl.2016.03.011](https://doi.org/10.1016/j.tvjl.2016.03.011) | [27053015](https://www.ncbi.nlm.nih.gov/pubmed/27053015) | metadata signals extractable PD data (IC50) |
| `Emoto_2005.pdf` | Emoto C et al., In vitro inhibitory effect of 1-aminobe…, Drug metabolism and pharmac… (2005) | pd | 4 | [10.2133/dmpk.20.351](https://doi.org/10.2133/dmpk.20.351) | [16272753](https://www.ncbi.nlm.nih.gov/pubmed/16272753) | metadata signals extractable PD data (IC50) |
| `Fasinu_2013.pdf` | Fasinu PS et al., The potential of Hypoxis hemerocallidea…, Pharmaceutical biology (2013) | pd | 4 | [10.3109/13880209.2013.796393](https://doi.org/10.3109/13880209.2013.796393) | [23844611](https://www.ncbi.nlm.nih.gov/pubmed/23844611) | metadata signals extractable PD data (IC50) |
| `Glass_2019.pdf` | Glass SM et al., Rolapitant Is a Reversible Inhibitor of…, Drug metabolism and disposi… (2019) | pd | 4 | [10.1124/dmd.118.085928](https://doi.org/10.1124/dmd.118.085928) | [30952677](https://www.ncbi.nlm.nih.gov/pubmed/30952677) | metadata signals extractable PD data (IC50) |
| `Jönsson_1995.pdf` | Jönsson G et al., Budesonide is metabolized by cytochrome…, Drug metabolism and disposi… (1995) | pd | 4 |  | [7720517](https://www.ncbi.nlm.nih.gov/pubmed/7720517) | metadata signals extractable PD data (IC50) |
| `Peng_2015.pdf` | Peng Y et al., A comprehensive assay for nine major cy…, Xenobiotica; the fate of fo… (2015) | pd | 4 | [10.3109/00498254.2015.1036954](https://doi.org/10.3109/00498254.2015.1036954) | [26007223](https://www.ncbi.nlm.nih.gov/pubmed/26007223) | metadata signals extractable PD data (IC50) |
| `Speirs_1986.pdf` | Speirs CJ et al., Quinidine and the identification of dru…, British journal of clinical… (1986) | pd | 4 | [10.1111/j.1365-2125.1986.tb02969.x](https://doi.org/10.1111/j.1365-2125.1986.tb02969.x) | [3567021](https://www.ncbi.nlm.nih.gov/pubmed/3567021) | metadata signals extractable PD data (IC50) |
| `Takanohashi_2010.pdf` | Takanohashi T et al., Inhibition of human liver microsomal CY…, The Journal of pharmacy and… (2010) | pd | 4 | [10.1211/jpp.62.05.0005](https://doi.org/10.1211/jpp.62.05.0005) | [20609060](https://www.ncbi.nlm.nih.gov/pubmed/20609060) | metadata signals extractable PD data (IC50) |
| `Tu_1996.pdf` | Tu ZG et al., Inhibitory effects of quinidine and qui…, Zhongguo yao li xue bao = A… (1996) | pd | 4 |  | [9863152](https://www.ncbi.nlm.nih.gov/pubmed/9863152) | metadata signals extractable PD data (IC50) |
| `Weaver_2003.pdf` | Weaver R et al., Cytochrome P450 inhibition using recomb…, Drug metabolism and disposi… (2003) | pd | 4 | [10.1124/dmd.31.7.955](https://doi.org/10.1124/dmd.31.7.955) | [12814974](https://www.ncbi.nlm.nih.gov/pubmed/12814974) | metadata signals extractable PD data (IC50) |
| `Yamamoto_2003.pdf` | Yamamoto T et al., High-throughput screening to estimate s…, Xenobiotica; the fate of fo… (2003) | pd | 4 | [10.1080/0049825031000140887](https://doi.org/10.1080/0049825031000140887) | [12936703](https://www.ncbi.nlm.nih.gov/pubmed/12936703) | metadata signals extractable PD data (IC50) |
| `He_2002.pdf` | He N et al., Inhibitory effects of H1-antihistamines…, European journal of clinica… (2002) | pgx | 8 | [10.1007/s00228-001-0399-0](https://doi.org/10.1007/s00228-001-0399-0) | [11936702](https://www.ncbi.nlm.nih.gov/pubmed/11936702) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Obach_1998.pdf` | Obach RS et al., Cytochrome P4502D6 catalyzes the O-deme…, Drug metabolism and disposi… (1998) | pgx | 8 |  | [9698290](https://www.ncbi.nlm.nih.gov/pubmed/9698290) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Paulson_1999.pdf` | Paulson SK et al., Evidence for polymorphism in the canine…, Drug metabolism and disposi… (1999) | pgx | 8 |  | [10497139](https://www.ncbi.nlm.nih.gov/pubmed/10497139) | metadata signals extractable PGX data (CYP2B11, PK/PD-context) |
| `van_2021.pdf` | van der Lee M et al., Substrate specificity of CYP2D6 genetic…, Pharmacogenomics (2021) | pgx | 8 | [10.2217/pgs-2021-0093](https://doi.org/10.2217/pgs-2021-0093) | [34569808](https://www.ncbi.nlm.nih.gov/pubmed/34569808) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Basińska-Ziobroń_2015.pdf` | Basińska-Ziobroń A et al., Inhibition of human cytochrome P450 iso…, Pharmacological reports : PR (2015) | pgx | 7 | [10.1016/j.pharep.2015.04.005](https://doi.org/10.1016/j.pharep.2015.04.005) | [26481538](https://www.ncbi.nlm.nih.gov/pubmed/26481538) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Cho_2014.pdf` | Cho DY et al., Selective inhibition of cytochrome P450…, Drug metabolism and disposi… (2014) | pgx | 7 | [10.1124/dmd.113.054296](https://doi.org/10.1124/dmd.113.054296) | [24167220](https://www.ncbi.nlm.nih.gov/pubmed/24167220) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Dalmadi_2003.pdf` | Dalmadi B et al., Identification of metabolic pathways in…, Drug metabolism and disposi… (2003) | pgx | 7 | [10.1124/dmd.31.5.631](https://doi.org/10.1124/dmd.31.5.631) | [12695352](https://www.ncbi.nlm.nih.gov/pubmed/12695352) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Foti_2004.pdf` | Foti RS et al., Impact of incubation conditions on bufu…, Drug metabolism and disposi… (2004) | pgx | 7 | [10.1124/dmd.32.3.295](https://doi.org/10.1124/dmd.32.3.295) | [14977863](https://www.ncbi.nlm.nih.gov/pubmed/14977863) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Hanioka_1998.pdf` | Hanioka N et al., In vitro biotransformation of atrazine…, Chemico-biological interact… (1998) | pgx | 7 | [10.1016/s0009-2797(98)00086-6](https://doi.org/10.1016/s0009-2797(98)00086-6) | [9920461](https://www.ncbi.nlm.nih.gov/pubmed/9920461) | metadata signals extractable PGX data (CYP2B1, PK/PD-context) |
| `Jacobsen_2000.pdf` | Jacobsen W et al., In vitro evaluation of the disposition…, Drug metabolism and disposi… (2000) | pgx | 7 |  | [11038163](https://www.ncbi.nlm.nih.gov/pubmed/11038163) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Li_2004.pdf` | Li XQ et al., Comparison of inhibitory effects of the…, Drug metabolism and disposi… (2004) | pgx | 7 | [10.1124/dmd.32.8.821](https://doi.org/10.1124/dmd.32.8.821) | [15258107](https://www.ncbi.nlm.nih.gov/pubmed/15258107) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Lu_2003.pdf` | Lu P et al., Mechanism-based inhibition of human liv…, Drug metabolism and disposi… (2003) | pgx | 7 | [10.1124/dmd.31.11.1352](https://doi.org/10.1124/dmd.31.11.1352) | [14570767](https://www.ncbi.nlm.nih.gov/pubmed/14570767) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Ma_2000.pdf` | Ma B et al., Drug interactions with calcium channel…, Drug metabolism and disposi… (2000) | pgx | 7 |  | [10640508](https://www.ncbi.nlm.nih.gov/pubmed/10640508) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Mills_2010.pdf` | Mills BM et al., Current cytochrome P450 phenotyping met…, Drug metabolism and disposi… (2010) | pgx | 7 | [10.1124/dmd.109.030429](https://doi.org/10.1124/dmd.109.030429) | [20007294](https://www.ncbi.nlm.nih.gov/pubmed/20007294) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Selvakumar_2014.pdf` | Selvakumar S et al., Expression and characterization of cyno…, Drug metabolism and disposi… (2014) | pgx | 7 | [10.1124/dmd.113.055491](https://doi.org/10.1124/dmd.113.055491) | [24335510](https://www.ncbi.nlm.nih.gov/pubmed/24335510) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Stringer_2009.pdf` | Stringer RA et al., Evaluation of recombinant cytochrome P4…, Drug metabolism and disposi… (2009) | pgx | 7 | [10.1124/dmd.108.024810](https://doi.org/10.1124/dmd.108.024810) | [19196847](https://www.ncbi.nlm.nih.gov/pubmed/19196847) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Sun_2015.pdf` | Sun J et al., Guanfu base A, an antiarrhythmic alkalo…, Drug metabolism and disposi… (2015) | pgx | 7 | [10.1124/dmd.114.060905](https://doi.org/10.1124/dmd.114.060905) | [25681130](https://www.ncbi.nlm.nih.gov/pubmed/25681130) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Uehara_2022.pdf` | Uehara S et al., Cytochrome P450s in chimeric mice with…, Advances in pharmacology (S… (2022) | pgx | 7 | [10.1016/bs.apha.2022.05.004](https://doi.org/10.1016/bs.apha.2022.05.004) | [35953159](https://www.ncbi.nlm.nih.gov/pubmed/35953159) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |
| `Don_2020.pdf` | Don CG et al., Deciphering Reaction Determinants of Al…, Journal of chemical informa… (2020) | pgx | 5 | [10.1021/acs.jcim.0c01091](https://doi.org/10.1021/acs.jcim.0c01091) | [33269921](https://www.ncbi.nlm.nih.gov/pubmed/33269921) | metadata signals extractable PGX data (CYP2D6) |
| `Granvil_2002.pdf` | Granvil CP et al., 4-Hydroxylation of debrisoquine by huma…, The Journal of pharmacology… (2002) | pgx | 5 | [10.1124/jpet.301.3.1025](https://doi.org/10.1124/jpet.301.3.1025) | [12023534](https://www.ncbi.nlm.nih.gov/pubmed/12023534) | metadata signals extractable PGX data (CYP1A1) |
| `Jukic_2018.pdf` | Jukic MM et al., Functional characterization of CYP2D7 g…, Pharmacogenomics (2018) | pgx | 5 | [10.2217/pgs-2018-0065](https://doi.org/10.2217/pgs-2018-0065) | [30040020](https://www.ncbi.nlm.nih.gov/pubmed/30040020) | metadata signals extractable PGX data (CYP2D7) |
| `Kim_2013.pdf` | Kim J et al., Functional influence of human CYP2D6 al…, Archives of pharmacal resea… (2013) | pgx | 5 | [10.1007/s12272-013-0212-5](https://doi.org/10.1007/s12272-013-0212-5) | [23897164](https://www.ncbi.nlm.nih.gov/pubmed/23897164) | metadata signals extractable PGX data (CYP2D6) |
| `McCarty_2021.pdf` | McCarty KD et al., Tryptophan-75 Is a Low-Energy Channel-G…, Drug metabolism and disposi… (2021) | pgx | 5 | [10.1124/dmd.120.000274](https://doi.org/10.1124/dmd.120.000274) | [33376147](https://www.ncbi.nlm.nih.gov/pubmed/33376147) | metadata signals extractable PGX data (CYP2D6) |
| `Oscarson_1997.pdf` | Oscarson M et al., A combination of mutations in the CYP2D…, Molecular pharmacology (1997) | pgx | 5 | [10.1124/mol.52.6.1034](https://doi.org/10.1124/mol.52.6.1034) | [9415713](https://www.ncbi.nlm.nih.gov/pubmed/9415713) | metadata signals extractable PGX data (CYP2D6*17) |
| `Pritchard_1998.pdf` | Pritchard MP et al., Functional co-expression of CYP2D6 and…, Pharmacogenetics (1998) | pgx | 5 | [10.1097/00008571-199802000-00005](https://doi.org/10.1097/00008571-199802000-00005) | [9511179](https://www.ncbi.nlm.nih.gov/pubmed/9511179) | metadata signals extractable PGX data (CYP2D6) |
| `Roussel_1998.pdf` | Roussel F et al., Expression and characterization of cani…, Archives of biochemistry an… (1998) | pgx | 5 | [10.1006/abbi.1998.0801](https://doi.org/10.1006/abbi.1998.0801) | [9721180](https://www.ncbi.nlm.nih.gov/pubmed/9721180) | metadata signals extractable PGX data (CYP2D15) |
| `Sandee_2010.pdf` | Sandee D et al., Effects of genetic variants of human P4…, Pharmacogenetics and genomi… (2010) | pgx | 5 | [10.1097/FPC.0b013e32833f4f9b](https://doi.org/10.1097/FPC.0b013e32833f4f9b) | [20940534](https://www.ncbi.nlm.nih.gov/pubmed/20940534) | metadata signals extractable PGX data (CYP2D6) |
| `Uno_2015.pdf` | Uno Y et al., CYP2D44 polymorphisms in cynomolgus and…, Molecular biology reports (2015) | pgx | 5 | [10.1007/s11033-015-3863-0](https://doi.org/10.1007/s11033-015-3863-0) | [25682269](https://www.ncbi.nlm.nih.gov/pubmed/25682269) | metadata signals extractable PGX data (CYP2D44) |

<sub>queue written 2026-12-07 17:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ando_1998 | not_relevant | 0 | 0 | The study investigates non-specific CYP450 inhibition by a platinum agent and does not report pharmacogenomic effects on bufuralol. |
| popPK | Atkinson_2005 | irrelevant | 0 | 0 | Bufuralol is used as a probe substrate in an in vitro assay for CYP2D6 inhibition, not for the determination of its own pharmacokinetic parameters. |
| PGx | Balant-Gorgia_1982 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of amitriptyline; bufuralol is used only as a probe drug for phenotyping, not as the primary drug whose PK/PD is being analyzed. |
| popPK | Balant_1976 | irrelevant | 2 | 1 | The study focuses on a pharmacogenetic abnormality in a single subject and reports only a qualitative comparison of half-lives without providing quantitative population PK parameters (CL, V, etc.) for the general population. |
| PGx | Balant_1976 | not_relevant | 4 | 5 | The paper reports a suspected pharmacogenetic case of altered half-life for bufuralol, but lacks specific genetic data (variant/genotype) required to confirm a pharmacogenomic effect. |
| popPK | Balant_1978 | irrelevant | 0 | 0 | no_text gate: only 38 chars of text extracted (&lt; 400) |
| popPK | Balant_1980 | irrelevant | 5 | 0 | The abstract describes qualitative trends (increased AUC, decreased presystemic biotransformation) but does not provide any specific quantitative values for clearance, volume of distribution, or half-life in the provided text. |
| popPK | Balant_1983 | relevant | 8 | 0 | The paper reports that pharmacokinetic parameters (clearance, AUC) for bufuralol were determined in human subjects with renal insufficiency, but the specific numeric values are not provided in the text. |
| PGx | Basińska-Ziobroń_2015 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (inhibition of CYP2D6 by levomepromazine) in vitro and does not report any pharmacogenomic effects (gene variants) on bufuralol. |
| popPK | Bogni_2005 | irrelevant | 1 | 0 | The study is an in vitro mechanistic investigation of CYP2D6 metabolism using cell lines and does not report in vivo pharmacokinetic parameters such as clearance or volume for bufuralol. |
| popPK | Boobis_1984 | irrelevant | 0 | 0 | The paper is a review on human cytochromes P-450 that mentions bufuralol only as a substrate for oxidation studies, without reporting any quantitative pharmacokinetic parameters (CL, V, etc.). |
| PGx | Boobis_1984 | not_relevant | 2 | 0 | The text mentions bufuralol only as a compound investigated in cross-inhibition studies to characterize the debrisoquine isozyme, but it does not report a specific pharmacogenomic effect on a PK or PD parameter for bufuralol. |
| PGx | Boobis_1985 | not_relevant | 2 | 10 | The paper reports in vitro enzyme kinetics and competitive inhibition between drugs, but does not analyze specific genetic variants/genotypes or their impact on pharmacokinetic parameters in human subjects. |
| PGx | Cai_2012 | not_relevant | 0 | 0 | The paper describes the characterization of an avian CYP2D49 enzyme in chickens, not a pharmacogenomic effect in humans. |
| popPK | Cai_2016 | irrelevant | 0 | 0 | The study is an in-vitro functional characterization of CYP2D6 variants measuring intrinsic clearance, not a pharmacokinetic study reporting disposition parameters for bufuralol in vivo. |
| popPK | Cannady_2015 | irrelevant | 0 | 0 | The study investigates the drug interactions of evacetrapib with midazolam and tolbutamide, and does not mention or report pharmacokinetic data for bufuralol. |
| popPK | Capponi_1977 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of renin release from rat kidney slices, not a pharmacokinetic study, and bufuralol is only one of many beta-blockers tested. |
| PGx | Cho_2014 | not_relevant | 1 | 0 | The paper investigates a drug-drug interaction (inhibition of CYP2D6 by Sarpogrelate), not a pharmacogenomic effect (e.g., CYP2D6 genotype/phenotype) on Bufuralol's PK/PD. |
| PGx | Crespi_1991 | not_relevant | 2 | 0 | The study focuses on the activation of tobacco nitrosamines (NNK) by CYP2D6 and mentions bufuralol only as a control substrate to validate the cell line's CYP2D6 activity, without reporting pharmacokinetic or pharmacodynamic parameters of bufuralol itself. |
| PGx | Crespi_2006 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring bufuralol 1'-hydroxylation but does not report pharmacogenomic effects of gene variants on PK/PD parameters in vivo. |
| popPK | Dalmadi_2003 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of tolperisone, and bufuralol is only used as a substrate for a CYP2D6 inhibition assay, not as the subject drug for PK parameter modeling. |
| PGx | Dalmadi_2003 | not_relevant | 0 | 0 | The paper studies the metabolism of tolperisone; bufuralol is only used as a substrate for inhibition studies, and no pharmacogenomic effects on its PK/PD are reported. |
| PGx | Danek_2022 | not_relevant | 0 | 0 | The paper investigates how lurasidone alters CYP2D expression; it does not report how a CYP2D gene variant/genotype alters the PK/PD of bufuralol or lurasidone. |
| PGx | Dayer_1983 | not_relevant | 6 | 2 | The text confirms the pharmacogenomic link and qualitative difference in plasma concentrations but lacks the quantitative PK/PD parameter values or effect size fitting required for extraction. |
| popPK | Dayer_1985 | relevant | 7 | 0 | The study reports pharmacokinetics of bufuralol in humans but provides no quantitative disposition parameters (clearance, volume, half-life) in the text; it only mentions a bioavailability value of 43%. |
| popPK | Dayer_1986 | relevant | 8 | 0 | The study reports qualitative pharmacokinetic findings and a single isomeric ratio (1.84) but lacks explicit numeric values for standard disposition parameters like clearance, volume, or half-life. |
| PGx | Dayer_1989 | not_relevant | 2 | 10 | The paper investigates the metabolism of dextromethorphan, using bufuralol only as an inhibitor to characterize the enzyme, rather than reporting a pharmacokinetic or pharmacodynamic effect of a gene variant on bufuralol itself. |
| PGx | Dierks_2001 | not_relevant | 0 | 0 | This is a methodology paper describing an in vitro assay for CYP activity; it does not report clinical pharmacogenomic effects on bufuralol PK/PD parameters. |
| PGx | Distlerath_1985 | not_relevant | 2 | 0 | The paper characterizes the P-450 enzyme forms that metabolize bufuralol but does not report in vivo pharmacokinetic or pharmacodynamic parameters (e.g., AUC, clearance) in relation to genetic variants. |
| PGx | Don_2020 | not_relevant | 1 | 1 | The paper focuses on computational simulations (Metadynamics/QM/MM) of CYP2D6 enzyme kinetics and does not report in vivo clinical data for bufuralol pharmacokinetics or pharmacodynamics. |
| PGx | Fasinu_2013 | not_relevant | 0 | 0 | The paper discusses herb-drug interactions for Hypoxis hemerocallidea and does not mention bufuralol or any pharmacogenomic effects. |
| popPK | Feng_2017_PAGE | irrelevant | 1 | 0 | This is a methodological study using virtual PBPK simulations for CYP2D6 phenotype classification; it does not report specific quantitative PK parameters (CL, V, etc.) for bufuralol in a real cohort, only general simulation results. |
| PGx | Feng_2017_PAGE | not_relevant | 2 | 1 | The study presents a modeling methodology for subpopulation classification using simulated (PBPK) data; it does not report specific quantitative pharmacokinetic parameter changes for bufuralol derived from clinical data. |
| popPK | Floby_2009 | irrelevant | 1 | 8 | The study reports in-vitro intrinsic metabolic clearance (CLint) of bufuralol in human hepatocytes, which is a mechanistic assay parameter and not a quantitative disposition parameter (like CL, Vd, or t1/2) from a PK study in vivo. |
| PGx | Fonne-Pfister_1987 | not_relevant | 0 | 0 | The paper reports that MPTP competitively inhibits the CYP2D6 isozyme responsible for bufuralol metabolism, but it does not report the effect of the debrisoquine/bufuralol genotype on a specific PK/PD parameter of bufuralol. |
| PGx | Fonne-Pfister_1988 | not_relevant | 5 | 0 | The paper discusses the genetic polymorphism (P-450dbl) and its effect on bufuralol metabolism in the context of identifying drug substrates/inhibitors, but it does not report specific pharmacokinetic or pharmacodynamic parameter changes in humans resulting from the genotype. |
| popPK | Foster_2011 | irrelevant | 1 | 1 | The study is an in vitro mechanistic comparison of intrinsic clearance for multiple probe drugs, where bufuralol serves only as a low-clearance comparator, and no in vivo disposition parameters or quantitative values for bufuralol are provided. |
| popPK | Foti_2004 | irrelevant | 3 | 0 | This is an in-vitro study focused on liver microsome stability and incubation conditions, not a pharmacokinetic study reporting systemic disposition parameters (CL, Vd, half-life) in a biological subject. |
| PGx | Foti_2004 | not_relevant | 0 | 0 | The paper investigates experimental conditions affecting in vitro clearance predictions for bufuralol, not the effect of genetic variants on pharmacokinetics or pharmacodynamics. |
| popPK | Francis_1982 | relevant | 10 | 0 | The study reports qualitative PK parameters (clearance, half-life, AUC) for bufuralol in humans, but no specific numeric values are provided in the evidence. |
| popPK | Frybortova_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ozanimod in mice, using bufuralol only as a probe substrate for in vitro CYP2D activity, not as a subject drug for PK parameter estimation. |
| popPK | Galetin_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytochrome P450 metabolic activity in microsomes, not a pharmacokinetic study reporting disposition parameters like clearance, volume, or half-life for bufuralol. |
| PGx | Geier_2012 | not_relevant | 0 | 0 | The study focuses on the production of metabolites using recombinant microbes for chemical synthesis purposes, not on human pharmacogenomic variation affecting PK/PD. |
| PGx | Glass_2019 | not_relevant | 0 | 0 | The paper describes rolapitant's inhibition of CYP2D6 using dextromethorphan as a probe, not the pharmacogenomics of bufuralol. |
| popPK | Gonzalez_2021 | irrelevant | 0 | 0 | The paper describes in-vitro QSAR models for CYP enzyme inhibition/substrate activity and does not report pharmacokinetic parameters for bufuralol. |
| PGx | Grace_1999 | not_relevant | 0 | 0 | The paper focuses on the metabolism of artelinic acid and mentions bufuralol only as a substrate for a minor observation regarding CYP2D6 activation, not for analyzing how a genetic variant changes bufuralol's PK/PD. |
| PGx | Granvil_2002 | not_relevant | 0 | 0 | The study is an in vitro enzymology paper on CYP isozymes and does not report in vivo pharmacokinetic/pharmacodynamic changes in a specific pharmacogenomic group for bufuralol. |
| popPK | Grzegorzewski_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dextromethorphan (DXM) and its metabolites, mentioning bufuralol only as a minor comparator for in vitro properties without providing any PK data for it. |
| PGx | Haefeli_1990 | not_relevant | 0 | 0 | The paper studies the effect of the inhibitor flecainide on CYP2D6 activity and drug-drug interactions, rather than the direct effect of a genetic variant on the PK/PD of bufuralol. |
| PGx | Hanioka_1998 | not_relevant | 0 | 0 | The paper studies the in vitro metabolism of atrazine in rats, and bufuralol is only mentioned as a CYP inhibitor; it does not report a pharmacogenomic effect on the PK/PD of bufuralol. |
| PGx | Hanioka_2000 | not_relevant | 0 | 0 | The study examines the inhibition of P450 enzymes by bisphenol A, not the effect of gene variants or genotypes on the pharmacokinetics of bufuralol. |
| PGx | He_2002 | not_relevant | 0 | 0 | The paper investigates the inhibition of CYP2D6-mediated bufuralol metabolism by H1-antihistamines in vitro, rather than reporting how a genetic variant affects bufuralol's PK parameters. |
| PGx | He_2006 | not_relevant | 0 | 0 | The paper investigates the inhibition of CYP2D6 activity by external plant compounds on a probe substrate, not the effect of genetic variants (pharmacogenomics) on the pharmacokinetics or pharmacodynamics of bufuralol itself. |
| PGx | He_2016 | not_relevant | 0 | 0 | The paper is a review of CYP2D gene sequences and activities in non-human primates and does not report human pharmacogenomic effects on bufuralol PK/PD parameters. |
| PGx | Hiroi_1998 | not_relevant | 0 | 0 | The paper describes the metabolic conversion of tyramine to dopamine by CYP2D6 and mentions bufuralol only as an inhibitor to verify enzyme identity, without analyzing the pharmacokinetics or pharmacodynamics of bufuralol itself in relation to genotypes. |
| popPK | Hultman_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic validation of a cell system, using bufuralol only as a P450 marker substrate rather than assessing its population pharmacokinetics. |
| PGx | Hultman_2016 | not_relevant | 0 | 0 | The paper describes an in vitro method validation for clearance prediction and does not report on the effect of gene variants or genotypes on pharmacokinetic parameters. |
| PGx | Islam_1991 | not_relevant | 0 | 0 | The paper generates a 3D molecular template to predict CYP2D6 substrates but does not report any genotype-specific changes in PK or PD parameters for bufuralol. |
| PGx | Jacobsen_2000 | not_relevant | 0 | 0 | The paper investigates the metabolism of the novel inhibitor K11777, where bufuralol is used only as a CYP2D6 inhibitor, and does not report PK/PD parameters for bufuralol itself or any gene-specific effects. |
| PGx | Jeong_2013 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition of CYP2D6 by honokiol using bufuralol as a substrate, but it does not study genetic variants (pharmacogenomics) of CYP2D6 or any other gene affecting the PK/PD parameters. |
| popPK | Johansson_1994 | irrelevant | 0 | 0 | This is an in vitro genetic and molecular biology study focusing on CYP2D6 variants, not a pharmacokinetic study reporting quantitative disposition parameters for bufuralol. |
| PGx | Jones_1998 | not_relevant | 0 | 0 | The paper reports the kinetics of terfenadine metabolism and its inhibition of CYP2D6 (measured by bufuralol hydroxylation) but does not report a genetic effect on a PK/PD parameter for bufuralol. |
| PGx | Jukic_2018 | not_relevant | 0 | 0 | The study characterizes CYP2D7 variants and shows they lack activity, concluding they do not cause the UM phenotype, rather than reporting a specific change in a PK/PD parameter for bufuralol in humans. |
| PGx | Jönsson_1995 | not_relevant | 0 | 0 | The paper focuses on the metabolism of budesonide and only mentions bufuralol as a negative control inhibitor for CYP2D6, without reporting any pharmacogenomic effects of bufuralol. |
| PGx | Keizers_2004 | not_relevant | 1 | 10 | The study investigates the role of Phe120 on CYP2D6 catalytic selectivity, reporting that bufuralol metabolism was hardly affected, rather than characterizing a clinically relevant pharmacogenomic effect of this variant on patient PK/PD. |
| popPK | Khalil_2001 | irrelevant | 0 | 0 | The study reports in vitro microsomal metabolic parameters (Vmax, Km) for chickens and dogs, which are mechanistic enzymatic data rather than in vivo pharmacokinetic disposition parameters (CL, V, t1/2) or population-PK model estimates. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | Bufuralol is used only as a probe substrate to measure CYP2D6 enzyme inhibition by AB-FUBINACA in vitro; no pharmacokinetic disposition parameters for bufuralol itself are reported. |
| PGx | Kim_2020 | not_relevant | 0 | 0 | The paper reports a chemical drug-drug interaction (enzyme inhibition) rather than a pharmacogenomic effect on the PK/PD of bufuralol. |
| PGx | Kroemer_1989 | not_relevant | 0 | 0 | The paper studies the metabolism of propafenone and only mentions bufuralol as a probe substrate to identify the cytochrome P-450 isozyme; it does not report pharmacogenomic effects on the PK/PD of bufuralol. |
| PGx | Kwon_2016 | not_relevant | 0 | 0 | The paper investigates the inhibitory effects of a natural compound (aschantin) on CYP enzymes using pooled human liver microsomes, not the effect of genetic variants (pharmacogenomics) on PK/PD parameters. |
| PGx | Leemann_1994 | not_relevant | 0 | 0 | This is an in-vitro study on the inhibition of CYP450 enzymes by carbon monoxide, not a pharmacogenomic study on how a gene variant affects bufuralol's pharmacokinetics or pharmacodynamics. |
| popPK | Lennard_1985 | irrelevant | 1 | 0 | This is a review article discussing the impact of oxidation phenotype on beta-blocker metabolism without providing specific quantitative pharmacokinetic parameter values (CL, V, t1/2) for bufuralol. |
| popPK | Lennard_1986 | irrelevant | 1 | 0 | This is a review article discussing the impact of genetic polymorphism on bufuralol pharmacokinetics qualitatively, but it does not report specific quantitative PK parameter values. |
| PGx | Li_2004 | not_relevant | 0 | 0 | The paper investigates CYP inhibition of proton pump inhibitors and does not report any pharmacogenomic effects on the PK/PD parameters of bufuralol. |
| popPK | Lin_1995 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the HIV protease inhibitor L-754,394, and bufuralol is mentioned only as a substrate for an enzymatic assay, not as the subject drug. |
| popPK | Lu_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic study on CYP1A2 inhibition, using bufuralol only as a probe substrate for CYP2D6 activity rather than as the subject of pharmacokinetic analysis. |
| PGx | Lu_2003 | not_relevant | 0 | 0 | The paper investigates the enzyme inhibition kinetics of zileuton on CYP1A2, with bufuralol used only as a negative control probe for CYP2D6 activity, and does not report any pharmacogenomic effects on bufuralol. |
| PGx | Lutz_2002 | not_relevant | 0 | 0 | The paper describes a chromatographic method for analyzing bufuralol as a CYP2D6 probe substrate but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Ma_2000 | not_relevant | 0 | 0 | The study investigates drug-drug interactions involving CYP3A and CYP2D6 using bufuralol as a substrate, but it does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| PGx | MacLeod_2017 | not_relevant | 0 | 0 | The paper studies tamoxifen metabolism using CYP2D6; bufuralol is used only as a probe substrate for activity correlation, not as the drug of interest. |
| popPK | Mankowski_1999 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of CYP2C19-mediated metabolism of bufuralol, reporting enzyme kinetic parameters (Km, inhibition) rather than in-vivo pharmacokinetic disposition parameters (CL, V, t1/2) for the drug. |
| popPK | Marcucci_2002 | irrelevant | 0 | 0 | This is an in-vitro enzymatic study of CYP2D6 variants using bufuralol as a model substrate, not a pharmacokinetic study of bufuralol's disposition parameters. |
| PGx | Margolis_2003 | not_relevant | 0 | 0 | The paper investigates in vitro CYP2D6 inhibition kinetics and nonspecific binding, but does not report pharmacogenomic effects of genetic variants on PK/PD parameters in vivo. |
| PGx | Masimirembwa_1995 | not_relevant | 0 | 0 | The paper reports drug-drug inhibition of CYP2D6 by antiparasitics, not the effect of a genetic variant on bufuralol's PK/PD. |
| PGx | Masuda_2005 | not_relevant | 5 | 8 | The paper reports in vitro enzymatic kinetic changes (Vmax/Km) for a specific CYP2D6 point mutation, but does not report in vivo pharmacokinetic or pharmacodynamic parameters of bufuralol affected by the genotype. |
| PGx | McCarty_2021 | not_relevant | 0 | 0 | The paper focuses on the molecular mechanism of Cytochrome P450 2D6 substrate access and does not report pharmacokinetic or pharmacodynamic parameters for bufuralol in the context of a gene variant. |
| PGx | Mills_2010 | not_relevant | 0 | 0 | The study focuses on metabolic drug-drug interactions in dogs using phenotyping methods, not on genetic variants affecting bufuralol PK/PD. |
| PGx | Nakajima_1999 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics (metabolism) of azelastine, using bufuralol only as a chemical probe to characterize CYP2D6 activity, rather than reporting a pharmacogenomic effect on a parameter of bufuralol itself. |
| popPK | Nakajima_2001 | irrelevant | 1 | 0 | The study is an in-vitro investigation of CYP inhibition using bufuralol as a probe substrate, not a pharmacokinetic study of bufuralol disposition. |
| PGx | Nakajima_2001 | not_relevant | 0 | 0 | The study investigates chemical inhibition of CYP isoforms by PEITC in vitro, not the impact of a genetic variant or genotype on bufuralol's pharmacokinetics or pharmacodynamics. |
| PGx | Nakamura_1996 | not_relevant | 0 | 0 | The paper investigates promethazine metabolism and its potential to inhibit CYP2D6, without reporting a pharmacogenomic effect on a PK/PD parameter of bufuralol itself. |
| PGx | Nakamura_2005 | not_relevant | 0 | 0 | The paper studies etodolac as an inhibitor of CYP450s, not a pharmacogenomic effect on the PK/PD of bufuralol. |
| PGx | Newton_1995 | not_relevant | 0 | 0 | The paper reports the specific inhibition of bufuralol metabolism by quinidine to confirm CYP2D6 specificity, but it does not report how genetic variants in CYP2D6 alter bufuralol's PK or PD parameters. |
| PGx | Niwa_2004 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (CYP inhibition) rather than pharmacogenomic effects of gene variants. |
| PGx | Niwa_2004_2 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with nilvadipine using pooled microsomes and does not report any pharmacogenomic effect on bufuralol metabolism. |
| popPK | Obach_1998 | irrelevant | 0 | 0 | The study focuses on the in vitro metabolism of ibogaine, and bufuralol is used only as a diagnostic probe for CYP2D6 activity, not as the subject drug for PK parameter extraction. |
| PGx | Obach_1998 | not_relevant | 1 | 2 | The paper investigates ibogaine metabolism; bufuralol is used only as a probe substrate to establish CYP2D6 activity, not as the primary drug with a reported pharmacogenomic PK/PD effect. |
| popPK | Obara_2025 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of a CYP2D6-expressing cell line where bufuralol serves only as a substrate to measure enzyme activity, not as the subject of a pharmacokinetic disposition study. |
| PGx | Orishiki_1994 | not_relevant | 0 | 0 | The study investigates the effect of H2 blockers (cimetidine/ranitidine) on CYP2D enzyme activity in rats, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of bufuralol in humans. |
| popPK | Panicco_2011 | irrelevant | 0 | 0 | The study uses bufuralol as a probe substrate for an in-vitro enzyme platform to characterize CYP2D6 activity, rather than determining population pharmacokinetic disposition parameters for bufuralol in a subject. |
| PGx | Peng_2015 | not_relevant | 0 | 0 | The paper describes an in vitro assay method for CYP enzyme inhibition using bufuralol as a probe substrate, but does not report pharmacogenomic effects (genotype-based) on PK or PD parameters in humans. |
| PGx | Pritchard_1998 | not_relevant | 0 | 0 | The paper describes the in vitro co-expression of CYP2D6 for mechanistic study and does not report how specific genetic variants or genotypes alter pharmacokinetic or pharmacodynamic parameters in a clinical or relevant biological context. |
| PGx | Prueksaritanont_1995 | not_relevant | 0 | 0 | The paper investigates CYP2D6-mediated metabolism of bufuralol in tissues but does not report genotype-dependent changes in PK or PD parameters. |
| popPK | Reese_2008 | irrelevant | 0 | 0 | Bufuralol is used only as an in vitro CYP2D6 probe substrate to study the drug-drug interaction between bupropion and desipramine; no pharmacokinetic disposition parameters for bufuralol are reported. |
| popPK | Rougée_2016 | irrelevant | 1 | 0 | The study focuses on in vitro enzyme kinetics and PBPK modeling of hepatic clearance mechanisms at different pH levels rather than reporting standard quantitative population-pharmacokinetic disposition parameters (like CL, V, t1/2) for bufuralol as a subject drug. |
| PGx | Roussel_1998 | not_relevant | 4 | 8 | The study characterizes in vitro recombinant canine CYP2D15 variants, rather than reporting in vivo pharmacokinetic/pharmacodynamic parameters influenced by genotypes in a clinical cohort. |
| PGx | Sakuma_2004 | not_relevant | 1 | 1 | The paper characterizes CYP2D21 in miniature pigs and confirms its ability to metabolize bufuralol, but it does not report pharmacogenomic effects of genetic variants on PK/PD parameters in a population. |
| popPK | Schulz_1983 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amitriptyline, with bufuralol mentioned only as a phenotyping probe drug for metabolic status. |
| popPK | Selvakumar_2014 | irrelevant | 0 | 0 | Bufuralol is used only as a diagnostic probe substrate for CYP2D6 activity in an in-vitro cell expression study, and no pharmacokinetic parameters for bufuralol are reported. |
| PGx | Selvakumar_2014 | not_relevant | 0 | 0 | The paper describes the expression of cynomolgus monkey CYP3A4 and its metabolic profile; while bufuralol is mentioned as a substrate, no human gene variant or genotype is analyzed, and no pharmacokinetic or pharmacodynamic parameters are reported. |
| PGx | Shah_2007 | not_relevant | 0 | 0 | The study is an in vitro cat pharmacology study characterizing CYP enzymes, not a human clinical pharmacogenomic study of bufuralol. |
| popPK | Shen_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of 5-MeO-DMT and its metabolite bufotenine, mentioning bufuralol only as a diagnostic probe substrate for CYP2D6 activity correlation, not as the subject drug for PK parameter estimation. |
| popPK | Smith_1985 | irrelevant | 2 | 0 | This is a review article discussing the pharmacokinetic implications of polymorphic metabolism for bufuralol without presenting original quantitative parameter values. |
| PGx | Smith_1985 | not_relevant | 5 | 0 | The paper discusses bufuralol in the context of general beta-blocker polymorphic metabolism but provides no specific quantitative data or fitted effect sizes for bufuralol PK/PD parameters. |
| PGx | Soucek_2001 | not_relevant | 0 | 0 | The paper characterizes minipig CYP enzymes and their similarity to human enzymes; it does not report pharmacogenomic effects on bufuralol's PK or PD parameters. |
| PGx | Stringer_2009 | not_relevant | 1 | 5 | The study uses bufuralol as a CYP2D6 probe substrate to validate a methodology for metabolic clearance prediction, but does not report genetic variants or their effects on pharmacokinetics. |
| PGx | Sun_2015 | not_relevant | 0 | 0 | The paper discusses CYP2D6 inhibition by Guanfu base A but does not mention bufuralol. |
| popPK | Tavares_2023 | irrelevant | 0 | 0 | The paper studies synthetic HDAC inhibitors as antimalarials and does not mention bufuralol or report its pharmacokinetic parameters. |
| popPK | Truniger_1983 | irrelevant | 0 | 0 | The study focuses on renal hemodynamics (blood flow, vascular resistance) rather than quantitative pharmacokinetic parameters like clearance, volume of distribution, or half-life. |
| popPK | Uehara_2022 | irrelevant | 2 | 0 | The paper is a mechanistic study of P450 enzymes in humanized mice where bufuralol is used only as a substrate probe to demonstrate hydroxylation activity differences, without reporting specific quantitative PK parameters (CL, V, ka) for the drug itself. |
| PGx | Uehara_2022 | not_relevant | 0 | 0 | The paper discusses bufuralol as a probe substrate for CYP activity in a mouse model, but does not report pharmacogenomic effects (gene variants altering PK/PD) in humans. |
| PGx | Umehara_2002 | not_relevant | 0 | 0 | The paper investigates the effect of probucol (a drug inhibitor) on CYP2D6 activity using bufuralol as a probe substrate, not the effect of a genetic variant on bufuralol pharmacokinetics. |
| PGx | Umehara_2004 | not_relevant | 0 | 0 | The paper investigates the in vitro inhibitory effects of gamma-oryzanol on CYP enzymes, using bufuralol as a probe substrate, but does not report any pharmacogenomic effects based on gene variants or genotypes. |
| PGx | Vanduchova_2016 | not_relevant | 0 | 0 | The paper reports chemical inhibition of CYP2D6 by sulforaphane metabolites, which is a pharmacological/dietary interaction, not a pharmacogenomic effect mediated by a specific gene variant or genotype. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study is a materials science/microfluidics paper investigating drug sorption to device materials, not a pharmacokinetic study reporting disposition parameters for bufuralol. |
| popPK | Wegler_2021 | irrelevant | 0 | 0 | The study is an in-vitro investigation of CYP probe substrate metabolism in human liver microsomes and hepatocytes, reporting intrinsic clearance (CLint) rather than population pharmacokinetic parameters like systemic clearance, volume of distribution, or absorption rate for bufuralol dosed in vivo. |
| PGx | Yu_2003 | not_relevant | 0 | 0 | The paper discusses the metabolic pathway of tryptamine via MAO-A and notes that bufuralol is used as a CYP2D6 substrate for inhibition assays, but it does not report pharmacokinetic parameters or gene-variant associations for bufuralol. |
| PGx | Zanger_1988 | not_relevant | 2 | 1 | The paper focuses on the identification of the CYP2D6 (P-450db1) antigen as the target of autoantibodies (anti-LKM1) in autoimmune hepatitis, not on the pharmacogenomic effects of genetic variants on bufuralol PK/PD parameters. |
| PGx | Zhou_2010 | not_relevant | 0 | 0 | The paper reports that dog CYP2A13 and 2A25 exhibit little or no activity toward bufuralol, describing enzyme substrate selectivity rather than a pharmacogenomic association between a specific genotype and a drug's PK/PD parameters. |
| PGx | Zuber_2002 | not_relevant | 0 | 0 | The paper investigates the effect of silybin on CYP enzymes (drug-drug interaction) using bufuralol as a substrate, but does not examine the effect of a gene variant or genotype on bufuralol pharmacokinetics. |
| popPK | van_2021 | irrelevant | 0 | 0 | no_text gate: only 48 chars of text extracted (&lt; 400) |
| PGx | van_2021 | not_relevant | 2 | 1 | The paper title indicates it discusses CYP2D6 substrate specificity generally, but there is no mention of bufuralol or specific PK/PD parameters in the provided text. |
| PGx | van_2021_2 | not_relevant | 2 | 1 | The paper focuses on CYP2D6 activity prediction using tamoxifen and venlafaxine data; bufuralol is only used for limited in vitro validation of variant effects and does not report clinical PK/PD parameters for the drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbufuralol%5D&amp;body=Drug%3A%20bufuralol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bufuralol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
