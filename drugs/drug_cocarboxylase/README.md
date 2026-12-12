<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cocarboxylase&quot;}]"></div>

# Cocarboxylase

- **generic name:** Cocarboxylase
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01987](https://go.drugbank.com/drugs/DB01987) · **PubChem:** [CID 5431](https://pubchem.ncbi.nlm.nih.gov/compound/5431)
- **molar mass:** 424.306 g/mol (C12H18N4O7P2S) — DrugBank
- **groups:** approved, investigational

## About

**Description.** The coenzyme form of Vitamin B1 present in many animal tissues. It is a required intermediate in the pyruvate dehydrogenase complex and the ketoglutarate dehydrogenase complex.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB01987">DrugBank DB01987</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=cocarboxylase).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: RNA (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 06:14 | 11:51 | 0/0/0 | 0/0/0 | 0/0/0 | 240,242/32,482 | einfracz / qwen3.8-27b | 6 | 2/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 91 matched, 88 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nilov_2025.pdf` | Nilov DK et al., Inhibitors of Transketolase from Mycoba…, Biochemistry. Biokhimiia (2025) | pd | 4 | [10.1134/S000629792460354X](https://doi.org/10.1134/S000629792460354X) | [40254403](https://www.ncbi.nlm.nih.gov/pubmed/40254403) | metadata signals extractable PD data (IC50) |
| `Sperl_1993.pdf` | Sperl W et al., Measurement of totally activated pyruva…, Enzyme & protein (1993) | pd | 4 | [10.1159/000468654](https://doi.org/10.1159/000468654) | [8012500](https://www.ncbi.nlm.nih.gov/pubmed/8012500) | metadata signals extractable PD data (sigmoid) |

<sub>queue written 2026-12-12 06:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Afroz_2015 | irrelevant | 0 | 0 | The paper focuses on gene expression regulation in E. coli and does not study the pharmacokinetics of cocarboxylase. |
| popPK | Anwar_2016 | irrelevant | 0 | 0 | The study measures steady-state plasma concentrations of thiamine (B1) and its metabolites, not the pharmacokinetics (CL, V, ka, t1/2) of the specific drug cocarboxylase (a B1 disulfide form). |
| popPK | Bisswanger_1984 | irrelevant | 0 | 0 | The paper studies enzyme kinetics of pyruvate dehydrogenase in E. coli and does not involve the drug cocarboxylase or its pharmacokinetics. |
| PGx | Borisova_2025 | not_relevant | 0 | 0 | The paper investigates the therapeutic effect of thiamine and nicotinamide riboside, not the pharmacokinetics or pharmacodynamics of the specific drug cocarboxylase. |
| popPK | Brigatti_2026 | irrelevant | 0 | 0 | The paper describes a natural history cohort for maple syrup urine disease and does not involve cocarboxylase or its pharmacokinetics. |
| PGx | Bunik_2022 | not_relevant | 0 | 0 | The paper investigates the effect of thiamine variants on the activity of the enzyme pyridoxal kinase, not the PK/PD parameters of the drug cocarboxylase. |
| popPK | Chahine_2024 | irrelevant | 0 | 0 | The paper studies an antimalarial compound (MED6-189) in *P. falciparum* and mouse models, and does not involve the drug cocarboxylase or its pharmacokinetics. |
| popPK | Chan_2023 | irrelevant | 0 | 0 | The paper studies thiamine analogues as enzyme inhibitors in malaria research, not the pharmacokinetics of cocarboxylase. |
| PGx | Chen_2021 | not_relevant | 0 | 0 | The paper investigates SLC25A19 variants causing a disease and their effect on endogenous thiamine pyrophosphate (TPP) transport, not the pharmacokinetic or pharmacodynamic parameters of the drug cocarboxylase. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper studies the fungicide Beauveria bassiana and its response to insect cuticular compounds, not the pharmacokinetics of cocarboxylase. |
| popPK | Coats_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of thiamine, not cocarboxylase. |
| PGx | Corbaz_2026 | not_relevant | 0 | 0 | The paper describes a genetic disorder (PDHA1 deficiency) and its treatment with thiamine, not a pharmacogenomic effect on the PK/PD of cocarboxylase. |
| PGx | Dallan_2025 | not_relevant | 0 | 0 | The paper reviews Thiamine metabolism dysfunction syndrome 5 and does not report pharmacogenomic effects of cocarboxylase PK or PD parameters. |
| PGx | De_2026 | not_relevant | 0 | 0 | The paper studies enzymatic pathways in E. coli for methanol assimilation, not the pharmacogenomics of cocarboxylase. |
| popPK | Du_2021 | irrelevant | 0 | 0 | This is an analytical chemistry study on biosensors for detecting thiamine pyrophosphate (a vitamin/cofactor), not a pharmacokinetic study of cocarboxylase. |
| PGx | Du_2026 | not_relevant | 0 | 0 | The paper studies thiamine, not cocarboxylase, and reports no significant effect of APOE genotype on thiamine levels. |
| popPK | Edwards_2026 | irrelevant | 0 | 0 | The paper describes a biochemical assay for transketolase activity related to thiamine metabolism in fish, and does not involve the drug cocarboxylase or its pharmacokinetics. |
| popPK | Ejsmond_2025 | irrelevant | 0 | 0 | The paper discusses thiamine allocation in salmonids and does not report pharmacokinetic parameters for cocarboxylase. |
| PGx | Enogieru_2021 | not_relevant | 0 | 0 | The paper focuses on the thiamine transporter SLC19A2 and its inhibition by drugs like erythromycin, not on the pharmacokinetics or pharmacodynamics of cocarboxylase. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The paper studies the neurotoxic effects of Clioquinol on thiamine pyrophosphate (TPP) and is unrelated to the pharmacokinetics of cocarboxylase. |
| popPK | Frank_1999 | irrelevant | 0 | 0 | The study investigates thiamine (vitamin B1) and benfotiamine, not cocarboxylase. |
| popPK | Frank_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of thiamine diphosphate (TDP) following administration of benfotiamine or thiamine nitrate, not cocarboxylase. |
| popPK | Hoetzel_2026 | irrelevant | 0 | 0 | The paper studies the mechanism of a doxycycline riboswitch and does not involve cocarboxylase or pharmacokinetic parameters. |
| PGx | Israels_1976 | not_relevant | 0 | 0 | The paper discusses metabolic causes of lactic acidosis and does not mention cocarboxylase or any pharmacogenomic effects. |
| popPK | Lavoro_2023 | irrelevant | 0 | 0 | The study is an in silico analysis of solute carrier transporters in cancer and does not involve cocarboxylase or any pharmacokinetic data. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper investigates the antifungal mechanism of sorbauphylin A in Botrytis cinerea, not the pharmacokinetics of cocarboxylase. |
| popPK | Liu_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PEGylated thiaminase I, not cocarboxylase. |
| popPK | Liubimov_1992 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of thiopental sodium, with cocarboxylase acting only as a modulator/comparator, and no quantitative PK parameters for cocarboxylase are reported. |
| PGx | Lu_2015 | not_relevant | 2 | 5 | The paper reports an association between APOE genotype and TDP levels in a naturalistic setting, not a pharmacokinetic or pharmacodynamic parameter of the drug cocarboxylase (benfotiamine). |
| popPK | Lyu_2025 | irrelevant | 0 | 0 | The study investigates the effects of glucocorticoids on gut microbiota and metabolic markers, and does not report pharmacokinetic parameters for cocarboxylase. |
| popPK | Makarchikov_2007 | irrelevant | 0 | 0 | The paper is an in-vitro enzymatic study characterizing an enzyme that synthesizes a thiamine derivative in E. coli, and it does not report any pharmacokinetic parameters for cocarboxylase. |
| PGx | Marcé-Grau_2019 | not_relevant | 0 | 0 | The paper reviews thiamine transport disorders and does not discuss cocarboxylase or pharmacogenomic effects on its PK/PD parameters. |
| PGx | Marsden_2020 | not_relevant | 0 | 0 | The paper discusses the biocatalytic properties of a bacterial enzyme for synthetic reactions, not the pharmacokinetics or pharmacodynamics of cocarboxylase or human pharmacogenomics. |
| PGx | Nattermann_2021 | not_relevant | 0 | 0 | The paper discusses enzyme engineering for carbon metabolism and has no relation to cocarboxylase or pharmacogenomics. |
| popPK | Nauti_1997 | irrelevant | 0 | 0 | The study focuses on the metabolism of thiamine and its phosphoesters, which is a different drug and biological target than cocarboxylase. |
| popPK | Nozaki_2018 | irrelevant | 0 | 0 | The study focuses on thiamine and thiamine tetrahydrofurfuryl disulfide (TTFD), not cocarboxylase, which is a different chemical entity. |
| PGx | OBrien_2022 | not_relevant | 0 | 0 | The study focuses on the transport of thiamine (a vitamin), not the pharmacokinetics or pharmacodynamics of the drug cocarboxylase. |
| popPK | Park_2016 | irrelevant | 0 | 0 | The study investigates thiamine (vitamin B1) and its derivatives (fursultiamine, benfotiamine), not the drug cocarboxylase. |
| popPK | Pascal_2023 | irrelevant | 0 | 0 | The paper is a computational bioinformatics study on gut microbiome metabolic pathways and does not involve cocarboxylase pharmacokinetics. |
| popPK | Pastén-Castrejón_2026 | irrelevant | 0 | 0 | The study investigates the neurobiological effects of thiamine pyrophosphate (TPP) in mice, not the pharmacokinetics of cocarboxylase. |
| PGx | Pavlu-Pereira_2021 | not_relevant | 0 | 0 | The paper investigates natural variants in the endogenous PDC enzyme for metabolic disease, not the pharmacogenomic effect of gene variants on the pharmacokinetics or pharmacodynamics of the drug (supplement) cocarboxylase. |
| popPK | Pentiuk_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ortophen (a phenacetin analog), not cocarboxylase (thiamine), and reports no PK parameters for the subject drug. |
| PGx | Qian_2022 | not_relevant | 0 | 0 | The paper does not report on a gene variant/genotype's effect on a PK or PD parameter of cocarboxylase; it focuses on the association between B vitamin status, biochemical indicators, and cognitive decline in Alzheimer's disease patients, mentioning ApoE genotype only in relation to malnutrition indicators, not pharmacokinetics. |
| popPK | Rabbani_2011 | irrelevant | 0 | 0 | The paper discusses thiamine (vitamin B1) and its prodrug benfotiamine, not cocarboxylase, and is a review without specific PK parameter values for the target drug. |
| popPK | Sheng_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benfotiamine and its metabolites (thiamine, TMP, TDP), not cocarboxylase. |
| popPK | Sperl_1993 | irrelevant | 0 | 0 | The paper describes an assay for pyruvate dehydrogenase complex activity in muscle tissue and does not report pharmacokinetic parameters for cocarboxylase. |
| PGx | Thompson_2023 | not_relevant | 0 | 0 | The paper describes a metabolic disorder (THMD5) and clinical response to thiamine/biotin, not a pharmacogenomic effect on the PK/PD parameters of cocarboxylase. |
| popPK | Tovchiga_2025 | irrelevant | 0 | 0 | This is a review of uric acid's role in Alzheimer's disease, not a pharmacokinetic study of cocarboxylase. |
| popPK | Vovk_1996 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of naproxen in rats, with thiamine diphosphate serving only as a co-administered agent, and does not report PK parameters for cocarboxylase. |
| PGx | Wang_2018 | not_relevant | 0 | 0 | The paper discusses TDP as a biomarker and risk factor for Alzheimer's disease, not as a drug subject to pharmacogenomic analysis of PK/PD parameters. |
| popPK | Wang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a thiamine analog (18F-deoxy-thiamine), not the drug cocarboxylase. |
| popPK | Whitfield_2019 | irrelevant | 0 | 0 | The paper is a study protocol for a thiamine (Vitamin B1) supplementation trial and contains no data regarding the drug cocarboxylase or its pharmacokinetics. |
| PGx | Xavier_2017 | not_relevant | 0 | 0 | The paper focuses on genome-scale metabolic models and cofactor essentiality in prokaryotes, not pharmacogenomic effects on the PK/PD of the drug cocarboxylase. |
| popPK | Xie_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benfotiamine and thiamine, not cocarboxylase. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper is a review of nutritional strategies (thiamine, carnitine, CoQ10) for mitochondrial dysfunction in sepsis and does not involve the drug cocarboxylase. |
| popPK | Zhou_2025 | irrelevant | 0 | 0 | The paper is a proteomic study of human blood-brain barrier transporters and does not report pharmacokinetic parameters for cocarboxylase. |
| popPK | Zhu_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of benfotiamine, not cocarboxylase. |
| PGx | Zhu_2020 | not_relevant | 0 | 0 | The paper focuses on a genetic mutation in the TPK1 gene causing a metabolic disorder (TPK deficiency) in thiamine metabolism, not on how a genotype alters the pharmacokinetics or pharmacodynamics of the drug cocarboxylase. |
| popPK | de_2014 | irrelevant | 0 | 0 | The study investigates the effect of thiamine deficiency on sepsis markers in mice and does not report pharmacokinetic parameters for cocarboxylase. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcocarboxylase%5D&amp;body=Drug%3A%20cocarboxylase%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cocarboxylase%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
