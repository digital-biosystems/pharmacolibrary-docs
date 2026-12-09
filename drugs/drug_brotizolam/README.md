<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05C&quot;,&quot;href&quot;:&quot;atc/N05C.md&quot;},{&quot;label&quot;:&quot;brotizolam&quot;}]"></div>

# brotizolam

- **generic name:** brotizolam
- **ATC codes:** `N05CD09`
- **DrugBank:** [DB09017](https://go.drugbank.com/drugs/DB09017) · **PubChem:** [CID 2451](https://pubchem.ncbi.nlm.nih.gov/compound/2451)
- **molar mass:** 393.689 g/mol (C15H10BrClN4S) — DrugBank
- **groups:** approved, withdrawn

## About

Brotizolam is a sedative-hypnotic benzodiazepine analog used for the short-term treatment of severe insomnia. It is given orally in tablet form. Although withdrawn from some markets, it remains authorised in certain European countries and Japan.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q850074](https://www.wikidata.org/wiki/Q850074), [Wikipedia](https://en.wikipedia.org/wiki/Brotizolam?oldid=1351748399) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| brotizolam | parent | 393.689 | C15H10BrClN4S | DrugBank | [2451](https://pubchem.ncbi.nlm.nih.gov/compound/2451) | Scavone_1986 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Scavone_1986_reference](drugs/drug_brotizolam/Brotizolam_Scavone1986_reference.md) | — | 1-compartment (no model) | 3 | Scavone JM et al., Kinetic and dynamic interaction of brot…, British journal of clinical… (1986) | [10.1111/j.1365-2125.1986.tb05175.x](https://doi.org/10.1111/j.1365-2125.1986.tb05175.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Casals-Stenzel_1987_PAF_induced_human_neutrophil_aggregation](drugs/drug_brotizolam/pd_Casals_Stenzel_1987_PAF_induced_human_neutrophil_aggregation.md) | PAF-induced human neutrophil aggregation ← brotizolam · inhibition effect | — | Casals-Stenzel J, Triazolodiazepines are potent antagonis…, Naunyn-Schmiedeberg's archi… (1987) | [10.1007/BF00172810](https://doi.org/10.1007/BF00172810) |
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Casals-Stenzel_1987_PAF_induced_human_platelet_aggregation](drugs/drug_brotizolam/pd_Casals_Stenzel_1987_PAF_induced_human_platelet_aggregation.md) | PAF-induced human platelet aggregation ← brotizolam · inhibition effect | — | Casals-Stenzel J, Triazolodiazepines are potent antagonis…, Naunyn-Schmiedeberg's archi… (1987) | [10.1007/BF00172810](https://doi.org/10.1007/BF00172810) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=brotizolam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: GABRA1 (positive allosteric modulator), GABRA1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 17:23 | 0:04 | 1/0/0 | 0/2/0 | 0/0/0 | 4,014/158 | einfracz / qwen3.8-27b | 3 | 0/0 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 41 matched, 38 returned
- **screened:** 4  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asano_2020 | irrelevant | 0 | 0 | The study is an analytical stability/degradation assay in formalin-fixed porcine liver homogenates, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Asano_2020 | not_relevant | 0 | 0 | The paper reports on the stability of drugs in formalin-fixed porcine tissues and does not investigate the impact of gene variants on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Bechtel_1986 | relevant | 4 | 5 | The paper reports elimination half-lives and a two-compartment model structure, but specific quantitative parameters like Clearance (CL) and Volume of Distribution (V) are not explicitly stated in the provided text. |
| PGx | Bechtel_1986 | not_relevant | 0 | 0 | The paper reports PK parameters in healthy subjects but does not report any effect of gene variants, genotypes, or phenotypes. |
| popPK | Bechtel_1986_2 | irrelevant | 0 | 0 | The study describes in vitro receptor binding and in vivo biochemical changes (homovanillic acid), but does not report pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Bechtel_1986_2 | not_relevant | 0 | 0 | The paper describes general biochemical and receptor binding properties of brotizolam in rats but does not investigate any human gene variants, genotypes, or phenotypes affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Casals-Stenzel_1987 | irrelevant | 0 | 0 | The paper reports in vitro potency and in vivo pharmacodynamic effects of brotizolam on PAF, but contains no pharmacokinetic disposition parameters. |
| PGx | Casals-Stenzel_1987 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic effects of triazolodiazepines on platelet-activating factor, without any mention of genetic variants or pharmacogenomics. |
| popPK | Casals-Stenzel_1987_2 | irrelevant | 0 | 0 | The study focuses on pharmacodynamics (Paf antagonism and CNS effects) and does not report quantitative pharmacokinetic parameters for brotizolam. |
| PGx | Casals-Stenzel_1987_2 | not_relevant | 0 | 0 | The paper investigates pharmacodynamic properties (Paf antagonism and CNS activity) but does not report any pharmacogenomic effects involving gene variants. |
| popPK | Casas_1993 | irrelevant | 0 | 0 | The paper describes a sample preparation (solid-phase extraction) method and reports recovery rates, not pharmacokinetic disposition parameters. |
| PGx | Casas_1993 | not_relevant | 0 | 0 | The paper focuses on analytical methods for drug extraction and does not report any pharmacogenomic data or genotype-specific pharmacokinetic parameters. |
| popPK | Greenblatt_1983 | irrelevant | 1 | 0 | The paper is a qualitative review that categorizes brotizolam by half-life range and metabolism type but does not report specific quantitative pharmacokinetic parameter values (e.g., CL, V, Q, ka). |
| PGx | Greenblatt_1983 | not_relevant | 0 | 0 | The paper describes general pharmacokinetics of benzodiazepines but does not report any pharmacogenomic effects. |
| popPK | Greenblatt_1983_2 | relevant | 9 | 2 | Reports quantitative PK parameters (Cmax, tmax, t1/2) for brotizolam in humans, but lacks clear compartmental model values (CL, Vd) required for full extraction. |
| PGx | Greenblatt_1983_2 | not_relevant | 0 | 0 | The paper reports standard pharmacokinetics in a small volunteer group and contains no information on gene variants or genetic effects. |
| popPK | Ikeda_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of chloride influx in rat brain vesicles, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Ikeda_1989 | not_relevant | 0 | 0 | The paper reports in vitro pharmacodynamic effects of brotizolam on GABA-stimulated chloride influx but does not investigate the impact of any gene variant, genotype, or pharmacogenomic phenotype on these parameters. |
| popPK | Lamparter_1992 | irrelevant | 0 | 0 | The paper describes an automated dissolution testing system and uses brotizolam only as a method validation substrate, without reporting pharmacokinetic parameters. |
| PGx | Lamparter_1992 | not_relevant | 0 | 0 | The paper describes an automated dissolution testing system and uses brotizolam as a method validation example; it does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Langley_1988 | irrelevant | 2 | 0 | The paper is a narrative review of pharmacodynamic and pharmacokinetic properties that does not report original quantitative disposition parameters (CL, V, Q, ka) or compartmental/population PK model parameters for brotizolam. |
| PGx | Langley_1988 | not_relevant | 0 | 0 | The paper is a general review of brotizolam's pharmacology and therapeutic efficacy and does not contain any data regarding gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Leonard_1996 | irrelevant | 0 | 0 | The study reports only pharmacodynamic effects (sedation, concentration tests) and does not provide quantitative pharmacokinetic parameters like clearance or half-life. |
| PGx | Leonard_1996 | not_relevant | 0 | 0 | The paper describes a dose-response pharmacodynamic study of brotizolam in a general healthy population but does not report any effects of gene variants, genotypes, or pharmacogenomic phenotypes on PK or PD parameters. |
| popPK | Leonard_1996_2 | irrelevant | 0 | 0 | The study is a psychometric/pharmacodynamic assessment of hypnotic activity and reports no pharmacokinetic parameters (CL, V, t1/2, etc.) for brotizolam. |
| PGx | Leonard_1996_2 | not_relevant | 0 | 0 | The study assesses the psychometric effects of brotizolam doses in healthy volunteers but does not involve any genetic variants or pharmacogenomic analysis. |
| PGx | Osanai_2004 | not_relevant | 0 | 0 | The study assesses the effect of a drug (itraconazole) on PK, not a genetic variant on PK/PD. |
| popPK | Otani_2003 | irrelevant | 0 | 0 | The text is a narrative review of CYP3A4 metabolism and drug interactions, containing no quantitative pharmacokinetic parameters for brotizolam. |
| PGx | Otani_2003 | not_relevant | 0 | 0 | The paper discusses CYP3A4 drug-drug interactions and inhibitors/inducers but does not report on genetic variants (pharmacogenomics) affecting brotizolam's PK or PD parameters. |
| popPK | Rickels_1986 | irrelevant | 0 | 0 | The paper is a clinical review discussing hypnotic indications and general pharmacokinetic profiles (categorizing brotizolam as intermediate half-life) without reporting original quantitative PK parameters or models for brotizolam. |
| PGx | Rickels_1986 | not_relevant | 0 | 0 | The text is a general review of hypnotics and does not report any pharmacogenomic effects on the PK/PD of brotizolam. |
| PGx | Scavone_1986 | not_relevant | 0 | 10 | The study investigates the pharmacokinetic and pharmacodynamic interaction with ethanol, not a pharmacogenomic effect. |
| popPK | Senda_1997 | irrelevant | 2 | 0 | The study is an in-vitro mechanistic investigation of CYP450 isoforms and reports enzyme kinetics (Vmax, Km), not quantitative population or compartmental pharmacokinetic parameters (CL, V, ka, t1/2). |
| PGx | Senda_1997 | not_relevant | 0 | 0 | The paper describes the identification of CYP3A4 as the enzyme metabolizing brotizolam using recombinant systems and inhibitors, but it does not report the effect of specific gene variants or genotypes on brotizolam pharmacokinetic or pharmacodynamic parameters. |
| popPK | Shibuya_1984 | irrelevant | 0 | 0 | The paper reports in vitro receptor binding affinity (IC50) values, not pharmacokinetic disposition parameters. |
| PGx | Shibuya_1984 | not_relevant | 0 | 0 | The paper investigates structure-affinity relationships in rat models and does not report pharmacogenomic effects in humans. |
| popPK | Tanaka_1983 | irrelevant | 1 | 0 | This is a pharmacodynamic study assessing the photopalpebral reflex and does not report pharmacokinetic parameters such as clearance or volume. |
| PGx | Tanaka_1983 | not_relevant | 0 | 0 | The study investigates the dose-dependent pharmacodynamic effects of brotizolam on the photopalpebral reflex but does not report any pharmacogenomic associations (gene variants/genotypes) influencing PK or PD parameters. |
| popPK | Tokairin_2005 | irrelevant | 4 | 0 | The study is an interaction study that mentions significant increases in PK parameters but does not provide the specific numeric values for clearance, volume, or half-life in the extracted evidence. |
| PGx | Tokairin_2005 | not_relevant | 0 | 0 | The study investigates drug-drug interaction (erythromycin) with no gene variant or genotype analysis. |
| popPK | Tong_1986 | irrelevant | 0 | 0 | The study focuses on in-vitro metabolism and enzyme induction in rats, not pharmacokinetic disposition parameters. |
| PGx | Tong_1986 | not_relevant | 0 | 0 | The study investigates general toxicity and enzyme induction in rats/mice and does not report pharmacogenomic effects of gene variants on PK or PD parameters. |
| popPK | Ujiie_2006 | irrelevant | 3 | 0 | The study is a drug interaction study (rifampicin vs placebo) that reports only percentage changes in pharmacokinetic parameters (Cmax, AUC, t1/2) without providing the absolute numeric values for brotizolam. |
| PGx | Ujiie_2006 | not_relevant | 0 | 0 | The study examines the effect of a drug-drug interaction (rifampicin) on brotizolam, not a pharmacogenomic effect involving gene variants. |
| popPK | Van_2009 | irrelevant | 0 | 0 | The study is a behavioral trial in calves examining anxiolytic effects, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Van_2009 | not_relevant | 0 | 0 | The study investigates dose-response behavioral and physiological effects of brotizolam in calves but contains no data on gene variants or genotypes. |
| popPK | Zailer_2014 | irrelevant | 0 | 0 | The paper focuses on a new drug delivery system (PDDS) and reports pharmacodynamic outcomes (sleeping/fever), not quantitative pharmacokinetic parameters (CL, V, t1/2) for brotizolam. |
| PGx | Zailer_2014 | not_relevant | 0 | 0 | The paper describes a drug delivery system (PDDS) and its effects on the PD of brotizolam, but it does not investigate the impact of gene variants or genotypes on pharmacokinetics or pharmacodynamics. |
| popPK | van_1992 | irrelevant | 0 | 0 | The study investigates the neuropharmacological effects of brotizolam on dopamine turnover in rats, not its pharmacokinetic disposition parameters. |
| PGx | van_1992 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of brotizolam on dopamine turnover in rats but contains no information regarding gene variants, genotypes, or phenotypes influencing its pharmacokinetics or pharmacodynamics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrotizolam%5D&amp;body=Drug%3A%20brotizolam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brotizolam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 17:21 UTC</sub>
