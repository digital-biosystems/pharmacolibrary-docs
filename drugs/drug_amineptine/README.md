<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;amineptine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amineptine_Rich1989_reference&quot;,&quot;label&quot;:&quot;Rich\u00e9_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amineptine/Amineptine_Rich1989_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

# amineptine

- **generic name:** amineptine
- **ATC codes:** `N06AA19`
- **DrugBank:** [DB04836](https://go.drugbank.com/drugs/DB04836) · **PubChem:** [CID 34869](https://pubchem.ncbi.nlm.nih.gov/compound/34869)
- **molar mass:** 337.463 g/mol (C22H27NO2) — DrugBank
- **groups:** approved, illicit, withdrawn

## About

Amineptine is an atypical tricyclic antidepressant used to treat depression. It is administered orally in tablet form. It was withdrawn from the French market due to concerns over abuse, dependence, and severe acne, and it is illegal in Germany and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q44822059](https://www.wikidata.org/wiki/Q44822059), [Wikipedia](https://en.wikipedia.org/wiki/Amineptine?oldid=1384892649) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| amineptine | parent | 337.463 | C22H27NO2 | DrugBank | [34869](https://pubchem.ncbi.nlm.nih.gov/compound/34869) | Riché_1989 |
| main metabolite | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Riché_1989_reference](drugs/drug_amineptine/Amineptine_Rich1989_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Riché C et al., Pharmacokinetics of amineptine after si…, Clinical neuropharmacology… (1989) | [10.1097/00002826-198912002-00005](https://doi.org/10.1097/00002826-198912002-00005) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=amineptine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | brain | `SLC6A4` unknown | DrugBank actor |
| — | platelet | `SLC6A4` unknown | DrugBank actor |

<sub>Actors without a tissue in the table: SLC6A2 (unknown), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 18:34 | 0:04 | 0/1/0 | 0/0/0 | 0/0/0 | 3,631/169 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 22 matched, 21 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tsaconas_1989.pdf` | Tsaconas C et al., Gas chromatographic-mass spectrometric…, Journal of chromatography (1989) | popPK | 8 | [10.1016/s0378-4347(00)83040-6](https://doi.org/10.1016/s0378-4347(00)83040-6) | [2722999](https://pubmed.ncbi.nlm.nih.gov/2722999) | The study reports pharmacokinetic parameters for amineptine in humans, but the abstract explicitly states that values were accurate for only a subset of volunteers and does not provide the specific numeric values in the text. |
| `Bonnet_1986.pdf` | Bonnet JJ et al., High-affinity [3H]GBR 12783 binding to…, European journal of pharmac… (1986) | pd | 4 | [10.1016/0014-2999(86)90050-6](https://doi.org/10.1016/0014-2999(86)90050-6) | [3489625](https://www.ncbi.nlm.nih.gov/pubmed/3489625) | metadata signals extractable PD data (IC50) |
| `Ceci_1986.pdf` | Ceci A et al., Effect of long term amineptine treatmen…, British journal of pharmaco… (1986) | pd | 4 | [10.1111/j.1476-5381.1986.tb09495.x](https://doi.org/10.1111/j.1476-5381.1986.tb09495.x) | [3708219](https://www.ncbi.nlm.nih.gov/pubmed/3708219) | metadata signals extractable PD data (IC50) |
| `Fromenty_1993.pdf` | Fromenty B et al., Evaluation of human blood lymphocytes a…, Biochemical pharmacology (1993) | pd | 4 | [10.1016/0006-2952(93)90518-2](https://doi.org/10.1016/0006-2952(93)90518-2) | [8347165](https://www.ncbi.nlm.nih.gov/pubmed/8347165) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-11-23 18:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bonnet_1986 | irrelevant | 0 | 0 | no_text gate: only 137 chars of text extracted (&lt; 400) |
| PD | Bonnet_1986 | not_relevant | 1 | 0 | The paper reports an in vitro binding assay (IC50) for amineptine, which is a pharmacological potency measure, not a pharmacodynamic exposure-response or dose-response relationship in a biological system with numeric PD parameters like Emax or EC50 for a drug effect. |
| PGx | Bonnet_1986 | not_relevant | 0 | 0 | The paper discusses receptor binding of a radioligand to the dopamine transporter and does not report pharmacogenomic effects on the PK or PD of amineptine. |
| popPK | Castot_1990 | irrelevant | 0 | 0 | The paper is a pharmacovigilance review of abuse cases and clinical symptoms, reporting no pharmacokinetic parameters. |
| PD | Castot_1990 | not_relevant | 0 | 0 | The paper is a pharmacovigilance case series analyzing abuse patterns and clinical outcomes, containing no pharmacokinetic data, concentration-effect analysis, or numeric PD parameters. |
| PGx | Castot_1990 | not_relevant | 0 | 0 | The paper describes the epidemiology and clinical characteristics of amineptine abuse in a general population and does not report any pharmacogenomic analysis or gene-specific effects on PK/PD parameters. |
| popPK | Ceci_1986 | irrelevant | 0 | 0 | no_text gate: only 89 chars of text extracted (&lt; 400) |
| PD | Ceci_1986 | not_relevant | 0 | 0 | The paper investigates the effects of long-term amineptine treatment on pre- and postsynaptic mechanisms in rat brain, which is a pharmacological or neurochemical study, not a pharmacokinetic/pharmacodynamic (PK/PD) modeling study reporting exposure-response or dose-response numeric parameters. |
| PGx | Ceci_1986 | not_relevant | 0 | 0 | The study investigates the neurobiological effects of chronic amineptine treatment in rats, not the influence of a specific gene variant or genotype on its pharmacokinetics or pharmacodynamics. |
| popPK | Fromenty_1993 | irrelevant | 0 | 0 | no_text gate: only 199 chars of text extracted (&lt; 400) |
| PD | Fromenty_1993 | not_relevant | 0 | 0 | The paper studies amiodarone, not amineptine, and focuses on mitochondrial effects in lymphocytes rather than a pharmacodynamic exposure-response relationship for the target drug. |
| PGx | Fromenty_1993 | not_relevant | 0 | 0 | The paper investigates mitochondrial effects of amiodarone, not amineptine pharmacogenomics. |
| popPK | Haddad_1999 | irrelevant | 0 | 0 | The paper is a clinical review regarding addiction potential and does not report any quantitative pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PD | Haddad_1999 | not_relevant | 1 | 0 | The paper is a qualitative review of addiction case reports and general pharmacodynamic profiles, providing no numeric concentration-effect or dose-response parameters for amineptine. |
| PGx | Haddad_1999 | not_relevant | 0 | 0 | The paper is a review on the addiction potential of antidepressants and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Hascoët_1998 | irrelevant | 0 | 0 | The paper is a behavioral study in mice assessing anxiolytic/psychostimulant effects, not a pharmacokinetic study reporting disposition parameters for amineptine. |
| PGx | Hascoët_1998 | not_relevant | 0 | 0 | The paper describes a behavioral test in mice and does not report any pharmacogenomic effects or genetic variants influencing the PK/PD of amineptine. |
| PD | Lachatre_1989 | not_relevant | 0 | 0 | The paper focuses exclusively on the pharmacokinetics of amineptine and its metabolite, with no pharmacodynamic or exposure-response analysis reported. |
| PGx | Lachatre_1989 | not_relevant | 0 | 0 | The paper reports single-dose pharmacokinetics in healthy adults without analyzing any genetic variants or genotypes. |
| popPK | Larrey_1989 | irrelevant | 0 | 0 | The study focuses on dextromethorphan phenotyping and mentions amineptine only as a drug associated with hepatotoxicity, providing no pharmacokinetic parameters for amineptine. |
| PGx | Larrey_1989 | not_relevant | 0 | 0 | The paper explicitly states that amineptine hepatotoxicity is not related to dextromethorphan oxidation capacity, meaning no pharmacogenomic effect on PK/PD parameters for amineptine is reported. |
| popPK | Mohamed_2006 | irrelevant | 0 | 0 | The paper describes a spectrophotometric analytical method for quantifying amineptine in dosage forms, not a pharmacokinetic study. |
| PD | Mohamed_2006 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for drug quantification, not a pharmacodynamic or exposure-response study. |
| PGx | Mohamed_2006 | not_relevant | 0 | 0 | The paper describes a spectrophotometric method for quantifying amineptine and lacks any pharmacogenomic or PK/PD analysis. |
| popPK | Mohamed_2007 | irrelevant | 0 | 0 | The paper describes an analytical method for drug quantification and contains no pharmacokinetic parameters. |
| PD | Mohamed_2007 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for quantifying drug concentrations, not a pharmacodynamic or exposure-response study. |
| PGx | Mohamed_2007 | not_relevant | 0 | 0 | The paper describes a spectrophotometric method for drug analysis and contains no information on pharmacogenomics, genetic variants, or PK/PD parameters. |
| popPK | Nour_2006 | irrelevant | 0 | 0 | This is an analytical chemistry paper describing a spectrophotometric assay for amineptine, not a pharmacokinetic study. |
| PD | Nour_2006 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for quantifying amineptine, not a pharmacodynamic or exposure-response study. |
| PGx | Nour_2006 | not_relevant | 0 | 0 | The paper describes a spectrophotometric analytical method for drug quantification and does not contain any pharmacogenomic or clinical data. |
| popPK | Paes_1989 | irrelevant | 0 | 0 | The paper reports on a clinical efficacy and safety trial of amineptine, containing no pharmacokinetic or pharmacodynamic parameter data. |
| PD | Paes_1989 | not_relevant | 0 | 0 | The paper reports clinical efficacy outcomes (HDRS, CGI) for a fixed dose but contains no pharmacokinetic data, concentration-effect analysis, or numeric PD parameters. |
| PGx | Paes_1989 | not_relevant | 0 | 0 | The paper reports on the clinical efficacy and safety of amineptine in a general population but contains no pharmacogenomic data or gene-variant interactions. |
| popPK | Quaglio_2008 | irrelevant | 0 | 0 | The paper is a case report on venlafaxine dependence where amineptine is only mentioned as part of the patient's past drug misuse history, containing no pharmacokinetic data. |
| PD | Quaglio_2008 | not_relevant | 0 | 0 | The paper is a case report on venlafaxine dependence and only mentions amineptine in the patient's history without providing any pharmacodynamic data, exposure-response analysis, or numeric PD parameters for amineptine. |
| PGx | Quaglio_2008 | not_relevant | 0 | 0 | The paper reports a case of venlafaxine dependence in a patient with a history of amineptine misuse, but it does not report any pharmacogenomic effects on the PK or PD of amineptine. |
| PD | Riché_1989 | not_relevant | 0 | 0 | The paper focuses exclusively on pharmacokinetics (PK) in various populations and does not report any pharmacodynamic (PD) or exposure-response relationships. |
| PGx | Riché_1989 | not_relevant | 0 | 0 | The study does not investigate gene variants or genotypes, but rather age and repeated dosing effects on amineptine's pharmacokinetics. |
| popPK | Sbarra_1981 | irrelevant | 0 | 0 | no_text gate: only 37 chars of text extracted (&lt; 400) |
| PGx | Sbarra_1981 | not_relevant | 0 | 0 | The paper reports general pharmacokinetics of amineptine but does not mention any gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Shoptaw_2009 | irrelevant | 0 | 0 | The paper is a systematic review on the treatment of amphetamine withdrawal, not a pharmacokinetic study for amineptine. |
| PD | Shoptaw_2009 | not_relevant | 1 | 0 | The text is a systematic review summarizing clinical trial outcomes (discontinuation rates, symptoms) without reporting any pharmacokinetic data, concentration-effect curves, or numeric pharmacodynamic parameters (e.g., Emax, EC50) for amineptine. |
| PGx | Shoptaw_2009 | not_relevant | 0 | 0 | The paper is a clinical trial review of amineptine for amphetamine withdrawal and contains no pharmacogenomic data. |
| popPK | Srisurapanont_2001 | irrelevant | 0 | 0 | The paper is a clinical review of treatments for amphetamine withdrawal and contains no pharmacokinetic parameter values for amineptine. |
| PD | Srisurapanont_2001 | not_relevant | 1 | 0 | The paper is a systematic review of clinical trials that reports qualitative clinical outcomes (discontinuation rate, CGI scores) but does not provide any pharmacokinetic data, concentration-effect curves, or numeric PD parameters (e.g., Emax, EC50) for amineptine. |
| PGx | Srisurapanont_2001 | not_relevant | 0 | 0 | The paper is a review on the clinical efficacy of amineptine for amphetamine withdrawal and does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Tsaconas_1989 | relevant | 8 | 0 | The study reports pharmacokinetic parameters for amineptine in humans, but the abstract explicitly states that values were accurate for only a subset of volunteers and does not provide the specific numeric values in the text. |
| PGx | Tsaconas_1989 | not_relevant | 0 | 0 | The study assesses the effect of liver impairment (a physiological condition) on pharmacokinetics, not the effect of a specific gene variant, genotype, or genetic phenotype. |
| popPK | Zangani_2021 | irrelevant | 0 | 0 | This is a meta-analysis of amisulpride efficacy where amineptine is only a comparator; no PK parameters are reported. |
| PD | Zangani_2021 | not_relevant | 0 | 0 | The paper is a meta-analysis of amisulpride efficacy and only mentions amineptine as a comparator in a qualitative comparison without providing any PK/PD data or numeric parameters for amineptine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamineptine%5D&amp;body=Drug%3A%20amineptine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amineptine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 18:32 UTC</sub>
