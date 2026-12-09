<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06B&quot;,&quot;href&quot;:&quot;atc/N06B.md&quot;},{&quot;label&quot;:&quot;lisdexamfetamine&quot;}]"></div>

# lisdexamfetamine

- **generic name:** lisdexamfetamine
- **ATC codes:** `N06BA12`
- **DrugBank:** [DB01255](https://go.drugbank.com/drugs/DB01255) · **PubChem:** [CID 11597698](https://pubchem.ncbi.nlm.nih.gov/compound/11597698)
- **molar mass:** 263.3785 g/mol (C15H25N3O) — DrugBank
- **groups:** approved, investigational

## About

Lisdexamfetamine is a centrally acting sympathomimetic stimulant prescribed for attention deficit hyperactivity disorder, narcolepsy, and binge eating disorder. It is taken by mouth in capsule or chewable tablet form, as it is well absorbed through the digestive tract. The medication is widely used and is authorized for sale in the European Union.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6558704](https://www.wikidata.org/wiki/Q6558704), [Wikipedia](https://en.wikipedia.org/wiki/Lisdexamfetamine?oldid=1380881027) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| d-amphetamine | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Comiran_2021_reference](drugs/drug_lisdexamfetamine/Lisdexamfetamine_Comiran2021_reference.md) | — | general linear (no model) | 0 | Comiran E et al., Lisdexamfetamine and amphetamine pharma…, Biopharmaceutics & drug dis… (2021) | [10.1002/bdd.2254](https://doi.org/10.1002/bdd.2254) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Richards_2017_DBP](drugs/drug_lisdexamfetamine/pd_Richards_2017_DBP.md) | Change from augmentation baseline in diastolic blood pressure ← lisdexamfetamine dimesylate · direct linear effect | — | Richards C et al., A randomized, double-blind, placebo-con…, Journal of psychopharmacolo… (2017) | [10.1177/0269881117722998](https://doi.org/10.1177/0269881117722998) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Richards_2017_MADRS_total_score](drugs/drug_lisdexamfetamine/pd_Richards_2017_MADRS_total_score.md) | Montgomery-Åsberg Depression Rating Scale total score change from augmentation baseline ← lisdexamfetamine dimesylate · model not identified | — | Richards C et al., A randomized, double-blind, placebo-con…, Journal of psychopharmacolo… (2017) | [10.1177/0269881117722998](https://doi.org/10.1177/0269881117722998) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Richards_2017_Pulse](drugs/drug_lisdexamfetamine/pd_Richards_2017_Pulse.md) | Change from augmentation baseline in pulse ← lisdexamfetamine dimesylate · direct linear effect | — | Richards C et al., A randomized, double-blind, placebo-con…, Journal of psychopharmacolo… (2017) | [10.1177/0269881117722998](https://doi.org/10.1177/0269881117722998) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Richards_2017_SBP](drugs/drug_lisdexamfetamine/pd_Richards_2017_SBP.md) | Change from augmentation baseline in systolic blood pressure ← lisdexamfetamine dimesylate · direct linear effect | — | Richards C et al., A randomized, double-blind, placebo-con…, Journal of psychopharmacolo… (2017) | [10.1177/0269881117722998](https://doi.org/10.1177/0269881117722998) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=lisdexamfetamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC15A1` substrate | DrugBank actor |
| metabolism | blood | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: TAAR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 00:13 | 0:04 | 0/1/0 | 4/0/0 | 0/0/0 | 3,683/173 | einfracz / qwen3.8-27b | 19 | 10/3 | 18/1 | 0 |

## Coverage

- **PubMed hits:** 54 matched, 52 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tsuda_2020.pdf` | Tsuda Y et al., Population pharmacokinetic and exposure…, Drug metabolism and pharmac… (2020) | popPK | 5 | [10.1016/j.dmpk.2020.08.005](https://doi.org/10.1016/j.dmpk.2020.08.005) | [33082099](https://pubmed.ncbi.nlm.nih.gov/33082099) | The study models the active metabolite (d-amphetamine) of lisdexamfetamine, which is pharmacokinetically relevant, but the text provides no specific numeric parameter values (CL, V, etc.). |

<sub>queue written 2026-11-24 00:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Adler_2017 | not_relevant | 0 | 0 | The study reports standard PK and PD parameters for a cohort but does not analyze gene variants or genotypes to determine pharmacogenomic effects. |
| popPK | Ahmed_2022 | irrelevant | 0 | 0 | The study is a pharmacoepidemiological survey of prescribing rates and pharmacogenomic testing implications, reporting no pharmacokinetic parameters for lisdexamfetamine. |
| PGx | Ahmed_2022 | not_relevant | 0 | 0 | The paper reports prescribing rates and the potential benefit of pharmacogenomic testing based on existing guidelines, but it does not report specific pharmacogenomic effects on PK or PD parameters for lisdexamfetamine or any other drug. |
| popPK | Appolinario_2019 | irrelevant | 0 | 0 | This is a narrative review of pharmacological treatments for binge eating disorder and does not report any quantitative pharmacokinetic parameters for lisdexamfetamine. |
| PGx | Appolinario_2019 | not_relevant | 0 | 0 | The text is a general review of investigational drugs for binge eating disorder and does not report on pharmacogenomics or lisdexamfetamine PK/PD effects. |
| popPK | Blick_2007 | irrelevant | 2 | 0 | The paper is a descriptive overview/review that mentions pharmacokinetic properties qualitatively but provides no quantitative parameter values (CL, V, ka, etc.) in the evidence. |
| PGx | Blick_2007 | not_relevant | 0 | 0 | The text describes general pharmacokinetics and clinical efficacy but does not report any gene variant, genotype, or phenotype associated with changes in PK or PD parameters. |
| popPK | Carton_2022 | irrelevant | 2 | 0 | This is a literature review discussing abuse potential and qualitative PK trends without reporting original quantitative disposition parameters (CL, V, etc.) for lisdexamfetamine. |
| PGx | Carton_2022 | not_relevant | 0 | 0 | The paper reviews the abuse potential and compares lisdexamfetamine PK/PD to dexamphetamine, but does not investigate or report how specific genetic variants or genotypes influence these parameters. |
| popPK | Casida_2017 | irrelevant | 0 | 0 | The paper is a review discussing the concept of prodrugs and does not report original quantitative pharmacokinetic parameters for lisdexamfetamine. |
| PGx | Casida_2017 | not_relevant | 0 | 0 | The paper is a review on the general benefits of prodrug design and mentions lisdexamfetamine only as an example of a bioactivated drug, without reporting any specific pharmacogenomic effects or genetic variants. |
| popPK | Cheung_2026 | irrelevant | 0 | 0 | Case series of dextromethorphan/fluoxetine for PTSD; no lisdexamfetamine PK parameters reported. |
| popPK | Childress_2022 | irrelevant | 0 | 0 | Efficacy/safety trial with no PK parameters (no CL, V, ka, half-life, or PK model) reported for lisdexamfetamine. |
| popPK | Coghill_2022 | irrelevant | 1 | 0 | The paper is a narrative review of stimulant medications for ADHD and does not contain original quantitative pharmacokinetic parameter values for lisdexamfetamine. |
| PGx | Coghill_2022 | not_relevant | 0 | 0 | The text is a general review of stimulants for ADHD and does not report specific pharmacogenomic data for lisdexamfetamine. |
| popPK | Comiran_2016 | irrelevant | 0 | 0 | The paper is explicitly a pharmacokinetic review without original quantitative parameter values provided in the text. |
| PGx | Comiran_2016 | not_relevant | 0 | 0 | The paper is a general pharmacokinetic review of lisdexamfetamine and does not report any gene-variant specific effects on PK or PD parameters. |
| popPK | Comiran_2021 | relevant | 8 | 4 | The study describes the PK of lisdexamfetamine and reports time-to-peak and matrix comparisons, but specific numeric values for clearance, volume, or rate constants are not explicitly listed in the provided evidence. |
| PGx | Comiran_2021 | not_relevant | 0 | 0 | The study describes standard pharmacokinetics in a small cohort without reporting any genetic variants or pharmacogenomic effects. |
| popPK | Dolder_2017 | relevant | 8 | 3 | Human crossover study with compartmental PK modeling of amphetamine (the active metabolite) after lisdexamfetamine dosing, but the numeric parameter values are in Table 1/Supplementary Table S1, which are not included in the evidence. |
| popPK | Ermer_2010 | irrelevant | 2 | 0 | The text is a qualitative discussion of pharmacokinetic variability without reporting specific quantitative disposition parameters (CL, V, ka) for lisdexamfetamine. |
| PGx | Ermer_2010 | not_relevant | 0 | 0 | The text discusses general pharmacokinetic variability and formulation differences of stimulants but does not report any specific pharmacogenomic effect (gene variant/genotype) on lisdexamfetamine. |
| PGx | Ermer_2015 | not_relevant | 0 | 0 | This is a drug–drug interaction study of LDX on CYP substrates; no gene variant/genotype/phenotype effects on PK/PD are reported. |
| popPK | Faraone_2012 | irrelevant | 0 | 0 | The study reports clinical efficacy and dose-response data for ADHD, but does not contain pharmacokinetic disposition parameters (CL, V, ka, etc.) for lisdexamfetamine. |
| PGx | Faraone_2012 | not_relevant | 0 | 0 | The paper reports dose-response effects of lisdexamfetamine in ADHD patients but does not mention any gene variant, genotype, or phenotype that alters its pharmacokinetics or pharmacodynamics. |
| popPK | Farhat_2026 | irrelevant | 0 | 0 | This is a clinical efficacy study for ADHD that reports symptom scores and effect modifiers, not quantitative pharmacokinetic parameters. |
| PGx | Farhat_2026 | not_relevant | 0 | 0 | The paper examines demographic and clinical moderators of efficacy (race, age, severity) but does not report any pharmacogenomic variants or genotype-specific effects on PK/PD parameters. |
| popPK | Heal_2016 | irrelevant | 0 | 0 | Behavioral pharmacology study in rats with no PK parameters reported. |
| popPK | Heal_2024 | irrelevant | 0 | 0 | The paper is a review that discusses the pharmacokinetic properties of lisdexamfetamine qualitatively but does not report original quantitative disposition parameters (CL, V, ka, etc.) or compartmental model values. |
| PGx | Heal_2024 | not_relevant | 0 | 0 | The paper is a general pharmacological review of stimulant prodrugs and does not report pharmacogenomic effects on PK/PD parameters for lisdexamfetamine. |
| popPK | Hutson_2014 | irrelevant | 2 | 0 | The paper is a preclinical review and does not provide quantitative PK parameter values for lisdexamfetamine in the extracted evidence. |
| PGx | Hutson_2014 | not_relevant | 0 | 0 | The paper reviews preclinical pharmacokinetics and pharmacology but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Kay_2025 | irrelevant | 0 | 0 | This is an fMRI connectivity study of stimulants (mainly methylphenidate); lisdexamfetamine is only mentioned as one stimulant among others, with no PK parameters anywhere. |
| popPK | Khan_2026 | irrelevant | 0 | 0 | This is a pharmacovigilance study of adverse drug withdrawal events with no PK parameters for lisdexamfetamine or any drug. |
| popPK | Krishnan_2007 | irrelevant | 0 | 0 | The study is an in-vitro mechanism-based evaluation of CYP450 inhibition potential, not a pharmacokinetic study reporting disposition parameters for lisdexamfetamine. |
| PGx | Krishnan_2007 | not_relevant | 0 | 0 | The paper evaluates the potential of lisdexamfetamine to inhibit CYP450 enzymes in human liver microsomes (in vitro drug-drug interaction liability) but does not report any pharmacogenomic effects (gene variant/genotype impact) on PK or PD parameters. |
| popPK | McElroy_2015 | irrelevant | 0 | 0 | This is a randomized clinical trial focused on efficacy and safety for binge-eating disorder, reporting no pharmacokinetic parameters. |
| PGx | McElroy_2015 | not_relevant | 0 | 0 | The paper reports general clinical efficacy and safety outcomes for lisdexamfetamine in binge-eating disorder but contains no analysis of genetic variants or their effect on pharmacokinetic or pharmacodynamic parameters. |
| popPK | McElroy_2016 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for binge eating disorder and does not report pharmacokinetic parameters. |
| PGx | McElroy_2016 | not_relevant | 0 | 0 | The paper reports efficacy and safety outcomes for binge eating disorder and does not contain any pharmacogenomic data linking genetic variants to pharmacokinetic or pharmacodynamic parameters of lisdexamfetamine. |
| popPK | McElroy_2017 | irrelevant | 0 | 0 | This is an efficacy time-course study of lisdexamfetamine in binge-eating disorder with no PK parameters (no CL, V, ka, half-life, or PK model) reported. |
| popPK | Newcorn_2017 | irrelevant | 0 | 0 | This is a comparative efficacy/safety trial of LDX vs OROS-MPH in adolescents with ADHD; no PK parameters (CL, V, ka, half-life, or PK model) are reported. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | This is a FAERS pharmacovigilance disproportionality study of ADHD drugs; lisdexamfetamine is only one of several agents analyzed for adverse-event signals, with no PK parameters reported. |
| popPK | Resendal_2026 | irrelevant | 0 | 0 | This is a study protocol for measuring various medications in breast milk; lisdexamfetamine is not the subject drug and no PK parameter values are present. |
| popPK | Rowley_2012 | irrelevant | 4 | 2 | The study focuses on PD relationships and descriptive PK metrics (AUC, Cmax) in rats, but the specific numeric values for these parameters are not provided in the evidence text. |
| PGx | Rowley_2012 | not_relevant | 0 | 0 | The study is a pharmacokinetic/pharmacodynamic comparison in rats and does not investigate the effect of gene variants or genotypes on drug response. |
| popPK | Salama_2025 | irrelevant | 0 | 0 | The paper reports weight/BMI changes (clinical outcomes) rather than pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Salama_2025 | not_relevant | 0 | 0 | The paper examines weight loss as a clinical outcome of lisdexamfetamine but does not investigate any genetic variants or pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Shanmugan_2017 | irrelevant | 0 | 0 | The study investigates neuroimaging (BOLD fMRI) and neurochemistry (MRS) mechanisms of lisdexamfetamine in menopausal women, not pharmacokinetic disposition parameters. |
| PGx | Shanmugan_2017 | not_relevant | 0 | 0 | The paper is a study of Lisdexamfetamine's neurochemical and cognitive effects in menopausal women, with no pharmacogenomic analysis or genetic variant reporting. |
| popPK | Sheehan_2018 | irrelevant | 0 | 0 | The paper reports clinical efficacy outcomes (Sheehan Disability Scale scores) for binge eating disorder and contains no pharmacokinetic parameters. |
| PGx | Sheehan_2018 | not_relevant | 0 | 0 | The paper reports clinical efficacy outcomes (Sheehan Disability Scale) but contains no pharmacogenomic analysis or gene variant interactions affecting PK or PD. |
| popPK | Simon_2025 | irrelevant | 0 | 0 | Narrative review on plasma concentration utility; lisdexamfetamine only mentioned qualitatively as a prodrug example, no PK parameters reported. |
| popPK | Steer_2012 | irrelevant | 1 | 0 | The text is a qualitative review of clinical efficacy and safety that mentions the mechanism of conversion to dexamfetamine but provides no quantitative pharmacokinetic parameter values (e.g., clearance, volume, half-life). |
| PGx | Steer_2012 | not_relevant | 0 | 0 | The text is a general review of lisdexamfetamine's PK, PD, efficacy, and safety without discussing any pharmacogenomic effects of gene variants on its parameters. |
| popPK | Tsuda_2020 | relevant | 5 | 0 | The study models the active metabolite (d-amphetamine) of lisdexamfetamine, which is pharmacokinetically relevant, but the text provides no specific numeric parameter values (CL, V, etc.). |
| PGx | Tsuda_2020 | not_relevant | 1 | 5 | The study analyzes population pharmacokinetics and exposure-response relationships, focusing on covariates like body weight and ethnicity, but does not report effects of specific gene variants or genotypes. |
| popPK | Ward_2018 | irrelevant | 0 | 0 | The provided evidence consists solely of a copyright/license agreement form and contains no scientific data, pharmacokinetic parameters, or study details regarding lisdexamfetamine. |
| PGx | Ward_2018 | not_relevant | 0 | 0 | The provided text is a copyright and licensing agreement form, containing no scientific data, gene variants, or pharmacokinetic/pharmacodynamic parameters for lisdexamfetamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blisdexamfetamine%5D&amp;body=Drug%3A%20lisdexamfetamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lisdexamfetamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-24 00:11 UTC</sub>
