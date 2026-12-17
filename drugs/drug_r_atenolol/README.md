<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Atenolol&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;RAtenolol_Buck1989_reference&quot;,&quot;label&quot;:&quot;Buck_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_r_atenolol/RAtenolol_Buck1989_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# (R)-Atenolol

- **generic name:** (R)-Atenolol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB06987](https://go.drugbank.com/drugs/DB06987) · **PubChem:** [CID 180559](https://pubchem.ncbi.nlm.nih.gov/compound/180559)
- **molar mass:** 266.3361 g/mol (C14H22N2O3) — DrugBank

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| atenolol | metabolite | 266.341 | C14H22N2O3 | PubChem | [2249](https://pubchem.ncbi.nlm.nih.gov/compound/2249) | Buck_1989, Kir_2025, Phelps_1995 |
| r_atenolol | metabolite | 266.336 | C14H22N2O3 | DrugBank | [180559](https://pubchem.ncbi.nlm.nih.gov/compound/180559) | Buck_1989, Kir_2025, Phelps_1995 |

## Start here

> **Buck_1989_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> children undergoing cardiac electrophysiologic studies, n = 10. [Run it in the simulator](drugs/drug_r_atenolol/RAtenolol_Buck1989_reference.md?tab=Simulation) · [record](drugs/drug_r_atenolol/RAtenolol_Buck1989_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Buck_1989_reference](drugs/drug_r_atenolol/RAtenolol_Buck1989_reference.md) | ▶ model + simulator | 1-compartment, IV | 5 | Buck ML et al., Pharmacokinetics and pharmacodynamics o…, Clinical pharmacology and t… (1989) | [10.1038/clpt.1989.198](https://doi.org/10.1038/clpt.1989.198) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CLint (mL/min/kg…</sub> | [Kir_2025_reference](drugs/drug_r_atenolol/RAtenolol_Kir2025_reference.md) | — | 1-compartment (no model) | 6 | Kir F et al., Minimal Physiologically-Based Pharmacok…, European journal of drug me… (2025) | [10.1007/s13318-025-00943-6](https://doi.org/10.1007/s13318-025-00943-6) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Phelps_1995_reference](drugs/drug_r_atenolol/RAtenolol_Phelps1995_reference.md) | — | 1-compartment (no model) | 2 | Phelps SJ et al., Absorption pharmacokinetics of atenolol…, Journal of clinical pharmac… (1995) | [10.1002/j.1552-4604.1995.tb04057.x](https://doi.org/10.1002/j.1552-4604.1995.tb04057.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [Celardo_1987_HR](drugs/drug_r_atenolol/pd_Celardo_1987_HR.md) | heart rate fall ← atenolol · delayed effect through an effect compartment | — | Celardo A et al., Pharmacokinetic and pharmacodynamic mod…, European journal of drug me… (1987) | [10.1007/BF03189860](https://doi.org/10.1007/BF03189860) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:54 | 15:44 | 3/0/0 | 1/0/0 | 0/0/0 | 565,427/97,201 | einfracz / qwen4.0-35b | 12 | 5/7 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 481 matched, 93 returned
- **screened:** 16  ·  **relevant:** 5
- **records:** 3  ·  extracted 1  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_10 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Buck_1989.pdf` | Buck ML et al., Pharmacokinetics and pharmacodynamics o…, Clinical pharmacology and t… (1989) | popPK | 9 | [10.1038/clpt.1989.198](https://doi.org/10.1038/clpt.1989.198) | [2598566](https://pubmed.ncbi.nlm.nih.gov/2598566) | The paper reports quantitative PK parameters (CL, Vc, Vss, half-lives) for IV atenolol in children, all values present in the abstract text. |
| `Mason_1979.pdf` | Mason WD et al., Kinetics and absolute bioavailability o…, Clinical pharmacology and t… (1979) | popPK | 8 | [10.1002/cpt1979254408](https://doi.org/10.1002/cpt1979254408) | [428185](https://pubmed.ncbi.nlm.nih.gov/428185) | Reports quantitative PK parameters (CL, Vc, half-life, bioavailability) for atenolol in humans, though full compartmental model parameters (Q, V2, V3, ka) are likely in tables/figures not included in the evidence. |
| `Phelps_1995.pdf` | Phelps SJ et al., Absorption pharmacokinetics of atenolol…, Journal of clinical pharmac… (1995) | popPK | 7 | [10.1002/j.1552-4604.1995.tb04057.x](https://doi.org/10.1002/j.1552-4604.1995.tb04057.x) | [7608315](https://pubmed.ncbi.nlm.nih.gov/7608315) | The abstract reports a one-compartment PK model with half-life (4.72 h) and Cmax, but key parameters like clearance, volume of distribution, and absorption rate constant are likely in the truncated/full text not fully provided. |
| `Wang_1999.pdf` | Wang XM et al., Pharmacokinetics of atenolol enantiomer…, Zhongguo yao li xue bao = A… (1999) | popPK | 7 |  | [10452127](https://pubmed.ncbi.nlm.nih.gov/10452127) | Reports quantitative PK parameters (Cmax, AUC, renal clearance, one-compartment model) for atenolol enantiomers in humans; values are present in the abstract text, though Vd and full compartmental parameters are limited. |
| `Drozdzik_2003.pdf` | Drozdzik M et al., Effect of unilateral nephrectomy on the…, Journal of clinical pharmac… (2003) | popPK | 6 |  | [12751273](https://pubmed.ncbi.nlm.nih.gov/12751273) | The study reports quantitative PK parameters (CL, t1/2, lambda_z, AUC) for atenolol using a one-compartment model, but only percentage changes relative to controls are given in the evidence; absolute numeric values are not present. |
| `van_2007.pdf` | van Steeg TJ et al., Pharmacokinetic-pharmacodynamic modelli…, British journal of pharmaco… (2007) | popPK | 6 | [10.1038/sj.bjp.0707234](https://doi.org/10.1038/sj.bjp.0707234) | [17420778](https://pubmed.ncbi.nlm.nih.gov/17420778) | A three-compartment PK model is mentioned for S(-)-atenolol in rats, but no numeric PK parameter values (CL, V, Q, ka) are reported in the provided evidence; only PD parameters are given. |
| `Celardo_1987.pdf` | Celardo A et al., Pharmacokinetic and pharmacodynamic mod…, European journal of drug me… (1987) | popPK | 5 | [10.1007/BF03189860](https://doi.org/10.1007/BF03189860) | [3609072](https://pubmed.ncbi.nlm.nih.gov/3609072) | The study reports PK parameters (half-life, equilibration half-time, EC50) for atenolol in rabbits, but full numeric values (CL, V, Q) are not explicitly provided in the evidence; only half-life and effect-compartment parameters are given. |
| `Hurst_1998.pdf` | Hurst AK et al., Pharmacokinetic and pharmacodynamic eva…, Pharmacotherapy (1998) | popPK | 5 |  | [9692658](https://pubmed.ncbi.nlm.nih.gov/9692658) | The study reports atenolol PK in pregnant vs postpartum women (AUC, Cmax) and mentions population PK, but no specific CL, V, or Q values are provided in the evidence; only AUC and Cmax are given. |
| `Mudra_2010.pdf` | Mudra DR et al., Absorption barriers in the rat intestin…, Journal of pharmaceutical s… (2010) | popPK | 5 | [10.1002/jps.21965](https://doi.org/10.1002/jps.21965) | [19798765](https://pubmed.ncbi.nlm.nih.gov/19798765) | The study models atenolol absorption kinetics in the in situ perfused rat intestine using a multicompartment model, but no numeric parameter values (CL, V, Q, ka) are present in the provided evidence — they likely reside in tables or figures not included here. |
| `Wójcicki_2000.pdf` | Wójcicki J et al., Pharmacokinetics of propranolol and ate…, European journal of clinica… (2000) | popPK | 5 | [10.1007/s002280050724](https://doi.org/10.1007/s002280050724) | [10853882](https://pubmed.ncbi.nlm.nih.gov/10853882) | Atenolol is a subject drug with a PK model described, but no numeric parameter values (CL, V, ka, t½) are present in the provided evidence—only qualitative statements about changes. |

<sub>queue written 2026-12-16 13:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelrahman_1990 | irrelevant | 0 | 0 | This is an isolated tissue pharmacology study on rat pulmonary artery examining adrenoceptor interactions; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Anakwe_1984 | irrelevant | 0 | 0 | This is an in vitro study of beta-adrenergic receptor effects on androgen production in mouse testicular cells; atenolol is merely mentioned as a beta-1 antagonist with no effect, and no pharmacokinetic parameters are reported. |
| popPK | Baek_2008 | irrelevant | 4 | 1 | This is a PK/PD study involving atenolol in humans, but no quantitative PK parameter values (CL, V, ka, etc.) are present in the provided evidence — only a brief abstract describing the methodology without reporting actual numeric estimates. |
| popPK | Begonha_1995 | irrelevant | 0 | 0 | This is an in-vitro pharmacology study of beta-adrenoceptor-mediated relaxation in canine arteries; atenolol is used only as an antagonist, not as a subject of pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | Bond_2014 | irrelevant | 0 | 0 | This is an electrophysiology study of noradrenaline's effects on K+ channels in rat atrial myocytes; atenolol (not atenolol) is used only as a β1-adrenoceptor antagonist tool compound, and no pharmacokinetic parameters are reported. |
| popPK | Celardo_1987 | relevant | 5 | 2 | The study reports PK parameters (half-life, equilibration half-time, EC50) for atenolol in rabbits, but full numeric values (CL, V, Q) are not explicitly provided in the evidence; only half-life and effect-compartment parameters are given. |
| popPK | Croci_1988 | irrelevant | 0 | 0 | This is an in vitro pharmacology study of novel beta-adrenoceptor agonists on rat colon motility; atenolol (not atenolol/r_atenolol) is mentioned only as a comparator antagonist, and no pharmacokinetic parameters are reported. |
| popPK | Denet_2003 | irrelevant | 1 | 0 | This is an in-vitro transdermal delivery/permeation study through human stratum corneum using diffusion cells; no quantitative pharmacokinetic disposition parameters (CL, V, Q, ka) are reported for atenolol. |
| popPK | Donyai_2010 | irrelevant | 0 | 0 | This is a physicochemical stability study of atenolol tablets in compliance aids, not a pharmacokinetic study; no PK parameters are reported. |
| popPK | Drozdzik_2003 | relevant | 6 | 3 | The study reports quantitative PK parameters (CL, t1/2, lambda_z, AUC) for atenolol using a one-compartment model, but only percentage changes relative to controls are given in the evidence; absolute numeric values are not present. |
| popPK | Fayyaz_2021 | irrelevant | 4 | 1 | Only the abstract is provided with qualitative AUC ratios; no actual numeric PK parameter values (CL, V, ka, half-life) for atenolol are present in the evidence. |
| popPK | Fernandez-Egea_2021 | irrelevant | 1 | 0 | Atenolol is merely one of 24 co-administered medications studied for its association with clozapine-related sedation; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Garg_2012 | irrelevant | 0 | 0 | This is an in-vitro formulation/dissolution study of asymmetric membrane capsules for controlled release of atenolol and amlodipine; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Goldie_1983 | irrelevant | 0 | 0 | This is an in vitro receptor classification study on pig bronchus; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Goldie_1984 | irrelevant | 0 | 0 | This is an in vitro receptor classification study of human isolated bronchus; atenolol is used only as a beta-selective antagonist for pA2 determination, not as a pharmacokinetic subject, and no PK parameters are reported. |
| popPK | Gómez_2014 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of drug effects on Kir2.1 ion channels; atenolol is tested as a channel modulator with no pharmacokinetic parameters reported. |
| popPK | Habuchi_1996 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of denopamine in rabbit ventricular cells; atenolol is only mentioned as a beta-1 antagonist used to block denopamine's effect, with no pharmacokinetic parameters reported. |
| popPK | Hall_1990 | irrelevant | 0 | 0 | This is a receptor pharmacology study on human atrial myocardium examining beta-adrenoceptor contributions; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Henry_1990 | irrelevant | 0 | 0 | This is an in vitro pharmacology study of beta-adrenoceptor-mediated relaxation in mouse trachea; atenolol (not atenolol) is used as a comparator antagonist, and no pharmacokinetic parameters are reported. |
| popPK | Hicks_2007 | irrelevant | 0 | 0 | This paper studies solabegron (a beta3-AR agonist) for bladder function in dogs; atenolol is only mentioned as a comparator antagonist, and r_atenolol (atenolol) is not the subject drug with any PK parameters reported. |
| popPK | Hochgesand_2001 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of Na-K-Cl cotransport in ciliary epithelium; atenolol is only used as a beta-1 receptor antagonist tool compound, with no pharmacokinetic parameters reported. |
| popPK | Hurst_1998 | relevant | 5 | 3 | The study reports atenolol PK in pregnant vs postpartum women (AUC, Cmax) and mentions population PK, but no specific CL, V, or Q values are provided in the evidence; only AUC and Cmax are given. |
| popPK | Ieiri_2012 | irrelevant | 1 | 0 | Atenolol is only a co-administered cassette drug; the study focuses on celiprolol pharmacokinetics, and no quantitative PK parameters for atenolol are reported. |
| popPK | Igarashi_2021 | irrelevant | 0 | 0 | This is an in vitro Caco-2 microfluidic permeability study of P-gp substrates (quinidine, talinolol, propranolol, metoprolol, atenolol); atenolol is used only as a non-P-gp substrate reference, and no PK disposition parameters for atenolol are reported. |
| popPK | Ilyas_2020 | irrelevant | 0 | 0 | This is an environmental engineering review about constructed wetlands for pharmaceutical removal; atenolol is merely mentioned as one of many pharmaceuticals studied for environmental fate, with no pharmacokinetic parameters. |
| popPK | Jahnel_1992 | irrelevant | 0 | 0 | This is an in vitro electrophysiology/pharmacology study of alpha-adrenoceptor effects in human atrial tissue; atenolol is used only as a beta-blocker tool, and no pharmacokinetic parameters are reported. |
| popPK | Johnson_1993 | irrelevant | 0 | 0 | This paper studies serotonin 5-HT1A receptor modulation of tyrosine hydroxylation in rat striatum; atenolol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Kumar_2006 | irrelevant | 0 | 0 | Atenolol is only a co-administered drug in a study focused on centchroman's pharmacokinetics; no PK parameters for atenolol are reported. |
| popPK | Leung_1992 | irrelevant | 0 | 0 | This is an in-vitro study of adrenoceptor-mediated chloride secretion in rat epididymal epithelium; atenolol is used only as a receptor antagonist tool, not as a subject drug, and no pharmacokinetic parameters are reported. |
| popPK | Maier_2009 | irrelevant | 0 | 0 | This is a cardiac ischemia/reperfusion physiology study using isoprenaline and atenolol as pharmacological tools; atenolol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Marzo_2000 | irrelevant | 3 | 1 | Bioequivalence study reporting only Cmax, tmax, and AUC without quantitative disposition parameters (CL, V, Q, ka) or a compartmental model for atenolol. |
| popPK | McCrea_1993 | irrelevant | 0 | 0 | This is an in-vitro study of salmeterol in a neuroblastoma cell line; atenolol is only mentioned as a comparator beta-1 antagonist with no pharmacokinetic data, and the subject drug is not atenolol. |
| popPK | Montañés_2024 | irrelevant | 0 | 0 | This is an ecotoxicology study on atenolol's effects on lettuce and bacteria, not a pharmacokinetic study; no PK parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Mudra_2010 | relevant | 5 | 1 | The study models atenolol absorption kinetics in the in situ perfused rat intestine using a multicompartment model, but no numeric parameter values (CL, V, Q, ka) are present in the provided evidence — they likely reside in tables or figures not included here. |
| popPK | Muller_1990 | irrelevant | 0 | 0 | Atenolol is only mentioned as a pretreatment agent to test PDE IV inhibitor effects; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Muraki_1994 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study on guinea-pig taenia caeci; atenolol is only mentioned as a blocker that failed to block a potentiating action, with no pharmacokinetic parameters reported. |
| popPK | Nakamura_2024 | irrelevant | 3 | 1 | Atenolol is one of three comparator drugs in a formulation study; no quantitative PK parameters (CL, V, ka, etc.) for atenolol are reported in the evidence, and any compartmental model parameters are not numerically provided here. |
| popPK | Riesen_2012 | irrelevant | 0 | 0 | This study examines reproducibility of echocardiographic indices under atenolol treatment in cats; no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Rogue_2025 | irrelevant | 0 | 0 | This is an ecotoxicology/environmental monitoring study on periphyton communities in a river; atenolol is used only as a test toxicant for PICT assays, with no pharmacokinetic parameters reported. |
| popPK | Rooney_1991 | irrelevant | 0 | 0 | This is an in-vitro receptor signaling study in turkey erythrocyte membranes; atenolol (not atenolol) is mentioned only as a pharmacological blocker, and no pharmacokinetic parameters are reported. |
| popPK | Sambol_1991 | irrelevant | 2 | 1 | This is a pharmacodynamic dose-response study (blood pressure lowering), not a pharmacokinetic study; no PK disposition parameters (CL, V, Q, ka) are reported for atenolol. |
| popPK | Santos_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetics of sotalol, not atenolol; atenolol is used only as an internal standard in the HPLC assay. |
| popPK | Sarfo_2024 | irrelevant | 0 | 0 | This is a clinical trial of a cardiovascular polypill (including atenolol as one component) assessing cognitive outcomes after stroke; no pharmacokinetic parameters for atenolol are reported. |
| popPK | Scherholz_2018 | irrelevant | 3 | 0 | Atenolol is used only as an example drug to demonstrate a sensitivity analysis framework; no quantitative PK parameter values for atenolol are reported in the evidence. |
| popPK | Selamet_2018 | irrelevant | 0 | 0 | This is a clinical outcomes study on aortic stiffness in Marfan syndrome patients treated with atenolol (a different drug), not a pharmacokinetic study of r_atenolol. |
| popPK | Suh_1999 | irrelevant | 0 | 0 | This is an in vitro pharmacological characterization of beta2-adrenoceptors in mouse pineal tumor cells; atenolol is used only as a comparator antagonist, and no pharmacokinetic parameters for any drug are reported. |
| popPK | Van_1994 | irrelevant | 0 | 0 | This is an in vitro receptor pharmacology study on human omental adipocytes; atenolol is used only as a beta-1 antagonist tool compound, and no pharmacokinetic parameters are reported. |
| popPK | Van_2020 | irrelevant | 0 | 0 | This is a pharmacogenomic/pharmacodynamic study examining genetic variants and treatment response in Marfan syndrome, with no pharmacokinetic parameters reported for atenolol. |
| popPK | Vigholt-Sørensen_1991 | irrelevant | 0 | 0 | This is an in vitro pharmacological study of beta-adrenoceptor partial agonists on isolated rat atrium; atenolol is only used as a comparator antagonist, and no pharmacokinetic parameters for atenolol are reported. |
| popPK | Webster_2026 | irrelevant | 0 | 0 | This is a clinical exercise-performance study in LQTS patients; atenolol is a treatment agent and no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Wellstein_1985 | irrelevant | 1 | 0 | This is a conceptual/review paper discussing receptor binding and pharmacokinetic modeling principles for beta-blockers in general; no original quantitative PK parameter values for atenolol are reported in the evidence. |
| popPK | Wroblewska_1984 | irrelevant | 0 | 0 | This is an in-vitro receptor pharmacology study on cerebrovascular smooth muscle; atenolol is used only as a beta-1 antagonist tool, not as a subject of pharmacokinetic analysis, and no PK parameters are reported. |
| popPK | Wójcicki_2000 | relevant | 5 | 1 | Atenolol is a subject drug with a PK model described, but no numeric parameter values (CL, V, ka, t½) are present in the provided evidence—only qualitative statements about changes. |
| popPK | Wójcicki_2003 | irrelevant | 3 | 1 | The paper studies propranolol and atenolol, not "r_atenolol" (which appears to be a different/related drug entity); no numeric PK parameter values are present in the evidence, only qualitative descriptions of trends. |
| popPK | Yokoyama_1998 | irrelevant | 0 | 0 | This is a cellular electrophysiology/ion transport study in rat ventricular myocytes; atenolol is used as a beta-blocker co-treatment, and no pharmacokinetic parameters for any drug are reported. |
| popPK | Yukawa_1990 | irrelevant | 0 | 0 | This is a receptor binding/functional study on eosinophils; atenolol is only mentioned as a comparator beta-1 antagonist, and no pharmacokinetic parameters for atenolol are reported. |
| popPK | van_2007 | relevant | 6 | 2 | A three-compartment PK model is mentioned for S(-)-atenolol in rats, but no numeric PK parameter values (CL, V, Q, ka) are reported in the provided evidence; only PD parameters are given. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_atenolol%5D&amp;body=Drug%3A%20r_atenolol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_atenolol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-16 13:48 UTC</sub>
