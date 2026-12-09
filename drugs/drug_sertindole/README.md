<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;sertindole&quot;}]"></div>

# sertindole

- **generic name:** sertindole
- **ATC codes:** `N05AE03`
- **DrugBank:** [DB06144](https://go.drugbank.com/drugs/DB06144) · **PubChem:** [CID 60149](https://pubchem.ncbi.nlm.nih.gov/compound/60149)
- **molar mass:** 440.941 g/mol (C24H26ClFN4O) — DrugBank
- **groups:** approved, withdrawn

## About

Sertindole is an antipsychotic medication indicated for treating schizophrenia. It is administered orally in tablet form. The medication is no longer marketed in Australia and lacks approval in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418050](https://www.wikidata.org/wiki/Q418050), [Wikipedia](https://en.wikipedia.org/wiki/Sertindole?oldid=1386207647) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Bundgaard_2009_CAR](drugs/drug_sertindole/pd_Bundgaard_2009_CAR.md) | Conditioned avoidance response ← sertindole · direct Emax (saturable) effect | — | Bundgaard C et al., Pharmacokinetics of sertindole and its…, Biopharmaceutics & drug dis… (2009) | [10.1002/bdd.656](https://doi.org/10.1002/bdd.656) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Bundgaard_2009_D_2_occupancy](drugs/drug_sertindole/pd_Bundgaard_2009_D_2_occupancy.md) | D(2) occupancy ← sertindole · direct Emax (saturable) effect | — | Bundgaard C et al., Pharmacokinetics of sertindole and its…, Biopharmaceutics & drug dis… (2009) | [10.1002/bdd.656](https://doi.org/10.1002/bdd.656) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Olsen_2008_CAR](drugs/drug_sertindole/pd_Olsen_2008_CAR.md) | suppression of conditioned avoidance response ← sertindole (+dehydrosertindole) · direct sigmoid Emax (Hill) effect | — | Olsen CK et al., Using pharmacokinetic-pharmacodynamic m…, European journal of pharmac… (2008) | [10.1016/j.ejphar.2008.02.005](https://doi.org/10.1016/j.ejphar.2008.02.005) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=sertindole).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` substrate, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (unknown), ADRA1B (unknown), ADRA1D (unknown), DRD2 (target), HTR2A (target), HTR2C (target), HTR6 (target), KCNH2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 04:33 | 0:03 | 0/0/0 | 2/1/0 | 0/0/0 | 3,748/176 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 29 matched, 29 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Newman-Tancredi_1998.pdf` | Newman-Tancredi A et al., Agonist and antagonist actions of antip…, European journal of pharmac… (1998) | pd | 4 | [10.1016/s0014-2999(98)00483-x](https://doi.org/10.1016/s0014-2999(98)00483-x) | [9760039](https://www.ncbi.nlm.nih.gov/pubmed/9760039) | metadata signals extractable PD data (Emax) |
| `Zeng_1997.pdf` | Zeng XP et al., Muscarinic m4 receptor activation by so…, European journal of pharmac… (1997) | pd | 4 | [10.1016/s0014-2999(96)00956-9](https://doi.org/10.1016/s0014-2999(96)00956-9) | [9085047](https://www.ncbi.nlm.nih.gov/pubmed/9085047) | metadata signals extractable PD data (EC50) |
| `Otani_2000.pdf` | Otani K et al., Pharmacogenetics of classical and new a…, Therapeutic drug monitoring (2000) | pgx | 8 | [10.1097/00007691-200002000-00025](https://doi.org/10.1097/00007691-200002000-00025) | [10688273](https://www.ncbi.nlm.nih.gov/pubmed/10688273) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Wong_1997.pdf` | Wong SL et al., Pharmacokinetics of sertindole and dehy…, European journal of clinica… (1997) | pgx | 8 | [10.1007/s002280050278](https://doi.org/10.1007/s002280050278) | [9218930](https://www.ncbi.nlm.nih.gov/pubmed/9218930) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Daniel_2003.pdf` | Daniel WA et al., Influence of classic and atypical neuro…, Polish journal of pharmacol… (2003) | pgx | 7 |  | [14730101](https://www.ncbi.nlm.nih.gov/pubmed/14730101) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Daniel_2005.pdf` | Daniel WA et al., Inhibition of rat liver CYP2D in vitro…, European neuropsychopharmac… (2005) | pgx | 7 | [10.1016/j.euroneuro.2004.05.008](https://doi.org/10.1016/j.euroneuro.2004.05.008) | [15572279](https://www.ncbi.nlm.nih.gov/pubmed/15572279) | metadata signals extractable PGX data (CYP2D, PK/PD-context) |
| `Prior_1999.pdf` | Prior TI et al., Drug metabolism and atypical antipsycho…, European neuropsychopharmac… (1999) | pgx | 7 | [10.1016/s0924-977x(98)00040-6](https://doi.org/10.1016/s0924-977x(98)00040-6) | [10422890](https://www.ncbi.nlm.nih.gov/pubmed/10422890) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Spina_2007.pdf` | Spina E et al., Metabolic drug interactions with newer…, Basic & clinical pharmacolo… (2007) | pgx | 7 | [10.1111/j.1742-7843.2007.00017.x](https://doi.org/10.1111/j.1742-7843.2007.00017.x) | [17214606](https://www.ncbi.nlm.nih.gov/pubmed/17214606) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |
| `Wong_1998.pdf` | Wong SL et al., Lack of CYP3A inhibition effects of ser…, International journal of cl… (1998) | pgx | 7 |  | [9562230](https://www.ncbi.nlm.nih.gov/pubmed/9562230) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |

<sub>queue written 2026-11-24 04:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Alkafaas_2024 | not_relevant | 0 | 0 | Paper is a docking/review study of ASMase inhibitors in SARS-CoV-2; sertindole only appears with a docking score, no gene variant effect on PK/PD parameters. |
| popPK | Bundgaard_2009 | relevant | 10 | 3 | The paper is a pharmacokinetic study of sertindole in rats using a compartmental model, but specific numeric disposition parameters (CL, V, ka, t1/2) are not explicitly listed in the provided abstract text, only potency estimates (Kd, EC50). |
| PGx | Bundgaard_2009 | not_relevant | 0 | 0 | The study is an animal PK/PD characterization in rats and does not investigate human gene variants or genotypes. |
| popPK | Daniel_2003 | irrelevant | 0 | 0 | no_text gate: only 92 chars of text extracted (&lt; 400) |
| PGx | Daniel_2003 | not_relevant | 0 | 0 | The paper discusses the influence of neuroleptics on caffeine oxidation in rats and does not report on sertindole pharmacokinetics/pharmacodynamics in humans. |
| popPK | Daniel_2005 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| PGx | Daniel_2005 | not_relevant | 0 | 0 | The paper focuses on rat CYP2D inhibition by neuroleptics generally and does not report pharmacogenomic effects for sertindole specifically. |
| popPK | Gessner_2010 | irrelevant | 0 | 0 | The paper focuses on the electrophysiological mechanism of KB130015 on hERG channels and mentions sertindole only as a reference compound for channel block, containing no PK parameters. |
| PGx | Gessner_2010 | not_relevant | 0 | 0 | The paper investigates the effect of the compound KB130015 on hERG1 channels and mentions sertindole only as another blocker that functionally competes with KB130015; it does not report any pharmacogenomic effect of a gene variant on the PK or PD of sertindole. |
| PGx | Goldwaser_2022 | not_relevant | 3 | 5 | Sertindole is only reported as a moderate CYP2C9 inhibitor (IC50 40–85 µM); no gene variant/genotype effect on sertindole PK/PD is studied. |
| PGx | Hassan_2023 | not_relevant | 0 | 0 | Computational drug-repositioning/docking study; no gene variant effect on sertindole PK/PD parameters reported. |
| popPK | Newman-Tancredi_1997 | irrelevant | 0 | 0 | The paper is an in-vitro receptor binding study measuring affinity and efficacy, not a pharmacokinetic study. |
| PGx | Newman-Tancredi_1997 | not_relevant | 0 | 0 | The paper characterizes the pharmacological profile of sertindole as a D4.4 receptor antagonist in a cell-based assay but does not report any pharmacogenomic effects on PK or PD parameters in humans. |
| popPK | Newman-Tancredi_1998 | irrelevant | 0 | 0 | This is an in-vitro receptor binding study measuring 5-HT1A receptor affinity, not a pharmacokinetic study. |
| PGx | Newman-Tancredi_1998 | not_relevant | 0 | 0 | The paper describes in vitro receptor binding and functional assays (GTPgammaS binding) for sertindole, not pharmacokinetic or pharmacodynamic parameters influenced by gene variants or genotypes. |
| popPK | Nourian_2008 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study measuring receptor binding affinity (pKB) in HEK293 cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Nourian_2008 | not_relevant | 0 | 0 | The paper reports pharmacological receptor binding data (antagonist affinity) for sertindole but does not investigate the impact of any gene variant or genotype on these parameters. |
| popPK | Olsen_2008 | irrelevant | 1 | 0 | The paper is a pharmacokinetic-pharmacodynamic (PK/PD) study focusing on receptor occupancy and effective plasma levels (EC50) in rats, not the quantitative disposition parameters (CL, V, Q, ka) of the drug itself. |
| PGx | Olsen_2008 | not_relevant | 0 | 0 | The paper discusses PK/PD modeling and D2 receptor occupancy for antipsychotics (including sertindole) but does not report any pharmacogenomic effects (gene variants/genotypes) on these parameters. |
| popPK | Otani_2000 | irrelevant | 0 | 0 | The paper is a narrative review of pharmacogenetics without original quantitative PK parameter data for sertindole. |
| PGx | Otani_2000 | not_relevant | 5 | 0 | Sertindole is only mentioned as being metabolized by CYP2D6 in a list of drugs; the text does not report specific pharmacokinetic or pharmacodynamic data for sertindole. |
| popPK | Prior_1999 | irrelevant | 0 | 0 | The paper is a review discussing the metabolic enzymes (CYP2D6) for sertindole but does not report any quantitative pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| PGx | Prior_1999 | not_relevant | 1 | 1 | The paper is a general review of CYP metabolism for atypical antipsychotics and mentions sertindole is metabolized by CYP2D6, but it does not report specific pharmacogenomic data (genotype effects) on PK or PD parameters for sertindole. |
| popPK | Spina_2007 | irrelevant | 0 | 0 | no_text gate: only 75 chars of text extracted (&lt; 400) |
| PGx | Spina_2007 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions and is not about pharmacogenomics (genetic variants). |
| popPK | Wong_1997 | irrelevant | 0 | 0 | no_text gate: only 105 chars of text extracted (&lt; 400) |
| PGx | Wong_1997 | not_relevant | 0 | 0 | The study investigates renal function (phenotype) rather than genetic variants and focuses on the drug sertindole, but does not report pharmacogenomic effects. |
| popPK | Wong_1998 | irrelevant | 0 | 0 | no_text gate: only 83 chars of text extracted (&lt; 400) |
| PGx | Wong_1998 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions (CYP3A inhibition of terfenadine) in a general population, not the effect of a specific gene variant on sertindole PK/PD. |
| popPK | Wong_1998_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for alprazolam (the subject drug of the PK analysis), with sertindole acting only as a co-administered drug to assess interaction potential. |
| PGx | Wong_1998_2 | not_relevant | 0 | 0 | The paper investigates a drug-drug interaction (sertindole's effect on alprazolam pharmacokinetics) rather than the effect of a gene variant/genotype on sertindole's pharmacokinetics or pharmacodynamics. |
| popPK | Zeng_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of muscarinic m4 receptor activity and does not report pharmacokinetic disposition parameters (CL, V, t1/2, etc.) for sertindole. |
| PGx | Zeng_1997 | not_relevant | 0 | 0 | The paper reports muscarinic receptor agonism/antagonism of sertindole in cell lines but contains no pharmacogenomic data (gene variants) affecting its PK or PD. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsertindole%5D&amp;body=Drug%3A%20sertindole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sertindole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
