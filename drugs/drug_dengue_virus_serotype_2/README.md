<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dengue virus serotype 2&quot;}]"></div>

# Dengue virus serotype 2

- **generic name:** Dengue virus serotype 2
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB22665](https://go.drugbank.com/drugs/DB22665) · **PubChem:** none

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
| 2026-12-15 05:53 | 17:00 | 0/0/0 | 0/0/0 | 0/0/0 | 606,922/15,278 | einfracz / qwen3.8-27b | 21 | 17/4 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 174 matched, 98 returned
- **screened:** 19  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lin_2017.pdf` | Lin CK et al., Butyrolactones and Diketopiperazines fr…, Planta medica (2017) | pd | 4 | [10.1055/s-0042-112998](https://doi.org/10.1055/s-0042-112998) | [27542174](https://www.ncbi.nlm.nih.gov/pubmed/27542174) | metadata signals extractable PD data (EC50) |
| `de_2015.pdf` | de Sousa LR et al., Flavonoids as noncompetitive inhibitors…, Bioorganic & medicinal chem… (2015) | pd | 4 | [10.1016/j.bmc.2014.12.015](https://doi.org/10.1016/j.bmc.2014.12.015) | [25564380](https://www.ncbi.nlm.nih.gov/pubmed/25564380) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 05:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ain_2025 | irrelevant | 0 | 0 | The study focuses on computational screening and in vitro cytotoxicity of phytoconstituents as NS5 inhibitors, not the pharmacokinetics of the dengue virus itself. |
| PGx | Alam_2026 | not_relevant | 0 | 0 | The paper analyzes viral mutations and epitope dynamics in DENV-2, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Balasubramanian_2017 | irrelevant | 0 | 0 | The study reports in-vitro antiviral activity (EC50) of antimalarial drugs against dengue virus, not pharmacokinetic parameters for the virus itself. |
| popPK | Bancroft_1984 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) and reactogenicity of a dengue vaccine, not pharmacokinetic parameters (CL, V, etc.) for the virus. |
| popPK | Bardiot_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of indole derivative drug candidates (antivirals), not the pharmacokinetics of the dengue virus serotype 2 itself. |
| PGx | Blaney_2004 | not_relevant | 0 | 0 | The paper describes the development and attenuation of a dengue virus vaccine candidate, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Bonizzoni_2012 | not_relevant | 0 | 0 | The paper studies transcriptome variation in the mosquito vector (Aedes aegypti), not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Boonyasuppayakorn_2014 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral study reporting EC50/CC50 values for amodiaquine against dengue virus, not a pharmacokinetic study of the virus itself. |
| popPK | Brandão_2017 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (EC50) of plant compounds against DENV-2, not pharmacokinetic parameters. |
| popPK | Chacko_2017 | irrelevant | 0 | 0 | The study focuses on 18F-FDG PET imaging as a biomarker for inflammation in a mouse model, not on the pharmacokinetic parameters of the dengue virus itself. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper evaluates the diagnostic performance (sensitivity/specificity) of immunochromatographic tests for dengue, not the pharmacokinetics of the virus. |
| popPK | Cheng_2016 | irrelevant | 0 | 0 | The study is an in vitro antiviral activity assessment (EC50/CC50) and does not report pharmacokinetic parameters for the virus. |
| popPK | Colin_2024 | irrelevant | 0 | 0 | The paper is a review of Cassia alata bioactive compounds and does not report pharmacokinetic parameters for dengue virus serotype 2. |
| popPK | Elong_2016 | irrelevant | 0 | 0 | The study focuses on immunology (T cell responses) and viral clearance in mice, not pharmacokinetic parameters (CL, V, etc.) for the virus. |
| PGx | Galula_2014 | not_relevant | 0 | 0 | The paper evaluates the immunogenicity of a dengue virus DNA vaccine based on viral genotypes, not the effect of human host gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Gan_2017 | irrelevant | 0 | 0 | The study reports in vitro antiviral activity (EC50) of synthetic compounds against dengue virus serotype 2, not pharmacokinetic parameters. |
| popPK | González-Cardenete_2022 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50) of compounds against Dengue virus serotype 2, not pharmacokinetic parameters (CL, V, etc.) for the virus itself. |
| popPK | Hanley_2021 | irrelevant | 0 | 0 | The study focuses on immunotranscriptomic profiling and immune gene expression, not pharmacokinetic parameters (CL, V, etc.) of the virus. |
| popPK | Houng_2000 | irrelevant | 0 | 0 | The paper describes a diagnostic RT-PCR assay for detecting dengue virus, not a pharmacokinetic study of the virus as a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study investigates the mechanism of viral inhibition by a bacterial metabolite in mosquitoes, not the pharmacokinetic disposition parameters of the virus itself. |
| popPK | Hughes_2012 | irrelevant | 0 | 0 | The paper describes immunogenicity and immune kinetics of a vaccine, not the pharmacokinetic disposition parameters (CL, V, etc.) of the virus itself. |
| popPK | Jadav_2015 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (EC50) of small-molecule inhibitors against dengue virus, not pharmacokinetic parameters of the virus itself. |
| popPK | Kesteleyn_2024 | irrelevant | 0 | 0 | The paper describes the discovery of an antiviral drug (JNJ-1802) for dengue, not the pharmacokinetics of the dengue virus itself. |
| popPK | Ketloy_2017 | irrelevant | 0 | 0 | The paper is an immunogenicity study of a DNA vaccine in mice, reporting antibody titers rather than pharmacokinetic parameters (CL, V, etc.) for the virus. |
| popPK | Kuang_2024 | irrelevant | 0 | 0 | The paper describes a computational model for predicting microbe-drug associations and does not contain any pharmacokinetic data for dengue virus serotype 2. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50/CC50) of a nanoparticle formulation against dengue virus, not pharmacokinetic parameters (CL, V, etc.) for the virus or a drug. |
| popPK | Kumari_2025 | irrelevant | 0 | 0 | The paper is an immunology study on mRNA vaccine immunogenicity and antibody neutralization, not a pharmacokinetic study of the virus. |
| PGx | Lagrave_2025 | not_relevant | 0 | 0 | The paper focuses on the genetic evolution of the Dengue virus (DENV2) and its amino acid changes relative to vaccines, not on human pharmacogenomics or PK/PD parameters. |
| popPK | Lin_2017 | irrelevant | 0 | 0 | The study reports in vitro antiviral activity (EC50) of marine compounds against dengue virus type 2, not pharmacokinetic parameters for the virus itself. |
| popPK | Lin_2024 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (IC50/EC50) of chemical compounds against DENV-2, not pharmacokinetic parameters (CL, V, etc.) for the virus itself. |
| popPK | Loaiza-Cano_2025 | irrelevant | 0 | 0 | The study is an in vitro antiviral activity assessment of a chemical compound against dengue virus, not a pharmacokinetic study of the virus itself. |
| popPK | Loeanurit_2023 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral screening study reporting EC50 and CC50 values for lichen-derived compounds against dengue virus, not a pharmacokinetic study of the virus itself. |
| popPK | Loeanurit_2026 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50, IC50) and mechanistic data for biscoumarin compounds against DENV2, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for the virus or the compounds. |
| popPK | Lu_2018 | irrelevant | 0 | 0 | The paper reports in vitro antiviral activity (IC50) of drug candidates against DENV-2, not the pharmacokinetic parameters of the virus itself. |
| popPK | McDowell_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic/efficacy study reporting EC50 values for antiviral compounds, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for dengue virus serotype 2. |
| popPK | Miranda-Santiago_2025 | irrelevant | 0 | 0 | The study focuses on immunology (CD4+ T cells and humoral immunity) in a non-human primate model and does not report pharmacokinetic parameters for the virus. |
| popPK | Mosquera_2005 | irrelevant | 0 | 0 | The paper is an ultrastructural study of virus-cell interaction in vitro and does not report any pharmacokinetic parameters. |
| popPK | Neves_2017 | irrelevant | 0 | 0 | The study focuses on the transport mechanism of a peptide derived from the dengue virus capsid protein across the blood-brain barrier, not the pharmacokinetics of the dengue virus itself. |
| popPK | Ng_2007 | irrelevant | 0 | 0 | The paper describes an in vitro cell-based replicon system for antiviral testing and reports EC50 values for inhibitors, not pharmacokinetic parameters (CL, V, etc.) for the virus. |
| popPK | Ojha_2017 | irrelevant | 0 | 0 | The paper investigates the mechanism of thrombocytopenia and platelet activation in dengue infection, not the pharmacokinetic disposition parameters (CL, V, etc.) of the virus. |
| popPK | Pierra_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of valopicitabine (NM283) and 2'-C-methylcytidine for HCV, not the pharmacokinetics of the dengue virus serotype 2 itself. |
| popPK | Prestwood_2008 | irrelevant | 0 | 0 | The paper describes viral pathogenesis and viral load dynamics in a mouse model, not the pharmacokinetic disposition parameters (CL, V, etc.) of a drug. |
| popPK | Reis_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and in-vitro antiviral study of plant extracts, not a pharmacokinetic study of dengue virus serotype 2. |
| popPK | Roa-Linares_2016 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50, IC50) of chemical compounds against Dengue virus serotype 2, not pharmacokinetic parameters (CL, V, etc.) for the virus itself. |
| popPK | Roa-Linares_2019 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral screening study reporting IC50/EC50 values for quinone compounds against DENV-2, not a pharmacokinetic study of the virus itself. |
| popPK | Roney_2023 | irrelevant | 0 | 0 | The study is an in-silico virtual screening for DENV-2 RdRp inhibitors and does not report pharmacokinetic parameters for the virus itself. |
| popPK | Rosdi_2026 | irrelevant | 0 | 0 | The paper is an in-vitro antiviral and phytochemical study of plant extracts against DENV2, not a pharmacokinetic study of the virus itself. |
| popPK | Roy_2024 | irrelevant | 0 | 0 | The study is an in-silico molecular docking and simulation of potential inhibitors against the DENV-2 NS1 protein, not a pharmacokinetic study of the virus itself. |
| popPK | Sakinah_2021 | irrelevant | 0 | 0 | The study focuses on stem cell therapy for liver injury in a dengue mouse model and does not report pharmacokinetic parameters for the virus. |
| popPK | Tang_2015 | irrelevant | 0 | 0 | The paper is an immunological study on antibody-dependent enhancement and epitope mapping, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Tavares_2018 | irrelevant | 0 | 0 | The paper is a review of Juniperus metabolites and does not contain pharmacokinetic data for dengue virus serotype 2. |
| popPK | Teixeira_2022 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of viral clearance and signaling pathways, not a pharmacokinetic study of the virus as a drug. |
| popPK | Tong_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a compound's effect on virus infection, not a pharmacokinetic study of the virus itself. |
| popPK | Tricou_2011 | irrelevant | 0 | 0 | The paper describes clinical virological kinetics (viremia/NS1 levels) rather than pharmacokinetic parameters (CL, V, ka) for the virus as a drug. |
| popPK | Uemura_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug HMTU, not for the virus dengue_virus_serotype_2. |
| popPK | Vats_2025 | irrelevant | 0 | 0 | The study is an in silico molecular docking analysis of potential antiviral drugs against the dengue virus, not a pharmacokinetic study of the virus itself. |
| popPK | Wang_1995 | irrelevant | 0 | 0 | The paper describes in vitro binding mechanisms of dengue-2 virus to platelets and does not report any pharmacokinetic parameters. |
| popPK | Wang_2006 | irrelevant | 0 | 0 | The study reports viral load kinetics (virological clearance) rather than pharmacokinetic parameters (CL, V, ka) for a drug. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the antiviral compound 14a, not for the dengue virus serotype 2 itself. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper investigates genetic divergence in the mosquito vector (Aedes aegypti) and its impact on viral transmission, not human pharmacogenomics or the pharmacokinetics/pharmacodynamics of a drug. |
| popPK | Xie_2008 | irrelevant | 0 | 0 | The study assesses viral clearance during the manufacturing process of plasma-derived therapeutic proteins, not the pharmacokinetic disposition of the virus in a biological host. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | The study focuses on the antiviral efficacy and mechanism of a herbal extract (Rhododendron mariae) against DENV-2, not the pharmacokinetic disposition parameters of the virus itself. |
| popPK | Yauch_2009 | irrelevant | 0 | 0 | The study investigates the immunological role of CD8+ T cells in dengue virus infection in mice and does not report pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdengue_virus_serotype_2%5D&amp;body=Drug%3A%20dengue_virus_serotype_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dengue_virus_serotype_2%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
