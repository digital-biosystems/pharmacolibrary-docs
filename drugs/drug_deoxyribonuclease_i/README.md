<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Deoxyribonuclease I&quot;}]"></div>

# Deoxyribonuclease I

- **generic name:** Deoxyribonuclease I
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16523](https://go.drugbank.com/drugs/DB16523) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Deoxyribonuclease_I">Wikipedia</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| PASylated hyperactive DNase I | metabolite | 581000 | — | the paper | — | Stamm_2024 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rat" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'CL' 2.04 mL h kg…</sub> | [Stamm_2024_reference](drugs/drug_deoxyribonuclease_i/DeoxyribonucleaseI_Stamm2024_reference.md) | — | 1-compartment (no model) | 6 | Stamm SM et al., Development of a Clonal and High-Yield…, Pharmaceutics (2024) | [10.3390/pharmaceutics16070967](https://doi.org/10.3390/pharmaceutics16070967) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 07:18 | 5:34 | 1/0/0 | 0/0/0 | 0/0/0 | 209,198/20,066 | einfracz / qwen3.8-27b | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 124 matched, 79 returned
- **screened:** 3  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Grisolia_1976.pdf` | Grisolia S et al., Influence of size, protein concentratio…, Physiological chemistry and… (1976) | popPK | 5 |  | [183226](https://pubmed.ncbi.nlm.nih.gov/183226) | The study investigates the clearance (PK parameter) of deoxyribonuclease I in rats, but the provided evidence contains only the abstract/methods summary without specific quantitative parameter values. |

<sub>queue written 2026-12-12 07:17 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Almeida_2022 | irrelevant | 0 | 0 | The paper describes in-vitro structural and binding properties of the Myxococcus xanthus encapsulin protein EncA, not the pharmacokinetics of the drug deoxyribonuclease I. |
| popPK | Aramburu_2022 | irrelevant | 0 | 0 | The paper focuses on functional proteomic profiling and mechanisms of DNA/NET clearance (DNase I activity) rather than the pharmacokinetic disposition parameters (CL, V, etc.) of DNase I as a drug. |
| popPK | Bellvé_1992 | irrelevant | 0 | 0 | The paper is a structural biology study of the mouse sperm nucleus where DNase I is used as a tool to remove DNA, not as the subject of a pharmacokinetic study. |
| popPK | Bombail_2004 | irrelevant | 0 | 0 | The paper is a molecular biology study on CYP3A4 gene regulation, and DNase I is used only as a reagent for footprinting, not as a drug being dosed for pharmacokinetic analysis. |
| popPK | Brady_1996 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study using deoxyribonuclease I (DNase I) as a reagent to disrupt actin filaments, not a pharmacokinetic study of DNase I as a drug. |
| popPK | Cao_2022 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of hypericin against HSV-1 and mentions DNase I only as a negative control, containing no pharmacokinetic data. |
| popPK | Cedervall_2017 | irrelevant | 0 | 0 | The paper uses DNase I as a therapeutic agent to treat kidney injury in mice and does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.) for DNase I. |
| popPK | Chen_2026 | irrelevant | 3 | 0 | The study is a mechanistic/biomaterials paper focused on the enzymatic activity of DNase I and its formulation (DNase@TANP) for therapeutic efficacy in an RA model, mentioning only a qualitative "short plasma half-life" without reporting quantitative pharmacokinetic parameters (CL, V, Q, ka). |
| popPK | Cipolla_1994 | irrelevant | 0 | 0 | The study is an in-vitro device characterization of nebulizer output and drug stability, reporting no pharmacokinetic parameters. |
| popPK | Demkow_2023 | irrelevant | 0 | 0 | The paper is a mechanistic review of NETs degradation and does not report quantitative pharmacokinetic parameters for deoxyribonuclease_i. |
| popPK | Dich_2025 | irrelevant | 0 | 0 | The paper describes a nanotherapeutic platform using DNase I as an active component for degrading NETs, but does not report pharmacokinetic parameters (CL, V, etc.) for the drug itself. |
| popPK | Feng_2004 | irrelevant | 0 | 0 | This is a genetic association study focusing on SNPs and gene expression/splicing, containing no pharmacokinetic parameters. |
| popPK | Gaipl_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of C1q and DNase I cooperation in chromatin degradation, reporting no pharmacokinetic parameters (CL, V, etc.) for DNase I as a drug. |
| popPK | Gaipl_2006 | irrelevant | 0 | 0 | The paper is a mechanistic review on the clearance of dying cells and autoimmunity, containing no quantitative pharmacokinetic parameters for deoxyribonuclease I. |
| popPK | Gaipl_2006_2 | irrelevant | 0 | 0 | The paper discusses DNase I as a serum factor involved in the clearance of apoptotic cells in SLE, not as a pharmacokinetic subject drug. |
| popPK | Grisolia_1976 | relevant | 5 | 2 | The study investigates the clearance (PK parameter) of deoxyribonuclease I in rats, but the provided evidence contains only the abstract/methods summary without specific quantitative parameter values. |
| popPK | Guan_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of astaxanthin, with DNase I mentioned only as an enzyme affecting nanoparticle dissociation, not as the subject drug. |
| popPK | Guan_2026 | irrelevant | 0 | 0 | The study investigates the mechanism of neutrophil extracellular trap clearance in sepsis, using DNase I only as a therapeutic agent to inhibit NETs, rather than performing a pharmacokinetic analysis of DNase I itself. |
| popPK | Heching_2026 | irrelevant | 0 | 0 | The study evaluates clinical outcomes (pulmonary function, exacerbations) in patients with primary ciliary dyskinesia, not the pharmacokinetic parameters of deoxyribonuclease_i. |
| popPK | Higgins_2015 | irrelevant | 0 | 0 | The paper discusses epigenomic mapping and GWAS for psychotropic drugs, and mentions DNase I (the enzyme) only as a data type in the analysis workflow, not as a drug for PK profiling. |
| popPK | Hintermann_2024 | irrelevant | 0 | 0 | The paper studies the therapeutic efficacy of DNase I on disease outcome in a mouse model of liver disease and does not report pharmacokinetic disposition parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Hiromoto_2006 | irrelevant | 0 | 0 | The paper concerns bacterial transcriptional regulation of a hydroxylase enzyme and does not involve the pharmacokinetics of deoxyribonuclease_i. |
| popPK | Holman_1994 | irrelevant | 0 | 0 | The paper describes molecular mechanisms of vancomycin resistance in bacteria, not the pharmacokinetics of deoxyribonuclease_i. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The paper describes a biomaterial nanomotor using DNase-I for therapeutic delivery in a sepsis model, with no report of population pharmacokinetic parameters for DNase-I itself. |
| popPK | Huang_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of sorafenib resistance in hepatocellular carcinoma using DNase I as a therapeutic agent to clear extracellular traps, rather than reporting pharmacokinetic parameters for deoxyribonuclease_i. |
| popPK | Janko_2009 | irrelevant | 0 | 0 | The study is mechanistic/in-vitro regarding DNase I's effect on CRP binding to PBMCs, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Johnson_2008 | irrelevant | 0 | 0 | The paper is an in vitro study comparing nebulizer device efficiency and aerosol particle properties, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Lefrançais_2018 | irrelevant | 0 | 0 | The paper studies neutrophil extracellular traps in lung injury and uses DNase I therapeutically, but it does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for deoxyribonuclease I. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study is a mechanistic investigation of CVST pathophysiology in mice using DNase I as a therapeutic agent, but it does not report any pharmacokinetic parameters (clearance, volume, etc.) for DNase I. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The study investigates the therapeutic mechanism of DNase I in treating acute pancreatitis, not its population pharmacokinetic parameters. |
| popPK | Liang_2014 | irrelevant | 0 | 0 | The study focuses on immunology and cell biology (efferocytosis) rather than pharmacokinetics, and contains no PK parameters for DNase I. |
| popPK | Liu_2016 | irrelevant | 0 | 0 | The study investigates the therapeutic mechanism of DNase I in acute lung injury (degradation of NETs) but does not report pharmacokinetic disposition parameters such as clearance, volume, or half-life. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper describes the immunological role of extracellular traps in infection and uses DNase I as a mechanistic intervention tool, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper investigates a probiotic's mechanism in a colitis model and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for deoxyribonuclease I (DNase I). |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes a nanomedicine delivery system for periodontitis treatment and does not report any pharmacokinetic parameters for deoxyribonuclease I. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The study focuses on immunology (NETs/T-cell apoptosis) and uses DNase I as a reagent to degrade NETs, not as the subject of a pharmacokinetic study. |
| popPK | Macáková_2024 | irrelevant | 0 | 0 | The study measures enzyme activity and disease outcomes in an arthritis model, not pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Manos_2021 | irrelevant | 0 | 0 | The paper is a narrative review of cystic fibrosis treatments that mentions DNase-I (Pulmozyme) as a mucolytic therapy but does not report any pharmacokinetic parameter estimates or models for the drug. |
| popPK | Mohanty_2019 | irrelevant | 0 | 0 | The paper investigates the therapeutic effect of DNase I on bacterial clearance and NET structure in meningitis, not the pharmacokinetic disposition (CL, V, etc.) of DNase I itself. |
| popPK | Nakazawa_2016 | irrelevant | 0 | 0 | The paper describes immunological mechanisms of macrophage response to NETs and does not report pharmacokinetic parameters (CL, V, ka, etc.) for deoxyribonuclease I. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The paper describes an in-vitro assay for degrading neutrophil extracellular traps (NETs) using DNase I as a tool, not a pharmacokinetic study of deoxyribonuclease_i as the subject drug. |
| popPK | Ortega-Zapero_2025 | irrelevant | 0 | 0 | This is a review of IBD pathophysiology and does not report any quantitative pharmacokinetic parameters for deoxyribonuclease_i. |
| popPK | Oved_2021 | irrelevant | 0 | 0 | The study is a mechanistic investigation of neutrophil-mediated DNA clearance in a lung injury model, not a pharmacokinetic study of DNase I. |
| popPK | Peer_2016 | irrelevant | 0 | 0 | The study evaluates the renoprotective efficacy and mechanism of action of DNAse-I in a rat model, but does not report quantitative pharmacokinetic parameters such as clearance, volume of distribution, or compartmental modeling. |
| popPK | Pratt_2025 | irrelevant | 0 | 0 | The paper investigates the immunological effects of Neutrophil Extracellular Traps (NETs) in pancreatic adenocarcinoma, using DNase I only as a reagent to digest DNA, not as a subject drug for pharmacokinetic profiling. |
| popPK | Prince_1998 | irrelevant | 0 | 0 | The study is a pharmacodynamic/in-vitro investigation of enzymatic activity in serum and does not report quantitative pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Reske_1983 | irrelevant | 4 | 0 | The study reports qualitative tumor accumulation (1.5%-2% per g) and a qualitative description of blood clearance ("two-component... rapid first component") but lacks specific quantitative PK parameters (CL, V, t1/2) for the drug itself. |
| popPK | Robinson_2000 | irrelevant | 0 | 0 | The study investigates mucociliary clearance and pulmonary function in cystic fibrosis patients, not the systemic pharmacokinetic disposition (CL, V, half-life) of deoxyribonuclease I. |
| popPK | Saha_2019 | irrelevant | 0 | 0 | The study investigates the immunological role of PAD4 and NETs in mouse gut infection, using deoxyribonuclease I only as a tool to disrupt NETs, with no pharmacokinetic parameter reporting. |
| popPK | Salzmann_2024 | irrelevant | 0 | 0 | The paper studies the mechanism of action of DNase I on neutrophil extracellular traps in a mouse viral infection model and does not report any pharmacokinetic parameters (clearance, volume, half-life) for DNase I. |
| popPK | Sanchez_1995 | irrelevant | 0 | 0 | The paper is a general review of drug management for cystic fibrosis and does not report quantitative pharmacokinetic parameters for deoxyribonuclease I. |
| popPK | Sastry_1991 | irrelevant | 0 | 0 | The paper studies T7 RNA polymerase-DNA interactions and uses DNase I as an enzymatic tool for footprinting, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Shah_1996 | irrelevant | 0 | 0 | The study evaluates in vivo effects on sputum rheology and pulmonary function, not the pharmacokinetic disposition (clearance, volume, half-life) of the drug. |
| popPK | Smith_1988 | irrelevant | 0 | 0 | The paper studies plasma gelsolin levels and DNase I is only used as a tool for affinity adsorption, not as the subject drug for PK analysis. |
| popPK | Storni_2004 | irrelevant | 0 | 0 | The paper studies the immunology of CpG DNA packaged in virus-like particles, using DNase I (deoxyribonuclease_i) only as a reagent for stability testing, not as the subject drug for PK parameter estimation. |
| popPK | Tamura_2022 | irrelevant | 0 | 0 | The study investigates the effect of Neutrophil Extracellular Traps (NETs) on the diffusion of doxorubicin, using DNase I only as an enzymatic tool to degrade NETs, rather than reporting the pharmacokinetic parameters of DNase I itself. |
| popPK | Tapias_2002 | irrelevant | 0 | 0 | The paper describes the transcriptional regulation of the recA gene by LexA in Rhodobacter sphaeroides and is completely unrelated to the pharmacokinetics of deoxyribonuclease_i. |
| popPK | Tokita_1995 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of DNase I on tumor cell arrest, not its pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Vitkov_2022 | irrelevant | 0 | 0 | The paper is a review discussing the pathophysiological link between periodontitis, NETs, and COVID-19, mentioning DNase I deficiency mechanistically but providing no quantitative pharmacokinetic parameters for deoxyribonuclease_i. |
| popPK | Wang_2024 | irrelevant | 1 | 0 | The study is a pharmacodynamic/nanocarrier assessment of DNase-I in mice using qualitative or biomarker-based outcomes, with no quantitative pharmacokinetic parameters (e.g., CL, V, ka) reported. |
| popPK | Wells_2023 | irrelevant | 0 | 0 | The paper investigates the role of extracellular DNA and DNase I in biofilm mechanics and immune evasion, not the pharmacokinetics of deoxyribonuclease I. |
| popPK | Wells_2023_2 | irrelevant | 0 | 0 | The paper is an in vitro biophysical study on Pseudomonas aeruginosa biofilms and neutrophil phagocytosis, not a pharmacokinetic study of deoxyribonuclease I. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper describes a therapeutic delivery system for DNase I in a sepsis model and focuses on therapeutic outcomes (cfDNA reduction, organ protection) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, half-life with volume) for DNase I itself. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study describes the mechanism of DNA degradation by DNase I using atomic force microscopy (in vitro/mechanistic) and does not report pharmacokinetic parameters for DNase I as a drug. |
| popPK | Yasutomo_2003 | irrelevant | 0 | 0 | The paper is a review discussing the immunological role of DNase I in SLE, not a pharmacokinetic study reporting disposition parameters for DNase I as a drug. |
| popPK | Yi_2025 | irrelevant | 0 | 0 | The paper investigates the mechanism of lenvatinib resistance in hepatocellular carcinoma, and deoxyribonuclease I (DNase I) is used only as a tool to clear neutrophil extracellular traps, with no pharmacokinetic parameters reported for DNase I. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study is a preclinical efficacy trial investigating wound healing mechanisms in mice, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study is a mechanistic investigation of disseminated intravascular coagulation in heat-stroke mice where deoxyribonuclease_i (DNase I) is used as a therapeutic agent to degrade neutrophil extracellular traps, not as a subject for pharmacokinetic parameter estimation. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study focuses on the mechanism of a traditional Chinese medicine in treating pulmonary fibrosis using DNase I only as a tool for NET depletion, with no PK parameters reported. |
| popPK | Zhu_2023 | irrelevant | 0 | 0 | The paper focuses on the therapeutic effects of DNase I and metformin on bone healing, with no pharmacokinetic parameters reported. |
| popPK | Zykova_2008 | irrelevant | 0 | 0 | The study focuses on the mechanism of DNA fragmentation and DNase I expression in lupus-prone mice, not on the pharmacokinetic disposition of deoxyribonuclease I as a drug. |
| popPK | van_2010 | irrelevant | 0 | 0 | The paper is an immunology study regarding autoantibodies and chromatin modifications in lupus mice, with no pharmacokinetic data for deoxyribonuclease_i. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdeoxyribonuclease_i%5D&amp;body=Drug%3A%20deoxyribonuclease_i%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_deoxyribonuclease_i%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 07:17 UTC</sub>
