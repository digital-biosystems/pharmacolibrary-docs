<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;vilazodone&quot;}]"></div>

# vilazodone

- **generic name:** vilazodone
- **ATC codes:** `N06AX24`
- **DrugBank:** [DB06684](https://go.drugbank.com/drugs/DB06684) · **PubChem:** [CID 6918314](https://pubchem.ncbi.nlm.nih.gov/compound/6918314)
- **molar mass:** 441.5249 g/mol (C26H27N5O2) — DrugBank
- **groups:** approved, investigational

## About

Vilazodone is an antidepressant medication used to treat major depressive disorder. It is given by mouth, typically in tablet form. The drug is authorised for use in the United States and Canada, where generic versions are available.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q408588](https://www.wikidata.org/wiki/Q408588), [Wikipedia](https://en.wikipedia.org/wiki/Vilazodone?oldid=1378607890) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| vilazodone | parent | 441.525 | C26H27N5O2 | DrugBank | [6918314](https://pubchem.ncbi.nlm.nih.gov/compound/6918314) | Khariton_2015_ACoP_2 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: no distribution volume and no clearance/elimination — not a compartmental popPK…</sub> | [Khariton_2015_ACoP_2_reference](drugs/drug_vilazodone/Vilazodone_Khariton2015_reference.md) | — | 1-compartment (no model) | 1 | Tatiana Khariton et al., Population Pharmacokinetic (PPK) Modeli… (2015) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Edwards_2013_QTcI](drugs/drug_vilazodone/pd_Edwards_2013_QTcI.md) | QT interval corrected for heart rate (QTcI) ← vilazodone · direct linear effect | — | Edwards J et al., Vilazodone lacks proarrhythmogenic pote…, International journal of cl… (2013) | [10.5414/CP201826](https://doi.org/10.5414/CP201826) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Khariton_2015_ACoP_CSFQ](drugs/drug_vilazodone/pd_Khariton_2015_ACoP_CSFQ.md) | sexual functioning questionnaire total score ← VLZ · categorical (graded) response model | — | Tatiana Khariton et al., PKPD Modeling of Vilazodone (VLZ) in Ad… (2015) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2B6** | `Q27` · CL/F | metabolism | [Bousman_2023](drugs/drug_vilazodone/pgx_Bousman_2023_CYP2B6_Q27.md) | Bousman CA et al., Clinical Pharmacogenetics Implementatio…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2903](https://doi.org/10.1002/cpt.2903) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2C19** | `Q27` · CL/F | metabolism | [Bousman_2023](drugs/drug_vilazodone/pgx_Bousman_2023_CYP2C19_Q27.md) | Bousman CA et al., Clinical Pharmacogenetics Implementatio…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2903](https://doi.org/10.1002/cpt.2903) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q27` · CL/F | metabolism | [Bousman_2023](drugs/drug_vilazodone/pgx_Bousman_2023_CYP2D6_Q27.md) | Bousman CA et al., Clinical Pharmacogenetics Implementatio…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2903](https://doi.org/10.1002/cpt.2903) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **HTR2A** | `Q320` · Emax | target | [Bousman_2023](drugs/drug_vilazodone/pgx_Bousman_2023_HTR2A_Q320.md) | Bousman CA et al., Clinical Pharmacogenetics Implementatio…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2903](https://doi.org/10.1002/cpt.2903) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLC6A4** | `Q320` · Emax | target | [Bousman_2023](drugs/drug_vilazodone/pgx_Bousman_2023_SLC6A4_Q320.md) | Bousman CA et al., Clinical Pharmacogenetics Implementatio…, Clinical pharmacology and t… (2023) | [10.1002/cpt.2903](https://doi.org/10.1002/cpt.2903) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vilazodone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` metabolism/substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` metabolism, `CYP2C19` metabolism/substrate, `CYP2D6` metabolism/substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| — | brain | `SLC6A4` inhibitor/target | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor/target | DrugBank actor |

<sub>Actors without a tissue in the table: HTR1A (target), HTR2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 23:27 | 0:41 | 0/1/0 | 2/0/0 | 0/0/5 | 16,563/5,293 | einfracz / qwen3.8-27b | 18 | 1/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 39 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Khariton_2015_ACoP_2.pdf` | Tatiana Khariton et al., Population Pharmacokinetic (PPK) Modeli… (2015) | popPK | 10 |  |  | The paper reports a PPK model for vilazodone with specific CL/F and Vc/F estimates and AUC values, although the primary parameter estimates are described rather than listed in a table. |
| `Bundgaard_2016.pdf` | Bundgaard C et al., P-glycoprotein differentially affects e…, Neuropharmacology (2016) | pd | 5 | [10.1016/j.neuropharm.2015.12.009](https://doi.org/10.1016/j.neuropharm.2015.12.009) | [26700248](https://www.ncbi.nlm.nih.gov/pubmed/26700248) | metadata signals extractable PD data (EC50) |
| `Edwards_2013.pdf` | Edwards J et al., Vilazodone lacks proarrhythmogenic pote…, International journal of cl… (2013) | pd | 5 | [10.5414/CP201826](https://doi.org/10.5414/CP201826) | [23611569](https://www.ncbi.nlm.nih.gov/pubmed/23611569) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-07 23:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ali_2026 | not_relevant | 0 | 0 | The paper is a case report of neuropsychiatric complications post-bariatric surgery and does not analyze the pharmacokinetic or pharmacodynamic effects of specific gene variants on vilazodone. |
| popPK | Bousman_2023 | irrelevant | 1 | 0 | This is a pharmacogenetics guideline (CPIC) focusing on genotype-based dosing recommendations rather than a study reporting quantitative pharmacokinetic parameters (CL, V, etc.) for vilazodone. |
| PD | Bousman_2023 | not_relevant | 1 | 0 | The paper is a clinical pharmacogenetics guideline (CPIC) focusing on genotype-based dosing recommendations and does not report primary pharmacodynamic modeling or numeric exposure-response parameters for vilazodone. |
| PGx | Bousman_2023 | not_relevant | 3 | 5 | The paper is a CPIC guideline recommending dosing adjustments based on CYP2D6/CYP2C19 genotypes for vilazodone, but it is a consensus document that summarizes evidence rather than reporting primary pharmacokinetic data or fitted quantitative effect sizes derived from the drug's metabolism. |
| popPK | Bundgaard_2016 | irrelevant | 0 | 0 | no_text gate: only 147 chars of text extracted (&lt; 400) |
| PD | Bundgaard_2016 | not_relevant | 0 | 0 | The paper focuses on P-glycoprotein transport kinetics at the blood-brain barrier, not on pharmacodynamic exposure-response or dose-response relationships. |
| popPK | Cantwell_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and structure of RPI-GLYT2-82, a GlyT2 inhibitor, and does not mention or study vilazodone. |
| popPK | Cheng_2020 | irrelevant | 0 | 0 | This is a network meta-analysis of antidepressant efficacy (depression score reduction) and does not report pharmacokinetic parameters or disposition data for vilazodone. |
| PD | Cheng_2020 | not_relevant | 2 | 1 | The paper is a meta-analysis that explicitly states no significant dose-response relationship was observed for the antidepressants, and it does not provide specific numeric PD parameters (like Emax or EC50) for vilazodone. |
| popPK | Citrome_2016_2 | irrelevant | 0 | 0 | The paper is a clinical efficacy and tolerability comparison (NNT/NNH) and does not report any pharmacokinetic parameters for vilazodone. |
| PD | Citrome_2016_2 | not_relevant | 0 | 0 | The paper is an indirect comparison of clinical trial outcomes (NNT/NNH) and does not report any pharmacokinetic or pharmacodynamic modeling, exposure-response relationships, or numeric PD parameters for vilazodone. |
| popPK | Cohen_2022 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats assessing the anti-dyskinetic effects of vilazodone, with no pharmacokinetic parameters or disposition data reported. |
| popPK | Croft_2014 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety trial reporting psychometric outcomes (MADRS, CGI) and adverse events, containing no pharmacokinetic data or disposition parameters. |
| popPK | Durgam_2016 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy and safety of vilazodone for generalized anxiety disorder and does not report any pharmacokinetic parameters. |
| popPK | Edwards_2013 | irrelevant | 2 | 0 | The study is a thorough QT/ECG safety assessment, not a PK study, and no quantitative disposition parameters (CL, V, ka, etc.) for vilazodone are reported in the provided text. |
| PGx | El-Kasaby_2024 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of trazodone and nefazodone on the serotonin transporter and their effects on a mutant variant, but it does not report a pharmacogenomic effect on the PK or PD of vilazodone itself. |
| popPK | Gommoll_2015 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for generalized anxiety disorder and does not report any pharmacokinetic parameters for vilazodone. |
| popPK | Guay_2012_2 | irrelevant | 2 | 0 | The paper is a narrative review of vilazodone that summarizes general pharmacokinetic properties (e.g., metabolism, food effect) but does not report specific quantitative disposition parameters (CL, V, ka) in the provided text. |
| PD | Guay_2012_2 | not_relevant | 2 | 1 | The paper is a general review of vilazodone's chemistry, PK, and clinical efficacy, lacking specific numeric PD parameters or detailed exposure-response modeling. |
| popPK | Heinrich_2004 | irrelevant | 0 | 0 | The paper is a structure-activity relationship study reporting in vitro receptor binding affinities, not pharmacokinetic disposition parameters. |
| PD | Heinrich_2004 | not_relevant | 1 | 2 | The paper reports in vitro binding affinities (IC50) and functional potency (ED50) for receptor interactions, which are pharmacological parameters, but it does not report a pharmacodynamic exposure-response or dose-response relationship (e.g., effect vs. plasma concentration or dose) for the drug in a biological system. |
| popPK | Italiano_2014_2 | irrelevant | 0 | 0 | The paper is a review article discussing drug interactions and does not report original quantitative pharmacokinetic parameters for vilazodone. |
| PD | Italiano_2014_2 | not_relevant | 1 | 0 | The paper is a review of PK/PD interactions that explicitly states the absence of PD DI studies and provides no numeric PD parameters or concentration-effect data for vilazodone. |
| popPK | Jiménez_2023 | irrelevant | 0 | 0 | no_text gate: only 58 chars of text extracted (&lt; 400) |
| PD | Jiménez_2023 | not_relevant | 0 | 0 | The paper focuses on drug repurposing for histamine N-methyl transferase inhibition and does not report pharmacodynamic or exposure-response data for vilazodone. |
| popPK | Khariton_2015_ACoP | irrelevant | 2 | 0 | The paper is a PKPD modeling study for efficacy and safety (HAM-A, CSFQ) that uses a "previously developed population PK model" but does not report new quantitative PK parameters (CL, V, etc.) in the provided evidence. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study focuses on the synthesis and biological evaluation of novel hybrid compounds, not the pharmacokinetic disposition parameters of vilazodone itself. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The study focuses on the design, synthesis, and in-vitro biological evaluation of vilazodone-tacrine hybrid compounds, not the pharmacokinetics of vilazodone itself. |
| PD | Liu_2018 | not_relevant | 0 | 0 | The paper reports in vitro pharmacological potency (EC50/IC50) for novel vilazodone-tacrine hybrids, not a pharmacodynamic or exposure-response relationship for the drug vilazodone itself. |
| popPK | Mandrioli_2012 | irrelevant | 1 | 0 | The paper is a review article describing general properties of SSRIs including vilazodone, but it does not report original quantitative pharmacokinetic parameter values for vilazodone. |
| PD | Mandrioli_2012 | not_relevant | 1 | 0 | The text is a review abstract describing general properties and TDM for SSRIs, including vilazodone, but does not report specific numeric PD parameters or exposure-response relationships. |
| popPK | Mandrioli_2018 | irrelevant | 2 | 0 | This is a review article summarizing pharmacokinetics and TDM for various antidepressants, and the provided evidence contains no original quantitative PK parameter values for vilazodone. |
| PD | Mandrioli_2018 | not_relevant | 2 | 1 | The paper is a review focusing on therapeutic drug monitoring, pharmacokinetics, and medicinal chemistry, lacking specific numeric pharmacodynamic or exposure-response modeling for vilazodone. |
| popPK | McKean_2015_2 | irrelevant | 0 | 0 | The paper is a case report regarding adverse events (seizures) and contains no pharmacokinetic parameters or quantitative disposition data for vilazodone. |
| PD | McKean_2015_2 | not_relevant | 1 | 0 | The paper is a single case report describing an adverse event (seizures) without providing any concentration-effect data, dose-response curves, or numeric pharmacodynamic parameters. |
| popPK | Park_2014_2 | irrelevant | 0 | 0 | The paper is a review of case reports regarding serotonin syndrome and does not report any quantitative pharmacokinetic parameters for vilazodone. |
| PD | Park_2014_2 | not_relevant | 0 | 0 | The paper is a qualitative review of case reports regarding serotonin syndrome risk and does not contain any quantitative pharmacodynamic or exposure-response modeling for vilazodone. |
| PGx | Park_2014_2 | not_relevant | 0 | 0 | The paper reviews serotonin syndrome cases with tramadol and does not report pharmacogenomic effects on vilazodone PK/PD. |
| PGx | Rickels_2009 | not_relevant | 2 | 1 | The provided text is only an abstract/introduction that mentions the review will cover pharmacogenetic data, but it does not report specific genetic variants, PK/PD parameters, or quantitative effect sizes. |
| popPK | Schwartz_2011_2 | irrelevant | 0 | 0 | The paper is a pharmacological and clinical review focusing on mechanism of action and efficacy, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PD | Schwartz_2011_2 | not_relevant | 1 | 0 | The paper is a qualitative pharmacological and clinical review that describes the mechanism of action but does not report any numeric PD parameters, exposure-response curves, or dose-effect data. |
| popPK | Singh_2012 | irrelevant | 0 | 0 | The paper is a narrative review of clinical utility and mechanism of action, containing no original quantitative pharmacokinetic parameters for vilazodone. |
| PD | Singh_2012 | not_relevant | 1 | 0 | The paper is a narrative review discussing the mechanism of action and clinical utility of vilazodone without presenting any original pharmacokinetic or pharmacodynamic data, concentration-effect curves, or numeric PD parameters. |
| popPK | Spina_2012 | irrelevant | 0 | 0 | The paper is a review of drug interactions and does not report original quantitative pharmacokinetic parameters for vilazodone. |
| PD | Spina_2012 | not_relevant | 1 | 0 | The text is a qualitative review of drug interactions and does not report any numeric pharmacodynamic parameters or exposure-response relationships for vilazodone. |
| popPK | Stuivenga_2019_2 | irrelevant | 3 | 4 | The paper is a clinical review that reports general PK parameters (Vd, t1/2, bioavailability) but lacks the specific quantitative disposition parameters (CL, Q, ka) or population-PK model estimates required for extraction. |
| PD | Stuivenga_2019_2 | not_relevant | 2 | 0 | The paper is a narrative review discussing the clinical utility and general pharmacodynamics of vilazodone, but it does not present original data, specific numeric PD parameters (e.g., EC50, Emax), or extractable concentration-effect curves. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The paper focuses on the mechanisms of Ganmai Dazao Decoction in a mouse model of depression and does not mention or analyze the pharmacokinetics of vilazodone. |
| PD | Wei_2025 | not_relevant | 0 | 0 | The paper studies Ganmai Dazao Decoction, not vilazodone, and does not report any exposure-response or dose-response PD parameters for vilazodone. |
| popPK | Wen_2025 | irrelevant | 0 | 0 | The paper is a meta-analysis of gastrointestinal adverse effects (safety) and does not report any pharmacokinetic parameters for vilazodone. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on novel dual inhibitors where vilazodone is only used as a pharmacophore reference, and no PK parameters for vilazodone are reported. |
| PD | Zhang_2022 | not_relevant | 0 | 0 | The paper focuses on the discovery of novel dual RAGE/SERT inhibitors and reports in vitro IC50 values for these new compounds, but does not report any pharmacodynamic or exposure-response analysis for vilazodone itself. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| PD | unknown_2017 | not_relevant | 0 | 0 | The provided text is a header for conference proceedings and contains no scientific content, data, or analysis regarding vilazodone or any pharmacodynamic relationship. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvilazodone%5D&amp;body=Drug%3A%20vilazodone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vilazodone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 23:26 UTC</sub>
