<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Benzphetamine&quot;}]"></div>

# Benzphetamine

- **generic name:** Benzphetamine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00865](https://go.drugbank.com/drugs/DB00865) · **PubChem:** [CID 5311017](https://pubchem.ncbi.nlm.nih.gov/compound/5311017)
- **molar mass:** 239.3553 g/mol (C17H21N) — DrugBank
- **groups:** approved, illicit

## About

**Description.** A sympathomimetic agent with properties similar to dextroamphetamine. It is used in the treatment of obesity. (From Martindale, The Extra Pharmacopoeia, 30th ed, p1222)

**Indication.** For the management of exogenous obesity as a short term adjunct (a few weeks) in a regimen of weight reduction based on caloric restriction

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00865">DrugBank DB00865</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=benzphetamine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP2B6` substrate, `CYP3A4` substrate, `POR` substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA1A (target), ADRA2A (target), SLC18A2 (inducer), SLC6A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 20:14 | 2:39 | 0/0/0 | 0/0/0 | 0/0/0 | 108,594/7,458 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 69 matched, 72 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Banks_2017.pdf` | Banks ML et al., Role of d-amphetamine and d-methampheta…, Pharmacology, biochemistry,… (2017) | popPK | 8 | [10.1016/j.pbb.2017.03.008](https://doi.org/10.1016/j.pbb.2017.03.008) | [28373066](https://pubmed.ncbi.nlm.nih.gov/28373066) | The study is a PK/PD investigation of benzphetamine in rhesus monkeys, but the abstract only reports qualitative pharmacokinetic details (peak times) and behavioral potency, lacking quantitative disposition parameters (CL, V, ka). |
| `Rodrigues_1991.pdf` | Rodrigues AD et al., Inhibition of hepatic microsomal cytoch…, Chemical research in toxico… (1991) | pd | 4 | [10.1021/tx00021a004](https://doi.org/10.1021/tx00021a004) | [1912310](https://www.ncbi.nlm.nih.gov/pubmed/1912310) | metadata signals extractable PD data (IC50) |
| `Wang_1999.pdf` | Wang H et al., Demethylation capacity of human fetal a…, Zhongguo yao li xue bao = A… (1999) | pd | 4 |  | [10452125](https://www.ncbi.nlm.nih.gov/pubmed/10452125) | metadata signals extractable PD data (concentration-effect) |
| `Hanioka_1998.pdf` | Hanioka N et al., In vitro biotransformation of atrazine…, Chemico-biological interact… (1998) | pgx | 7 | [10.1016/s0009-2797(98)00086-6](https://doi.org/10.1016/s0009-2797(98)00086-6) | [9920461](https://www.ncbi.nlm.nih.gov/pubmed/9920461) | metadata signals extractable PGX data (CYP2B1, PK/PD-context) |
| `Tanaka_1998.pdf` | Tanaka E et al., Changes in the enzymatic activities of…, Xenobiotica; the fate of fo… (1998) | pgx | 7 | [10.1080/004982598239218](https://doi.org/10.1080/004982598239218) | [9741958](https://www.ncbi.nlm.nih.gov/pubmed/9741958) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |

<sub>queue written 2026-12-11 20:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Aamri_2021 | irrelevant | 0 | 0 | The paper is a population-level epidemiological modeling study of the SARS-CoV-2 pandemic in GCC countries and contains no pharmacokinetic data for benzphetamine or any other drug. |
| popPK | Aninat_2001 | irrelevant | 0 | 0 | The study focuses on the mechanism of cytochrome P450 inhibition by roquefortine, using benzphetamine only as a substrate to assay P450 3A activity, without reporting pharmacokinetic disposition parameters for benzphetamine. |
| PGx | Bach_2000 | not_relevant | 0 | 0 | The paper studies in vitro metabolism by CYP2D6 and finds no metabolism of benzphetamine, rather than reporting a pharmacogenomic effect on a PK/PD parameter in humans. |
| PGx | Bani_1994 | not_relevant | 0 | 0 | The paper studies the effect of a chemical compound (CF3) on CYP enzymes in rats and hamsters using benzphetamine only as a probe substrate, not a pharmacogenomic study in humans or a specific drug response context. |
| PGx | Bani_1998 | not_relevant | 0 | 0 | The paper studies CYP450 induction in snakes, not the effect of human genetic variants on benzphetamine pharmacokinetics or pharmacodynamics. |
| popPK | Banks_2017 | relevant | 8 | 2 | The study is a PK/PD investigation of benzphetamine in rhesus monkeys, but the abstract only reports qualitative pharmacokinetic details (peak times) and behavioral potency, lacking quantitative disposition parameters (CL, V, ka). |
| PGx | Bumpus_2005 | not_relevant | 1 | 5 | The paper describes in vitro metabolism of benzphetamine by a CYP2B6 variant, not the pharmacokinetic or pharmacodynamic parameters of benzphetamine in humans. |
| PGx | Bumpus_2008 | not_relevant | 0 | 0 | The paper investigates the mechanism of a CYP2B6 variant's effect on 17-ethynylestradiol and mentions benzphetamine only as a tool for binding affinity comparisons (Ks), not for reporting a PK or PD parameter of benzphetamine. |
| PGx | Carrara_2011 | not_relevant | 0 | 0 | The paper describes the development of electrochemical biosensors for drug detection and does not report pharmacogenomic effects on pharmacokinetics or pharmacodynamics. |
| PGx | Cawley_2001 | not_relevant | 0 | 0 | The study investigates CYP enzyme interactions (CYP2B4/CYP1A2) on substrate metabolism in rabbit microsomes but does not report any effect of human genetic variants or genotypes on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Cheriathundam_1992 | not_relevant | 0 | 0 | The paper compares enzymatic activity levels between two rat strains (fuzzy vs Sprague-Dawley) but does not report PK parameters (e.g., Cmax, AUC, t1/2) of benzphetamine itself, nor does it link specific genotypes to PK changes in a clinical or pharmacogenomic context. |
| PGx | Colby_2000 | not_relevant | 4 | 2 | While it mentions benzphetamine N-demethylase activity and CYP2D16 polymorphism (PK parameter), the data is from an animal model (guinea pig), not humans, and does not report a specific pharmacogenomic effect size on a PK parameter for a clinical population. |
| popPK | Daling_1994 | irrelevant | 0 | 0 | Benzphetamine is only used as an in-vitro probe to measure N-demethylase activity, not as the subject of PK analysis. |
| popPK | Dutton_1988 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on the purification of cytochrome P-450b and its catalytic activity on benzphetamine, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Ekins_1998 | irrelevant | 0 | 0 | The paper describes in vitro characterization of CYP2B6 catalytic activity using benzphetamine as a substrate probe, not the pharmacokinetic disposition parameters (CL, V, etc.) of benzphetamine itself. |
| PGx | Ekins_1998 | not_relevant | 1 | 2 | The paper characterizes CYP2B6 expression and kinetic parameters (Km) for benzphetamine but does not report a pharmacogenomic effect (genotype-phenotype link) on a specific PK/PD parameter in humans. |
| PGx | Giantin_2008 | not_relevant | 0 | 0 | The study investigates enzyme expression in cattle, not the effect of a gene variant on a pharmacokinetic parameter in a subject receiving benzphetamine as a drug. |
| PGx | Guengerich_1986 | not_relevant | 0 | 0 | The paper focuses on nifedipine oxidation and identifies P-450NF, which also metabolizes d-benzphetamine, but it does not report pharmacogenomic differences (polymorphisms) or genotype-specific effects on benzphetamine pharmacokinetics. |
| PGx | Hanioka_1998 | not_relevant | 0 | 0 | The paper studies atrazine metabolism in rats and uses benzphetamine only as a CYP inhibitor probe, not as the subject of a pharmacogenomic study. |
| PGx | Harleton_2004 | not_relevant | 0 | 0 | The paper investigates the mechanism of CYP2B1/2B6 inactivation by tTEPA and only uses benzphetamine as a probe substrate, without reporting any pharmacogenomic (genotype) effects on its pharmacokinetics. |
| PGx | Harris_2004 | not_relevant | 0 | 0 | The paper is a theoretical/computational study of ligand-CYP2B4 binding in an animal model, focusing on binding free energies and heme spin states, and does not report any human pharmacogenomic effects on PK or PD parameters of benzphetamine. |
| PGx | Jansson_1996 | not_relevant | 0 | 0 | The paper describes basic biochemical interactions between cytochrome P450 and cytochrome b5 in microsomes using benzphetamine as a substrate, but does not report pharmacogenomic effects on PK/PD parameters in humans or models. |
| popPK | Komthong_1987 | irrelevant | 0 | 0 | Benzphetamine is only mentioned as a probe substrate (N-demethylase activity) for assessing enzyme induction, with no quantitative pharmacokinetic parameters (CL, V, t1/2) reported for benzphetamine itself. |
| popPK | Lin_1996 | irrelevant | 0 | 0 | Benzphetamine is mentioned only as a substrate for CYP3A4 in a control experiment to show it was not affected by CYP2D inhibition, not as the subject of a pharmacokinetic study. |
| PGx | Moorthy_1997 | not_relevant | 0 | 0 | The paper studies the effects of CYP inducers on tamoxifen metabolism and does not investigate pharmacogenomic effects on benzphetamine PK/PD. |
| popPK | Mordi_2020 | irrelevant | 0 | 0 | The study investigates the renal and cardiovascular effects of empagliflozin in patients with heart failure and contains no data on benzphetamine pharmacokinetics. |
| PGx | Mäenpää_1993 | not_relevant | 0 | 0 | The study characterizes the metabolic enzymes (CYP3A/2C) involved in benzphetamine N-demethylation in liver microsomes but does not report any genetic variants, genotypes, or phenotypes affecting the PK parameters. |
| popPK | Nadai_1998 | irrelevant | 1 | 0 | The study uses benzphetamine N-demethylase as a probe substrate to measure enzyme activity, but the pharmacokinetic parameters reported are for antipyrine, not benzphetamine. |
| PGx | Orishiki_1994 | not_relevant | 1 | 0 | The paper describes the effect of H2 blockers on CYP2D content and benzphetamine metabolism, but it does not report a pharmacogenomic effect (influence of a gene variant/genotype) on PK/PD. |
| PGx | Reik_1985 | not_relevant | 0 | 0 | The paper characterizes monoclonal antibodies for rat cytochrome P450 isozymes and uses antibody-mediated inhibition in vitro, rather than reporting a genetic variant effect on benzphetamine pharmacokinetics in humans. |
| popPK | Rodman_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PCB induction of cytochrome P450, using benzphetamine demethylase activity only as a probe enzyme, rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for benzphetamine. |
| popPK | Rodrigues_1991 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition where benzphetamine is used as a substrate to measure activity, not a pharmacokinetic study reporting disposition parameters for benzphetamine. |
| PGx | Schenkman_1994 | not_relevant | 0 | 0 | The study examines the influence of ionic strength and cytochrome b5 on CYP enzyme activity and does not report any pharmacogenomic effects based on gene variants or genotypes. |
| popPK | Schlagel_1969 | irrelevant | 0 | 0 | no_text gate: only 95 chars of text extracted (&lt; 400) |
| PGx | Shimada_1997 | not_relevant | 0 | 0 | The paper compares CYP enzyme activities and drug oxidation rates across different animal species (interspecies comparison), not the effect of genetic variants (genotypes) on pharmacokinetics within a population. |
| PGx | Shumiantseva_2006 | not_relevant | 0 | 0 | The paper investigates electrochemical direct electron transfer of CYP enzymes using benzphetamine as a substrate model, not a pharmacokinetic or pharmacodynamic effect of benzphetamine in humans or animals. |
| PGx | Shumyantseva_2007 | not_relevant | 0 | 0 | The paper focuses on electrochemical properties of CYP450 enzymes and does not investigate pharmacogenomic effects on PK/PD parameters. |
| PGx | Stevens_1993 | not_relevant | 2 | 5 | The paper compares species-level metabolic activity (human vs. rhesus monkey) rather than reporting a pharmacogenomic effect (gene variant/genotype) on PK/PD parameters in humans. |
| popPK | Tanaka_1994 | irrelevant | 0 | 0 | The study is an in vivo enzyme induction study in dogs using antipyrine and trimethadione as substrates, where benzphetamine N-demethylase is only used as a biochemical marker for enzyme activity and is not the subject of pharmacokinetic modeling. |
| popPK | Tanaka_1998 | irrelevant | 0 | 0 | Benzphetamine is used only as an in vitro probe substrate to assess CYP activity in beagle liver; no pharmacokinetic parameters (CL, V, etc.) for benzphetamine are reported. |
| PGx | Tanaka_1998 | not_relevant | 0 | 0 | The study examines ontogenetic changes in enzyme activity in beagle dogs, not pharmacogenomic effects of human gene variants on benzphetamine. |
| PGx | Ueng_2000 | not_relevant | 0 | 0 | The paper studies the modulation of benzphetamine N-demethylation by flavonoids in mice, which is a drug-drug interaction study, not a pharmacogenomic effect (gene variant/phenotype) on pharmacokinetics. |
| PGx | Ueng_2001 | not_relevant | 0 | 0 | The paper focuses on CYP induction by rutaecarpine and mentions benzphetamine only as a probe substrate where no effect was observed, without reporting any pharmacogenomic effects. |
| PGx | Ueng_2002 | not_relevant | 0 | 0 | The study investigates the effect of herbal extracts on drug-metabolizing enzymes, not the effect of a genetic variant on benzphetamine pharmacokinetics or pharmacodynamics. |
| PGx | Ueng_2002_2 | not_relevant | 0 | 0 | The study investigates the effects of herbal medicine (Wu-chu-yu-tang) on enzyme activity in mice, not the effects of a gene variant on the pharmacokinetics or pharmacodynamics of benzphetamine. Benzphetamine is mentioned only as a substrate for an enzyme assay. |
| popPK | Vögele_2019 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of pore formation by pneumolysin, a bacterial toxin, and contains no information regarding the pharmacokinetics of benzphetamine. |
| popPK | Wang_1999 | irrelevant | 1 | 0 | This is an in vitro study of fetal adrenal mitochondrial demethylation capacity using benzfetamine as a substrate probe, not a pharmacokinetic study of benzphetamine disposition. |
| PGx | Wang_2002 | not_relevant | 0 | 0 | The paper discusses a QSAAR model for CYP2B6 substrates and mentions benzphetamine, but it does not report a pharmacogenomic effect (gene variant) on a PK or PD parameter. |
| PGx | Williams_2007 | not_relevant | 1 | 2 | The study compares species (chimpanzee vs human) regarding CYP3A expression and benzphetamine metabolism, but does not report a pharmacogenomic effect of human gene variants on PK/PD parameters. |
| popPK | Woodall_1996 | irrelevant | 0 | 0 | Benzphetamine is used only as a substrate for an in vitro enzyme activity assay (N-demethylation), not as the subject of a pharmacokinetic or population-PK study. |
| popPK | Woodall_1996_2 | irrelevant | 0 | 0 | This study is an in vitro mutagenicity and enzyme activity assay using benzphetamine as a substrate for N-demethylation, not a pharmacokinetic study reporting disposition parameters for benzphetamine. |
| popPK | Yamada_1997 | irrelevant | 0 | 0 | The provided text contains only metadata about a software tool (GROBID) and no pharmacokinetic data for benzphetamine. |
| PGx | Yamazaki_1996 | not_relevant | 0 | 0 | The paper does not report pharmacogenomic effects on benzphetamine PK/PD parameters, and benzphetamine is only mentioned as a CYP2B1 substrate in in vitro/in vivo studies. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenzphetamine%5D&amp;body=Drug%3A%20benzphetamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_benzphetamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
