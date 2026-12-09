<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;imipramine&quot;}]"></div>

# imipramine

- **generic name:** imipramine
- **ATC codes:** `N06AA02`
- **DrugBank:** [DB00458](https://go.drugbank.com/drugs/DB00458) · **PubChem:** [CID 3696](https://pubchem.ncbi.nlm.nih.gov/compound/3696)
- **molar mass:** 280.4073 g/mol (C19H24N2) — DrugBank
- **groups:** approved, investigational

## About

Imipramine is a tricyclic antidepressant used primarily to treat depression and also for anxiety and panic disorder. It is taken by mouth as tablets or capsules. Its prescription frequency has declined due to the rise of other antidepressants, but it remains in use for specific conditions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q58396](https://www.wikidata.org/wiki/Q58396), [Wikipedia](https://en.wikipedia.org/wiki/Imipramine?oldid=1371037707) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| imipramine | parent | 280.407 | C19H24N2 | DrugBank | [3696](https://pubchem.ncbi.nlm.nih.gov/compound/3696) | Pardridge_2023 |
| desipramine | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states brain_vascular_drug_agp, brain_vascula…</sub> | [Pardridge_2023_nlmixr2lib_pbpk](drugs/drug_imipramine/Imipramine_Pardridge2023_nlmixr2lib_pbpk.md) | — | nonlinear / manual (no model) | 0 | Pardridge (2023) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Tamayo_1992_reference](drugs/drug_imipramine/Imipramine_Tamayo1992_reference.md) | — | parent + metabolite (no model) | 0 | Tamayo M et al., Population pharmacokinetics of imiprami…, European journal of clinica… (1992) | [10.1007/BF02280761](https://doi.org/10.1007/BF02280761) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [An_2020_Kv_current](drugs/drug_imipramine/pd_An_2020_Kv_current.md) | voltage-dependent K+ (Kv) channel current ← Imipramine · direct sigmoid Emax (Hill) effect | — | An JR et al., Inhibition by Imipramine of the Voltage…, Toxicological sciences : an… (2020) | [10.1093/toxsci/kfaa149](https://doi.org/10.1093/toxsci/kfaa149) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Bliziotes_2006_3H_5_HT_uptake](drugs/drug_imipramine/pd_Bliziotes_2006_3H_5_HT_uptake.md) | [3H]5-HT uptake ← imipramine · inhibition effect | — | Bliziotes M et al., Serotonin transporter and receptor expr…, Bone (2006) | [10.1016/j.bone.2006.06.009](https://doi.org/10.1016/j.bone.2006.06.009) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Gup_1989_concentration_inhibitory_experiments_with_oxybutynin_and_imipramine](drugs/drug_imipramine/pd_Gup_1989_concentration_inhibitory_experiments_with_oxybutyni.md) | concentration inhibitory experiments with oxybutynin and imipramine ← imipramine · inhibition effect | — | Gup DI et al., Muscarinic cholinergic receptors in nor…, The Journal of urology (1989) | [10.1016/s0022-5347(17)38827-4](https://doi.org/10.1016/s0022-5347(17)38827-4) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.00).">in vitro</span> | [Hong_1984_human_sperm_motility](drugs/drug_imipramine/pd_Hong_1984_human_sperm_motility.md) | human sperm motility ← imipramine · inhibition effect | — | Hong CY et al., Sperm immobilizing potency of amitripty…, Archives of andrology (1984) | [10.3109/01485018409161143](https://doi.org/10.3109/01485018409161143) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Marcus_2007_Side_effect_burden](drugs/drug_imipramine/pd_Marcus_2007_Side_effect_burden.md) | Side effect burden ← none · model not identified | — | Marcus SM et al., A comparison of medication side effect…, The American journal of psy… (2007) | [10.1176/ajp.2007.164.2.273](https://doi.org/10.1176/ajp.2007.164.2.273) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span> | [Meineke_1997_cardiac_output](drugs/drug_imipramine/pd_Meineke_1997_cardiac_output.md) | cardiac output ← imipramine · direct linear effect | — | Meineke I et al., Modelling of non-linear pharmacokinetic…, Pharmacology & toxicology (1997) | [10.1111/j.1600-0773.1997.tb01972.x](https://doi.org/10.1111/j.1600-0773.1997.tb01972.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Meyerson_1987_5_HT_uptake](drugs/drug_imipramine/pd_Meyerson_1987_5_HT_uptake.md) | [3H]5-HT uptake ← imipramine · direct Emax (saturable) effect | — | Meyerson LR et al., Allosteric interaction between the site…, Journal of neurochemistry (1987) | [10.1111/j.1471-4159.1987.tb04129.x](https://doi.org/10.1111/j.1471-4159.1987.tb04129.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Meyerson_1987_IMI_binding](drugs/drug_imipramine/pd_Meyerson_1987_IMI_binding.md) | [3H]IMI binding ← imipramine · inhibition effect | — | Meyerson LR et al., Allosteric interaction between the site…, Journal of neurochemistry (1987) | [10.1111/j.1471-4159.1987.tb04129.x](https://doi.org/10.1111/j.1471-4159.1987.tb04129.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sitte_2000_3H_5_HT_efflux](drugs/drug_imipramine/pd_Sitte_2000_3H_5_HT_efflux.md) | [3H]5-HT efflux ← imipramine · direct Emax (saturable) effect | — | Sitte HH et al., Characterization of carrier-mediated ef…, Journal of neurochemistry (2000) | [10.1046/j.1471-4159.2000.741317.x](https://doi.org/10.1046/j.1471-4159.2000.741317.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Sitte_2000_3H_5_HT_uptake](drugs/drug_imipramine/pd_Sitte_2000_3H_5_HT_uptake.md) | [3H]5-HT uptake ← imipramine · direct Emax (saturable) effect | — | Sitte HH et al., Characterization of carrier-mediated ef…, Journal of neurochemistry (2000) | [10.1046/j.1471-4159.2000.741317.x](https://doi.org/10.1046/j.1471-4159.2000.741317.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Teschemacher_1999_I_HERG](drugs/drug_imipramine/pd_Teschemacher_1999_I_HERG.md) | I HERG tail current ← imipramine · direct sigmoid Emax (Hill) effect | — | Teschemacher AG et al., Inhibition of the current of heterologo…, British journal of pharmaco… (1999) | [10.1038/sj.bjp.0702800](https://doi.org/10.1038/sj.bjp.0702800) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [Wölfel_1992_3H_5_HT_efflux](drugs/drug_imipramine/pd_W_lfel_1992_3H_5_HT_efflux.md) | 3H-5-HT efflux ← imipramine · direct Emax (saturable) effect | — | Wölfel R et al., Evidence for various tryptamines and re…, Naunyn-Schmiedeberg's archi… (1992) | [10.1007/BF00165727](https://doi.org/10.1007/BF00165727) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=imipramine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` substrate, `SLC22A4` inhibitor | DrugBank actor |
| absorption | stomach | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| distribution | blood | `ALB` unknown, `ORM1` unknown | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` substrate | DrugBank actor |
| distribution | liver | `SLC22A3` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` substrate, `SLC22A3` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A3` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` substrate | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP1A2` inhibitor/substrate, `CYP2B6` substrate, `CYP2C19` inhibitor/substrate, `CYP2D6` inhibitor/substrate, `CYP2E1` inhibitor, `CYP3A4` substrate, `CYP3A7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` substrate, `SLC22A2` inhibitor, `SLC22A4` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` substrate | DrugBank actor |
| — | brain | `SLC6A4` inhibitor | DrugBank actor |
| — | platelet | `SLC6A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (target), ADRA1B (target), ADRA1D (target), CHRM1 (target), CHRM2 (target), CHRM3 (target), CHRM4 (target), CHRM5 (target), CYP2C18 (substrate), DRD1 (binder), DRD2 (binder), HRH1 (target), HTR1A (activator), HTR2A (target), HTR2C (target), HTR6 (binder), HTR7 (target), KCND2 (inhibitor), KCND3 (inhibitor), KCNH1 (inhibitor), KCNH2 (inhibitor), SLC6A2 (inhibitor), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 17:59 | 0:02 | 1/1/0 | 12/0/0 | 0/0/0 | 2,219/139 | einfracz / qwen3.8-27b | 18 | 4/2 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 60 matched, 47 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | An_2020 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology investigation of channel kinetics, not a pharmacokinetic analysis of drug disposition. |
| PGx | An_2020 | not_relevant | 0 | 0 | The paper reports a direct pharmacological effect of imipramine on ion channels, but does not investigate how genetic variants affect the drug's pharmacokinetics or pharmacodynamics. |
| popPK | Apparsundaram_2008 | irrelevant | 0 | 0 | The paper describes in vitro radioligand binding assays to determine the competitive mechanism of SERT inhibition, not pharmacokinetic disposition parameters. |
| PGx | Apparsundaram_2008 | not_relevant | 0 | 0 | The paper investigates the competitive binding mechanism of imipramine to SERT in vitro and does not report on pharmacogenomic variants or genotype-phenotype effects on PK/PD parameters. |
| popPK | Arias_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacology of novel quinolines at nicotinic receptors and mentions imipramine only as a structural binding site reference, providing no pharmacokinetic data. |
| PD | Arias_2013 | not_relevant | 0 | 0 | The paper focuses on the synthesis and in vitro pharmacological characterization of novel nicotinic receptor antagonists, with imipramine mentioned only as a structural reference for binding site overlap, not as the subject of a PD or exposure-response analysis. |
| PGx | Arias_2013 | not_relevant | 0 | 0 | The paper describes novel nicotinic receptor inhibitors and only mentions imipramine as a reference for a binding site in molecular docking simulations, without reporting any pharmacogenomic effects on imipramine PK or PD. |
| popPK | Beck_1989 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of receptor mechanisms and does not report pharmacokinetic parameters. |
| PGx | Beck_1989 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of imipramine on hippocampal cells in a rat model, with no mention of genetic variants or pharmacogenomics. |
| popPK | Bliziotes_2006 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of serotonin transporters in bone cells, using imipramine only as a binding antagonist/competitor rather than as the subject of a pharmacokinetic analysis. |
| PGx | Bliziotes_2006 | not_relevant | 0 | 0 | The paper studies serotonin transporter expression in bone cells and uses imipramine as a binding antagonist, but does not investigate pharmacogenomic effects on imipramine's PK or PD. |
| popPK | Broch_1987 | irrelevant | 0 | 0 | The study investigates the metabolic turnover of brain monoamines (dopamine, serotonin, etc.) in rats, with imipramine serving only as a comparator drug, and reports no pharmacokinetic parameters for imipramine itself. |
| PGx | Broch_1987 | not_relevant | 0 | 0 | The paper studies the metabolic effects of nomifensine and compares it to imipramine in rats, but does not investigate the influence of gene variants or genotypes on the pharmacokinetics or pharmacodynamics of imipramine. |
| popPK | Conway_1985 | irrelevant | 0 | 0 | The study reports in vitro receptor binding affinity and dissociation kinetics in rat cerebral cortex, not pharmacokinetic disposition parameters (CL, V, etc.). |
| PD | Conway_1985 | not_relevant | 0 | 0 | The paper reports in vitro receptor binding affinity and dissociation kinetics, not a pharmacodynamic exposure-response or dose-response relationship for drug effect. |
| PGx | Conway_1985 | not_relevant | 0 | 0 | The study describes in vitro receptor binding kinetics in rat cortex and does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Daniel_1981 | relevant | 8 | 2 | The study models imipramine pharmacokinetics in rats, but the provided evidence contains only qualitative descriptions (e.g., "significantly higher") and lacks specific numeric parameter values like CL or V. |
| PGx | Daniel_1981 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of imipramine in rats after acute and chronic administration but does not involve genetic variants, genotypes, or phenotypes. |
| popPK | Daripelli_2026 | relevant | 8 | 1 | The study reports PK parameters (clearance, absorption, distribution) for imipramine in mice via a compartmental model, but specific numeric values are not explicitly listed in the provided text. |
| PGx | Daripelli_2026 | not_relevant | 0 | 0 | The study assesses standard PK parameters in wild-type mice and does not investigate gene variants or pharmacogenomic effects. |
| popPK | Duan_2012 | irrelevant | 1 | 0 | Imipramine is used only as a benchmark drug to validate a liver partition coefficient prediction model, with no quantitative PK parameters (CL, V, half-life) reported for it in this study. |
| PD | Duan_2012 | not_relevant | 0 | 0 | Imipramine is used only as a benchmark drug to validate the liver partition coefficient prediction model; the paper does not report a pharmacodynamic or exposure-response relationship for imipramine itself. |
| PGx | Duan_2012 | not_relevant | 0 | 0 | The paper investigates PK-PD relationships for Hepatitis C drugs and uses imipramine only as a benchmark drug to validate a liver partition coefficient prediction model; it does not report any effect of genetic variants on imipramine's PK or PD parameters. |
| popPK | Feng_2017_PAGE | irrelevant | 0 | 0 | The study uses imipramine only as a conceptual example of a CYP2D6 substrate in the context of a methodology poster for subpopulation classification, without reporting any specific quantitative pharmacokinetic parameters (CL, V, etc.) for the drug itself. |
| popPK | Fernandez_1989 | relevant | 6 | 0 | The study discusses population pharmacokinetic parameters for imipramine, but no numeric values for clearance, volume, or half-life are provided in the extracted text. |
| PGx | Fernandez_1989 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic monitoring methods based on observed serum concentrations and age groups, but does not analyze the impact of genetic variants or genotypes on imipramine PK/PD. |
| popPK | Frizelle_2000 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of synaptic transmission, not a pharmacokinetic study, and contains no PK parameters for imipramine. |
| PGx | Frizelle_2000 | not_relevant | 0 | 0 | The paper examines the pharmacodynamic interaction of imipramine and halothane on synaptic transmission in rat brain tissue in vitro, but it does not report any effects of genetic variants (pharmacogenomics) on imipramine's pharmacokinetic or pharmacodynamic parameters. |
| popPK | Grasela_1987 | relevant | 9 | 2 | The paper reports a population PK study of imipramine in humans and explicitly mentions a quantitative parameter change (20% decrease in clearance), but does not provide the absolute numeric values for clearance, volume, or other parameters in the provided evidence. |
| PGx | Grasela_1987 | not_relevant | 0 | 0 | The paper discusses a drug-drug interaction (imipramine and alprazolam) and methods for estimating population PK parameters, but does not report any pharmacogenomic effects (gene variants/genotypes) on PK/PD. |
| popPK | Gup_1989 | irrelevant | 0 | 0 | The study focuses on muscarinic receptor binding in bladders and uses imipramine only as a pharmacological antagonist in in vitro concentration inhibition experiments, not as a subject drug for PK analysis. |
| PD | Gup_1989 | not_relevant | 4 | 2 | The paper reports in vitro concentration-response data for imipramine (antagonist inhibition) but provides no numeric PD parameters (e.g., IC50, Ki) or curves in the text, only qualitative statements that inhibition was identical between groups. |
| PGx | Gup_1989 | not_relevant | 0 | 0 | The paper investigates bladder receptor properties in pediatric patients and uses imipramine only as a tool compound in in vitro contractile assays, not as a subject of pharmacogenomic analysis for PK/PD. |
| popPK | Hong_1984 | irrelevant | 0 | 0 | The study measures in-vitro sperm immobilizing potency (pharmacodynamics), not population pharmacokinetic parameters for imipramine. |
| PGx | Hong_1984 | not_relevant | 0 | 0 | The paper reports in vitro pharmacodynamics of imipramine on sperm motility but does not investigate any genetic variants or pharmacogenomic effects. |
| popPK | Iga_2015 | irrelevant | 0 | 0 | The study focuses on fluvoxamine PBPK modeling, and imipramine is used only as a secondary validation case without original quantitative PK parameter reporting. |
| PGx | Iga_2015 | not_relevant | 0 | 0 | The paper reports PK parameters for imipramine but does not investigate or report the effect of gene variants/genotypes on these parameters. |
| popPK | Iqbal_2022 | irrelevant | 0 | 0 | Imipramine is only tentatively identified as a phytochemical constituent via GC-MS; no PK parameters for imipramine are reported. |
| PD | Iqbal_2022 | not_relevant | 0 | 0 | The paper reports pharmacological activity (EC50) for plant extracts (Chrozophora tinctoria), not for the drug imipramine; imipramine is only listed as a compound identified in the extract. |
| popPK | Johnson_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of transporter-mediated efflux using imipramine only as a probe substance, reporting no pharmacokinetic parameters. |
| PGx | Johnson_1998 | not_relevant | 0 | 0 | The study examines drug effects on transporter-mediated efflux in cell lines and does not report any genetic variant or pharmacogenomic data influencing PK/PD parameters of imipramine. |
| popPK | Kutsuno_2013 | irrelevant | 1 | 2 | Imipramine is only an inhibitor/UGT1A4 probe substrate in in-vitro microsome assays; no PK disposition parameters for imipramine are reported. |
| PD | Kutsuno_2013 | not_relevant | 0 | 0 | The paper reports in vitro enzyme kinetics (glucuronidation rates and inhibition) for imipramine, not a pharmacodynamic exposure-response or dose-response relationship for the drug's therapeutic effect. |
| popPK | Launay_1994 | irrelevant | 0 | 0 | The study is an in-vitro investigation of histamine receptors in human platelets where imipramine is used only as a negative control or effector site blocker, not as the subject of a pharmacokinetic analysis. |
| PD | Launay_1994 | not_relevant | 0 | 0 | The paper focuses on histamine receptor pharmacology in platelets and only mentions imipramine as a negative control for effector sites, providing no exposure-response or dose-response data for imipramine. |
| PGx | Launay_1994 | not_relevant | 0 | 0 | The paper investigates histamine receptor subtypes in platelets and mentions imipramine only as a negative control for effector sites, without reporting any gene variants or their effects on imipramine's pharmacokinetics or pharmacodynamics. |
| popPK | Marcus_2007 | irrelevant | 0 | 0 | The paper studies side effect severity and dropout rates, not pharmacokinetic parameters. |
| PGx | Marcus_2007 | not_relevant | 0 | 0 | The paper compares clinical outcomes (side effects/dropouts) between CBT and medication groups but does not report any pharmacogenomic effects on PK or PD parameters of imipramine. |
| popPK | Meineke_1997 | relevant | 9 | 0 | The study describes a three-compartment model for imipramine in sheep with concentration-dependent clearance, but the specific numeric parameter values are not present in the provided text. |
| PGx | Meineke_1997 | not_relevant | 0 | 0 | The study focuses on non-linear pharmacokinetics in sheep and the efficacy of a cardiac assist device, with no investigation into gene variants or genetic influences on drug disposition or effect. |
| popPK | Merlo_1989 | irrelevant | 0 | 0 | The study focuses on behavioral anxiolytic effects in rats, not the pharmacokinetic disposition parameters of imipramine. |
| PGx | Merlo_1989 | not_relevant | 0 | 0 | The paper describes an animal behavioral pharmacology study (light/dark box) and does not report any pharmacogenomic effects on PK or PD parameters for imipramine. |
| popPK | Meyerson_1987 | irrelevant | 0 | 0 | The study is an in-vitro binding and uptake kinetic assay in platelets, not a pharmacokinetic study reporting disposition parameters for imipramine. |
| PGx | Meyerson_1987 | not_relevant | 0 | 0 | The paper describes in vitro binding and transport kinetics of imipramine in platelets, focusing on allosteric interactions with the serotonin transporter, but contains no analysis of genetic variants (pharmacogenomics) or human PK/PD parameters. |
| popPK | Miller_2016 | irrelevant | 3 | 2 | Imipramine is one of eight compounds in an aquatic invertebrate bioconcentration study; kinetic rate constants/BCFs are reported only as ranges, with no imipramine-specific numeric disposition parameters in the evidence. |
| popPK | Muraoka_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor signaling and intracellular calcium mobilization, reporting no pharmacokinetic parameters. |
| PGx | Muraoka_1998 | not_relevant | 0 | 0 | The paper studies cellular pharmacodynamics in C6 glioma cells and does not report pharmacogenomic effects (gene variants) on imipramine PK/PD parameters in humans. |
| popPK | Nowakowska_2003 | irrelevant | 0 | 0 | The study is a behavioral comparison in rats with no pharmacokinetic parameters (clearance, volume, half-life) reported for imipramine. |
| PGx | Nowakowska_2003 | not_relevant | 0 | 0 | The paper is a behavioral pharmacology study in rats comparing venlafaxine and imipramine, not a pharmacogenomic analysis of human genetic variants affecting PK/PD. |
| popPK | ODonnell_1985 | irrelevant | 0 | 0 | The study investigates receptor pharmacology (beta-adrenergic coupling) in rat brain tissue and does not report pharmacokinetic parameters (CL, V, t1/2) for imipramine. |
| PD | ODonnell_1985 | not_relevant | 0 | 0 | The paper reports that imipramine did not affect receptor/N-protein coupling, providing no numeric PD parameters or exposure-response relationship for imipramine. |
| PGx | ODonnell_1985 | not_relevant | 0 | 0 | The study investigates receptor coupling changes induced by drug administration (clenbuterol, imipramine) in rats and does not report pharmacogenomic effects (gene variants) on pharmacokinetics or pharmacodynamics. |
| popPK | ORiordan_1990 | irrelevant | 0 | 0 | The paper describes in vitro binding kinetics and affinity states, not in vivo pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | ORiordan_1990 | not_relevant | 0 | 0 | The paper describes biochemical binding kinetics of imipramine to platelet membranes and does not report pharmacogenomic variations in PK or PD. |
| popPK | Onaivi_1989 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice validating a test apparatus for anxiety, and imipramine is only used as a comparator drug with no PK parameters reported. |
| PGx | Onaivi_1989 | not_relevant | 0 | 0 | The paper validates a behavioral test system for anxiety in mice and does not report pharmacogenomic effects on the PK or PD of imipramine. |
| popPK | Schlicker_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of anpirtoline, using imipramine only as a reference comparator in behavioral tests without reporting any pharmacokinetic parameters for imipramine. |
| PD | Schlicker_1992 | not_relevant | 0 | 0 | The paper focuses on the pharmacology of anpirtoline; imipramine is only mentioned as a standard comparator in the forced swimming test without providing specific dose-response parameters or PD modeling for imipramine. |
| PGx | Schlicker_1992 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanisms of anpirtoline, not the pharmacogenomics of imipramine. |
| popPK | Segonzac_1985 | irrelevant | 0 | 0 | This is an in-vitro receptor binding and transport kinetics study in platelets, not a pharmacokinetic study reporting disposition parameters for the drug. |
| PD | Segonzac_1985 | not_relevant | 3 | 2 | The paper describes in vitro binding kinetics and allosteric modulation of imipramine by tryptamine/serotonin, reporting a Km for tryptamine uptake but lacking a formal pharmacodynamic exposure-response or dose-response model for imipramine's therapeutic effect. |
| PGx | Segonzac_1985 | not_relevant | 0 | 0 | The paper describes in vitro receptor binding and transporter kinetics in platelets, not in vivo pharmacokinetic or pharmacodynamic effects of imipramine modulated by genetic variants. |
| popPK | Sette_1983 | irrelevant | 0 | 0 | The study investigates the mechanism of receptor binding in vitro and does not report pharmacokinetic parameters for imipramine. |
| PGx | Sette_1983 | not_relevant | 0 | 0 | The paper describes in vitro binding kinetics and competitive inhibition mechanisms, not the effect of genetic variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Sher_2022 | irrelevant | 0 | 0 | This is a phytochemical/laxative study of Chrozophora tinctoria; imipramine is only mentioned as a GC-MS library match, with no PK parameters for imipramine. |
| PD | Sher_2022 | not_relevant | 0 | 0 | The paper reports pharmacological effects (IC50, EC50) for plant extracts (Chrozophora tinctoria), not for the specific drug imipramine, which is only mentioned as a compound identified within the extracts. |
| popPK | Simiand_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic profile of SR 57746A in rodents, mentioning imipramine only as a comparator agent without reporting any pharmacokinetic parameters for imipramine. |
| PGx | Simiand_1993 | not_relevant | 0 | 0 | The paper evaluates the pharmacological profile of SR 57746A in rodents and does not report pharmacogenomic effects on the PK or PD of imipramine. |
| popPK | Sistovaris_1983 | irrelevant | 2 | 0 | The paper focuses on analytical method validation (TLC) and describes a PK model application but provides no quantitative parameter values in the evidence. |
| PGx | Sistovaris_1983 | not_relevant | 0 | 0 | The paper describes an analytical method for measuring imipramine and does not report any pharmacogenomic effects or genotype-based differences in PK parameters. |
| popPK | Sitte_2000 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of serotonin transporter dynamics in HEK293 cells, where imipramine is used only as a reuptake inhibitor/comparator, not for pharmacokinetic parameter estimation. |
| PGx | Sitte_2000 | not_relevant | 0 | 0 | The paper investigates the mechanism of serotonin efflux in cells expressing the rat serotonin transporter, not the effect of human gene variants on imipramine's PK/PD parameters. |
| popPK | Slamon_2000 | irrelevant | 0 | 0 | The study is an in vitro toxicology assay examining antioxidant protection against antidepressant cytotoxicity, not a pharmacokinetic study. |
| PD | Slamon_2000 | not_relevant | 3 | 2 | The paper reports EC50 values for cytotoxicity in cell lines, which is a toxicological endpoint rather than a pharmacodynamic (therapeutic) exposure-response relationship for the drug's clinical effect. |
| PGx | Slamon_2000 | not_relevant | 0 | 0 | The paper investigates cell-mediated toxicities of imipramine in the presence of antioxidants/cAMP manipulations in cell lines, not the impact of a human genetic variant on the PK/PD of imipramine. |
| popPK | Stockmeier_1986 | irrelevant | 0 | 0 | The paper is a neuropharmacology study on serotonin receptor regulation in rat brains using radioligand binding assays, not a pharmacokinetic study of imipramine disposition parameters. |
| PD | Stockmeier_1986 | not_relevant | 0 | 0 | The paper focuses on 5-HT-2 receptor regulation by ECS and amitriptyline; imipramine is only mentioned as a binding marker for presynaptic function, with no exposure-response or dose-response analysis for imipramine. |
| PGx | Stockmeier_1986 | not_relevant | 1 | 5 | The study focuses on pharmacodynamic effects of ECS and other drugs on 5-HT-2 receptors in rats and is not a pharmacogenomic study involving imipramine genetics. |
| popPK | Sugawara_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of imipramine's inhibitory effect on intestinal transporters, not a pharmacokinetic study of imipramine disposition. |
| PD | Sugawara_1998 | not_relevant | 3 | 2 | The paper describes a mechanistic in vitro study of imipramine's inhibition of glutamate transport, providing qualitative kinetic insights (competitive inhibition) but lacking specific numeric PD parameters (e.g., Ki, IC50) or an exposure-response model for the drug itself. |
| PGx | Sugawara_1998 | not_relevant | 0 | 0 | The paper describes the mechanism of imipramine's inhibition of glutamic acid transport in a rat model, without addressing any genetic or pharmacogenomic factors affecting its PK or PD parameters. |
| popPK | Sánchez_1997 | irrelevant | 0 | 0 | The paper is a behavioral study comparing SSRIs, with imipramine serving only as a positive control/comparator in a forced swim test, and contains no pharmacokinetic data. |
| PGx | Sánchez_1997 | not_relevant | 0 | 0 | The paper compares behavioral profiles of SSRIs in animal models and does not investigate the impact of genetic variants on the PK or PD of imipramine. |
| PGx | Tamayo_1992 | not_relevant | 0 | 0 | The paper evaluates population pharmacokinetics in children but does not report any pharmacogenomic analysis linking gene variants to PK/PD parameters. |
| popPK | Teschemacher_1999 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of imipramine's effect on HERG potassium channels, reporting no pharmacokinetic disposition parameters such as clearance or volume of distribution. |
| PGx | Teschemacher_1999 | not_relevant | 0 | 0 | The paper studies the direct in vitro inhibition of HERG channels by imipramine in heterologous CHO cells, providing no data on human gene variants affecting pharmacokinetics or pharmacodynamics. |
| popPK | Willets_1995 | irrelevant | 0 | 0 | The study focuses on the neurotoxicity of salsolinol in cell cultures and only mentions imipramine as a co-administered agent that did not inhibit cytotoxicity, without reporting any pharmacokinetic parameters for imipramine. |
| PD | Willets_1995 | not_relevant | 0 | 0 | The paper studies the neurotoxicity and pharmacological effects of salsolinol, not imipramine; imipramine is only mentioned as an ineffective inhibitor of cytotoxicity. |
| PGx | Willets_1995 | not_relevant | 0 | 0 | The paper studies the neurotoxicity of salsolinol in cells and does not report any pharmacogenomic effects on the PK or PD parameters of imipramine. |
| popPK | Wölfel_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic assay measuring serotonin efflux in rabbit platelets, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for imipramine. |
| PD | Wölfel_1991 | not_relevant | 4 | 2 | The paper describes a concentration-effect relationship and mentions Emax, but the provided text lacks specific numeric values for Emax, EC50, or concentration-response data points, making quantitative PD parameters non-extractable. |
| PGx | Wölfel_1991 | not_relevant | 0 | 0 | The paper describes the pharmacological mechanism of imipramine on serotonin efflux in rabbit platelets but does not report any pharmacogenomic effect (gene variant/genotype) on its PK/PD parameters. |
| popPK | Wölfel_1992 | irrelevant | 0 | 0 | This is a mechanistic in vitro study on rabbit platelets investigating 5-HT transporter substrates, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for imipramine. |
| PGx | Wölfel_1992 | not_relevant | 0 | 0 | The paper investigates 5-HT transporter substrate activity in rabbit platelets and does not report pharmacogenomic effects on imipramine's PK or PD parameters. |
| popPK | Xiang_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials focusing on antidepressant efficacy and tolerability outcomes, not a pharmacokinetic study, and contains no PK parameters. |
| PGx | Xiang_2026 | not_relevant | 0 | 0 | The paper is a meta-analysis of clinical trial efficacy based on demographics (age, sex, BMI, etc.) rather than genetic variants, and focuses on depressive symptom scores rather than PK parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimipramine%5D&amp;body=Drug%3A%20imipramine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_imipramine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 01:26 UTC</sub>
