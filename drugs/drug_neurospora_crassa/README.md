<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Neurospora crassa&quot;}]"></div>

# Neurospora crassa

- **generic name:** Neurospora crassa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10821](https://go.drugbank.com/drugs/DB10821) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Neurospora_crassa">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 20:33 | 6:24 | 0/0/0 | 0/0/0 | 0/0/0 | 229,682/10,029 | einfracz / qwen3.8-27b | 4 | 3/1 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 92 matched, 88 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mollinedo_2016.pdf` | Mollinedo P et al., Anti-infective assessment of Senecio sm…, Natural product research (2016) | pd | 4 | [10.1080/14786419.2015.1115994](https://doi.org/10.1080/14786419.2015.1115994) | [26606687](https://www.ncbi.nlm.nih.gov/pubmed/26606687) | metadata signals extractable PD data (IC50) |
| `Zapella_1996.pdf` | Zapella PD et al., Serine/threonine protein phosphatases a…, Brazilian journal of medica… (1996) | pd | 4 |  | [9033809](https://www.ncbi.nlm.nih.gov/pubmed/9033809) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 20:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Allison_1969 | irrelevant | 0 | 0 | no_text gate: only 76 chars of text extracted (&lt; 400) |
| popPK | Auerbach_1968 | irrelevant | 0 | 0 | no_text gate: only 87 chars of text extracted (&lt; 400) |
| popPK | BOBB_1962 | irrelevant | 0 | 0 | The paper describes the toxicological effects of azo dyes on *Neurospora crassa* growth, not the pharmacokinetics of a drug. |
| PGx | Bertrand_1993 | not_relevant | 0 | 0 | The paper describes mitochondrial DNA recombination in a genetic mutant of Neurospora crassa and does not involve any pharmacokinetic or pharmacodynamic parameters of a drug. |
| PGx | Bidard_2013 | not_relevant | 0 | 0 | The paper discusses fungal genetics and transcriptional responses to incompatibility, not pharmacogenomics or drug PK/PD. |
| popPK | Brain_1977 | irrelevant | 0 | 0 | The paper describes in-vitro membrane biochemistry and light-induced absorbance changes, not pharmacokinetic parameters. |
| popPK | Brockman_1989 | irrelevant | 0 | 0 | The paper investigates the mutagenic potency of purine analogs in Neurospora crassa, a fungus used as a model organism for genetic studies, and does not report pharmacokinetic parameters for a drug named neurospora_crassa. |
| PGx | Burton_1972 | not_relevant | 0 | 0 | The paper describes genetic mutations affecting sulfur metabolism enzyme regulation in Neurospora crassa and does not involve any drug pharmacokinetics or pharmacodynamics. |
| popPK | Calvo-Gomez_2025 | irrelevant | 0 | 0 | The paper is a review of bioactive compounds for wound healing and does not contain pharmacokinetic data for Neurospora crassa. |
| PGx | Camacho_1999 | not_relevant | 0 | 0 | The paper describes a genetic defect in a metabolic transporter (ornithine) in a fungal/mammalian system, not a pharmacokinetic or pharmacodynamic effect of a drug. |
| PGx | Chambers_1983 | not_relevant | 0 | 0 | The paper describes genetic regulation of enzyme expression in Neurospora crassa, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Chokhawala_2015 | not_relevant | 0 | 0 | The study focuses on the structural engineering and thermostability of cellulase enzymes, not pharmacogenomics or PK/PD parameters in Neurospora crassa. |
| PGx | DSouza_2005 | not_relevant | 0 | 0 | The paper reports on mitochondrial DNA mutations and senescence in Neurospora crassa, not a pharmacogenomic effect of a gene variant on the PK or PD of a drug. |
| PGx | FINCHAM_1959 | not_relevant | 0 | 0 | The paper discusses enzyme genetics in Neurospora crassa but does not report a pharmacogenomic effect on a drug's PK or PD parameters. |
| PGx | Fawell_1988 | not_relevant | 0 | 0 | The paper reports pharmacological effects of insulin on glycogen metabolism in Neurospora crassa, but it does not study the impact of a specific gene variant or genotype on these parameters (i.e., it is not a pharmacogenomic study). |
| PGx | Ferens_2017 | not_relevant | 0 | 0 | The paper studies structural biology and mitochondrial function in Neurospora crassa, not pharmacogenomics or drug PK/PD. |
| PGx | Ferreira_2011 | not_relevant | 0 | 0 | The paper reports on a human genetic disease (Complex I deficiency) and uses Neurospora crassa only as a model organism, not as the subject of pharmacogenomic analysis for a drug's PK/PD parameters. |
| PGx | Germann_1987 | not_relevant | 0 | 0 | The paper studies copper uptake in a fungal organism (Neurospora crassa), not the pharmacokinetics or pharmacodynamics of a specific drug in humans or a relevant pharmacological model. |
| popPK | Griffiths_1978 | irrelevant | 0 | 0 | The paper is a genetic study of mating-type mutations in the fungus *Neurospora crassa*, not a pharmacokinetic study of the drug. |
| popPK | Guan_2023 | irrelevant | 0 | 0 | The paper is a functional study on dietary fiber from rice fermented with *Neurospora crassa*, not a pharmacokinetic study of *Neurospora crassa* as a drug. |
| popPK | He_2022 | irrelevant | 0 | 0 | The paper describes the molecular regulation of gene expression in the filamentous fungus Neurospora crassa and contains no pharmacokinetic data. |
| popPK | Hong_2008 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of the circadian clock in the filamentous fungus *Neurospora crassa*, which is an organism, not a pharmacological agent; it contains no pharmacokinetic data. |
| popPK | Inoue_1981 | irrelevant | 0 | 0 | The paper is a genetics study on radiation sensitivity and mutagenesis in Neurospora crassa, containing no pharmacokinetic data. |
| popPK | Inoue_1981_2 | irrelevant | 0 | 0 | The paper is a genetic study on mutagenesis in *Neurospora crassa* and does not report any pharmacokinetic parameters (CL, V, etc.) for the drug *Neurospora crassa*. |
| popPK | Ishii_1989 | irrelevant | 0 | 0 | The paper describes genetic DNA repair mutants in the fungus Neurospora crassa, not the pharmacokinetics of a drug named neurospora_crassa. |
| popPK | Ko_2021 | irrelevant | 0 | 0 | The paper describes a study on DNA methyltransferase genes in fungi (Cryphonectria parasitica and Neurospora crassa) and has no pharmacokinetic data. |
| PGx | Kägi_1979 | not_relevant | 0 | 0 | The paper describes the structure and function of metallothionein proteins but does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug in Neurospora crassa. |
| popPK | Lakin-Thomas_1992 | irrelevant | 0 | 0 | The paper studies circadian rhythms in the fungus Neurospora crassa and contains no pharmacokinetic parameters. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria, not the pharmacokinetics of neurospora_crassa. |
| PGx | Lehman_1973 | not_relevant | 0 | 0 | The paper describes the regulation of phosphate metabolism and enzyme synthesis in Neurospora crassa mutants, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Lied_1975 | irrelevant | 0 | 0 | The paper describes a microbiological assay method for determining choline levels using Neurospora crassa as a test organism, not the pharmacokinetics of a drug administered to Neurospora crassa. |
| PGx | Lu_2014 | not_relevant | 0 | 0 | The paper focuses on predicting essential genes and drug targets in Aspergillus fumigatus, not on pharmacogenomic effects on PK/PD parameters for Neurospora crassa. |
| PGx | McClung_1992 | not_relevant | 0 | 0 | The paper describes the cloning and regulation of a metabolic gene (SHMT) in Neurospora crassa and does not report any pharmacogenomic effects of a drug. |
| popPK | Morales_2000 | irrelevant | 0 | 0 | The paper is an in-vitro biochemical study characterizing an alkaline phosphatase enzyme from Neurospora crassa, reporting no pharmacokinetic parameters for any drug. |
| PGx | Munkres_1979 | not_relevant | 0 | 0 | The paper investigates the lethality and mutagenicity of chemical compounds in Neurospora crassa and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Münger_1987 | not_relevant | 0 | 0 | The paper investigates metallothionein gene regulation by metal ions in Neurospora crassa, not a pharmacokinetic or pharmacodynamic response to a drug in a human pharmacogenomic context. |
| popPK | Nakashima_1981 | irrelevant | 0 | 0 | The study focuses on the circadian clock phase-shifting effects of cycloheximide on Neurospora crassa (a filamentous fungus), which is a chronobiology/toxicology study, not a pharmacokinetic parameter estimation study. |
| PGx | Paietta_1987 | not_relevant | 0 | 0 | The paper describes molecular cloning of a regulatory gene in Neurospora crassa and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Schüpbach_1981 | irrelevant | 0 | 0 | The study investigates genetic mutagenesis and gamma-ray sensitivity in *Neurospora crassa* (a model organism for genetics), not the pharmacokinetic disposition of a drug named neurospora_crassa. |
| PGx | Shuvo_2022 | not_relevant | 0 | 0 | The paper describes fundamental biological changes (proteomics, mitochondrial function) in a VDAC-deficient mutant, not the pharmacokinetic or pharmacodynamic response to a drug. |
| popPK | Trevithick_1966 | irrelevant | 0 | 0 | The paper describes the physical properties and pore size of Neurospora crassa cell walls, not the pharmacokinetics of a drug administered to a biological subject. |
| popPK | Tsao_1975 | irrelevant | 0 | 0 | The paper describes the kinetic properties of the enzyme pyruvate kinase in the organism Neurospora crassa, not the pharmacokinetics of a drug named neurospora_crassa. |
| popPK | Tsao_1980 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme kinetics study of fatty acid synthetase, not a pharmacokinetic study of the drug Neurospora crassa. |
| PGx | Valim_2024 | not_relevant | 0 | 0 | The paper studies natural population genetics and circadian rhythms in lichenized fungi, not pharmacogenomic effects of drugs. |
| PGx | Waters_2017 | not_relevant | 0 | 0 | The paper focuses on fungal breeding for bioethanol production in Neurospora crassa and does not involve pharmacogenomics or drug PK/PD parameters. |
| popPK | Werner_1989 | irrelevant | 0 | 0 | The paper investigates the photoaffinity labeling of mitochondrial complex I using Neurospora crassa as a biological source for the enzyme, not as the subject drug for pharmacokinetic analysis. |
| PGx | Yoshida_2007 | not_relevant | 0 | 0 | The paper studies gene function and phenotype in Saccharomyces yeasts, not the pharmacogenomic effect on PK/PD of Neurospora crassa. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper is a mechanistic molecular biology study on gene expression regulation in a fungus, containing no pharmacokinetic parameters. |
| popPK | de_1980 | irrelevant | 0 | 0 | The paper is a study on UV-induced mutagenesis in Neurospora crassa (a fungus) and does not contain any pharmacokinetic data for a drug named neurospora_crassa. |
| popPK | de_1990 | irrelevant | 0 | 0 | The paper describes X-ray mutagenesis in a fungal model organism (Neurospora crassa) and is not a pharmacokinetic study of a drug. |
| popPK | de_1990_2 | irrelevant | 0 | 0 | The paper is a genetics study on X-ray-induced mutations in Neurospora crassa, containing no pharmacokinetic data. |
| popPK | de_1992 | irrelevant | 0 | 0 | The paper is a review of a genetic mutagenicity assay in *Neurospora crassa* and contains no pharmacokinetic parameters for the organism. |
| popPK | de_1992_2 | irrelevant | 0 | 0 | The paper is a study on the genetics and mutagenesis of the fungus Neurospora crassa, not a pharmacokinetic study of a drug. |
| popPK | de_1994 | irrelevant | 0 | 0 | The paper describes a genetic specific-locus mutation assay in Neurospora crassa and does not report any pharmacokinetic parameters. |
| popPK | de_1994_2 | irrelevant | 0 | 0 | The study is a mutagenicity test of the drug ICR-170 using Neurospora crassa as the experimental organism, not a pharmacokinetic study of a drug administered to Neurospora crassa. |
| popPK | de_1995 | irrelevant | 0 | 0 | The paper is a mutagenicity study using Neurospora crassa as a test organism for ethylene oxide, not a pharmacokinetic study of Neurospora crassa. |
| popPK | de_1995_2 | irrelevant | 0 | 0 | The study focuses on the mutagenicity of triethylenemelamine in Neurospora crassa, which is a genetic/genotoxicity study rather than a pharmacokinetic investigation of a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bneurospora_crassa%5D&amp;body=Drug%3A%20neurospora_crassa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_neurospora_crassa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
