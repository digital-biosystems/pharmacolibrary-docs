<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dalcetrapib&quot;}]"></div>

# Dalcetrapib

- **generic name:** Dalcetrapib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12181](https://go.drugbank.com/drugs/DB12181) · **PubChem:** [CID 6918540](https://pubchem.ncbi.nlm.nih.gov/compound/6918540)
- **molar mass:** 389.6 g/mol (C23H35NO2S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Dalcetrapib">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dalcetrapib-thiol | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Black_2018_reference](drugs/drug_dalcetrapib/Dalcetrapib_Black2018_reference.md) | — | parent + metabolite (no model) | 0 | Black DM et al., Clinical Pharmacokinetics and Pharmacod…, Clinical pharmacokinetics (2018) | [10.1007/s40262-018-0656-3](https://doi.org/10.1007/s40262-018-0656-3) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Niesor_2021_3CLpro_activity](drugs/drug_dalcetrapib/pd_Niesor_2021_3CLpro_activity.md) | 3CL protease activity ← dalcetrapib-thiol · direct sigmoid Emax (Hill) effect | — | Niesor EJ et al., Inhibition of the 3CL Protease and SARS…, ACS omega (2021) | [10.1021/acsomega.1c01797](https://doi.org/10.1021/acsomega.1c01797) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Niesor_2021_plaque_formation](drugs/drug_dalcetrapib/pd_Niesor_2021_plaque_formation.md) | SARS-CoV-2 plaque formation (viral replication) ← dalcetrapib · direct sigmoid Emax (Hill) effect | — | Niesor EJ et al., Inhibition of the 3CL Protease and SARS…, ACS omega (2021) | [10.1021/acsomega.1c01797](https://doi.org/10.1021/acsomega.1c01797) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [HourcadePotelleret_2010_PAGE_CETP_activity](drugs/drug_dalcetrapib/pd_HourcadePotelleret_2010_PAGE_CETP_activity.md) | CETP activity ← dalcetrapib · delayed effect through an effect compartment | — | Florence Hourcade-Potelleret, Preliminary Population PK-PD of Dalcetr…, PAGE (2010) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [HourcadePotelleret_2010_PAGE_HDL_C_2](drugs/drug_dalcetrapib/pd_HourcadePotelleret_2010_PAGE_HDL_C_2.md) | HDL-C ← dalcetrapib · indirect response — drug inhibits the loss of HDL-C | — | Florence Hourcade-Potelleret, Preliminary Population PK-PD of Dalcetr…, PAGE (2010) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ADCY9** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Tardif_2016](drugs/drug_dalcetrapib/pgx_Tardif_2016_ADCY9_Q100.md) | Tardif JC et al., Genotype-Dependent Effects of Dalcetrap…, Circulation. Cardiovascular… (2016) | [10.1161/CIRCGENETICS.116.001405](https://doi.org/10.1161/CIRCGENETICS.116.001405) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ADCY9** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Tardif_2020](drugs/drug_dalcetrapib/pgx_Tardif_2020_ADCY9_Q100.md) | Tardif JC et al., Study design of Dal-GenE, a pharmacogen…, American heart journal (2020) | [10.1016/j.ahj.2020.01.007](https://doi.org/10.1016/j.ahj.2020.01.007) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes and ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=dalcetrapib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ADCY9 (target), CETP (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:02 | 8:52 | 0/1/0 | 4/0/0 | 0/0/2 | 216,562/51,178 | einfracz / qwen4.0-35b | 8 | 2/6 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 60 matched, 60 returned
- **screened:** 8  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Takubo_2021_2.pdf` | Takubo H et al., Evaluation of the changes in exposure t…, Xenobiotica; the fate of fo… (2021) | popPK | 5 | [10.1080/00498254.2020.1805816](https://doi.org/10.1080/00498254.2020.1805816) | [32744915](https://pubmed.ncbi.nlm.nih.gov/32744915) | Dalcetrapib is one of the study drugs with a PBPK model, but no numeric PK parameter values are present in the provided evidence; they likely reside in tables or figures not included. |
| `Derks_2009.pdf` | Derks M et al., A single-center, open-label, one-sequen…, Clinical therapeutics (2009) | pgx | 7 | [10.1016/j.clinthera.2009.02.011](https://doi.org/10.1016/j.clinthera.2009.02.011) | [19393849](https://www.ncbi.nlm.nih.gov/pubmed/19393849) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Berinstein_2017.pdf` | Berinstein E et al., Recent developments and future directio…, Expert opinion on drug meta… (2017) | pgx | 5 | [10.1080/17425255.2017.1363887](https://doi.org/10.1080/17425255.2017.1363887) | [28792790](https://www.ncbi.nlm.nih.gov/pubmed/28792790) | metadata signals extractable PGX data (SLCO1B1) |

<sub>queue written 2026-12-16 13:01 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aceves_2013 | irrelevant | 2 | 1 | The study reports only AUC and Cmax changes (DDI assessment) without quantitative PK parameters such as CL, V, Q, ka, or compartmental modeling for dalcetrapib. |
| popPK | Bentley_2012 | irrelevant | 2 | 1 | This is a drug-drug interaction study reporting only percentage changes in exposure (AUC/Cmax) of dalcetrapib with orlistat co-administration; no quantitative PK parameters (CL, V, Q, ka, half-life) or compartmental model are reported. |
| PGx | Berinstein_2017 | not_relevant | 2 | 1 | This is a broad review of pharmacogenomics in cardiovascular drugs that merely mentions dalcetrapib in passing without reporting any specific gene-variant effect on a PK or PD parameter for dalcetrapib. |
| PGx | Bertrand_2016 | not_relevant | 4 | 1 | Narrative review mentioning ADCY9-dalcetrapib associations with clinical outcomes and biomarkers but reporting no quantitative PK/PD parameter effect sizes or fitted pharmacogenomic effects. |
| PGx | Bertrand_2017 | not_relevant | 1 | 0 | Review article that only mentions in passing that genotype-dependent effects of dalcetrapib were shown in dal-OUTCOMES/dal-PLAQUE-2, without reporting any specific gene variant, PK/PD parameter, or quantitative effect size. |
| popPK | Black_2018 | irrelevant | 4 | 1 | This is a narrative review of dalcetrapib clinical pharmacology; it mentions a two-compartment population PK model and terminal half-life (~31 h) but provides no quantitative PK parameter estimates (CL, V, Q values are not reported in the text). |
| PGx | Black_2021 | not_relevant | 2 | 0 | Narrative review discussing ADCY9 genotype-guided patient selection for dalcetrapib's clinical efficacy (cardiovascular outcomes), not a pharmacokinetic or pharmacodynamic parameter effect of a gene variant on dalcetrapib PK/PD. |
| popPK | Cannady_2015 | irrelevant | 0 | 0 | The paper studies evacetrapib (a different CETP inhibitor), not dalcetrapib, and reports DDI parameters rather than population-PK disposition parameters for dalcetrapib. |
| popPK | Derks_2009 | irrelevant | 1 | 0 | This is a drug-drug interaction study where dalcetrapib is the perpetrator (CYP inhibitor), not the subject of PK characterization; no quantitative disposition parameters (CL, V, Q, ka) for dalcetrapib are reported. |
| PGx | Derks_2009 | not_relevant | 0 | 0 | This study examines dalcetrapib's drug-drug interaction potential on CYP enzymes and its effect on PK parameters of co-administered drugs, but does not investigate any pharmacogenomic (gene variant/genotype) effect on PK or PD parameters of dalcetrapib itself. |
| popPK | Derks_2009_2 | irrelevant | 4 | 2 | This is a drug-drug interaction study reporting only percent changes in Cmax, AUC, and oral clearance; no absolute quantitative PK parameter values (CL, V, etc.) are provided in the evidence. |
| PGx | Derks_2009_2 | not_relevant | 0 | 0 | This study examines a drug-drug interaction (ketoconazole/CYP3A4 inhibition) with dalcetrapib, not a pharmacogenomic effect (no gene variant, genotype, or phenotype stratification). |
| popPK | Derks_2010 | irrelevant | 2 | 1 | This is a drug-drug interaction study reporting only AUC and Cmax ratios; no compartmental/population-PK model parameters (CL, V, Q, ka) for dalcetrapib are reported, and no numeric PK values are present in the evidence. |
| popPK | Derks_2011 | irrelevant | 4 | 1 | This is a clinical PK study of dalcetrapib but only reports descriptive PK metrics (AUC, Cmax) without quantitative compartmental/population-PK parameters (CL, V, Q, ka); no numeric parameter values are present in the evidence. |
| PGx | Gamache_2021 | not_relevant | 2 | 1 | Paper focuses on evolutionary/population-genetics mechanisms (selection signals, LD, epistasis on CETP expression) and does not report any pharmacokinetic or pharmacodynamic parameter change for dalcetrapib by genotype; it only references prior pharmacogenomic associations without providing fitted PK/PD effect sizes. |
| popPK | Hooper_2012 | irrelevant | 2 | 0 | This is a narrative review/expert opinion article about dalcetrapib with no original quantitative PK parameter values (CL, V, Q, ka) reported in the provided evidence. |
| PGx | Hopewell_2019 | not_relevant | 1 | 2 | The paper studies ADCY9 genotype effects on anacetrapib (a different CETP inhibitor), not dalcetrapib; dalcetrapib is only mentioned in passing as a future trial (dal-GenE), and no PK/PD parameter of dalcetrapib is reported. |
| popPK | HourcadePotelleret_2010_PAGE | relevant | 10 | 0 | The paper reports a population PK-PD model for dalcetrapib in humans, but the specific numeric parameter estimates are not provided in the evidence text, likely residing in the full conference abstract or supplementary data not included here. |
| popPK | Husser_2018 | irrelevant | 2 | 0 | This is a metabolite profiling/identification study, not a quantitative PK study; no compartmental or population-PK parameters (CL, V, Q, ka, half-life) are reported for dalcetrapib or its metabolites. |
| popPK | Kalgutkar_2014 | irrelevant | 0 | 0 | This is a medicinal chemistry/SAR paper about a novel CETP inhibitor (PF-04445597); dalcetrapib is only mentioned as a comparator CETP inhibitor with no PK parameters reported. |
| PGx | Kalgutkar_2014 | not_relevant | 0 | 0 | Paper is a medicinal chemistry study of a novel non-THQ CETP inhibitor (PF-04445597); dalcetrapib is only mentioned in passing as a known CETP inhibitor, with no pharmacogenomic analysis of any gene variant effect on dalcetrapib PK/PD parameters. |
| popPK | Kim_2016 | irrelevant | 0 | 0 | The paper studies CKD-519, a different CETP inhibitor, not dalcetrapib; no dalcetrapib PK data are present. |
| popPK | Krishna_2009 | irrelevant | 0 | 0 | The paper is about anacetrapib, a different CETP inhibitor; dalcetrapib is not the study drug and no PK parameters for it are reported. |
| popPK | Kuhlmann_2011 | irrelevant | 3 | 1 | This is a metabolism/first-pass characterization study in cynomolgus monkeys reporting only AUC ratios, T_max, and percentage losses — no quantitative PK parameters (CL, V, Q, ka, half-life) or compartmental/population-PK model for dalcetrapib or its metabolites are provided in the evidence. |
| PGx | Larach_2013 | not_relevant | 1 | 0 | This is a narrative review of monogenic causes of elevated HDL and CETP inhibitor failures in general; it does not report any pharmacogenomic effect (gene variant on PK/PD parameter) specifically for dalcetrapib. |
| PGx | Legault_2018 | not_relevant | 0 | 0 | This is a general review of pharmacogenomics of blood lipid regulation with no specific data on dalcetrapib PK/PD parameters or gene-drug interactions. |
| PGx | Messas_2017 | not_relevant | 5 | 2 | Review article discussing genotype-dependent PD response to dalcetrapib (HDL-c change) from dal-OUTCOMES/dal-PLAQUE-2 but provides no quantitative effect sizes, fitted parameters, or primary data extractable from this abstract. |
| popPK | Miyares_2011 | irrelevant | 1 | 0 | This is a narrative review of CETP inhibitors (anacetrapib and dalcetrapib) with no original quantitative pharmacokinetic parameter values reported. |
| PGx | Murín_2016 | not_relevant | 4 | 2 | Reports a pharmacogenomic interaction (ADCY9 AA genotype modifying dalcetrapib's clinical/CV benefit) but provides no quantitative PK or PD parameter effect size, only a qualitative subgroup observation from dal-OUTCOMES/dal-PLAQUE-2. |
| popPK | Niesor_2021 | irrelevant | 1 | 1 | This is an in-vitro/antiviral study of dalcetrapib against SARS-CoV-2 3CL protease; PK values (t1/2 ~31 h, Cmax) are cited secondhand from other references, with no original compartmental or population-PK parameters reported. |
| popPK | Paras_2010 | irrelevant | 1 | 0 | This is a narrative review of emerging hyperlipidemia drugs; dalcetrapib is mentioned only as one of several CETP inhibitors with no quantitative PK parameters reported. |
| popPK | Phelan_2013 | relevant | 4 | 2 | The study reports PK of dalcetrapib's active thiol in hepatic/renal impairment, but only AUC ratios and GMRs are provided in the abstract; no CL, V, Q, ka, or half-life values are present in the extracted evidence. |
| PGx | Rhainds_2021 | not_relevant | 0 | 0 |  |
| popPK | Singer_2015 | irrelevant | 0 | 0 | This is a review about glycine transporter 1 inhibitors for schizophrenia; dalcetrapib is not mentioned at all and no PK data are present. |
| popPK | Takubo_2014 | irrelevant | 3 | 1 | The study describes PK/disposition of dalcetrapib in rats and monkeys but no quantitative compartmental or population-PK parameters (CL, V, Q, ka, t½) are reported in the provided evidence; only qualitative descriptions and percentage excretion data are given. |
| popPK | Takubo_2021 | irrelevant | 2 | 0 | The study is a tissue distribution/radioactivity recovery study in rats with no quantitative PK parameters (CL, V, Q, ka, half-life) reported; only qualitative statements about steady state and tissue distribution are provided. |
| popPK | Takubo_2021_2 | relevant | 5 | 1 | Dalcetrapib is one of the study drugs with a PBPK model, but no numeric PK parameter values are present in the provided evidence; they likely reside in tables or figures not included. |
| PGx | Tardif_2015 | not_relevant | 0 | 0 |  |
| PGx | Tardif_2022 | not_relevant | 0 | 0 | Title only with no text; dalcetrapib pharmacogenetics (e.g., rs1967515) relates to clinical outcomes (PD/efficacy), not a PK or PD parameter measurement. |
| PGx | Tardif_2022_2 | not_relevant | 3 | 4 | The study tests a pharmacogenetic hypothesis for a clinical efficacy endpoint (cardiovascular events), not a PK or PD parameter of dalcetrapib; no genotype-stratified PK/PD effect is reported. |
| popPK | Yamashita_2018 | irrelevant | 1 | 0 | This is a narrative review of CETP pharmacology; dalcetrapib is mentioned only as one of several CETP antagonists with no quantitative PK parameters reported. |
| popPK | Young_2012 | irrelevant | 1 | 0 | Dalcetrapib is only a co-administered perpetrator; the PK parameters reported are for ethinylestradiol and levonorgestrel, not for dalcetrapib itself. |
| popPK | Zheng_2021 | irrelevant | 0 | 0 | The paper studies CSL112 (infused human apolipoprotein A-I), not dalcetrapib; dalcetrapib is not mentioned anywhere in the evidence. |
| PGx | de_2015 | not_relevant | 0 | 0 | This is a general commentary on evidence-based personalized medicine implementation; it does not report any pharmacogenomic effect on PK or PD parameters for dalcetrapib or any specific drug. |
| PGx | unknown_2022 | not_relevant | 0 | 0 | Erratum correcting author name spelling and affiliations only; no pharmacogenomic data or PK/PD effects reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdalcetrapib%5D&amp;body=Drug%3A%20dalcetrapib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dalcetrapib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 12:58 UTC</sub>
