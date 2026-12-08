<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01D&quot;,&quot;href&quot;:&quot;atc/L01D.md&quot;},{&quot;label&quot;:&quot;ixabepilone&quot;}]"></div>

# ixabepilone

- **generic name:** ixabepilone
- **ATC codes:** `L01DC04`
- **DrugBank:** [DB04845](https://go.drugbank.com/drugs/DB04845) · **PubChem:** [CID 6445540](https://pubchem.ncbi.nlm.nih.gov/compound/6445540)
- **molar mass:** 506.7 g/mol (C27H42N2O5S) — DrugBank
- **groups:** approved, investigational

## About

Ixabepilone is a cytotoxic antibiotic chemotherapy agent used to treat cancer. It is given by intravenous injection. It is an approved medication for cancer treatment.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q11711607](https://www.wikidata.org/wiki/Q11711607), [Wikipedia](https://en.wikipedia.org/wiki/Ixabepilone?oldid=1376496177) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mani_2007_MBF](drugs/drug_ixabepilone/pd_Mani_2007_MBF.md) | percentage of PBMCs with MBF ← ixabepilone · direct sigmoid Emax (Hill) effect | — | Mani S et al., Peripheral blood mononuclear and tumor…, Annals of oncology : offici… (2007) | [10.1093/annonc/mdl315](https://doi.org/10.1093/annonc/mdl315) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Mehrotra_2017_CIPN](drugs/drug_ixabepilone/pd_Mehrotra_2017_CIPN.md) | CIPN ← ixabepilone · indirect response — drug inhibits the production of CIPN | — | Mehrotra S et al., Kinetic-Pharmacodynamic Model of Chemot…, The AAPS journal (2017) | [10.1208/s12248-017-0101-9](https://doi.org/10.1208/s12248-017-0101-9) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Goel_2008_microtubule_bundle_formation](drugs/drug_ixabepilone/pd_Goel_2008_microtubule_bundle_formation.md) | microtubule bundle formation ← ixabepilone · direct sigmoid Emax (Hill) effect | — | Goel S et al., The effect of ketoconazole on the pharm…, Clinical cancer research :… (2008) | [10.1158/1078-0432.CCR-07-4151](https://doi.org/10.1158/1078-0432.CCR-07-4151) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ixabepilone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: TUBB3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 23:16 | 0:02 | 0/0/0 | 2/1/0 | 0/0/0 | 206/55 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 19 matched, 19 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yardley_2009.pdf` | Yardley DA, Proactive management of adverse events…, The oncologist (2009) | pgx | 7 | [10.1634/theoncologist.2008-0284](https://doi.org/10.1634/theoncologist.2008-0284) | [19411315](https://www.ncbi.nlm.nih.gov/pubmed/19411315) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-11-23 23:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Das_2012 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on microtubule stabilization and tau interaction, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Das_2012 | not_relevant | 0 | 0 | The paper investigates the effect of tau protein expression on drug mechanism (microtubule stabilization) in cell lines, which is not a pharmacogenomic effect on PK or PD parameters in humans. |
| PGx | Fountzilas_2013 | not_relevant | 0 | 0 | Genetic markers were assessed for association with response and toxicity, but none was associated with these outcomes; no ixabepilone pharmacokinetic or pharmacodynamic parameter was reported. |
| PGx | Genovesi_2021 | not_relevant | 0 | 0 | The paper evaluates ixabepilone’s antitumour activity in medulloblastoma models but does not report a gene-related change in an ixabepilone pharmacokinetic or pharmacodynamic parameter. |
| popPK | Goel_2008 | irrelevant | 2 | 1 | The paper describes a drug interaction study (ketoconazole) and provides a relative increase in AUC (79%), but it does not report absolute quantitative disposition parameters (e.g., mean CL, V, t1/2) for ixabepilone. |
| PGx | Goel_2008 | not_relevant | 0 | 0 | The paper describes a drug-drug interaction with ketoconazole rather than a pharmacogenomic effect mediated by a specific gene variant or genotype. |
| popPK | Jain_2026 | irrelevant | 0 | 0 | The study focuses on machine learning prediction of drug synergy in vitro and does not report any pharmacokinetic parameters for ixabepilone. |
| PGx | Jain_2026 | not_relevant | 0 | 0 | The study is about using machine learning to predict drug synergies in breast cancer combinations, not about pharmacogenomics or the effects of genetic variants on the PK/PD of ixabepilone. |
| popPK | Lee_2008 | irrelevant | 0 | 0 | The paper is a narrative review discussing mechanism of action and clinical use without reporting original quantitative pharmacokinetic parameters for ixabepilone. |
| PGx | Lee_2008 | not_relevant | 1 | 1 | The text is a general review of epothilones and mentions the need for predictive markers but does not report any specific pharmacogenomic association between a genetic variant and a PK/PD parameter of ixabepilone. |
| popPK | Lee_2016 | irrelevant | 0 | 0 | The study focuses on in vitro network-based drug response associations and genomic alterations, not quantitative pharmacokinetic parameters. |
| PGx | Lee_2016 | not_relevant | 2 | 0 | The paper discusses drug response (likely PD/susceptibility) in cancer cell lines, but not clinical pharmacokinetics, and does not report a specific pharmacogenomic effect of a variant on a PK/PD parameter for ixabepilone. |
| popPK | Mani_2007 | irrelevant | 2 | 0 | The study focuses on pharmacodynamics (microtubule bundle formation) and does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for ixabepilone in the provided text. |
| PGx | Mani_2007 | not_relevant | 0 | 0 | The paper describes general pharmacodynamics of ixabepilone but does not investigate gene variants or pharmacogenomic effects. |
| popPK | Mehrotra_2017 | irrelevant | 0 | 0 | The paper describes a kinetic-pharmacodynamic (K-PD) model for toxicity (CIPN) and does not report population pharmacokinetic parameters (CL, V, etc.) for ixabepilone. |
| PGx | Mehrotra_2017 | not_relevant | 0 | 0 | The paper describes a kinetic-pharmacodynamic model for chemotherapy-induced peripheral neuropathy but does not investigate gene variants or pharmacogenomic factors. |
| popPK | Nobili_2012 | irrelevant | 0 | 0 | This is a mechanistic review focusing on multidrug resistance mechanisms and P-glycoprotein, with no original quantitative pharmacokinetic data for ixabepilone. |
| PGx | Nobili_2012 | not_relevant | 0 | 0 | The paper is a review of multidrug resistance mechanisms and does not report specific pharmacogenomic effects on PK/PD parameters for ixabepilone. |
| popPK | Peterson_2005 | relevant | 7 | 4 | Reports pharmacokinetic parameters (Cmax, t1/2, AUC) for ixabepilone in mice, but lacks explicit clearance (CL) or volume of distribution (V) values and full biexponential rate constants. |
| PGx | Peterson_2005 | not_relevant | 0 | 0 | The paper reports preclinical antitumor activity and pharmacokinetics in mice, containing no pharmacogenomic data or gene variant analysis. |
| popPK | Rashkin_2019 | irrelevant | 0 | 0 | The paper describes a pharmacogenetic prediction model for progression-free survival, not a pharmacokinetic study reporting quantitative disposition parameters for ixabepilone. |
| PGx | Rashkin_2019 | not_relevant | 1 | 0 | The paper reports a prediction model for progression-free survival (clinical outcome) using SNP data, but does not report specific changes in pharmacokinetic or pharmacodynamic parameters of ixabepilone. |
| popPK | Shen_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of transporters and cytotoxicity, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Shen_2011 | not_relevant | 1 | 10 | The paper reports *in vitro* functional expression studies (MDR1/BCRP transfection) showing transporter-mediated resistance, but does not report a clinical pharmacogenomic association (genotype-to-PK/PD) for patients. |
| popPK | Vishnu_2012 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study investigating antitumor synergy and molecular pathways (RhoB), not a pharmacokinetic study reporting disposition parameters. |
| PGx | Vishnu_2012 | not_relevant | 0 | 0 | The paper investigates the molecular mechanism (RhoB) of drug synergy in cell lines and does not report pharmacogenomic effects of gene variants on PK or PD parameters in patients. |
| popPK | Yardley_2009 | irrelevant | 0 | 0 | no_text gate: only 84 chars of text extracted (&lt; 400) |
| PGx | Yardley_2009 | not_relevant | 1 | 2 | The paper focuses on the clinical management of adverse events to maintain efficacy, without reporting genetic variants or their specific effects on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bixabepilone%5D&amp;body=Drug%3A%20ixabepilone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ixabepilone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
