<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;mesoridazine&quot;}]"></div>

# mesoridazine

- **generic name:** mesoridazine
- **ATC codes:** `N05AC03`
- **DrugBank:** [DB00933](https://go.drugbank.com/drugs/DB00933) · **PubChem:** [CID 4078](https://pubchem.ncbi.nlm.nih.gov/compound/4078)
- **molar mass:** 386.574 g/mol (C21H26N2OS2) — DrugBank
- **groups:** approved, withdrawn

## About

Mesoridazine is a phenothiazine antipsychotic drug used to treat schizophrenia and schizophreniform disorder. It is usually taken by mouth as tablets, and can also be given by intramuscular injection as a suspension or solution. The drug is no longer used in the United States because it was withdrawn due to dangerous side effects affecting the heart rhythm.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6821618](https://www.wikidata.org/wiki/Q6821618), [Wikipedia](https://en.wikipedia.org/wiki/Mesoridazine?oldid=1383462060) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 0.90).">in vitro</span> | [Limberis_2006_hERG](drugs/drug_mesoridazine/pd_Limberis_2006_hERG.md) | hERG current block ← mesoridazine · direct linear effect | — | Limberis JT et al., Altering extracellular potassium concen…, Clinical and experimental p… (2006) | [10.1111/j.1440-1681.2006.04487.x](https://doi.org/10.1111/j.1440-1681.2006.04487.x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">rabbit</span> | [Niedzwiecki_1984_antagonizing_the_inhibitory_effect_of_apomorphine_30_nM_on_electrically_evoked_DA_release](drugs/drug_mesoridazine/pd_Niedzwiecki_1984_antagonizing_the_inhibitory_effect_of_apomo.md) | antagonizing the inhibitory effect of apomorphine (30 nM) on electrically evoked DA release ← mesoridazine · inhibition effect | — | Niedzwiecki DM et al., Greater potency of mesoridazine and sul…, The Journal of pharmacology… (1984) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=mesoridazine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | brain | `CYP2D6` substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: DRD2 (target), HTR2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 03:23 | 0:03 | 0/0/0 | 2/0/0 | 0/0/0 | 4,246/167 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 47 matched, 47 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_12 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Niedzwiecki_1984.pdf` | Niedzwiecki DM et al., Greater potency of mesoridazine and sul…, The Journal of pharmacology… (1984) | pd | 4 |  | [6707914](https://www.ncbi.nlm.nih.gov/pubmed/6707914) | metadata signals extractable PD data (IC50) |
| `Perry_1983.pdf` | Perry BD et al., Interactions of neuroleptic compounds a…, European journal of pharmac… (1983) | pd | 4 | [10.1016/0014-2999(83)90654-4](https://doi.org/10.1016/0014-2999(83)90654-4) | [6140181](https://www.ncbi.nlm.nih.gov/pubmed/6140181) | metadata signals extractable PD data (IC50) |
| `Su_2004.pdf` | Su Z et al., Mesoridazine: an open-channel blocker o…, Journal of molecular and ce… (2004) | pd | 4 | [10.1016/j.yjmcc.2003.10.017](https://doi.org/10.1016/j.yjmcc.2003.10.017) | [14734057](https://www.ncbi.nlm.nih.gov/pubmed/14734057) | metadata signals extractable PD data (IC50) |
| `Berecz_2003.pdf` | Berecz R et al., Thioridazine steady-state plasma concen…, European journal of clinica… (2003) | pgx | 8 | [10.1007/s00228-003-0576-4](https://doi.org/10.1007/s00228-003-0576-4) | [12682803](https://www.ncbi.nlm.nih.gov/pubmed/12682803) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Dorado_2007.pdf` | Dorado P et al., No effect of the CYP1A2*1F genotype on…, European journal of clinica… (2007) | pgx | 8 | [10.1007/s00228-007-0284-6](https://doi.org/10.1007/s00228-007-0284-6) | [17345072](https://www.ncbi.nlm.nih.gov/pubmed/17345072) | metadata signals extractable PGX data (CYP1A2*1F, PK/PD-context) |
| `Dorado_2009.pdf` | Dorado P et al., Relevance of CYP2D6 -1584C&gt;G polymorphi…, Pharmacogenomics (2009) | pgx | 8 | [10.2217/pgs.09.57](https://doi.org/10.2217/pgs.09.57) | [19604081](https://www.ncbi.nlm.nih.gov/pubmed/19604081) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Thanacoody_2007.pdf` | Thanacoody RH et al., Factors affecting drug concentrations a…, Clinical pharmacology and t… (2007) | pgx | 8 | [10.1038/sj.clpt.6100195](https://doi.org/10.1038/sj.clpt.6100195) | [17460606](https://www.ncbi.nlm.nih.gov/pubmed/17460606) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Carrillo_1999.pdf` | Carrillo JA et al., Pharmacokinetic interaction of fluvoxam…, Journal of clinical psychop… (1999) | pgx | 7 | [10.1097/00004714-199912000-00002](https://doi.org/10.1097/00004714-199912000-00002) | [10587283](https://www.ncbi.nlm.nih.gov/pubmed/10587283) | metadata signals extractable PGX data (CYP2C19, PK/PD-context) |
| `LLerena_2002.pdf` | LLerena A et al., QTc interval lengthening is related to…, Journal of psychopharmacolo… (2002) | pgx | 7 | [10.1177/026988110201600411](https://doi.org/10.1177/026988110201600411) | [12503836](https://www.ncbi.nlm.nih.gov/pubmed/12503836) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Lee_2010.pdf` | Lee CA et al., Identification of novel substrates for…, Drug metabolism and disposi… (2010) | pgx | 7 | [10.1124/dmd.109.030270](https://doi.org/10.1124/dmd.109.030270) | [19923256](https://www.ncbi.nlm.nih.gov/pubmed/19923256) | metadata signals extractable PGX data (CYP2J2, PK/PD-context) |
| `Eap_1996.pdf` | Eap CB et al., Plasma levels of the enantiomers of thi…, Clinical pharmacology and t… (1996) | pgx | 5 | [10.1016/S0009-9236(96)80010-5](https://doi.org/10.1016/S0009-9236(96)80010-5) | [8653995](https://www.ncbi.nlm.nih.gov/pubmed/8653995) | metadata signals extractable PGX data (CYP2D6) |
| `LLerena_2001.pdf` | LLerena A et al., Effect of thioridazine dosage on the de…, Therapeutic drug monitoring (2001) | pgx | 5 | [10.1097/00007691-200112000-00004](https://doi.org/10.1097/00007691-200112000-00004) | [11802093](https://www.ncbi.nlm.nih.gov/pubmed/11802093) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-11-24 03:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aguilar_1975 | irrelevant | 0 | 0 | The paper describes an open-label clinical efficacy trial assessing psychiatric symptom ratings (NOSIE, BPRS) and does not report any pharmacokinetic parameters. |
| PGx | Aguilar_1975 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy and safety of mesoridazine in chronic schizophrenia patients but does not analyze the impact of gene variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Baumann_1992 | irrelevant | 0 | 0 | The study focuses on phenotyping with dextromethorphan and mephenytoin in patients treated with thioridazine or amitriptyline, where mesoridazine is only mentioned as a plasma level measurement for correlation, without reporting its PK parameters. |
| PGx | Baumann_1992 | not_relevant | 2 | 5 | The paper studies the effect of thioridazine/amitriptyline on dextromethorphan/mephenytoin phenotyping, not the effect of genetic variants on mesoridazine's PK/PD. |
| popPK | Berecz_2003 | irrelevant | 2 | 1 | The study focuses on thioridazine as the parent drug, with mesoridazine acting only as a metabolite/co-measured compound, and no specific pharmacokinetic parameters (CL, V, ka) for mesoridazine are provided, only relative dose-corrected concentrations. |
| popPK | Carrillo_1999 | irrelevant | 2 | 0 | The study measures only steady-state plasma concentrations of mesoridazine (a metabolite of thioridazine) to assess a drug interaction, without reporting specific pharmacokinetic disposition parameters such as clearance, volume of distribution, or half-life. |
| PGx | Carrillo_1999 | not_relevant | 0 | 0 | The study reports a drug-drug interaction (fluvoxamine altering mesoridazine levels), not a pharmacogenomic effect based on genetic variants or phenotypes. |
| popPK | Chakraborty_1989 | irrelevant | 5 | 0 | The study reports kinetic parameters for mesoridazine as a metabolite of thioridazine, but no numeric values for clearance, volume, or half-life are provided in the extracted evidence. |
| PGx | Chakraborty_1989 | not_relevant | 0 | 0 | The study investigates dose proportionality in healthy humans and does not report on any genetic variants or pharmacogenomic effects on the pharmacokinetics of mesoridazine. |
| popPK | Choi_2004 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro receptor binding/functional activity of mesoridazine stereoisomers, with no pharmacokinetic data reported. |
| PGx | Choi_2004 | not_relevant | 0 | 0 | The paper discusses stereochemistry and receptor binding/functional assays of mesoridazine stereoisomers, not pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Cohen_1989 | irrelevant | 2 | 0 | The study focuses on thioridazine as the subject drug, with mesoridazine measured only as a metabolite/comparator, and no specific PK parameters (CL, V, etc.) or numeric concentrations are reported in the text. |
| PGx | Cohen_1989 | not_relevant | 0 | 0 | The study investigates PK/PD of thioridazine and metabolites in a fixed-dose study but does not report any pharmacogenomic effects (gene variants/genotypes) influencing these parameters. |
| popPK | Dinovo_1984 | irrelevant | 2 | 5 | The study reports blood fraction partitioning data (percent binding to RBC/protein) rather than systemic pharmacokinetic disposition parameters (clearance, volume, half-life) or a PK model. |
| PGx | Dinovo_1984 | not_relevant | 0 | 0 | The study measures drug partitioning in blood fractions (RBC vs plasma) but does not report any pharmacogenomic (gene variant/genotype) effects on PK or PD parameters. |
| popPK | Dorado_2007 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| PGx | Dorado_2007 | not_relevant | 5 | 0 | The paper reports a null result (no effect) for the CYP1A2*1F genotype on mesoridazine concentrations. |
| popPK | Dorado_2009 | irrelevant | 1 | 0 | The study measures mesoridazine concentrations as a diagnostic biomarker for CYP2D6 activity (thioridazine:mesoridazine ratio) rather than characterizing mesoridazine's own pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Eap_1996 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for thioridazine, not mesoridazine. |
| PGx | Eap_1996 | not_relevant | 0 | 0 | The paper analyzes pharmacokinetics of thioridazine, not mesoridazine. |
| popPK | Gershon_1981 | irrelevant | 2 | 0 | This is a review article discussing clinical effectiveness and side effects without reporting original quantitative pharmacokinetic parameter values (CL, V, ka, etc.). |
| PGx | Gershon_1981 | not_relevant | 0 | 0 | The paper describes the general PK/PD profile and clinical efficacy of mesoridazine but does not report any effects of specific gene variants or genotypes on these parameters. |
| popPK | Haidukewych_1985 | irrelevant | 0 | 0 | The study focuses on the effect of mesoridazine on the serum concentrations of antiepileptic drugs (phenytoin, phenobarbital), not on the pharmacokinetic parameters (CL, V, etc.) of mesoridazine itself. |
| PGx | Haidukewych_1985 | not_relevant | 0 | 0 | The study investigates drug-drug interactions between phenothiazines and antiepileptics, not a pharmacogenomic effect on the PK or PD of mesoridazine. |
| popPK | Hedges_1998 | irrelevant | 0 | 0 | The study is a clinical efficacy trial assessing the effects of clonidine on neuroleptic response and does not report pharmacokinetic parameters for mesoridazine. |
| PGx | Hedges_1998 | not_relevant | 0 | 0 | The paper investigates the interaction between clonidine and neuroleptics but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Johnson_1980 | irrelevant | 0 | 0 | The study examines prolactin levels and correlates them with drug concentrations but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for mesoridazine. |
| PGx | Johnson_1980 | not_relevant | 0 | 0 | The paper reports on prolactin levels and drug plasma concentrations in schizophrenia but does not investigate gene variants or genotypes (pharmacogenomics). |
| popPK | LLerena_2001 | irrelevant | 1 | 0 | The study focuses on the effect of thioridazine on CYP2D6 phenotype, and while it mentions plasma levels of the metabolite mesoridazine, it does not report quantitative PK parameters (CL, V, t1/2) for mesoridazine, nor are the specific numeric values provided in the evidence. |
| PGx | LLerena_2001 | not_relevant | 2 | 3 | The study focuses on the effect of thioridazine on debrisoquine metabolism (CYP2D6 phenotype) and does not report pharmacogenomic effects on the PK or PD parameters of mesoridazine itself. |
| popPK | LLerena_2002 | irrelevant | 0 | 0 | The study focuses on thioridazine and its effect on QTc intervals, with mesoridazine mentioned only as a marker for CYP2D6 activity via a ratio, without reporting any quantitative pharmacokinetic parameters for mesoridazine itself. |
| popPK | Lee_2010 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of CYP2J2 substrates and does not report pharmacokinetic disposition parameters (CL, V, etc.) for mesoridazine. |
| PGx | Lee_2010 | not_relevant | 0 | 0 | The paper identifies mesoridazine as a CYP2J2 substrate and discusses in vitro metabolic regioselectivity, but it does not report any pharmacogenomic effect (genotype-to-phenotype mapping) on pharmacokinetic or pharmacodynamic parameters in humans. |
| popPK | Limberis_2006 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment assessing hERG channel block, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Limberis_2006 | not_relevant | 0 | 0 | The paper investigates the effect of extracellular potassium on hERG channel block, not the effect of a genetic variant on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Llerena_2000 | irrelevant | 2 | 0 | The study uses the mesoridazine/thioridazine ratio as a biomarker for CYP2D6 activity rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, etc.) for mesoridazine. |
| popPK | Niedzwiecki_1984 | irrelevant | 0 | 0 | The study reports in vitro pharmacological potency (IC50) for dopamine autoreceptor antagonism in rabbit brain slices, not pharmacokinetic disposition parameters. |
| PGx | Niedzwiecki_1984 | not_relevant | 0 | 0 | The paper reports pharmacodynamic potency comparisons between drugs but does not report any pharmacogenomic effects of gene variants on these parameters. |
| popPK | Niedzwiecki_1989 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study focusing on anticholinergic receptor binding and functional activity, not pharmacokinetic disposition parameters. |
| PGx | Niedzwiecki_1989 | not_relevant | 0 | 0 | The paper reports in vitro pharmacological comparisons of anticholinergic properties and receptor binding, with no mention of genetic variants or pharmacogenomic effects. |
| popPK | Perry_1983 | irrelevant | 0 | 0 | The study reports in vitro receptor binding affinity (IC50) for mesoridazine, not pharmacokinetic disposition parameters. |
| PGx | Perry_1983 | not_relevant | 0 | 0 | The paper describes in vitro receptor binding affinities and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Sasahara_2015 | irrelevant | 0 | 0 | This is an in silico (computational) study on the metabolism of thioridazine (a different drug), not a pharmacokinetic study of mesoridazine. |
| PGx | Sasahara_2015 | not_relevant | 0 | 0 | The paper focuses on the metabolism of thioridazine, not mesoridazine, and uses computational methods without reporting pharmacogenomic effects on PK/PD parameters. |
| popPK | Sturgeon_1981 | irrelevant | 0 | 0 | The study focuses on behavioral pharmacology (antagonism of PCP-induced behaviors) in rats and does not report any pharmacokinetic parameters or quantitative disposition data for mesoridazine. |
| PGx | Sturgeon_1981 | not_relevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats examining neuroleptic antagonism of PCP effects and does not involve human genetic variants or pharmacogenomics. |
| popPK | Su_2004 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment examining channel blocking mechanisms, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Su_2004 | not_relevant | 0 | 0 | The paper describes the electrophysiological mechanism of mesoridazine (HERG channel blockade) but does not report any pharmacogenomic variation affecting PK or PD parameters. |
| popPK | Thanacoody_2007 | irrelevant | 2 | 0 | The study focuses on thioridazine and its metabolites; mesoridazine is only measured as a companion metabolite without reported PK parameters (CL, V, t1/2) or a PK model for mesoridazine itself. |
| popPK | Vital-Herne_1986 | irrelevant | 1 | 0 | The study reports clinical response and qualitative blood level comparisons rather than quantitative pharmacokinetic parameters (e.g., CL, V, t1/2) for mesoridazine. |
| PGx | Vital-Herne_1986 | not_relevant | 0 | 0 | The study investigates clinical response to mesoridazine in schizophrenic patients but contains no genetic data, genotypes, or pharmacogenomic analysis linking gene variants to PK/PD parameters. |
| popPK | Väisänen_1979 | irrelevant | 2 | 0 | The study focuses on a comparison of haloperidol and thioridazine, mentioning mesoridazine only qualitatively as a metabolite with relative serum levels, without providing any quantitative PK parameters or compartmental models. |
| PGx | Väisänen_1979 | not_relevant | 0 | 0 | The paper reports serum levels and clinical effects of haloperidol and thioridazine in a clinical trial but does not investigate the impact of any gene variant or genotype on the pharmacokinetics or pharmacodynamics of mesoridazine. |
| popPK | Väisänen_1981 | irrelevant | 1 | 0 | The study focuses on thioridazine and haloperidol, mentioning mesoridazine only as a metabolite with relative concentration ratios but without providing specific quantitative PK parameters (CL, V, t1/2) for mesoridazine itself. |
| PGx | Väisänen_1981 | not_relevant | 0 | 0 | The paper reports serum levels of mesoridazine but does not report any association with gene variants or pharmacogenomic parameters. |
| popPK | Wagner_1991 | irrelevant | 6 | 0 | The abstract describes a pharmacokinetic modeling study of mesoridazine, but no numeric parameter values are present in the provided evidence. |
| PGx | Wagner_1991 | not_relevant | 0 | 0 | The paper describes a mathematical method for pharmacokinetic parameter estimation and does not report any genetic variants or pharmacogenomic effects. |
| popPK | Walker_1985 | irrelevant | 0 | 0 | The paper is an analytical method development study for LC assay validation and reports no pharmacokinetic parameters. |
| PGx | Walker_1985 | not_relevant | 0 | 0 | The paper describes a liquid chromatography method for assay accuracy/recovery, containing no pharmacogenomic data or PK/PD parameter analysis. |
| popPK | Wójcikowski_2006 | irrelevant | 0 | 0 | The paper describes in-vitro enzyme characterization of thioridazine and its metabolite mesoridazine, not a quantitative pharmacokinetic or population-PK study. |
| PGx | Wójcikowski_2006 | not_relevant | 3 | 4 | The paper focuses on the metabolism of thioridazine rather than mesoridazine, providing only an indirect inference for CYP2D6 activity. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmesoridazine%5D&amp;body=Drug%3A%20mesoridazine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mesoridazine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
