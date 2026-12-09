<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05C&quot;,&quot;href&quot;:&quot;atc/N05C.md&quot;},{&quot;label&quot;:&quot;flurazepam&quot;}]"></div>

# flurazepam

- **generic name:** flurazepam
- **ATC codes:** `N05CD01`
- **DrugBank:** [DB00690](https://go.drugbank.com/drugs/DB00690) · **PubChem:** [CID 3393](https://pubchem.ncbi.nlm.nih.gov/compound/3393)
- **molar mass:** 387.878 g/mol (C21H23ClFN3O) — DrugBank
- **groups:** approved, illicit

## About

Flurazepam is a benzodiazepine derivative used to treat insomnia. It is given orally in forms such as capsules or tablets. It is an approved medication and one of the first benzodiazepine hypnotics to be marketed.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418998](https://www.wikidata.org/wiki/Q418998), [Wikipedia](https://en.wikipedia.org/wiki/Flurazepam?oldid=1384271441) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Chan_1985_gGABA](drugs/drug_flurazepam/pd_Chan_1985_gGABA.md) | GABA-induced conductance increase (potentiation of gGABA) ← flurazepam · direct Emax (saturable) effect | — | Chan CY et al., Modulation of neurotransmitter action:…, The Journal of neuroscience… (1985) | [10.1523/JNEUROSCI.05-09-02365.1985](https://doi.org/10.1523/JNEUROSCI.05-09-02365.1985) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">in vitro</span> | [Earl_2011_IC50](drugs/drug_flurazepam/pd_Earl_2011_IC50.md) | whole-cell Ba(2+) currents ← flurazepam · inhibition effect | — | Earl DE et al., Inhibition of recombinant L-type voltag…, The Journal of pharmacology… (2011) | [10.1124/jpet.110.178244](https://doi.org/10.1124/jpet.110.178244) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ranna_2006_GABA_induced_current_potentiation_by_flurazepam_3_1_2_receptors](drugs/drug_flurazepam/pd_Ranna_2006_GABA_induced_current_potentiation_by_flurazepam_3.md) | GABA-induced current potentiation by flurazepam (α3β1γ2 receptors) ← flurazepam · direct sigmoid Emax (Hill) effect | — | Ranna M et al., Impact of epsilon and theta subunits on…, BMC pharmacology (2006) | [10.1186/1471-2210-6-1](https://doi.org/10.1186/1471-2210-6-1) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=flurazepam).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor | DrugBank actor |
| metabolism | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2A6` substrate, `CYP2E1` inhibitor, `CYP3A4` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |
| excretion | kidney | `ABCB1` inhibitor, `SLC22A2` inhibitor | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: GABRA1 (positive allosteric modulator), GABRA1 (target), TSPO (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 22:11 | 0:06 | 0/0/0 | 3/0/0 | 0/0/0 | 4,202/180 | einfracz / qwen3.8-27b | 6 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 105 matched, 70 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akutagawa_1983 | irrelevant | 0 | 0 | The study investigates the in vitro pharmacodynamic effects of flurazepam on guinea-pig cardiac tissue, reporting no pharmacokinetic parameters. |
| PGx | Akutagawa_1983 | not_relevant | 0 | 0 | The study investigates the direct physiological mechanism of flurazepam in isolated guinea-pig atria and does not report any pharmacogenomic interactions or genotype-dependent changes in PK/PD. |
| popPK | Amato_1999 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on GABAA receptors and redox modulation, with flurazepam used only as a positive control, and no pharmacokinetic parameters are reported. |
| PGx | Amato_1999 | not_relevant | 0 | 0 | The paper investigates the modulation of GABAA receptors by redox agents in vitro and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of flurazepam. |
| popPK | Anderson_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of GABA-A receptors in human neuroblastoma cells, not a pharmacokinetic study reporting disposition parameters for flurazepam. |
| PGx | Anderson_1993 | not_relevant | 0 | 0 | The paper examines a cell line model lacking the benzodiazepine binding site, not a pharmacogenomic (genetic) effect in humans. |
| popPK | Benedetti_2001 | irrelevant | 0 | 0 | The paper is a review of amine oxidases and mentions flurazepam only as an example of a drug potentially interacting via MAO metabolism, without reporting any quantitative pharmacokinetic parameters for flurazepam. |
| PGx | Benedetti_2001 | not_relevant | 0 | 0 | The paper is a general review on amine oxidases and mentions flurazepam only as an example of a drug that may interact with MAO substrates, without reporting any specific pharmacogenomic data or quantitative PK/PD parameters. |
| popPK | Biscoe_1985 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of GABA and benzodiazepine interactions in mouse hippocampal slices and contains no pharmacokinetic parameters. |
| PGx | Biscoe_1985 | not_relevant | 0 | 0 | The study reports pharmacological effects of flurazepam in mouse hippocampal slices but contains no pharmacogenomic data or gene variants. |
| popPK | Bowery_1978 | irrelevant | 0 | 0 | This is an in vitro/mechanistic study on the interaction of drugs with GABA receptors, not a pharmacokinetic study, and flurazepam is only mentioned as a comparator with no PK parameters. |
| PGx | Bowery_1978 | not_relevant | 0 | 0 | The study investigates the pharmacodynamic interactions of flurazepam with GABA antagonists in vitro/in vivo, but does not report any genetic or pharmacogenomic effects on its PK or PD parameters. |
| popPK | Boyle_2009 | irrelevant | 1 | 0 | The study is a pharmacodynamic assessment of next-day residual effects and does not report quantitative pharmacokinetic parameters for flurazepam. |
| PGx | Boyle_2009 | not_relevant | 0 | 0 | The study compares pharmacodynamic effects of gaboxadol and flurazepam in healthy elderly subjects but does not report any pharmacogenomic effects based on genetic variants. |
| popPK | Brodzki_2016 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of GABA-A receptor subunits, where flurazepam is used as a tool compound, and it does not report pharmacokinetic parameters for flurazepam. |
| PGx | Brodzki_2016 | not_relevant | 0 | 0 | The study compares recombinant receptor subunit compositions to elucidate structure-function relationships; it does not report a genetic variant in a human population affecting flurazepam PK or PD. |
| popPK | Bush_2009 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of chloride channels in Xenopus oocytes where flurazepam is used as a test ligand to assess channel modulation, not a pharmacokinetic study of flurazepam disposition. |
| PGx | Bush_2009 | not_relevant | 0 | 0 | The paper tests flurazepam's activity on C. elegans chloride channels in Xenopus oocytes and reports no effect, containing no human genetic variants or pharmacokinetic data. |
| popPK | Cha_2024 | irrelevant | 0 | 0 | This is a population PK study of zolpidem; flurazepam is only mentioned as a comparator benzodiazepine with no flurazepam parameters reported. |
| popPK | Chan_1985 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology/pharmacodynamics study of benzodiazepine modulation of GABA responses in chick spinal cord neuron cultures; no PK disposition parameters (CL, V, half-life) for flurazepam are reported. |
| popPK | Crawley_1981 | irrelevant | 0 | 0 | The paper is a behavioral pharmacology study in mice focusing on dose-response predictiveness and does not report pharmacokinetic disposition parameters (e.g., clearance, volume) for flurazepam. |
| PGx | Crawley_1981 | not_relevant | 0 | 0 | The paper investigates the behavioral pharmacodynamics of benzodiazepines in an animal model and does not report any genetic variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Earl_2011 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology assessment of calcium channel inhibition, not a pharmacokinetic study. |
| PGx | Earl_2011 | not_relevant | 0 | 0 | The paper investigates the direct pharmacological effect of flurazepam on recombinant calcium channels in cells, not how genetic variants affect its pharmacokinetics or pharmacodynamics. |
| popPK | Friedman_1996 | irrelevant | 0 | 0 | This is an in-vitro study on GABA receptor binding and uncoupling mechanisms, not a pharmacokinetic study, and it does not report any quantitative disposition parameters (CL, V, t1/2) for flurazepam. |
| PGx | Friedman_1996 | not_relevant | 0 | 0 | The study investigates receptor tolerance/uncoupling in cell cultures and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Grassl_1994 | irrelevant | 0 | 0 | The paper investigates choline transport mechanisms in placental membranes using flurazepam only as a comparator inhibitor, not as the subject of a pharmacokinetic study. |
| PGx | Grassl_1994 | not_relevant | 0 | 0 | The paper focuses on placental choline transport mechanisms, and while it mentions flurazepam as an inhibitor of that transport, it does not report any pharmacogenomic effects on flurazepam's pharmacokinetics or pharmacodynamics. |
| popPK | Hilbert_1991 | irrelevant | 1 | 0 | The text is an abstract comparing quazepam and flurazepam qualitatively but contains no quantitative pharmacokinetic parameter values for flurazepam. |
| PGx | Hilbert_1991 | not_relevant | 0 | 0 | The paper compares the PK/PD profiles of two different drugs (quazepam and flurazepam) without investigating genetic variants or pharmacogenomic effects on flurazepam. |
| popPK | Hirshkowitz_1982 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of flurazepam on sleep spindle activity (neurophysiology), not its pharmacokinetic disposition parameters. |
| PGx | Hirshkowitz_1982 | not_relevant | 0 | 0 | The paper summarizes pharmacological effects of flurazepam on sleep spindles, but does not report on the impact of gene variants/genotypes on these parameters. |
| popPK | Hu_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor uncoupling in cultured neurons, not a pharmacokinetic study reporting disposition parameters like clearance or volume for flurazepam. |
| PGx | Hu_1994 | not_relevant | 0 | 0 | The paper investigates the mechanism of tolerance via receptor uncoupling in a cell culture model and does not report pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Hu_1994_2 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of receptor efficacy and is not a pharmacokinetic study reporting disposition parameters. |
| PGx | Hu_1994_2 | not_relevant | 0 | 0 | The study investigates pharmacodynamic tolerance (decreased receptor efficacy) induced by chronic drug exposure in cultured neurons, not a pharmacogenomic effect caused by genetic variants. |
| popPK | Ishii_1983 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vascular smooth muscle relaxation, reporting no pharmacokinetic parameters such as clearance or volume of distribution. |
| PGx | Ishii_1983 | not_relevant | 0 | 0 | The paper describes in vitro pharmacological effects on vascular smooth muscle but does not report pharmacogenomic data or gene-variant dependent PK/PD differences. |
| popPK | Jatczak-Śliwa_2020 | irrelevant | 0 | 0 | This is an electrophysiology study of GABAA receptor gating; flurazepam is only a modulator/probe, with no PK disposition parameters reported. |
| popPK | Langley_1988 | irrelevant | 0 | 0 | The paper is a review of brotizolam, and flurazepam is only mentioned as a comparator agent without providing any specific pharmacokinetic parameter values for flurazepam. |
| PGx | Langley_1988 | not_relevant | 0 | 0 | The paper reviews brotizolam, not flurazepam, and contains no information on pharmacogenomic effects. |
| popPK | Maksay_1984 | irrelevant | 0 | 0 | The study is a mechanistic receptor binding assay where flurazepam is used as a modulatory ligand, not a pharmacokinetic study reporting disposition parameters. |
| PGx | Maksay_1984 | not_relevant | 0 | 0 | The paper discusses flurazepam's pharmacodynamic effect on GABA receptor binding in a cell/animal model, but does not report any genetic variation (gene variant/genotype) influencing its PK or PD parameters. |
| popPK | Menon_1981 | irrelevant | 0 | 0 | The paper reports pharmacodynamic potency values (ED50) rather than pharmacokinetic disposition parameters like clearance or volume. |
| PGx | Menon_1981 | not_relevant | 0 | 0 | The paper reports a standard pharmacodynamic potency comparison (ED50) in a mouse model but does not investigate any genetic variants or pharmacogenomic effects. |
| popPK | Morlock_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of GABA(A) receptor binding and efficacy in Xenopus oocytes, reporting no pharmacokinetic parameters (CL, V, t1/2) for flurazepam. |
| PGx | Morlock_2011 | not_relevant | 1 | 2 | The paper studies structural mechanisms of benzodiazepine binding and efficacy in a model system using mutated receptors, not human pharmacogenomic variants affecting the PK/PD of flurazepam in patients. |
| popPK | Nair_1990 | irrelevant | 0 | 0 | Flurazepam is used only as a comparator drug in a clinical trial for zopiclone, with no pharmacokinetic parameters reported. |
| PGx | Nair_1990 | not_relevant | 0 | 0 | The study investigates the dose-response relationship of zopiclone (comparing it to flurazepam) in insomniac patients but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Novack_1984 | irrelevant | 2 | 0 | This is a pharmacodynamic study in cats measuring CNS effects on sleep cycles, not a pharmacokinetic study reporting quantitative disposition parameters. |
| PGx | Novack_1984 | not_relevant | 0 | 0 | The study investigates the dose-response effects of flurazepam in cats and does not involve any genetic variants or pharmacogenomic analysis. |
| popPK | Overton_1976 | irrelevant | 0 | 0 | The study reports behavioral discriminative effects and dose-response curves in rats, but contains no quantitative pharmacokinetic disposition parameters (e.g., clearance, volume, half-life) for flurazepam. |
| PGx | Overton_1976 | not_relevant | 0 | 0 | The paper reports behavioral discrimination in rats without any mention of genetic variants or pharmacogenomics. |
| popPK | Patat_2001 | irrelevant | 0 | 0 | The paper is a review of zaleplon's pharmacodynamics where flurazepam is used only as a comparator drug, with no quantitative PK parameters reported for flurazepam. |
| PGx | Patat_2001 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic profile of zaleplon and does not report any pharmacogenomic effects (gene variants) on PK/PD parameters of flurazepam. |
| popPK | Ranna_2006 | irrelevant | 0 | 0 | In-vitro electrophysiology study of GABAA receptor subtypes in Xenopus oocytes; flurazepam is only a pharmacological modulator (EC50 values are receptor pharmacology, not PK disposition parameters). |
| popPK | Renier_2007 | irrelevant | 0 | 0 | The study is a behavioral and genomic investigation of sedative targets in zebrafish, not a pharmacokinetic study reporting disposition parameters for flurazepam. |
| PGx | Renier_2007 | not_relevant | 0 | 0 | The paper uses zebrafish to validate a model for sedative-hypnotic research and does not report human pharmacogenomic effects on flurazepam PK or PD parameters. |
| popPK | Reynolds_1996 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on GABAA receptors in Xenopus oocytes and reports no pharmacokinetic parameters (CL, V, t1/2) for flurazepam. |
| PGx | Reynolds_1996 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic interaction between propofol and flurazepam in recombinant systems without examining any genetic variants or pharmacogenomic influences. |
| popPK | Rickels_1986 | irrelevant | 0 | 0 | The paper is a clinical review of hypnotics that qualitatively categorizes flurazepam by half-life but provides no original quantitative pharmacokinetic parameters (CL, V, etc.). |
| PGx | Rickels_1986 | not_relevant | 0 | 0 | The paper is a clinical review of hypnotic use and classifies drugs by half-life but does not report any pharmacogenomic effects or genetic variants. |
| popPK | Roca_1990 | irrelevant | 0 | 0 | This is an in vitro study of GABAA receptor regulation and allosteric interactions, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Roca_1990 | not_relevant | 0 | 0 | The study describes receptor regulation in vitro and does not report genetic or pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of flurazepam in patients. |
| popPK | Rodolico_2022 | irrelevant | 0 | 0 | The paper is a systematic review of antipsychotic dose reduction in schizophrenia and does not contain pharmacokinetic data for flurazepam. |
| PGx | Rodolico_2022 | not_relevant | 0 | 0 | The paper is a systematic review of antipsychotic dose reduction in schizophrenia and does not mention flurazepam, pharmacogenomics, or specific PK/PD parameters. |
| popPK | Rosenberg_1981 | irrelevant | 0 | 0 | The study is a mechanistic receptor binding and tolerance study in rats, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Rosenberg_1981 | not_relevant | 0 | 0 | The study examines tolerance to flurazepam in rats via receptor downregulation (Bmax reduction) but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Rosenberg_1982 | irrelevant | 0 | 0 | The paper reports functional tolerance and dose-response shifts for behavioral endpoints, not quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Rosenberg_1982 | not_relevant | 0 | 0 | The paper reports functional tolerance to flurazepam in cats due to chronic dosing, but contains no data on genetic variants, genotypes, or pharmacogenomic effects. |
| popPK | Sainati_1983 | irrelevant | 0 | 0 | This is a behavioral pharmacology study investigating locomotor activity in rats, containing no quantitative pharmacokinetic parameters (CL, V, t1/2) for flurazepam. |
| PGx | Sainati_1983 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamics of flurazepam in a rodent model but does not report any association with genetic variants or pharmacogenomic factors. |
| popPK | Sannerud_1995 | irrelevant | 0 | 0 | This is a behavioral pharmacology (drug discrimination) study in rats where flurazepam is used only as a comparator agent, and no pharmacokinetic parameters are reported. |
| PGx | Sannerud_1995 | not_relevant | 0 | 0 | The study reports behavioral pharmacology (drug discrimination in rats) but does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Sun_2023 | irrelevant | 0 | 0 | This is a cryo-EM structural/pharmacology study of GABA_A receptors; flurazepam's metabolite DID appears only as a bound ligand with a Ki, with no PK disposition parameters. |
| popPK | Sunshine_1975 | irrelevant | 0 | 0 | The study is a clinical efficacy trial comparing hypnotic activity (subjective sleep quality) and does not report quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for flurazepam. |
| PGx | Sunshine_1975 | not_relevant | 0 | 0 | The study is a clinical trial comparing hypnotic efficacy of different drugs and doses; it does not report any pharmacogenomic analysis or effect of genetic variants on pharmacokinetics or pharmacodynamics. |
| popPK | Swift_1984 | irrelevant | 2 | 0 | The study is a clinical survey reporting on side-effect tolerance and qualitative plasma concentration observations, not a pharmacokinetic study providing quantitative disposition parameters (CL, V, ka, t1/2). |
| PGx | Swift_1984 | not_relevant | 0 | 10 | The paper reports pharmacodynamic tolerance and PK parameters in the elderly but does not link these effects to any specific gene variant, genotype, or pharmacogenomic factor. |
| popPK | Thomas_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and binding affinity of a novel compound (Xenovulene A) at GABA(A) receptors, using flurazepam only as a comparator for potency, with no pharmacokinetic parameters reported. |
| PGx | Thomas_1997 | not_relevant | 0 | 0 | The paper reports the pharmacology of a natural product on GABA receptors, not a pharmacogenomic effect on flurazepam. |
| popPK | Tietz_1989 | irrelevant | 0 | 0 | The study is a mechanistic receptor binding experiment in rat brain measuring GABA/benzodiazepine coupling, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, t1/2) for flurazepam. |
| PGx | Tietz_1989 | not_relevant | 0 | 0 | The study examines receptor coupling changes following benzodiazepine treatment in rats, but does not investigate the effect of genetic variants on pharmacokinetics or pharmacodynamics. |
| popPK | Wang_2003 | irrelevant | 2 | 0 | The paper is a review article summarizing pharmacokinetic profiles, and no specific quantitative parameter values for flurazepam are present in the provided text. |
| PGx | Wang_2003 | not_relevant | 0 | 0 | The paper is a review of pharmacokinetics and drug interactions, with no mention of pharmacogenomics or genetic variants affecting flurazepam. |
| popPK | Westerling_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic electrophysiology investigation of GABAA receptor modulation by flurazepam in rat brain slices, containing no pharmacokinetic data. |
| PGx | Westerling_1991 | not_relevant | 0 | 0 | The paper describes a study of GABAA receptor modulation by gonadal steroids in rats and is not about a gene variant affecting the pharmacokinetics or pharmacodynamics of flurazepam. |
| popPK | Wong_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic study on GABA receptor uncoupling in WSS-1 cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume for flurazepam. |
| PGx | Wong_1994 | not_relevant | 0 | 0 | The paper reports pharmacological receptor uncoupling effects of flurazepam on cell lines but contains no information on genetic or pharmacogenomic effects on PK/PD. |
| popPK | Xie_1992 | irrelevant | 0 | 0 | The study is an in-vitro neurophysiological experiment investigating receptor tolerance, not a pharmacokinetic study reporting disposition parameters for flurazepam. |
| PGx | Xie_1992 | not_relevant | 0 | 0 | The paper investigates acquired tolerance to flurazepam in rats using in vitro hippocampal slices, which is not a pharmacogenomic study involving genetic variants affecting human PK or PD parameters. |
| popPK | Yu_1988 | irrelevant | 0 | 0 | The study investigates in vitro receptor pharmacology and ion flux mechanisms, reporting no quantitative pharmacokinetic parameters for flurazepam. |
| PGx | Yu_1988 | not_relevant | 0 | 0 | The study focuses on neurophysiological tolerance and GABA receptor modulation in rat brain microsacs, not on pharmacogenomic effects (genetic variants) on PK or PD parameters. |
| popPK | Zheng_2020 | irrelevant | 0 | 0 | This is a meta-analysis focusing on the comparative pharmacodynamic efficacy (sleep outcomes) of various insomnia drugs, not a study reporting quantitative pharmacokinetic disposition parameters for flurazepam. |
| PGx | Zheng_2020 | not_relevant | 0 | 0 | The paper compares the clinical efficacy of insomnia drugs using pharmacodynamic models but does not report any pharmacogenomic effects or gene-variant specific PK/PD changes. |
| popPK | Zolk_2009 | irrelevant | 0 | 0 | This is an in vitro mechanistic study of OCT2 transporter variants using flurazepam as a probe inhibitor, not a pharmacokinetic study of flurazepam disposition. |
| PGx | Zolk_2009 | not_relevant | 0 | 0 | The study investigates OCT2 variants and mentions flurazepam only as a potential inhibitor in an in vitro assay; it does not report flurazepam's PK/PD parameters or a pharmacogenomic effect of a variant on flurazepam itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflurazepam%5D&amp;body=Drug%3A%20flurazepam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_flurazepam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
