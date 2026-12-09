<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D04A&quot;,&quot;href&quot;:&quot;atc/D04A.md&quot;},{&quot;label&quot;:&quot;diphenhydramine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Diphenhydramine_Wasfi2003_reference&quot;,&quot;label&quot;:&quot;Wasfi_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_diphenhydramine/Diphenhydramine_Wasfi2003_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# diphenhydramine

- **generic name:** diphenhydramine
- **ATC codes:** `D04AA32`, `D04AA33`, `M01AE57`, `R06AA02`
- **DrugBank:** [DB01075](https://go.drugbank.com/drugs/DB01075) · **PubChem:** [CID 3100](https://pubchem.ncbi.nlm.nih.gov/compound/3100)
- **molar mass:** 255.3547 g/mol (C17H21NO) — DrugBank
- **groups:** approved, investigational

## About

Diphenhydramine is a first-generation antihistamine with sedative properties, primarily used to treat allergies, insomnia, and urticaria. It is usually taken orally, but it can also be applied to the skin or administered via intravenous injection. It is a widely available generic medication used commonly for these indications.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q413486](https://www.wikidata.org/wiki/Q413486), [Wikipedia](https://en.wikipedia.org/wiki/Diphenhydramine?oldid=1384710294) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| diphenhydramine | parent | 255.355 | C17H21NO | DrugBank | [3100](https://pubchem.ncbi.nlm.nih.gov/compound/3100) | Wasfi_2003, Yoo_1993 |

## Start here

> **Wasfi_2003_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> camels and horses. [Run it in the simulator](drugs/drug_diphenhydramine/Diphenhydramine_Wasfi2003_reference.md?tab=Simulation) · [record](drugs/drug_diphenhydramine/Diphenhydramine_Wasfi2003_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="horse" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span><br><sub>blocking: cross_check_disputed</sub> | [Wasfi_2003_reference](drugs/drug_diphenhydramine/Diphenhydramine_Wasfi2003_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Wasfi IA et al., Comparative pharmacokinetics of diphenh…, Veterinary research communi… (2003) | [10.1023/a:1025789607863](https://doi.org/10.1023/a:1025789607863) |
| <span class="pk-rf" hidden data-species="sheep" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C6_cl_magnitude failed (ratio None)</sub> | [Yoo_1993_reference](drugs/drug_diphenhydramine/Diphenhydramine_Yoo1993_reference.md) | — | 1-compartment (no model) | 2 | Yoo SD et al., Transplacental and nonplacental clearan…, Journal of pharmaceutical s… (1993) | [10.1002/jps.2600820206](https://doi.org/10.1002/jps.2600820206) |
| <span class="pk-rf" hidden data-species="sheep" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (sheep), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">sheep</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Kumar_1997_reference](drugs/drug_diphenhydramine/Diphenhydramine_Kumar1997_reference.md) | — | parent + metabolite (no model) | 0 | Kumar S et al., Estimation of transplacental and nonpla…, The Journal of pharmacology… (1997) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Mayer_2016_AA](drugs/drug_diphenhydramine/pd_Mayer_2016_AA.md) | anticholinergic activity ← diphenhydramine · direct sigmoid Emax (Hill) effect | — | Mayer T et al., Limitations of the Anticholinergic Acti…, The American journal of ger… (2016) | [10.1016/j.jagp.2016.07.024](https://doi.org/10.1016/j.jagp.2016.07.024) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">in vitro</span> | [Müller_2005_MPP](drugs/drug_diphenhydramine/pd_M_ller_2005_MPP.md) | inhibition of [3H]MPP+ uptake ← diphenhydramine · inhibition effect | — | Müller J et al., Drug specificity and intestinal membran…, Biochemical pharmacology (2005) | [10.1016/j.bcp.2005.09.011](https://doi.org/10.1016/j.bcp.2005.09.011) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rat</span> | [Robertson_1994_AO](drugs/drug_diphenhydramine/pd_Robertson_1994_AO.md) | aldehyde oxidase ← diphenhydramine · inhibition effect | — | Robertson IG et al., Methadone: a potent inhibitor of rat li…, Biochemical pharmacology (1994) | [10.1016/0006-2952(94)90192-9](https://doi.org/10.1016/0006-2952(94)90192-9) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cat</span> | [Wang_1998_QT](drugs/drug_diphenhydramine/pd_Wang_1998_QT.md) | QT prolongation ← diphenhydramine · direct sigmoid Emax (Hill) effect | — | Wang WX et al., "Conventional" antihistamines slow card…, Journal of cardiovascular p… (1998) | [10.1097/00005344-199807000-00019](https://doi.org/10.1097/00005344-199807000-00019) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=diphenhydramine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A5` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| metabolism | brain | `CYP2D6` inhibitor/substrate | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2C19` substrate, `CYP2C9` substrate, `CYP2D6` inhibitor/substrate | DrugBank actor |
| excretion | kidney | `SLC22A2` inhibitor, `SLC22A5` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CHRM2 (target), HNMT (inhibitor), HRH1 (inverse agonist), PTGS1 (substrate).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 21:23 | 0:07 | 2/1/0 | 4/0/0 | 0/0/0 | 3,893/148 | einfracz / qwen3.8-27b | 7 | 2/4 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 298 matched, 133 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akutsu_2007 | irrelevant | 2 | 1 | The study is a mechanistic in-vitro investigation identifying CYP450 enzymes responsible for metabolism, reporting enzyme kinetics (Km, Vmax) rather than systemic pharmacokinetic parameters (CL, V, t1/2). |
| PGx | Akutsu_2007 | not_relevant | 2 | 1 | The study identifies the P450 isozymes responsible for metabolism using recombinant enzymes and inhibitors, but does not report pharmacogenomic effects of specific genotypes on PK/PD parameters in humans. |
| popPK | Altura_1982 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of coronary artery contractility where diphenhydramine is used only as a pharmacological antagonist, not as the subject of PK analysis. |
| PGx | Altura_1982 | not_relevant | 0 | 0 | The study examines the physiological effects of magnesium on coronary artery contraction and uses diphenhydramine only as a control antagonist, reporting no pharmacogenomic or PK/PD parameters for the drug. |
| popPK | Auvity_2017 | irrelevant | 3 | 6 | The study reports a specific brain uptake clearance (Clup) for diphenhydramine but focuses on blood-brain barrier transport mechanisms and PET imaging rather than systematic systemic population pharmacokinetic parameters (e.g., total CL, Vd, half-life). |
| PGx | Auvity_2017 | not_relevant | 0 | 0 | The paper investigates diphenhydramine as a probe for blood-brain barrier transport mechanisms in rodents but does not report pharmacogenomic effects (gene variant/genotype) on PK or PD parameters. |
| popPK | Bafor_2010 | irrelevant | 0 | 0 | Diphenhydramine is used solely as an in vitro antagonist in a pharmacological mechanism study, with no pharmacokinetic parameters reported. |
| PGx | Bafor_2010 | not_relevant | 0 | 0 | The paper studies the mechanism of action of a plant extract using diphenhydramine as an antagonist in vitro, without assessing any genetic variant's effect on diphenhydramine's PK or PD. |
| popPK | Bafor_2010_2 | irrelevant | 0 | 0 | Diphenhydramine is used as an in-vitro antagonist to probe mechanisms of a plant extract, not as the subject of a pharmacokinetic study. |
| PGx | Bafor_2010_2 | not_relevant | 0 | 0 | The study investigates the mechanism of action of a herbal extract on uterine contractions using diphenhydramine as an antagonist, containing no pharmacogenomic analysis or genotype-PK/PD relationship data. |
| popPK | Baig_2020 | irrelevant | 0 | 0 | The study is an in vitro mechanistic/cytotoxicity assay where diphenhydramine serves only as a negative control, reporting no pharmacokinetic parameters. |
| PGx | Baig_2020 | not_relevant | 0 | 0 | The paper evaluates the oncotic effects of diphenhydramine in cell lines but does not report any pharmacokinetic or pharmacodynamic parameters modulated by genetic variants. |
| popPK | Balderas_2008 | irrelevant | 0 | 0 | Diphenhydramine is used only as a comparator CNS depressant in a pharmacodynamic sedation interaction study in mice, with no PK parameters reported. |
| PGx | Balderas_2008 | not_relevant | 0 | 0 | The study investigates drug-plant interactions in mice, not pharmacogenomic effects of human gene variants on diphenhydramine. |
| popPK | Barbanoj_2006 | irrelevant | 0 | 0 | The paper is a general review of pharmaco-EEG methodology and mentions diphenhydramine only as an example of a drug interaction, without reporting specific quantitative PK parameters. |
| PGx | Barbanoj_2006 | not_relevant | 0 | 0 | The text describes drug-drug interactions (lorazepam/diphenhydramine) and pharmacodynamic mechanisms, but does not mention any gene variants, genotypes, or pharmacogenomic effects on PK/PD parameters. |
| popPK | Bockman_2002 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of histamine receptor binding in guinea-pig nasal mucosa, reporting no pharmacokinetic parameters for diphenhydramine. |
| PGx | Bockman_2002 | not_relevant | 0 | 0 | The study investigates histamine receptor pharmacology and nitric oxide mechanisms in guinea-pig nasal mucosa; it does not report any pharmacogenomic effects (gene variants) on the PK or PD of diphenhydramine. |
| popPK | Bond_2007 | irrelevant | 0 | 0 | The paper is a case report regarding atomoxetine toxicity where diphenhydramine was only a failed therapeutic intervention, with no pharmacokinetic parameters for diphenhydramine reported. |
| PGx | Bond_2007 | not_relevant | 1 | 2 | The paper discusses atomoxetine toxicity in patients with potential CYP2D6 polymorphisms but does not report on the pharmacokinetics or pharmacodynamics of diphenhydramine. |
| popPK | Boxberger_2014 | irrelevant | 0 | 0 | The study focuses on transporter kinetics and inhibition of serotonin uptake, not the pharmacokinetic disposition parameters of diphenhydramine. |
| PGx | Boxberger_2014 | not_relevant | 0 | 0 | The paper investigates the inhibition of serotonin transport by diphenhydramine, but does not report any pharmacogenomic effects (gene variants/genotypes) on the PK or PD of diphenhydramine. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The study is a clinical trial analyzing the symptomatic efficacy of diphenhydramine for post-concussion symptoms and contains no pharmacokinetic data. |
| PGx | Cao_2026 | not_relevant | 0 | 0 | The paper reports clinical outcomes of a drug combination in a general population but contains no genetic data or pharmacogenomic analysis. |
| popPK | Cattelotte_2009 | irrelevant | 0 | 0 | The study focuses on the transport of 99mTc-MIBI across the blood-brain barrier, using diphenhydramine only as a non-specific cation probe to test transporter interactions, rather than measuring its own pharmacokinetic parameters. |
| PGx | Cattelotte_2009 | not_relevant | 0 | 0 | The paper studies the transport of 99mTc-MIBI across the BBB, using diphenhydramine only as a control compound to inhibit organic cation transport; it does not report pharmacokinetic or pharmacodynamic parameters for diphenhydramine itself. |
| popPK | Chapy_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study on transporter inhibition where diphenhydramine is mentioned only as a substrate of the antiporter, not as the subject of PK parameter quantification. |
| PGx | Chapy_2015 | not_relevant | 0 | 0 | The paper investigates the pharmacophore-based discovery of inhibitors for a brain drug transporter using clonidine as a probe; it does not report any pharmacogenomic effects (gene variants) on the PK/PD of diphenhydramine. |
| popPK | Chapy_2016 | irrelevant | 0 | 0 | Diphenhydramine is used only as a chemical tool to inhibit a proton antiporter in an in-vitro/in-situ transport study of verapamil, not as the subject of PK analysis. |
| PGx | Chapy_2016 | not_relevant | 0 | 0 | The paper investigates verapamil transport across blood-brain and retinal barriers; diphenhydramine is only mentioned as a chemical blocker to identify an organic cation transporter, not as the subject drug for pharmacogenomic analysis. |
| popPK | Dahl_2019 | irrelevant | 1 | 0 | The study describes a combination drug product (SM-1) and provides no quantitative pharmacokinetic parameter values (e.g., CL, V, t1/2) for diphenhydramine in the provided evidence. |
| PGx | Dahl_2019 | not_relevant | 0 | 0 | The paper describes the PK/PD profile of a drug combination in healthy volunteers but does not report any genetic variants or pharmacogenomic effects. |
| popPK | Ellison_2020 | irrelevant | 3 | 0 | The study develops PBPK models for diphenhydramine but the abstract only states that models agreed with in vivo data without listing any quantitative PK parameters (CL, V, etc.) in the provided evidence. |
| PGx | Ellison_2020 | not_relevant | 0 | 0 | The paper develops PBPK models using PK analogs but does not report pharmacogenomic effects (gene variant/genotype impact) on PK parameters. |
| popPK | Frick_2007 | irrelevant | 1 | 0 | This is a single case report of an overdose describing clinical symptoms and a single concentration measurement, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Frick_2007 | not_relevant | 2 | 2 | The paper discusses a potential PD difference (tolerance) associated with depression history but explicitly uses the CYP2D6 genotype to rule out a PK explanation, thus not reporting a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Fujinuma_1985 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological characterization of histamine receptors in guinea-pig tissue where diphenhydramine is used only as a histamine receptor antagonist (probe), not for the determination of its own pharmacokinetic parameters. |
| PGx | Fujinuma_1985 | not_relevant | 0 | 0 | The paper describes the pharmacological characterization of histamine receptors in guinea-pig oesophagus using diphenhydramine as a tool compound, but does not report any human gene variants or genotypes affecting its PK or PD parameters. |
| popPK | Fukao_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of metoprolol, and diphenhydramine is only used as a co-administered probe to inhibit uptake in an in-vitro cell model. |
| PGx | Fukao_2014 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of metoprolol, not diphenhydramine; diphenhydramine is only mentioned as a probe drug for uptake inhibition. |
| popPK | Gagnon_1978 | irrelevant | 0 | 0 | The paper describes a bioassay for glucagon in rabbit renal arteries where diphenhydramine is used merely as a blocker to characterize the mechanism, with no pharmacokinetic parameters reported. |
| PGx | Gagnon_1978 | not_relevant | 0 | 0 | The paper reports on a bioassay for glucagon and mentions diphenhydramine only as a non-interfering antagonist; it does not report any pharmacogenomic effects. |
| popPK | Gespach_1982 | irrelevant | 0 | 0 | The study focuses on histamine receptor characterization and reports only an in vitro receptor binding constant (Ki) for diphenhydramine as an H1 antagonist comparator, not pharmacokinetic disposition parameters. |
| PGx | Gespach_1982 | not_relevant | 0 | 0 | The paper investigates histamine receptor pharmacology in cell lines and does not report any genetic variants or pharmacogenomic effects on diphenhydramine PK/PD. |
| popPK | Gespach_1983 | irrelevant | 0 | 0 | The study reports the inhibition constant (Ki) of diphenhydramine as an H1 receptor antagonist in a guinea pig in vitro model, not pharmacokinetic disposition parameters like clearance or volume. |
| PGx | Gespach_1983 | not_relevant | 0 | 0 | The paper studies the pharmacological action of diphenhydramine as an H1 antagonist in guinea pig gastric glands and does not report any pharmacogenomic effects on its pharmacokinetics or pharmacodynamics. |
| popPK | Girard_2004 | irrelevant | 0 | 0 | The study investigates the mechanism of action of nefopam in mice, with diphenhydramine only mentioned as a structural reference, and no pharmacokinetic parameters are reported. |
| PGx | Girard_2004 | not_relevant | 0 | 0 | The study investigates the mechanism of action of nefopam using diphenhydramine only as a structural analog for binding assays, and does not report pharmacogenomic effects on diphenhydramine PK or PD. |
| popPK | Glatstein_2022 | irrelevant | 0 | 0 | The paper is a retrospective case series on snake envenomation treatment where diphenhydramine is only mentioned as an incidental treatment for an allergic reaction, with no pharmacokinetic data reported. |
| PGx | Glatstein_2022 | not_relevant | 0 | 0 | The paper reports on the use of antivenom for snake envenomation and mentions diphenhydramine only as a treatment for an allergic reaction, without analyzing any genetic variants or their effects on PK/PD parameters. |
| popPK | Goldberg_1982 | irrelevant | 0 | 0 | The study is primarily on lidocaine; diphenhydramine is only mentioned in the discussion as a comparative example of N-dealkylation, with no quantitative PK parameters reported for it. |
| PGx | Goldberg_1982 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics of lidocaine, with only a brief mention of diphenhydramine as a comparative example in the hypothesis. |
| popPK | Grimsrud_2022 | irrelevant | 0 | 0 | The study analyzes pharmacogenetic variants for diphenhydramine but does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Grimsrud_2022 | not_relevant | 0 | 0 | The study only notes diphenhydramine as a medication relying on CYP pathways; it does not report specific genetic variants or any quantitative PK/PD effect for diphenhydramine. |
| popPK | Hadzijusufovic_2010 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cell growth inhibition, not a pharmacokinetic study, and diphenhydramine is only a comparator. |
| PGx | Hadzijusufovic_2010 | not_relevant | 0 | 0 | The study investigates the direct anti-proliferative effects of diphenhydramine on mast cells, not the influence of genetic variants on its pharmacokinetics or pharmacodynamics. |
| popPK | Halpert_2003 | irrelevant | 0 | 0 | The study evaluates behavioral effects (conditioned place preference) and locomotor activity in rats, not pharmacokinetic parameters. |
| PGx | Halpert_2003 | not_relevant | 0 | 0 | The paper studies the behavioral effects (conditioned place preference) of diphenhydramine and dimenhydrinate in rats and does not investigate any genetic variants or pharmacogenomic influences on PK or PD parameters. |
| popPK | Hamelin_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of CYP2D6 inhibition by diphenhydramine and does not report pharmacokinetic disposition parameters (CL, V, Ka, etc.). |
| PGx | Hamelin_1998 | not_relevant | 0 | 0 | The paper characterizes the in vitro inhibition of CYP2D6 by diphenhydramine (acting as an inhibitor) but does not report how CYP2D6 genetic variants alter the PK or PD of diphenhydramine itself. |
| popPK | Hamelin_2000 | irrelevant | 2 | 0 | The study focuses on diphenhydramine as an inhibitor affecting metoprolol's pharmacokinetics, without reporting quantitative PK parameters (CL, V, etc.) for diphenhydramine itself. |
| popPK | Hashemzadeh-Gargari_1992 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology paper on histamine channels in lobster neurons, using diphenhydramine only as a pharmacological antagonist, and reports no pharmacokinetic parameters for diphenhydramine. |
| PGx | Hashemzadeh-Gargari_1992 | not_relevant | 0 | 0 | The paper describes the mechanism of histamine-induced chloride conductance in lobster motor neurons, not a pharmacogenomic effect on diphenhydramine PK or PD parameters. |
| popPK | He_2002 | irrelevant | 0 | 0 | The study is an in-vitro investigation of enzyme inhibition (CYP2D6/CYP2C9) by diphenhydramine, not a pharmacokinetic study reporting disposition parameters like clearance or volume of distribution. |
| PGx | He_2002 | not_relevant | 0 | 0 | The study assesses the inhibitory effects of H1-antihistamines on CYP enzymes in vitro, not the effect of gene variants/genotypes on the pharmacokinetics or pharmacodynamics of diphenhydramine. |
| popPK | Horie_2014 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of flecainide, using diphenhydramine only as an inhibitor in an in-vitro mechanism study without reporting its PK parameters. |
| PGx | Horie_2014 | not_relevant | 0 | 0 | The paper investigates the pharmacokinetics of flecainide, not diphenhydramine. |
| popPK | Huidobro-Toro_1985 | irrelevant | 0 | 0 | The study focuses on neurotensin pharmacodynamics in rat stomach smooth muscle, where diphenhydramine is used only as a non-specific antagonist probe without any PK parameter reporting. |
| PGx | Huidobro-Toro_1985 | not_relevant | 0 | 0 | The paper studies neurotensin receptors in rat stomach smooth muscle and only mentions diphenhydramine to confirm the receptor is not histamine-mediated; it does not report any pharmacogenomic effect on diphenhydramine's PK or PD. |
| popPK | Ikai_1986 | irrelevant | 0 | 0 | The study uses diphenhydramine as a pharmacological probe to test efficacy on UVB-induced ear swelling in mice, rather than characterizing its pharmacokinetic parameters. |
| PGx | Ikai_1986 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effects of diphenhydramine on UVB-induced ear swelling in mice but does not report any pharmacogenomic effects or genotype-specific differences. |
| popPK | Ishida_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and intestinal absorption of bisoprolol; diphenhydramine is only used as an inhibitor in in-vitro cellular uptake assays, not the subject drug for PK parameter extraction. |
| PGx | Ishida_2013 | not_relevant | 0 | 0 | The study focuses on bisoprolol pharmacokinetics and intestinal absorption; diphenhydramine is only mentioned as a transport inhibitor in an in vitro model, and no gene variants are analyzed. |
| popPK | Ishikawa_1989 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of beta-hydroxy histamine on guinea-pig tissues, and diphenhydramine is used only as a competitive antagonist (comparator) to characterize receptor activity, not as the subject of a pharmacokinetic study. |
| PGx | Ishikawa_1989 | not_relevant | 0 | 0 | The paper describes the pharmacological properties of a histamine analogue and its interaction with diphenhydramine as a reference, but does not report a pharmacogenomic effect (gene variant impact) on diphenhydramine's PK or PD. |
| popPK | Jafri_1997 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of histamine receptor mechanisms in ferret neurons, where diphenhydramine is used only as a pharmacological antagonist, not for pharmacokinetic characterization. |
| PGx | Jafri_1997 | not_relevant | 0 | 0 | The paper investigates the electrophysiological effects of histamine on ferret vagal afferents and uses diphenhydramine only as a general H1 antagonist in functional assays, containing no pharmacogenomic data on diphenhydramine's PK/PD. |
| popPK | Jorizzo_1983 | irrelevant | 0 | 0 | The study focuses on cutaneous inflammation and vascular responses in humans, using diphenhydramine only as a pharmacological inhibitor to assess mechanism, without reporting any quantitative pharmacokinetic parameters. |
| PGx | Jorizzo_1983 | not_relevant | 0 | 0 | The paper describes the pharmacodynamics of diphenhydramine as an antagonist in a general study of substance P mechanisms and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Kalow_1986 | relevant | 4 | 0 | The paper is a review/case report that references "older data" on diphenhydramine pharmacokinetics but provides no original quantitative parameters or model values in the evidence. |
| PGx | Kalow_1986 | not_relevant | 1 | 0 | The paper mentions diphenhydramine only in passing within a summary of ethnic variations, without describing specific genotype effects or providing data for the drug. |
| popPK | Kester_2003 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study characterizing receptor interactions in isolated prostate tissue, not a pharmacokinetic study of diphenhydramine. |
| PGx | Kester_2003 | not_relevant | 0 | 0 | The paper studies pharmacological responses in isolated human prostate tissue and does not investigate any gene variants or pharmacogenomic effects on diphenhydramine pharmacokinetics or pharmacodynamics. |
| popPK | Kim_2017 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of proton channel inhibition, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Kim_2017 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic mechanism of diphenhydramine on proton channels in cell lines but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Ko_1997 | irrelevant | 0 | 0 | Diphenhydramine is used only as a diagnostic probe (H1 antagonist) to rule out histamine involvement in a rat spleen contraction study, with no PK parameters measured or reported. |
| PGx | Ko_1997 | not_relevant | 0 | 0 | The paper studies vascular physiology in rat spleen and mentions diphenhydramine only as a negative control for receptor blockade, containing no pharmacogenomic data or PK/PD analysis of the drug. |
| popPK | Kortunay_2002 | irrelevant | 0 | 0 | The study assesses the effect of diphenhydramine on CYP2D6 activity using debrisoquine as a probe substrate, rather than measuring the pharmacokinetic parameters of diphenhydramine itself. |
| PGx | Kortunay_2002 | not_relevant | 0 | 0 | The study assesses the effect of diphenhydramine on CYP2D6 activity (drug-drug interaction) and does not report how genetic variants affect diphenhydramine's PK or PD parameters. |
| popPK | Kranke_2002 | irrelevant | 0 | 0 | This is a meta-analysis of clinical efficacy for preventing postoperative nausea and vomiting, reporting relative benefits and NNT, with no pharmacokinetic parameters for diphenhydramine. |
| PGx | Kranke_2002 | not_relevant | 0 | 0 | The paper is a meta-analysis of dimenhydrinate's efficacy for postoperative nausea and vomiting and does not report any pharmacogenomic data or gene variant effects on PK/PD parameters. |
| PGx | Kumar_1997 | not_relevant | 0 | 0 | The paper investigates transplacental pharmacokinetics and fetal hepatic clearance in sheep models, providing no data on human genetic variants or pharmacogenomics. |
| popPK | Laurent_1985 | irrelevant | 0 | 0 | The paper studies the inotropic effects of enkephalins on chicken heart cells, and diphenhydramine is only used as a non-selective antagonist to rule out histaminic pathways, with no PK parameters reported. |
| PGx | Laurent_1985 | not_relevant | 0 | 0 | The paper studies the inotropic effects of enkephalins on heart cells and only uses diphenhydramine as a negative control antagonist; it does not report pharmacokinetic or pharmacodynamic parameters of diphenhydramine affected by genetic variants. |
| popPK | Lessard_2001 | irrelevant | 4 | 0 | The study focuses on the pharmacokinetics of venlafaxine and a drug interaction with diphenhydramine; diphenhydramine is a perpetrator, and no quantitative PK parameters for diphenhydramine itself are reported in the evidence. |
| popPK | Leung_2001 | irrelevant | 0 | 0 | Diphenhydramine is used only as an inert placebo vehicle in a pain study of alfentanil and ketamine; no pharmacokinetic parameters are reported for it. |
| PGx | Leung_2001 | not_relevant | 0 | 0 | The study focuses on the pharmacodynamics of alfentanil and ketamine for neuropathic pain, using diphenhydramine only as a placebo control without analyzing any pharmacogenomic effects on it. |
| popPK | Li_2004 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of peroxynitrite in canine cerebral arteries where diphenhydramine is used only as a non-contributory antagonist, with no PK parameters reported. |
| PGx | Li_2004 | not_relevant | 0 | 0 | The study focuses on the pharmacodynamic effects of peroxynitrite on isolated canine cerebral arteries and does not involve diphenhydramine as the primary drug or any pharmacogenomic assessment. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes an in vitro mutagenicity assay for nitrosamine impurities, including N-nitroso-desmethyl-diphenhydramine, and contains no pharmacokinetic data. |
| PGx | Li_2024 | not_relevant | 0 | 0 | The paper evaluates the mutagenicity of N-nitroso-desmethyl-diphenhydramine and does not report pharmacokinetic or pharmacodynamic effects of the drug itself. |
| popPK | Lomba_2020 | irrelevant | 0 | 0 | This is an ecotoxicology study measuring toxicity in aquatic organisms, not a pharmacokinetic study of diphenhydramine. |
| PGx | Lomba_2020 | not_relevant | 0 | 0 | The paper is an ecotoxicological study focusing on the effects of diphenhydramine on aquatic organisms (algae, bacteria, crustaceans) and does not investigate the influence of genetic variants on its pharmacokinetics or pharmacodynamics in humans. |
| popPK | Ma_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of endoxifen/norendoxifen metabolism where diphenhydramine is used only as an internal standard. |
| PGx | Ma_2018 | not_relevant | 0 | 0 | The paper focuses on the metabolism of norendoxifen (a tamoxifen metabolite), not diphenhydramine, which is only used as an internal standard. |
| popPK | Maideen_2021 | irrelevant | 0 | 0 | The paper is a review of drug interactions involving beta-blockers, and diphenhydramine is mentioned only as an interacting agent for metoprolol, not as the subject drug for PK parameter extraction. |
| PGx | Maideen_2021 | not_relevant | 2 | 1 | The paper is a general review on adrenergic β-blocker drug interactions; it briefly mentions diphenhydramine's effect on Metoprolol plasma levels but does not report a pharmacogenomic effect (gene variant/genotype) on a PK/PD parameter of diphenhydramine itself. |
| popPK | Marmy_1992 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of signal transduction in airway smooth muscle where diphenhydramine is used only as an antagonist to verify histamine receptor specificity, not as a subject drug for pharmacokinetic modeling. |
| PGx | Marmy_1992 | not_relevant | 0 | 0 | The paper studies histamine and carbachol signaling in airway cells and only mentions diphenhydramine as a blocking agent to confirm specificity; it does not report pharmacogenomic effects on diphenhydramine PK/PD. |
| popPK | Mayer_2016 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic assay (anticholinergic activity/receptor binding) and does not report pharmacokinetic disposition parameters for diphenhydramine. |
| PGx | Mayer_2016 | not_relevant | 0 | 0 | The paper discusses the limitations of anticholinergic activity assays for drug interaction and burden estimation, without investigating any gene variant or genotype's effect on diphenhydramine pharmacokinetics or pharmacodynamics. |
| popPK | Morcillo_1981 | irrelevant | 0 | 0 | This is a pharmacodynamic study characterizing histamine receptors in canine renal arteries, where diphenhydramine is used only as a receptor antagonist, not for PK analysis. |
| PGx | Morcillo_1981 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of diphenhydramine on histamine receptors in dogs but does not report any genetic variants or pharmacogenomic effects. |
| PGx | Mori_2024 | not_relevant | 0 | 0 | Diphenhydramine is used in a cell-toxicity assay, but the paper does not report a gene-variant or genotype effect on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Morissette_2004 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of cell vacuolization and does not report pharmacokinetic parameters for diphenhydramine, which is only used as a test compound. |
| PGx | Morissette_2004 | not_relevant | 0 | 0 | The paper investigates the mechanism of drug-induced cell vacuolization (toxicity/cellular effect) and does not report pharmacokinetic or pharmacodynamic parameters modulated by genetic variants. |
| popPK | Murakawa_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of canine coronary artery contraction where diphenhydramine is used solely as a receptor antagonist (probe) and no pharmacokinetic parameters for diphenhydramine are reported. |
| PGx | Murakawa_1988 | not_relevant | 0 | 0 | The study investigates the effects of electrolyte concentrations (K+, Mg2+) on coronary artery contraction and explicitly states that diphenhydramine (used as an antagonist) did not modify these responses; it does not report any pharmacogenomic effects on the drug's PK or PD. |
| popPK | Murakawa_1990 | irrelevant | 0 | 0 | Diphenhydramine is used only as a pharmacological antagonist in an in vitro study of canine cerebral vascular muscle tone, with no pharmacokinetic parameters reported. |
| PGx | Murakawa_1990 | not_relevant | 0 | 0 | The paper investigates the effects of extracellular potassium and magnesium on canine cerebral vascular smooth muscle, using diphenhydramine only as a standard receptor antagonist in a pharmacological protocol; it does not report any pharmacogenomic effects on diphenhydramine's PK or PD parameters. |
| popPK | Müller_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of transporter localization and uses diphenhydramine only as an inhibitor probe, reporting no disposition parameters. |
| PGx | Müller_2005 | not_relevant | 0 | 0 | This study investigates the localization and function of OCT transporters in intestinal absorption, not a specific gene variant's effect on diphenhydramine pharmacokinetics. |
| popPK | Nakahata_1987 | irrelevant | 0 | 0 | The study focuses on the mechanism of bradykinin-induced contraction in rabbit urinary detrusor muscle where diphenhydramine is used only as a pharmacological antagonist to rule out histamine involvement, not for PK analysis. |
| PGx | Nakahata_1987 | not_relevant | 0 | 0 | The study investigates the mechanism of bradykinin-induced contraction in rabbit detrusor muscle using diphenhydramine only as a non-reactive control antagonist, and does not report any pharmacogenomic effects on diphenhydramine's pharmacokinetics or pharmacodynamics. |
| popPK | Neul_2021 | irrelevant | 0 | 0 | This is an in-vitro transporter study where diphenhydramine is a co-substrate with no PK parameters reported. |
| PGx | Neul_2021 | not_relevant | 0 | 0 | The study explicitly states that OCT- and MATE-dependent transport of diphenhydramine was not detected, meaning no pharmacogenomic effect on its PK/PD was reported. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | This is a review and reports no quantitative diphenhydramine pharmacokinetic parameters. |
| popPK | Oike_1992 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology experiment on rabbit smooth muscle cells using diphenhydramine only as a non-selective H1/H2 antagonist comparator, not as the subject drug for pharmacokinetic modeling. |
| PGx | Oike_1992 | not_relevant | 0 | 0 | The paper describes the pharmacological action of histamine on calcium currents and identifies diphenhydramine as an H1 antagonist control; it does not report any effect of genetic variants on the PK or PD parameters of diphenhydramine. |
| popPK | Onaran_1990 | irrelevant | 0 | 0 | The study investigates in-vitro receptor kinetics in isolated rabbit arteries, not in-vivo pharmacokinetic disposition parameters (CL, V, t1/2). |
| PGx | Onaran_1990 | not_relevant | 0 | 0 | The paper examines receptor kinetics in isolated rabbit arteries and does not report pharmacogenomic effects on diphenhydramine PK/PD parameters. |
| popPK | Pereira_2014 | irrelevant | 0 | 0 | Diphenhydramine is used as a tool compound to block histamine receptors in an in-vitro pharmacodynamic study, with no pharmacokinetic parameters reported. |
| PGx | Pereira_2014 | not_relevant | 0 | 0 | The paper reports cardiovascular pharmacodynamics of LASSBio-1289 in rats and uses diphenhydramine as a pharmacological antagonist, not for analyzing genetic variations affecting diphenhydramine's PK/PD. |
| popPK | Peters_2008 | irrelevant | 0 | 0 | The paper is an in-vitro embryotoxicity assay and does not report any pharmacokinetic parameters for diphenhydramine. |
| PGx | Peters_2008 | not_relevant | 0 | 0 | The paper reports on the embryotoxic potency of diphenhydramine in a stem cell assay, not a pharmacogenomic effect on PK or PD parameters. |
| popPK | Prost_2003 | irrelevant | 0 | 0 | The paper focuses on the stereoselective metabolism of methaqualone, with diphenhydramine only mentioned as a co-administered agent or in vitro incubation component, and no diphenhydramine PK parameters are reported. |
| PGx | Prost_2003 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenomics of methaqualone metabolism, not diphenhydramine. |
| popPK | Rhoades_1975 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of histamine-induced pruritus, not a pharmacokinetic study, and reports no disposition parameters for diphenhydramine. |
| PGx | Rhoades_1975 | not_relevant | 0 | 0 | The study evaluates drug efficacy in a general population without analyzing any gene variants or genotypes. |
| popPK | Robertson_1994 | irrelevant | 0 | 0 | The study measures in vitro enzyme inhibition (IC50) values for aldehyde oxidase, not pharmacokinetic disposition parameters (CL, V, t1/2) for diphenhydramine. |
| PGx | Robertson_1994 | not_relevant | 0 | 0 | The paper reports in vitro enzyme inhibition (aldehyde oxidase) by methadone and diphenhydramine, but does not report a pharmacogenomic effect on PK or PD parameters. |
| popPK | Rosell_1995 | irrelevant | 0 | 0 | The paper is a clinical trial of paclitaxel where diphenhydramine is used only as a premedication, with no pharmacokinetic data reported for it. |
| PGx | Rosell_1995 | not_relevant | 0 | 0 | The paper investigates paclitaxel pharmacodynamics in NSCLC and mentions diphenhydramine only as premedication without analyzing its pharmacogenomics. |
| popPK | Seifert_1992 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological analysis of histamine receptor-mediated calcium signaling in HL-60 cells, where diphenhydramine is used as a receptor antagonist, not a pharmacokinetic study. |
| PGx | Seifert_1992 | not_relevant | 0 | 0 | The paper studies histamine receptor pharmacology in HL-60 cells and does not report any pharmacogenomic effects on diphenhydramine. |
| popPK | Sekine_1996 | irrelevant | 0 | 0 | The study reports pharmacokinetics for paclitaxel, and diphenhydramine is only used as a premedication agent. |
| PGx | Sekine_1996 | not_relevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of paclitaxel; diphenhydramine is only listed as a premedication agent without any analysis of gene variants affecting its PK or PD parameters. |
| popPK | Serio_2004 | irrelevant | 0 | 0 | This is a case report of drug-induced delirium focusing on pharmacodynamic interactions, not a pharmacokinetic study with quantitative parameters. |
| PGx | Serio_2004 | not_relevant | 0 | 0 | The paper reports a case of delirium caused by a drug-drug interaction with linezolid, but does not mention any gene variants or pharmacogenomic factors affecting diphenhydramine's PK or PD. |
| popPK | Sharma_2003 | irrelevant | 1 | 0 | This is a critical review summarizing general metabolic pathways and CYP inhibition mechanisms without reporting original quantitative PK parameter values for diphenhydramine. |
| PGx | Sharma_2003 | not_relevant | 3 | 2 | The paper is a broad review discussing general metabolic pathways and mentions that CYP2D6 contributes to diphenhydramine metabolism, but it does not report a specific quantitative pharmacogenomic effect size or distinct PK/PD parameter change linked to a specific genotype variant for the target drug. |
| popPK | Sharma_2005 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of metoprolol where diphenhydramine serves as a co-administered interaction probe, not as the subject drug. |
| PGx | Sharma_2005 | not_relevant | 0 | 0 | The paper investigates the interaction between diphenhydramine and metoprolol, reporting changes in metoprolol's PK/PD due to diphenhydramine co-administration, but does not report how a genetic variant affects the pharmacokinetic or pharmacodynamic parameters of diphenhydramine itself. |
| popPK | Sharma_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of metoprolol (the subject drug) and its interaction with diphenhydramine (used as a CYP2D6 inhibitor/comparator), not the pharmacokinetic parameters of diphenhydramine itself. |
| popPK | Spilker_1975 | irrelevant | 0 | 0 | The study is a pharmacological investigation of bronchoconstrictor activity and smooth muscle relaxation (ED50 values) in dogs and guinea pigs, not a pharmacokinetic study of diphenhydramine. |
| PGx | Spilker_1975 | not_relevant | 0 | 0 | The paper studies the pharmacological effects of diphenhydramine as a bronchoconstrictor antagonist in animal models but does not investigate the impact of gene variants or genotypes on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Szabo_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pyrilamine (a histamine H1 antagonist), using diphenhydramine only as a competitive blocker, not as the subject drug. |
| PGx | Szabo_1993 | not_relevant | 0 | 0 | The paper describes PET kinetic modeling of [11C]pyrilamine binding to H1 receptors and does not investigate any genetic variants or pharmacogenomic effects on diphenhydramine's PK or PD parameters. |
| popPK | Teutsch_1975 | irrelevant | 0 | 0 | The paper is a clinical efficacy study comparing hypnotic effects using subjective response methods, with no pharmacokinetic parameters (CL, V, t1/2, etc.) reported for diphenhydramine. |
| PGx | Teutsch_1975 | not_relevant | 0 | 0 | The paper compares hypnotic efficacy of different drugs in general populations and does not mention gene variants or pharmacogenomics. |
| popPK | Ueyama_1997 | irrelevant | 0 | 0 | The provided text is metadata from a software tool (GROBID) and contains no scientific content or pharmacokinetic data for diphenhydramine. |
| PGx | Ueyama_1997 | not_relevant | 0 | 0 | The provided text is only metadata and boilerplate text from a software (GROBID) and contains no scientific content regarding diphenhydramine or pharmacogenomics. |
| popPK | Vugmeyster_2019 | irrelevant | 0 | 0 | Diphenhydramine is only a premedication covariate in avelumab QT analyses, with no diphenhydramine disposition parameters reported. |
| popPK | Wang_1998 | irrelevant | 0 | 0 | The study is a mechanistic investigation of cardiac electrophysiology (QT prolongation) in an in vitro/isolated organ model, not a pharmacokinetic study, and reports potency values (EC50) rather than disposition parameters. |
| PGx | Wang_1998 | not_relevant | 0 | 0 | The study reports direct pharmacodynamic effects of antihistamines on isolated hearts but does not investigate any genetic variants or pharmacogenomic differences. |
| PGx | Wasfi_2003 | not_relevant | 0 | 0 | The study compares pharmacokinetics between two animal species (camels and horses) and does not investigate the impact of specific human gene variants or genotypes on drug parameters. |
| popPK | Whitt_2024 | irrelevant | 0 | 0 | The paper is a forensic case report of a fatal overdose involving a drug-drug interaction, providing only qualitative toxicology concentrations rather than quantitative pharmacokinetic parameters (CL, V, ka, etc.) for diphenhydramine. |
| PGx | Whitt_2024 | not_relevant | 2 | 2 | The paper describes a fatal drug-drug interaction (diphenhydramine inhibiting CYP2D6 affecting hydrocodone) and does not report how a gene variant of diphenhydramine affects its own PK/PD parameters. |
| popPK | Worth_2016 | irrelevant | 0 | 0 | The paper is a retrospective clinical toxicology case series describing clinical signs and doses in dogs, with no quantitative pharmacokinetic parameters (CL, V, ka, t1/2) or models reported. |
| PGx | Worth_2016 | not_relevant | 0 | 0 | The paper analyzes diphenhydramine toxicosis in dogs based on dose and signalment, with no mention of gene variants, genotypes, or phenotypes influencing PK/PD. |
| popPK | Wyatt_2025 | irrelevant | 2 | 8 | The study reports standard non-compartmental PK parameters (CL/F, Vz/F, t1/2) for diphenhydramine in a bioequivalence trial, but does not report the specific compartmental population-PK parameters (CL, V, Q, ka) requested. |
| PGx | Wyatt_2025 | not_relevant | 0 | 0 | The study is a bioequivalence trial in healthy subjects with no genetic stratification or pharmacogenomic analysis. |
| popPK | Yamamoto_1991 | irrelevant | 0 | 0 | Diphenhydramine is only an in-vitro antagonist; no diphenhydramine pharmacokinetic parameters are reported. |
| popPK | Yeap_2014 | irrelevant | 0 | 0 | Diphenhydramine is only an analytical internal standard, with no disposition parameters reported. |
| PGx | Yoo_1993 | not_relevant | 0 | 0 | The study examines diphenhydramine pharmacokinetics in pregnant sheep but contains no data on genetic variants or pharmacogenomic effects. |
| popPK | Zhao_1999 | irrelevant | 0 | 0 | The study is an in vitro investigation of rokitamycin metabolism, where diphenhydramine is only used as a test compound to assess potential inhibition of enzymes, not as the subject of PK parameter estimation. |
| PGx | Zhao_1999 | not_relevant | 0 | 0 | The paper studies rokitamycin metabolism and mentions diphenhydramine only as a weak inhibitor in vitro, not discussing any pharmacogenomic variant's effect on diphenhydramine's PK/PD parameters. |
| popPK | de_2008 | irrelevant | 0 | 0 | The paper consists of three case reports describing clinical symptoms (paradoxical excitation) without providing any quantitative pharmacokinetic parameter values. |
| PGx | de_2008 | not_relevant | 5 | 2 | The paper reports qualitative clinical cases of paradoxical excitation in CYP2D6 ultrarapid metabolizers without measuring specific pharmacokinetic or pharmacodynamic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdiphenhydramine%5D&amp;body=Drug%3A%20diphenhydramine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_diphenhydramine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 21:22 UTC</sub>
