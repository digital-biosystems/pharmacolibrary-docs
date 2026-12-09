<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05B&quot;,&quot;href&quot;:&quot;atc/N05B.md&quot;},{&quot;label&quot;:&quot;buspirone&quot;}]"></div>

# buspirone

- **generic name:** buspirone
- **ATC codes:** `N05BE01`
- **DrugBank:** [DB00490](https://go.drugbank.com/drugs/DB00490) · **PubChem:** [CID 2477](https://pubchem.ncbi.nlm.nih.gov/compound/2477)
- **molar mass:** 385.5031 g/mol (C21H31N5O2) — DrugBank
- **groups:** approved, investigational

## About

Buspirone is an anxiolytic medication used to treat generalized anxiety disorder. It is given orally as a tablet, capsule, or powder, and is well absorbed by mouth. It is widely used and available as a generic medication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412194](https://www.wikidata.org/wiki/Q412194), [Wikipedia](https://en.wikipedia.org/wiki/Buspirone?oldid=1384391182) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| buspirone | parent | 385.503 | C21H31N5O2 | DrugBank | [2477](https://pubchem.ncbi.nlm.nih.gov/compound/2477) | Wong_2007, Zuideveld_2002 |
| 1-(2-pyrimidinyl)-piperazine | metabolite | — (mass units only) | — | — | — | — |
| 6-hydroxybuspirone | metabolite | 401.511 | C21H31N5O3 | PubChem | [9930913](https://pubchem.ncbi.nlm.nih.gov/compound/9930913) | Wong_2007 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Zuideveld_2002_reference](drugs/drug_buspirone/Buspirone_Zuideveld2002_reference.md) | — | parent + metabolite (no model) | 2 | Zuideveld KP et al., Pharmacokinetic-pharmacodynamic modelin…, The Journal of pharmacology… (2002) | [10.1124/jpet.102.036798](https://doi.org/10.1124/jpet.102.036798) |
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Wong_2007_reference](drugs/drug_buspirone/Buspirone_Wong2007_reference.md) | — | general linear (no model) | 5 | Wong H et al., 6-Hydroxybuspirone is a major active me…, Drug metabolism and disposi… (2007) | [10.1124/dmd.107.015768](https://doi.org/10.1124/dmd.107.015768) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Cimino_1983_3H_spiroperidol](drugs/drug_buspirone/pd_Cimino_1983_3H_spiroperidol.md) | striatal binding sites displacement of [3H]spiroperidol ← buspirone · direct Emax (saturable) effect | — | Cimino M et al., Dopaminergic effects of buspirone, a no…, Biochemical pharmacology (1983) | [10.1016/0006-2952(83)90627-5](https://doi.org/10.1016/0006-2952(83)90627-5) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Johnson_1996_TH](drugs/drug_buspirone/pd_Johnson_1996_TH.md) | tyrosine hydroxylation ← buspirone · direct sigmoid Emax (Hill) effect | — | Johnson EA et al., The anxiolytic serotonin 5-HT1A recepto…, Behavioural brain research (1996) | [10.1016/0166-4328(96)00123-4](https://doi.org/10.1016/0166-4328(96)00123-4) |
| <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span> | [Schoeffter_1988_adenylate_cyclase_activity](drugs/drug_buspirone/pd_Schoeffter_1988_adenylate_cyclase_activity.md) | forskolin-stimulated adenylate cyclase activity in calf hippocampus biomarker turnover ← buspirone | — | Schoeffter P et al., Centrally acting hypotensive agents wit…, British journal of pharmaco… (1988) | [10.1111/j.1476-5381.1988.tb11728.x](https://doi.org/10.1111/j.1476-5381.1988.tb11728.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=buspirone).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | kidney | `CYP3A5` substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` substrate, `CYP3A4` substrate, `CYP3A5` substrate, `CYP3A7` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate, `CYP3A5` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (partial agonist), DRD2 (target), DRD3 (target), DRD4 (target), HTR1A (partial agonist).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:23 | 0:01 | 1/1/0 | 3/0/0 | 0/0/0 | 1,259/69 | einfracz / qwen3.8-27b | 36 | 12/18 | 35/1 | 0 |

## Coverage

- **PubMed hits:** 339 matched, 169 returned
- **screened:** 4  ·  **relevant:** 4
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Macwan_2014_ACoP.pdf` | J. S. Macwan et al., Physiologically Based Pharmacokinetic M… (2014) | popPK | 8 |  |  | The paper describes a PBPK model for buspirone, but the specific numeric parameter values (clearance, volume, etc.) are not explicitly listed in the provided abstract text. |

<sub>queue written 2026-12-07 19:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alam_2018 | irrelevant | 0 | 0 | The study focuses on hepatotoxicity and liver enzyme levels (SGPT/SGOT) rather than pharmacokinetic disposition parameters for buspirone. |
| PGx | Alam_2018 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (methylphenidate, buspirone, haloperidol) on liver enzymes in rats, with no mention of genetic variants, genotypes, or pharmacogenomic effects. |
| popPK | Alper_1998 | irrelevant | 0 | 0 | The study is an in-vitro receptor binding assay for GTPgammaS, not a pharmacokinetic study, and buspirone is used only as a receptor ligand. |
| PGx | Alper_1998 | not_relevant | 0 | 0 | The paper characterizes a receptor binding assay in rat membranes and does not report pharmacogenomic effects on buspirone's PK or PD in humans. |
| popPK | Altamura_2013 | irrelevant | 1 | 0 | The paper is a general review of anxiolytic pharmacokinetics without specific original quantitative parameters or numeric values for buspirone in the provided text. |
| PGx | Altamura_2013 | not_relevant | 0 | 0 | This is a general review of anxiolytic pharmacokinetics that does not report specific gene variant effects on buspirone PK/PD parameters. |
| popPK | Alum_2026 | irrelevant | 0 | 0 | This is a rat study of Jimson weed extract against methotrexate neurotoxicity; buspirone is only mentioned in passing in the introduction, with no PK parameters for buspirone. |
| popPK | Anderer_2000 | irrelevant | 0 | 0 | This is a pharmacodynamic study (EEG/LORETA) focusing on brain electrical activity changes, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| PGx | Anderer_2000 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic effects of buspirone on brain electrical activity in healthy subjects without mentioning any genetic variants or pharmacogenomic analysis. |
| popPK | Annu_2021 | irrelevant | 0 | 0 | Buspirone is only mentioned as a CYP3A4 substrate example; the PK models are for dexamethasone and dasatinib in mice, with no buspirone parameters. |
| popPK | Artaiz_1995 | irrelevant | 0 | 0 | The study focuses on the pharmacology of VA21B7, with buspirone serving only as a comparator drug and no buspirone pharmacokinetic parameters are reported. |
| PGx | Artaiz_1995 | not_relevant | 0 | 0 | The paper describes the pharmacological profile of a new compound (VA21B7) and mentions buspirone only as a control substance; it does not report any pharmacogenomic effects on buspirone's PK or PD parameters. |
| popPK | Barbanoj_2006 | irrelevant | 0 | 0 | The paper is a review discussing methodological issues in pharmaco-EEG and lists buspirone only as an example of a drug pair (diazepam/buspirone) in neuro-physiological interactions, without providing any quantitative PK parameters. |
| PGx | Barbanoj_2006 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions and pharmacodynamics of buspirone but does not report any gene variants or genotypes affecting its PK/PD parameters. |
| popPK | Berteina-Raboin_2025 | irrelevant | 0 | 0 | This is a review of fruit juice–drug interactions; buspirone appears only in a cited reference title, with no PK parameters for buspirone reported. |
| popPK | Boddeke_1992 | irrelevant | 0 | 0 | This is an in-vitro receptor pharmacology study examining agonist/antagonist interactions, not a pharmacokinetic study. |
| PGx | Boddeke_1992 | not_relevant | 0 | 0 | The paper investigates receptor density effects on buspirone's intrinsic activity in transfected cells, not human genetic variants (pharmacogenomics) affecting clinical PK or PD parameters. |
| popPK | Brøsen_2001 | irrelevant | 0 | 0 | The paper is a review of citalopram interactions; buspirone is mentioned only in the context of a pharmacodynamic case of serotonin syndrome, with no PK parameters provided. |
| PGx | Brøsen_2001 | not_relevant | 0 | 0 | The paper reviews drug-drug interactions of citalopram and does not report any pharmacogenomic effect on buspirone PK/PD parameters. |
| popPK | Caccia_2007 | irrelevant | 0 | 0 | The paper is a review of the metabolism of arylpiperazine derivatives and does not contain original quantitative population pharmacokinetic parameter values for buspirone. |
| PGx | Caccia_2007 | not_relevant | 2 | 1 | The text is a general review discussing the metabolism and variability of 1-aryl-piperazine metabolites across multiple drugs, without reporting specific pharmacogenomic studies or quantitative effects for buspirone. |
| popPK | Canal_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a novel compound (+)-5-FPT, not buspirone, which is only mentioned as a comparator. |
| PGx | Canal_2015 | not_relevant | 0 | 0 | The paper describes the preclinical pharmacology and PK of a novel compound (+)-5-FPT, not the pharmacogenomics of buspirone. |
| popPK | Carli_1989 | irrelevant | 0 | 0 | This is a pharmacological/behavioral study focusing on the mechanism of anxiolytic activity in rats, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Carli_1989 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of buspirone in rats using neurochemical manipulations, but does not report pharmacogenomic effects of human genetic variants on PK or PD parameters. |
| popPK | Catalani_2014 | irrelevant | 0 | 0 | This is a general review of psychiatric agents in perioperative analgesia and contains no specific pharmacokinetic parameter values for buspirone. |
| PGx | Catalani_2014 | not_relevant | 0 | 0 | The paper is a review on perioperative analgesia and does not report pharmacogenomic effects on buspirone. |
| popPK | Cece-Esencan_2016 | irrelevant | 0 | 0 | The study is an in-vitro metabolic phenotyping investigation using buspirone only as a probe substrate, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2, etc.) for buspirone. |
| PGx | Cece-Esencan_2016 | not_relevant | 0 | 0 | The study focuses on software-aided enzyme phenotyping using buspirone as a probe substrate in vitro, not on human pharmacogenomic variation affecting buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Charrier_1995 | irrelevant | 0 | 0 | Buspirone is used only as a positive control in a behavioral study in rats; no pharmacokinetic parameters are reported. |
| PGx | Charrier_1995 | not_relevant | 0 | 0 | The paper studies CCK receptor ligands in rats and uses buspirone only as a positive control to validate the behavioral paradigm; it does not investigate genetic variants or pharmacogenomic effects on buspirone's PK or PD. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | This is a population PK study of sertraline (with zopiclone interaction) in pediatric patients; buspirone is only listed among co-administered drugs considered in simulations, with no buspirone PK parameters. |
| popPK | Chen_2024_2 | irrelevant | 0 | 0 | This is a population PK study of olanzapine, not buspirone; buspirone is not the subject drug. |
| PGx | Chothe_2025 | not_relevant | 0 | 0 | Buspirone is only used as a CYP3A4 substrate in an in vitro intestinal model; no gene variant/genotype effect on its PK/PD is reported. |
| popPK | Chouinard_1999 | irrelevant | 2 | 0 | This is a review article discussing the metabolism of anxiolytics that mentions buspirone's pathways but contains no quantitative pharmacokinetic parameter values (CL, V, ka, etc.) in the provided evidence. |
| PGx | Chouinard_1999 | not_relevant | 0 | 0 | The paper reviews the metabolism of anxiolytics but does not report any specific gene variants or genetic polymorphisms affecting buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Chow_2006 | irrelevant | 1 | 0 | Buspirone is used as a diagnostic CYP3A4 probe to assess enzyme induction/inhibition by green tea, not as the subject of a population-pharmacokinetic modeling study, and no PK parameter values (CL, V, ka, etc.) are reported. |
| PGx | Chow_2006 | not_relevant | 0 | 0 | The paper reports the effect of green tea catechins (a drug-drug interaction) on buspirone PK, not the effect of a genetic variant or genotype. |
| popPK | Chow_2010 | irrelevant | 0 | 0 | Buspirone is used only as a CYP3A4 probe drug to assess enzyme activity, not as the subject of pharmacokinetic parameter estimation. |
| PGx | Chow_2010 | not_relevant | 0 | 0 | The study investigates the effect of resveratrol (a drug) on CYP enzyme activity (measured via buspirone metabolism), but does not report a pharmacogenomic effect (gene variant -&gt; PK/PD of buspirone). |
| popPK | Cimino_1983 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study of dopaminergic effects and receptor binding, containing no pharmacokinetic parameters. |
| PGx | Cimino_1983 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of buspirone on dopaminergic systems but contains no information regarding pharmacogenomics or the influence of genetic variants on the drug's effect. |
| popPK | Clay_2003 | irrelevant | 0 | 0 | The paper is a case report of a drug-drug interaction and does not provide any quantitative pharmacokinetic parameter values (such as CL, V, or ka) for buspirone. |
| PGx | Clay_2003 | not_relevant | 0 | 0 | The paper reports a drug-drug interaction (ritonavir inhibiting CYP3A4), not a pharmacogenomic effect mediated by a genetic variant or genotype. |
| popPK | Cossery_1990 | irrelevant | 0 | 0 | The paper is an in vitro receptor pharmacology study using buspirone as a probe agonist, containing no pharmacokinetic data. |
| PGx | Cossery_1990 | not_relevant | 0 | 0 | The paper characterizes 5-HT receptors in NCB-20 cells and does not involve genetic variants or buspirone pharmacokinetics/pharmacodynamics in humans. |
| popPK | Costall_1988 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in mice assessing anxiety-like behavior, containing no pharmacokinetic data or disposition parameters for buspirone. |
| PGx | Costall_1988 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of buspirone in a mouse model of anxiety and does not report any pharmacogenomic effects (gene variants affecting PK/PD). |
| popPK | Daniel_1995 | irrelevant | 0 | 0 | The paper is a review discussing the metabolic principles of psychotropic drugs like buspirone without reporting any original quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Daniel_1995 | not_relevant | 3 | 1 | The paper is a general review discussing the relevance of active metabolites and genetic polymorphisms in psychotropic drug metabolism, but it does not report specific experimental data or fitted effect sizes for buspirone. |
| popPK | DeBattista_2024 | irrelevant | 0 | 0 | The paper is a clinical review of new psychotropic drugs and only mentions buspirone in passing to describe gepirone's mechanism, without providing any pharmacokinetic parameters for buspirone. |
| PGx | DeBattista_2024 | not_relevant | 0 | 0 | The text discusses buspirone only as a reference for gepirone's mechanism of action and does not contain any pharmacogenomic data or PK/PD parameters for buspirone. |
| popPK | De_1986 | irrelevant | 0 | 0 | The study characterizes 5-HT1A receptor-mediated inhibition of adenylate cyclase in membranes, not pharmacokinetic disposition parameters for buspirone. |
| PGx | De_1986 | not_relevant | 0 | 0 | The paper reports pharmacological characterization of buspirone at 5-HT1A receptors in animal models, not a pharmacogenomic effect of a gene variant on a PK/PD parameter. |
| popPK | Della_1998 | irrelevant | 0 | 0 | The paper discusses PK/PD modelling for behavioural responses to buspirone but contains no quantitative pharmacokinetic parameter values (CL, V, ka, etc.) for buspirone. |
| PGx | Della_1998 | not_relevant | 0 | 0 | The paper discusses PK/PD modelling of buspirone's behavioural effects in animals but does not report any genetic variants, genotypes, or phenotypes influencing these parameters. |
| popPK | Detweiler_2002 | irrelevant | 0 | 0 | The paper is a case report of bupropion-induced acute dystonia with buspirone as a co-medication, containing no pharmacokinetic parameters for buspirone. |
| PGx | Detweiler_2002 | not_relevant | 0 | 0 | The paper describes a case of bupropion-induced acute dystonia and mentions buspirone as an augmenting agent, but it does not report any pharmacogenomic effects or genetic variants influencing the pharmacokinetics or pharmacodynamics of buspirone. |
| popPK | Di_2008 | irrelevant | 0 | 0 | This is a review article on St. John's wort interactions that mentions buspirone only as a class of CNS agents without reporting specific PK parameters or numeric values for buspirone. |
| PGx | Di_2008 | not_relevant | 0 | 0 | The paper is a general review of St. John's Wort drug interactions and does not report any specific pharmacogenomic effect of a gene variant on buspirone's PK or PD. |
| popPK | Diniz_2016 | irrelevant | 0 | 0 | The paper is a review of EEG signal processing methods and only mentions buspirone in the context of an EEG power study, containing no pharmacokinetic parameters. |
| PGx | Diniz_2016 | not_relevant | 0 | 0 | The paper discusses EEG signal processing methods for therapeutic response monitoring and mentions buspirone's EEG effects in healthy subjects, but it does not report any pharmacogenomic analysis linking gene variants to PK or PD parameters. |
| popPK | Dołowy_2026 | irrelevant | 0 | 0 | This is an editorial overview of a chromatography special issue; no buspirone PK parameters are reported (only ipsapirone derivatives mentioned, a different drug). |
| popPK | Dresser_2000 | irrelevant | 0 | 0 | The paper is a review of CYP3A4 inhibition consequences and lists buspirone only as a drug associated with sedation when co-administered with inhibitors, without providing original quantitative PK parameter values for buspirone. |
| PGx | Dresser_2000 | not_relevant | 0 | 0 | The paper discusses CYP3A4 inhibition drug interactions and mentions buspirone only as an example of a drug susceptible to increased sedation, without reporting any gene variant effects on its PK or PD parameters. |
| popPK | Dringenberg_1998 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats that does not report any pharmacokinetic parameters or disposition data for buspirone. |
| PGx | Dringenberg_1998 | not_relevant | 0 | 0 | The paper studies behavioral responses to buspirone and neural lesions in rats, but does not involve any gene variants, genotypes, or phenotypes. |
| popPK | Dumuis_1988 | irrelevant | 0 | 0 | The paper reports in-vitro receptor pharmacology (EC50 values for cAMP inhibition) in mouse neurons, not population pharmacokinetic parameters (CL, V, etc.) for buspirone. |
| PGx | Dumuis_1988 | not_relevant | 0 | 0 | The paper describes receptor pharmacology and potency of buspirone in cell cultures but contains no information on human genetic variants or pharmacogenomic effects. |
| popPK | Dunlop_1998 | irrelevant | 0 | 0 | The paper reports in vitro receptor pharmacology (EC50, IC50) for 5-HT1A receptors, not pharmacokinetic parameters like clearance or volume for buspirone. |
| PGx | Dunlop_1998 | not_relevant | 0 | 0 | The paper characterizes 5-HT1A receptor function in a cell line using a microphysiometer and does not investigate genetic variants or their impact on the pharmacokinetics or pharmacodynamics of buspirone in humans. |
| popPK | Dupuis_1999 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study investigating 5-HT1A receptor signaling and G-protein coupling, reporting efficacy (Emax) and affinity data rather than pharmacokinetic parameters. |
| PGx | Dupuis_1999 | not_relevant | 2 | 10 | The study reports in vitro pharmacodynamic modulation (Emax) of buspirone by a G-protein mutation, which is a mechanistic pharmacology study rather than a pharmacogenomic analysis of a drug in a population (PK/PD variability). |
| popPK | Eison_1986 | irrelevant | 0 | 0 | The paper focuses on serotonergic mechanisms and behavioral effects, containing no quantitative pharmacokinetic parameters. |
| PGx | Eison_1986 | not_relevant | 0 | 0 | The paper discusses serotonergic mechanisms and lesion studies but does not report pharmacogenomic effects (gene variants/genotypes) on buspirone PK/PD parameters. |
| popPK | Ettenberg_2007 | irrelevant | 0 | 0 | This is a behavioral pharmacology study using buspirone as a modulator in a conditioned place preference test in rats, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Ettenberg_2007 | not_relevant | 0 | 0 | The study investigates the behavioral effects of buspirone on cocaine-induced conditioned place preference in rats and does not report any pharmacogenomic analysis or how genetic variants affect buspirone's pharmacokinetics or pharmacodynamics. |
| popPK | File_1986 | irrelevant | 0 | 0 | The study reports behavioral results (conditioned preference) for buspirone in rats and contains no pharmacokinetic parameters. |
| PGx | File_1986 | not_relevant | 0 | 0 | The paper studies the behavioral effects (place conditioning) of anxiolytic drugs in rats and does not investigate genetic variants or pharmacogenomics. |
| popPK | Fowler_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic analysis of muscarinic and serotonin receptor signaling in cell lines, with no pharmacokinetic parameters (clearance, volume, half-life) reported for buspirone. |
| PGx | Fowler_1991 | not_relevant | 0 | 0 | The paper studies the mechanism of action of buspirone (muscarinic antagonism) in neuroblastoma cells and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Fowler_1992 | irrelevant | 0 | 0 | The paper describes an in vitro pharmacological model of 5-HT1A receptors and reports receptor efficacy data for buspirone, but contains no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Fowler_1992 | not_relevant | 0 | 0 | The study characterizes buspirone's intrinsic efficacy at 5-HT1A receptors in a cell line model but does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Freo_1996 | irrelevant | 0 | 0 | The paper is a neuroimaging study focused on cerebral metabolic rates (rCMRglc) and blood flow effects of serotonin drugs, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for buspirone. |
| PGx | Freo_1996 | not_relevant | 0 | 0 | The paper discusses the cerebral metabolic effects of serotonin drugs, including buspirone, but does not report any pharmacogenomic effects (genetic variants influencing PK/PD). |
| popPK | Garrett_1998 | irrelevant | 0 | 0 | The paper studies the behavioral pharmacodynamics of diazepam and uses buspirone only as a comparator agent, with no quantitative PK parameters reported for buspirone. |
| PGx | Garrett_1998 | not_relevant | 1 | 2 | The primary focus is on the genetic effects of benzodiazepines (diazepam), with buspirone only mentioned to show equivalent response between strains, not reporting specific quantified PK/PD parameter changes for it. |
| popPK | Gonzalez_2021 | irrelevant | 0 | 0 | The paper develops QSAR models for CYP enzymes using a library of compounds and does not report pharmacokinetic parameters for buspirone. |
| PGx | Gonzalez_2021 | not_relevant | 0 | 0 | The paper describes general QSAR models for CYP enzymes and does not analyze pharmacogenomic effects on the PK or PD parameters of buspirone. |
| popPK | Greenblatt_1994 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic effects (EEG) and kinetic-dynamic modeling for triazolam, with no quantitative pharmacokinetic parameters (CL, V, ka, etc.) reported for buspirone, which served as a comparator. |
| PGx | Greenblatt_1994 | not_relevant | 0 | 0 | The study compares pharmacodynamic profiles of triazolam and buspirone in healthy volunteers but does not report any association with gene variants or genotypes. |
| popPK | Hanley_2013 | irrelevant | 1 | 0 | The study is a drug interaction trial (blueberry/grapefruit juice vs. buspirone) that reports only AUC ratio comparisons (GMR) and in-vitro IC50s, without providing standard quantitative pharmacokinetic disposition parameters (CL, V, ka, t1/2, Q) for buspirone. |
| PGx | Hanley_2013 | not_relevant | 0 | 0 | The study investigates drug-drug interactions (blueberry juice effect) and does not report any pharmacogenomic variants or their effects on pharmacokinetics. |
| popPK | Harmon_2021 | irrelevant | 0 | 0 | Buspirone is only a single 30 mg co-administered anti-shivering dose; no PK parameters for buspirone are reported anywhere. |
| popPK | Herndon_1992 | irrelevant | 0 | 0 | The study investigates behavioral pharmacology (discrimination and stimulus generalization) and reports no pharmacokinetic parameters for buspirone, which was used only as a testing compound. |
| PGx | Herndon_1992 | not_relevant | 0 | 0 | The paper investigates the stimulus properties of TFMPP and drug interactions in rats, not the effect of genetic variants on buspirone's pharmacokinetics or pharmacodynamics. |
| popPK | Hohmann_2016 | irrelevant | 0 | 0 | Buspirone is discussed only as a CYP3A phenotyping probe in a review, with no quantitative PK parameters reported. |
| PGx | Hohmann_2016 | not_relevant | 5 | 5 | The paper is a review on CYP3A phenotyping and discusses buspirone only as a probe substrate for measuring enzyme activity, rather than studying how genetic variants affect the PK/PD of buspirone itself. |
| popPK | Holthoewer_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of aripiprazole and ziprasidone, using buspirone only as a comparator ligand without reporting any quantitative pharmacokinetic parameters for it. |
| PGx | Holthoewer_2013 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of aripiprazole and ziprasidone, using buspirone only as a negative control ligand. |
| popPK | Hume_1994 | irrelevant | 0 | 0 | The study evaluates the radioligand WAY-100635 for PET imaging in rats, and buspirone is used only as a competing agonist to demonstrate receptor occupancy, not as the subject of a PK study. |
| PGx | Hume_1994 | not_relevant | 0 | 0 | The paper evaluates WAY-100635 as a PET radioligand and does not report any pharmacogenomic effects on buspirone PK or PD. |
| PGx | Höhle_2021 | not_relevant | 3 | 0 | SNPs predict clinical response (satisfactory sexual events) to buspirone combination, not a PK/PD parameter like AUC or clearance. |
| popPK | Isohanni_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lignocaine, with buspirone mentioned only as a comparator in the discussion. |
| PGx | Isohanni_1999 | not_relevant | 0 | 0 | The study focuses on lignocaine, not buspirone, and involves drug-drug interactions (erythromycin/itraconazole) rather than pharmacogenomic effects. |
| popPK | Isoherranen_2025 | irrelevant | 0 | 0 | A minireview on PBPK modeling generally; no buspirone-specific PK parameters or numeric values are reported. |
| popPK | Izzo_2009 | irrelevant | 0 | 0 | The paper is a review of herbal drug interactions where buspirone appears only as a co-medication in case reports, with no quantitative PK parameters for buspirone reported. |
| PGx | Izzo_2009 | not_relevant | 0 | 0 | The paper discusses herb-drug interactions (e.g., St. John's wort affecting buspirone), not pharmacogenomic effects of gene variants on buspirone. |
| PGx | Janning_2025 | not_relevant | 0 | 0 | The paper studies crystal polymorphism of buspirone, not gene variants/genotypes affecting PK or PD parameters. |
| popPK | Johnson_1996 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on the inhibition of tyrosine hydroxylation, not a pharmacokinetic study. |
| PGx | Johnson_1996 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic mechanism of buspirone on tyrosine hydroxylation in rat striatum, with no mention of human genetic variants or pharmacogenomics. |
| popPK | Jägestedt_2004 | irrelevant | 0 | 0 | The paper is a case report on serotonin syndrome and does not report any pharmacokinetic parameters for buspirone. |
| PGx | Jägestedt_2004 | not_relevant | 1 | 5 | The paper describes a clinical case of serotonin syndrome due to a drug-drug interaction, noting a theoretical CYP2D6 interaction, but does not report data on how a specific genotype altered buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Kilfoil_1989 | irrelevant | 0 | 0 | The paper describes a behavioral pharmacology study in mice using buspirone as a test agent, and contains no pharmacokinetic data or quantitative disposition parameters. |
| PGx | Kilfoil_1989 | not_relevant | 0 | 0 | The paper describes behavioral pharmacology in mice and does not report any human genetic variation or pharmacogenomic effects on buspirone's PK/PD parameters. |
| PGx | Kim_2015 | not_relevant | 0 | 0 | The study examines curcumin–CYP3A drug–drug interaction effects on buspirone PK in rats, not a gene variant/genotype/phenotype effect. |
| popPK | Kivistö_1997 | relevant | 7 | 2 | The study reports qualitative changes in PK parameters (AUC, Cmax) for buspirone in humans, but specific numeric values are not present in the text provided. |
| PGx | Kivistö_1997 | not_relevant | 0 | 0 | The study investigates drug-drug interactions with CYP3A4 inhibitors (erythromycin, itraconazole) rather than the effect of a specific gene variant or genotype on buspirone PK/PD. |
| popPK | Kudo_1999 | irrelevant | 0 | 0 | The paper is a review of haloperidol pharmacokinetics, and buspirone is only mentioned as a co-administered drug in interaction studies, not as the subject drug. |
| PGx | Kudo_1999 | not_relevant | 0 | 0 | The paper reviews the pharmacokinetics of haloperidol, not buspirone. |
| PGx | Lamberg_1998 | not_relevant | 0 | 0 | The study investigates the effect of the drug rifampicin on buspirone pharmacokinetics, not the effect of a gene variant or genotype. |
| popPK | Lamberg_1999 | irrelevant | 9 | 0 | The study reports buspirone pharmacokinetics but no quantitative parameter values (CL, V, etc.) are present in the provided evidence. |
| PGx | Lamberg_1999 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (terfenadine and buspirone), not the effect of a genetic variant or genotype on pharmacokinetics. |
| popPK | Lee_2022 | irrelevant | 2 | 0 | Buspirone is used only as a probe substrate to test for drug-drug interactions with 20(S)-protopanaxadiol, and no specific PK parameter values (CL, V, ka) are reported in the evidence. |
| PGx | Lee_2022 | not_relevant | 0 | 0 | The paper studies a drug-drug interaction (20(S)-protopanaxadiol inhibiting CYP3A4/2B6), not a pharmacogenomic effect involving gene variants on buspirone PK/PD. |
| popPK | Li_2012 | relevant | 8 | 1 | The study is a PK/PD modeling study in rats that explicitly characterizes the pharmacokinetic relationship for buspirone, but the provided evidence (abstract) does not contain the specific numeric PK parameter values (CL, V, etc.). |
| PGx | Li_2012 | not_relevant | 0 | 0 | The study focuses on PK/PD modeling of buspirone in rats for drug discovery and does not report any gene variant or pharmacogenomic effect. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | This is a population PK study of escitalopram, not buspirone; no buspirone parameters are present. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | This is a review of population-PK models of escitalopram, not buspirone; no buspirone parameters are reported. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The study is a QSAR model for predicting brain penetration (Kp,uu,brain) and only reports binding/ratio parameters for buspirone, not standard disposition PK parameters like clearance, volume, or half-life. |
| PGx | Ma_2024 | not_relevant | 0 | 0 | The paper describes a physicochemical model to predict the unbound brain-to-plasma partition coefficient (Kp,uu,brain) based on chemical properties and Kp,brain, and does not report any pharmacogenomic effects (gene variants) on the PK or PD of buspirone. |
| popPK | Macwan_2014_ACoP | relevant | 8 | 2 | The paper describes a PBPK model for buspirone, but the specific numeric parameter values (clearance, volume, etc.) are not explicitly listed in the provided abstract text. |
| popPK | Marazziti_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of receptor activity, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Marazziti_2002 | not_relevant | 0 | 0 | The paper investigates regional pharmacological differences in human brain tissue but does not report any gene variants or genotypes affecting buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Masdrakis_2013 | irrelevant | 0 | 0 | The paper is a clinical review of social anxiety disorder treatments and contains no pharmacokinetic data or models for buspirone. |
| PGx | Masdrakis_2013 | not_relevant | 0 | 0 | The text is a general review of treatment strategies for social anxiety disorder and does not discuss pharmacogenomic variants or their impact on buspirone's PK/PD parameters. |
| PGx | Matos_2020 | not_relevant | 0 | 0 | Study reports CYP-mediated drug–drug interactions with antipsychotics, not gene variant/genotype effects on buspirone PK/PD parameters. |
| popPK | Millan_1992 | irrelevant | 0 | 0 | This is a pharmacological receptor binding and in vivo efficacy study comparing S 14671 to buspirone, with no pharmacokinetic parameter data reported. |
| PGx | Millan_1992 | not_relevant | 0 | 0 | The paper characterizes the receptor binding and pharmacodynamic profile of a new compound (S 14671) compared to buspirone, but does not report any pharmacogenomic effects (gene variants) on buspirone's PK or PD parameters. |
| popPK | Naranjo_1995 | irrelevant | 0 | 0 | The paper is a narrative review of geriatric psychopharmacology that mentions buspirone qualitatively but contains no quantitative pharmacokinetic parameters or original data. |
| PGx | Naranjo_1995 | not_relevant | 0 | 0 | The paper is a general review of geriatric psychopharmacology and does not report any specific gene variants or pharmacogenomic effects on the PK/PD of buspirone. |
| popPK | Nash_1997 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of 5-HT1A receptors in cultured cells where buspirone is used only as an agonist tool compound, not a subject of PK analysis. |
| PGx | Nash_1997 | not_relevant | 0 | 0 | The paper investigates the presence of 5-HT1A receptors in retinal pigment epithelial cells and buspirone's interaction with them; it does not study the effect of genetic variants on buspirone's pharmacokinetics or pharmacodynamics. |
| popPK | Neuvonen_2012 | irrelevant | 0 | 0 | This is a review article describing general drug interactions without reporting original quantitative pharmacokinetic parameters for buspirone. |
| PGx | Neuvonen_2012 | not_relevant | 0 | 0 | The paper is a general review of drug interactions and bioavailability factors; it mentions buspirone only in the context of CYP3A4 drug-drug interactions (with itraconazole/rifampicin), not pharmacogenomic effects. |
| popPK | Newman-Tancredi_1998 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study characterizing receptor binding and G-protein activation, containing no pharmacokinetic disposition parameters for buspirone. |
| PGx | Newman-Tancredi_1998 | not_relevant | 0 | 0 | The study is an in vitro pharmacological characterization of receptor interactions in CHO cells and does not report any pharmacogenomic effects on PK or PD parameters in humans. |
| popPK | Newman-Tancredi_2003 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of G protein activation and does not contain pharmacokinetic disposition parameters for buspirone. |
| PGx | Newman-Tancredi_2003 | not_relevant | 0 | 0 | The study investigates G-protein coupling and receptor efficacy of 5-HT1A agonists in hippocampal membranes, not the pharmacokinetics or pharmacodynamics of buspirone in humans or animal models, nor does it involve genetic variation. |
| popPK | Nishikawa_2007 | irrelevant | 1 | 0 | The study is a pharmacodynamic evaluation of anxiolytic effects and metabolism in rats, with no quantitative PK parameters (CL, V, ka) reported for buspirone. |
| PGx | Nishikawa_2007 | not_relevant | 0 | 0 | The study investigates the effect of CYP3A4 inhibitors (environmental factors) on PK/PD, not the effect of a gene variant or genotype on buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Nisterenko_2024 | irrelevant | 0 | 0 | This is a lipophilicity/QSRR study of ipsapirone derivatives, not a PK study of buspirone; no buspirone disposition parameters are reported. |
| popPK | Okada_1989 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of receptor signaling using buspirone as a pharmacological tool, not a pharmacokinetic study. |
| PGx | Okada_1989 | not_relevant | 0 | 0 | The paper investigates the molecular mechanism of buspirone's action on adenylate cyclase in rat membranes, not a pharmacogenomic effect (gene variant/genotype) on PK/PD parameters. |
| popPK | Onaivi_1989 | irrelevant | 0 | 0 | The study is a behavioral pharmacology validation of an anxiety test in mice, not a pharmacokinetic study, and contains no quantitative PK parameters for buspirone. |
| PGx | Onaivi_1989 | not_relevant | 0 | 0 | The paper describes a behavioral test for anxiety and does not investigate the effects of gene variants on the PK or PD of buspirone. |
| popPK | Pauwels_2003 | irrelevant | 0 | 0 | The paper is an in-vitro receptor pharmacology study focused on Ca2+ signaling and does not report pharmacokinetic parameters for buspirone. |
| PGx | Pauwels_2003 | not_relevant | 0 | 0 | The paper investigates in vitro receptor signaling properties of buspirone and other ligands in CHO-K1 cells, not pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Peroutka_1985 | irrelevant | 0 | 0 | The paper reports in-vitro radioligand binding affinity data (IC50) for buspirone, not pharmacokinetic disposition parameters (CL, V, ka). |
| PGx | Peroutka_1985 | not_relevant | 0 | 0 | The paper describes in vitro receptor binding affinities and does not investigate genetic variants or their impact on buspirone pharmacokinetics or pharmacodynamics. |
| popPK | Pich_1986 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment measuring anxiety-like behavior in rats, not a pharmacokinetic study with disposition parameters. |
| PGx | Pich_1986 | not_relevant | 0 | 0 | The paper reports the pharmacodynamic effects of buspirone in a general rat population, not the effect of a specific gene variant/genotype on buspirone's PK or PD parameters. |
| popPK | Rioux_2013 | relevant | 5 | 3 | Reports buspirone PK in rats but provides only AUC fold-changes for DDI assessment, not standard compartmental parameters (CL, V, ka) or absolute PK values in the provided text. |
| PGx | Rioux_2013 | not_relevant | 0 | 0 | The study focuses on drug-drug interactions involving CYP3A inhibitors in a rat model and does not investigate pharmacogenomic effects of genetic variants on buspirone PK. |
| popPK | Sargolzaei_2024 | irrelevant | 1 | 2 | In-vitro spectroscopic study of buspirone binding to HSA; no PK disposition parameters (CL, V, ka, half-life, population PK model) are reported. |
| popPK | Schmidli_2005 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of imatinib, not buspirone. |
| PGx | Schmidli_2005 | not_relevant | 0 | 0 | The study investigates the pharmacokinetics of imatinib mesylate, not buspirone, and does not report on gene variants. |
| popPK | Schoeffter_1988 | irrelevant | 0 | 0 | The study is a pharmacological investigation of receptor agonism/antagonism in calf hippocampus, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Schoeffter_1988 | not_relevant | 0 | 0 | The paper reports pharmacodynamic activity of buspirone in a tissue model (adenylate cyclase inhibition) but does not investigate how a gene variant affects these parameters. |
| popPK | Schoeffter_1988_2 | irrelevant | 0 | 0 | The study is an in-vitro receptor functional assay in calf brain tissue, not a pharmacokinetic study for buspirone. |
| PGx | Schoeffter_1988_2 | not_relevant | 0 | 0 | The paper describes receptor pharmacology in an animal tissue model and does not report pharmacogenomic effects on human PK/PD parameters for buspirone. |
| popPK | Schwartz_2011 | irrelevant | 0 | 0 | The paper is a review of vilazodone, and buspirone is mentioned only as a mechanistic comparator, with no quantitative PK parameters for buspirone reported. |
| PGx | Schwartz_2011 | not_relevant | 0 | 0 | The paper is a review of vilazodone's pharmacology and clinical trials, with no mention of pharmacogenomics or genetic variants affecting PK/PD parameters. |
| popPK | Shah_2016 | irrelevant | 1 | 1 | The paper is an in-vitro metabolic stability assay validation where buspirone is used only as a reference compound, not a subject drug for in-vivo PK modeling. |
| PGx | Shah_2016 | not_relevant | 0 | 0 | The paper describes a high-throughput in vitro assay for measuring metabolic stability (CLint) of various compounds using CYP isozymes, and does not report pharmacogenomic effects on buspirone. |
| popPK | Shore_2019 | irrelevant | 0 | 0 | This is a population-PK study of darolutamide, not buspirone; no buspirone parameters are reported anywhere. |
| PGx | Shravan_2011 | not_relevant | 0 | 0 | The study examines a pomegranate juice (dietary) interaction with buspirone PK in rabbits, not a gene variant/genotype/phenotype effect. |
| popPK | Skolnick_1985 | irrelevant | 0 | 0 | The paper is a pharmacological/mechanistic study reporting receptor binding (IC50, Ki) and behavioral data in rats, with no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for buspirone. |
| PGx | Skolnick_1985 | not_relevant | 0 | 0 | The paper describes the pharmacological profile of buspirone and its analogs in rats, but contains no information regarding gene variants or pharmacogenomics. |
| popPK | Sperry_2023 | irrelevant | 0 | 0 | This is a COVID-19 statin repurposing study with no buspirone PK parameters or any pharmacokinetic modeling of buspirone. |
| popPK | Sumner_1989 | irrelevant | 0 | 0 | The study is a pharmacological characterization of 5-HT receptors in porcine isolated vena cava where buspirone is used as a probe compound to show lack of activity, not a pharmacokinetic study. |
| PGx | Sumner_1989 | not_relevant | 0 | 0 | The paper investigates 5-HT receptor pharmacology in porcine tissue and mentions buspirone only as a control compound with no activity, containing no genetic variants or pharmacogenomic data. |
| popPK | Sánchez_1995 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in mice examining anxiolytic effects, and contains no pharmacokinetic data or disposition parameters for buspirone. |
| PGx | Sánchez_1995 | not_relevant | 0 | 0 | The paper investigates pharmacological mechanisms of anxiety in mice and does not report any genetic variants or pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of buspirone. |
| popPK | Sánchez_1996 | irrelevant | 0 | 0 | This is a behavioral pharmacology study in rats focusing on anxiolytic effects, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Sánchez_1996 | not_relevant | 0 | 0 | The paper studies rat behavior and receptor pharmacology using buspirone, but does not involve human genetic variants or pharmacogenomics. |
| popPK | Sánchez_1997 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice examining drug effects on anxiety-like behavior, with no quantitative pharmacokinetic parameters reported for buspirone. |
| PGx | Sánchez_1997 | not_relevant | 0 | 0 | The paper describes behavioral pharmacology in mice (stress effects on drug response) and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters for buspirone. |
| popPK | Söderpalm_1990 | irrelevant | 0 | 0 | The study is a behavioral pharmacology investigation of anxiety in animals and does not report pharmacokinetic parameters for buspirone. |
| PGx | Söderpalm_1990 | not_relevant | 0 | 0 | The study investigates serotonergic mechanisms of buspirone in animal models and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Tandon_2004 | irrelevant | 0 | 0 | The study focuses on the design and in vitro screening of new analogs, not the pharmacokinetics of buspirone. |
| PGx | Tandon_2004 | not_relevant | 0 | 0 | The paper describes the design and synthesis of new arylpiperazine compounds and their in vitro metabolic stability, but does not report pharmacogenomic effects of genetic variants on the pharmacokinetics or pharmacodynamics of buspirone. |
| popPK | Taneja_2017 | irrelevant | 0 | 0 | Buspirone is only mentioned as a comparator in prior PKPD modeling; the paper concerns paliperidone/remoxipride prolactin models with no buspirone PK parameters. |
| popPK | Tsai_1997 | relevant | 9 | 3 | The study models buspirone PK in rats using a two-compartment framework, but the text only describes the model shape without listing specific numeric values for CL, V, or Ka. |
| PGx | Tsai_1997 | not_relevant | 0 | 0 | The study describes a pharmacokinetic method in rats and contains no information on human gene variants or pharmacogenomic effects. |
| popPK | Ushijima_2009 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of diclofenac, not buspirone. |
| PGx | Ushijima_2009 | not_relevant | 0 | 0 | The study investigates a dietary interaction with diclofenac, not the pharmacogenomics of buspirone. |
| popPK | Vis_2001 | relevant | 8 | 0 | The study reports population PK/PD modeling for buspirone in rats, but specific numeric parameter values are not present in the provided text, likely residing in the full paper or supplementary material not included. |
| PGx | Vis_2001 | not_relevant | 0 | 0 | The paper studies the PK/PD of buspirone and S 15535 in rats but does not involve any human gene variants or pharmacogenomic analysis. |
| popPK | Waeber_1997 | irrelevant | 0 | 0 | The study is an in vitro mechanistic receptor autoradiography experiment, not a pharmacokinetic study, and buspirone is used only as a comparator agonist. |
| PGx | Waeber_1997 | not_relevant | 0 | 0 | The study investigates receptor pharmacology (G-protein coupling and agonist efficacy) via autoradiography in rodent brains and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of buspirone in humans. |
| popPK | Weber_1997 | irrelevant | 0 | 0 | This is a receptor binding/pharmacology study, not a pharmacokinetic study, and buspirone is only used as a comparison ligand for receptor affinity. |
| PGx | Weber_1997 | not_relevant | 0 | 0 | The paper characterizes 5HT1a receptor binding in rabbit, rat, and human tissues but does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of buspirone. |
| popPK | Weibel_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of antiemetics for postoperative nausea and vomiting and does not contain any pharmacokinetic data or parameters for buspirone. |
| PGx | Weibel_2020 | not_relevant | 0 | 0 | The paper is a network meta-analysis comparing antiemetics for postoperative nausea and vomiting and does not report pharmacogenomic effects on buspirone. |
| popPK | Wilson_2018 | irrelevant | 0 | 0 | This is a network pharmacology (PathFX) study with no buspirone PK parameters or any quantitative disposition values; buspirone is not even a subject drug here. |
| PGx | Wong_2007 | not_relevant | 0 | 0 | The study compares pharmacokinetic parameters between buspirone and its metabolite 6-hydroxybuspirone in rats, but does not report any effects of genetic variants or genotypes on these parameters. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The study reports clinical efficacy outcomes (PANSS scores) rather than pharmacokinetic parameters such as clearance or volume. |
| PGx | Xia_2026 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy of buspirone as an adjunct to clozapine in schizophrenia but does not report any pharmacogenomic analysis or gene-based effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Yamashita_2013 | irrelevant | 0 | 0 | This is a PBPK/DDI modeling study of rifampicin and CYP3A4 substrates; buspirone is not the subject drug and no buspirone PK parameters are reported. |
| popPK | Yocca_1992 | irrelevant | 0 | 0 | The study is a mechanistic pharmacology investigation of 5-HT1A receptors in rat hippocampus and does not report pharmacokinetic parameters for buspirone. |
| PGx | Yocca_1992 | not_relevant | 0 | 0 | The study investigates receptor reserve mechanisms in rat hippocampal membranes and does not report any pharmacogenomic effects on buspirone PK/PD. |
| popPK | Zakaria_2018 | irrelevant | 2 | 1 | Buspirone is only one of ten comparator compounds used to validate a rat CNS PBPK model; no buspirone-specific PK parameter values appear in the evidence (they live in supplementary tables not provided). |
| PGx | Zhang_2012 | not_relevant | 0 | 0 | The study examines the pharmacokinetic impact of herbal extracts (CYP3A4 induction) on buspirone, not the influence of a gene variant, genotype, or genetic phenotype. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | This is a drug-drug interaction study (axitinib inhibiting buspirone metabolism); no gene variant/genotype/phenotype effect on buspirone PK/PD is reported. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | This is a population-PK study of olanzapine; buspirone appears only as a listed concomitant medication, with no buspirone PK parameters reported. |
| popPK | Zhang_2024_2 | irrelevant | 0 | 0 | This is a population PK study of aripiprazole, not buspirone; no buspirone parameters appear anywhere in the evidence. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | This is a population-PK study of clozapine; buspirone is only mentioned as a co-administered medication, with no buspirone PK parameters reported. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | This is a population-PK study of olanzapine (with paroxetine DDI); buspirone is only listed as a co-administered drug, with no buspirone PK parameters. |
| popPK | Zhu_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of metabolic pathways and enzyme isoforms in human liver microsomes, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Zhu_2005 | not_relevant | 1 | 0 | The study focuses on in vitro enzyme identification and correlation in human liver microsomes, and while it mentions CYP2D6 PM HLMs, it does not report a pharmacogenomic effect on a specific pharmacokinetic or pharmacodynamic parameter in a pharmacogenomic context (e.g., no clinical PK data or significant genotype-based metabolic difference for the primary enzyme). |
| PGx | Zuideveld_2002 | not_relevant | 0 | 0 | The study compares the PK/PD of buspirone and its metabolite in rats and does not report any influence of gene variants or genotypes on these parameters. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| PGx | unknown_2017 | not_relevant | 0 | 0 | The provided text is only a header ('2017 Annual Meetings') and contains no specific data regarding buspirone pharmacogenomics. |
| popPK | van_2015 | irrelevant | 0 | 0 | Buspirone is used as a comparator agent for sexual dysfunction efficacy, not for pharmacokinetic parameter estimation. |
| PGx | van_2015 | not_relevant | 0 | 0 | The paper investigates a gene variant (CAG repeat) influencing the efficacy of testosterone treatments, not the pharmacokinetic or pharmacodynamic parameters of buspirone. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbuspirone%5D&amp;body=Drug%3A%20buspirone%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_buspirone%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 19:30 UTC</sub>
