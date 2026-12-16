<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Myrcludex B&quot;}]"></div>

# Myrcludex B

- **generic name:** Myrcludex B
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14853](https://go.drugbank.com/drugs/DB14853) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Myrcludex_B">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yang_2021_p1_infection](drugs/drug_myrcludex_b/pd_Yang_2021_p1_infection.md) | HBV inhibition of p1 cells ← myrcludex_b · direct Emax (saturable) effect | — | Yang J et al., A new high-content screening assay of t…, JHEP reports : innovation i… (2021) | [10.1016/j.jhepr.2021.100296](https://doi.org/10.1016/j.jhepr.2021.100296) |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Yang_2021_p2_infection](drugs/drug_myrcludex_b/pd_Yang_2021_p2_infection.md) | HBV inhibition of p2 cells ← myrcludex_b · direct Emax (saturable) effect | — | Yang J et al., A new high-content screening assay of t…, JHEP reports : innovation i… (2021) | [10.1016/j.jhepr.2021.100296](https://doi.org/10.1016/j.jhepr.2021.100296) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 10:56 | 5:50 | 0/0/0 | 2/0/0 | 0/0/0 | 173,509/7,691 | einfracz / qwen3.8-27b | 6 | 3/3 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 33 returned
- **screened:** 4  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Blank_2016.pdf` | Blank A et al., First-in-human application of the novel…, Journal of hepatology (2016) | popPK | 10 | [10.1016/j.jhep.2016.04.013](https://doi.org/10.1016/j.jhep.2016.04.013) | [27132172](https://pubmed.ncbi.nlm.nih.gov/27132172) | The paper describes a first-in-human PK study of myrcludex B with a compartmental model, but specific numeric parameter values (CL, V, etc.) are not provided in the extracted text or abstract. |
| `Blank_2018.pdf` | Blank A et al., Drug-drug interaction potential of the…, Antiviral therapy (2018) | pd | 4 | [10.3851/IMP3206](https://doi.org/10.3851/IMP3206) | [29134945](https://www.ncbi.nlm.nih.gov/pubmed/29134945) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 10:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Billi_2025 | relevant | 8 | 2 | The paper is a systematic review that reports qualitative PK parameters (Tmax 1-3h, bioavailability ~85%, half-life 4-7h, non-linear TMDD model) for myrcludex_b, but lacks the specific quantitative compartmental values (CL, V, Q) required for population PK parameter extraction, which are only cited from original sources. |
| PGx | Billi_2025 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions and PK/PD profiles but does not report any pharmacogenomic effects (gene variants) on the drug. |
| popPK | Blank_2016 | relevant | 10 | 0 | The paper describes a first-in-human PK study of myrcludex B with a compartmental model, but specific numeric parameter values (CL, V, etc.) are not provided in the extracted text or abstract. |
| popPK | Blank_2018 | irrelevant | 0 | 0 | The study is an in-vitro drug-drug interaction assay measuring enzyme and transporter inhibition, not a pharmacokinetic study reporting disposition parameters like CL, V, or half-life. |
| PGx | Blank_2018 | not_relevant | 0 | 0 | The paper investigates drug-drug interaction potential (enzyme/transporter inhibition) in vitro, not the effect of genetic variants on PK/PD parameters. |
| popPK | Blank_2018_2 | irrelevant | 0 | 0 | The study reports pharmacokinetics for the co-administered drug tenofovir and bile acid disposition, but provides no quantitative pharmacokinetic parameters (CL, V, etc.) for myrcludex B itself. |
| popPK | Caviglia_2020 | irrelevant | 0 | 0 | The paper is a narrative review of therapeutic strategies for Hepatitis D and does not report any pharmacokinetic parameters or quantitative disposition data for Myrcludex B. |
| popPK | Cui_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of silybin liposomes, with Myrcludex B used only as a targeting ligand, not as the subject drug for PK parameter extraction. |
| popPK | Donkers_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic screening for NTCP inhibitors and viral entry blockers; it does not report any pharmacokinetic disposition parameters (CL, V, ka, t1/2) for Myrcludex B. |
| popPK | Donkers_2020 | irrelevant | 2 | 0 | The study uses Myrcludex B as a functional NTCP inhibitor to study metabolic effects (obesity, GLP-1) rather than reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for the drug itself. |
| popPK | Giersch_2019 | irrelevant | 0 | 0 | The study investigates the persistence of Hepatitis Delta Virus in cell lines and mice, using Myrcludex-B only as an entry inhibitor, and does not report any pharmacokinetic parameters for the drug. |
| popPK | Goh_2020 | irrelevant | 0 | 0 | The study is an in-vitro mass spectrometric screening assay for HBV entry inhibitors reporting IC50 values, not a pharmacokinetic study of myrcludex_b. |
| popPK | Lempp_2019 | irrelevant | 0 | 0 | The paper is an in-vitro cell culture study characterizing the antiviral efficacy (IC50) and mode of action of Myrcludex B on Hepatitis D Virus, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for the drug. |
| popPK | Rizzetto_2018 | irrelevant | 0 | 0 | The paper is a narrative review discussing therapeutic mechanisms and clinical outcomes for Hepatitis D treatment, reporting no quantitative pharmacokinetic parameters for Myrcludex B. |
| PGx | Schieck_2013 | not_relevant | 0 | 0 | The paper describes the mechanism of hepatic targeting and species specificity of Myrcludex B in animal models but does not report any genetic variants or pharmacogenomic effects on its pharmacokinetic or pharmacodynamic parameters. |
| popPK | Shepperson_2021 | irrelevant | 0 | 0 | This is an in-vitro chemical synthesis and mechanism study reporting IC50 values, not a pharmacokinetic study with disposition parameters. |
| popPK | Slijepcevic_2015 | irrelevant | 1 | 0 | The study focuses on bile acid transport and Myrcludex B binding mechanisms in knockout mice, reporting no quantitative pharmacokinetic parameters (CL, V, ka) for Myrcludex B. |
| popPK | Soriano_2017 | irrelevant | 0 | 0 | The paper is a review of Hepatitis D and HIV comorbidities discussing Myrcludex-B's mechanism and clinical results, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for the drug. |
| PGx | Takemori_2022 | not_relevant | 0 | 0 | The paper describes the development of a monoclonal antibody against NTCP and compares its efficacy to myrcludex B, but does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Uhl_2014 | irrelevant | 4 | 2 | This is a review article that mentions half-life values for myrcludex_b in mice, rats, and beagles, but lacks a dedicated PK study, compartmental model, or clear extraction of quantitative disposition parameters for a specific subject population. |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The paper discusses bulevirtide and lonafarnib regarding their efficacy against different viral genotypes, but does not contain any information or data regarding myrcludex_b. |
| popPK | Wisskirchen_2019 | irrelevant | 0 | 0 | The paper is an immunological study investigating T-cell therapy for Hepatitis B, using Myrcludex B only as a co-treatment agent without reporting any pharmacokinetic parameters for it. |
| popPK | Witzigmann_2019 | irrelevant | 0 | 0 | The paper investigates lipid nanoparticles for liver targeting in zebrafish and mice, not the pharmacokinetics of the drug myrcludex_b. |
| popPK | Yang_2021 | irrelevant | 0 | 0 | The study is an in-vitro pharmacodynamic screening of antiviral drugs against HBV, reporting efficacy metrics (EC50, CC50) rather than population pharmacokinetic parameters for myrcludex_b. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper is a review on Hepatitis D virus persistence and interferon responses, containing no pharmacokinetic data for myrcludex_b. |
| popPK | Zhu_2023 | irrelevant | 3 | 6 | The study reports non-compartmental PK parameters (AUC, Cmax, Cl/F, t1/2) for bulevirtide (Myrcludex B), but lacks a population PK or compartmental model with specific volume (V) or intercompartmental clearance (Q) parameters. |
| PGx | Zhu_2023 | not_relevant | 3 | 4 | The paper analyzes the impact of SLCO1B1 genotypes on the PK of the marker substrate pravastatin in the context of a drug-drug interaction with bulevirtide, but does not report pharmacogenomic effects on the PK/PD of bulevirtide itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmyrcludex_b%5D&amp;body=Drug%3A%20myrcludex_b%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_myrcludex_b%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
