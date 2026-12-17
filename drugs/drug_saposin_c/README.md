<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Saposin C&quot;}]"></div>

# Saposin C

- **generic name:** Saposin C
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17380](https://go.drugbank.com/drugs/DB17380) · **PubChem:** none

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
| 2026-12-14 18:26 | 12:02 | 0/0/0 | 0/0/0 | 0/0/0 | 340,021/9,064 | einfracz / qwen3.8-27b | 11 | 5/6 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 64 matched, 44 returned
- **screened:** 11  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abu-Baker_2012 | irrelevant | 0 | 0 | The study reports cytotoxicity (IC50) and tumor reduction data for saposin C, but contains no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Aerts_1990 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on enzyme activity and activation by saposin C, not a pharmacokinetic study of saposin C as a drug. |
| popPK | Ambrosi_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of protein levels and enzyme activity in fibroblasts, not a pharmacokinetic study of saposin C. |
| popPK | Blanco_2014 | irrelevant | 0 | 0 | The paper describes the targeting and anticancer effects of SapC-DOPS nanovesicles in tumor models, but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for saposin_c. |
| popPK | Campana_1998 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic signaling pathways (MAPK activation) of a saposin C-derived peptide, not pharmacokinetic disposition parameters. |
| popPK | Campana_1998_2 | irrelevant | 0 | 0 | The study investigates the neuroprotective efficacy of a saposin C-derived peptide (prosaptide) against paclitaxel toxicity, not the pharmacokinetic disposition parameters of saposin_c. |
| popPK | Campana_2000 | irrelevant | 0 | 0 | The study investigates the neurotrophic and neuritogenic effects of prosaposin-derived peptides (saposin C domain) in vitro and in vivo, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for saposin_c. |
| popPK | Carrot_2024 | irrelevant | 0 | 0 | The study models the pharmacokinetics of Prostate-Specific Antigen (PSA) as a biomarker, not the drug saposin_c. |
| popPK | Chu_2005 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic interactions between saposin C and LBPA, not pharmacokinetic disposition parameters. |
| popPK | Di_2021 | irrelevant | 0 | 0 | The paper investigates the therapeutic effect of cathepsin B and L on saposin-C levels in a disease model, but does not report pharmacokinetic parameters (CL, V, etc.) for saposin-C itself. |
| popPK | Gao_2013 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanism of a prosaposin-derived peptide in a Parkinson's disease model, not the pharmacokinetic disposition parameters of saposin_c. |
| popPK | Harzer_1997 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies on enzyme activation and substrate degradation, not pharmacokinetic disposition parameters. |
| popPK | Hiraiwa_1997 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies on cell signaling and sulfatide concentrations, not pharmacokinetic disposition parameters. |
| popPK | Kaimal_2011 | irrelevant | 0 | 0 | The study focuses on the imaging and targeting capabilities of saposin C nanovesicles, not on the pharmacokinetic disposition parameters (CL, V, etc.) of saposin C itself. |
| popPK | Kim_2010 | irrelevant | 0 | 0 | The paper is a mechanistic study on lipid metabolism and gene expression in tuberculosis granulomas, not a pharmacokinetic study of saposin_c. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on lysosomal enzyme regulation and does not report pharmacokinetic parameters for saposin C. |
| popPK | Kojima_2022 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of saposin C's effect on alpha-synuclein in cells and lipid membranes, containing no pharmacokinetic data. |
| popPK | Koochekpour_2005 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study investigating the biological effects of saposin C on cell signaling and proliferation, not a pharmacokinetic study. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study investigates the expression of prosaposin and its receptors in rat cerebellum following kainic acid injection, containing no pharmacokinetic parameters for saposin C. |
| popPK | Liou_2006 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of acid beta-glucosidase variants and does not report pharmacokinetic parameters for saposin C. |
| popPK | Lu_2011 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of SapC-DOPS (TLR4 activation) and does not report any pharmacokinetic parameters for saposin C. |
| popPK | Madar-Shapiro_1999 | irrelevant | 0 | 0 | The paper is a mechanistic study on prosaposin splicing and cellular sorting, not a pharmacokinetic study, and contains no quantitative disposition parameters for saposin_c. |
| popPK | Morita_2001 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of a saposin C-derived peptide on neuronal degeneration in gerbils and does not report any pharmacokinetic parameters (CL, V, etc.) for saposin_c. |
| popPK | Motta_2011 | irrelevant | 0 | 0 | The paper describes the purification and in vitro functional characterization of recombinant Saposin C, not a pharmacokinetic study with quantitative disposition parameters. |
| PGx | Motta_2014 | not_relevant | 0 | 0 | The paper describes the pathogenic mechanism of a genetic disease (Saposin C deficiency) involving protein stability and degradation, not the pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | NGuessan_2020 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy and mechanism of action (cell cycle targeting) of saposin C in combination with gemcitabine, not on its pharmacokinetic parameters. |
| popPK | OBrien_1994 | irrelevant | 0 | 0 | The paper describes in vitro neurotrophic activity and binding kinetics (Kd) of saposin C, not pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Pietrafesa_2024 | irrelevant | 0 | 0 | The paper is a molecular dynamics simulation study focusing on protein structure and binding interactions, not a pharmacokinetic study reporting disposition parameters for saposin_c. |
| popPK | Prieto_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacodynamics of recombinant cathepsin D (CTSD) in Parkinson's disease models and does not report pharmacokinetic parameters for saposin_c. |
| popPK | Qi_1994 | irrelevant | 0 | 0 | The paper describes in vitro binding and activation properties of saposin C on acid beta-glucosidase, not pharmacokinetic disposition parameters. |
| popPK | Qi_2002 | irrelevant | 0 | 0 | The paper is a mechanistic study on the functional domains of saposin C and its effect on enzyme activity in mice, containing no pharmacokinetic parameters. |
| popPK | Sano_1992 | irrelevant | 0 | 0 | The paper describes the amino acid sequence and biological activity of saposin-C, not its pharmacokinetic parameters. |
| popPK | Sulaiman_2015 | irrelevant | 0 | 0 | The paper describes the mechanism of action (apoptosis) and efficacy of SapC-DOPS nanovesicles, but does not report pharmacokinetic parameters (CL, V, t1/2) for saposin C. |
| popPK | Sun_2003 | irrelevant | 0 | 0 | The paper describes the mechanistic role of saposin C in protecting acid beta-glucosidase from proteolytic degradation in vitro and in cell lines, not the pharmacokinetic disposition of saposin C itself. |
| popPK | Sun_2005 | irrelevant | 0 | 0 | The paper describes the generation of mouse models for Gaucher disease and reports enzyme activity and protein levels, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for saposin C. |
| popPK | Tamargo_2012 | irrelevant | 0 | 0 | The paper is a review of the biological role of saposin C in Gaucher disease and does not report any pharmacokinetic parameters or quantitative disposition data. |
| popPK | Thurner_2020 | irrelevant | 0 | 0 | The paper is a review on B-cell receptor antigens in lymphoma and mentions saposin C only as a post-translationally modified autoantigen, not as a drug subject to pharmacokinetic analysis. |
| popPK | Weiler_1993 | irrelevant | 0 | 0 | The paper describes the chemical synthesis and in-vitro biochemical characterization of saposin C, containing no pharmacokinetic data. |
| popPK | Winter_2015 | irrelevant | 0 | 0 | The study investigates saposin C as a targeting ligand for MRI contrast agents, not as a drug for pharmacokinetic analysis, and reports no PK parameters. |
| popPK | van_1993 | irrelevant | 0 | 0 | The paper is an in vitro/in situ enzymology study of glucocerebrosidase in Gaucher disease, where saposin C is used as an activator, not as the subject drug for pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsaposin_c%5D&amp;body=Drug%3A%20saposin_c%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_saposin_c%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
