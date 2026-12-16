<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Equisetum arvense top&quot;}]"></div>

# Equisetum arvense top

- **generic name:** Equisetum arvense top
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14349](https://go.drugbank.com/drugs/DB14349) · **PubChem:** none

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
| 2026-12-12 16:06 | 7:59 | 0/0/0 | 0/0/0 | 0/0/0 | 300,787/7,688 | einfracz / qwen3.8-27b | 11 | 6/5 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 33 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yeganegi_2018.pdf` | Yeganegi M et al., Equisetum telmateia extracts: Chemical…, Microbial pathogenesis (2018) | pd | 4 | [10.1016/j.micpath.2018.01.014](https://doi.org/10.1016/j.micpath.2018.01.014) | [29331369](https://www.ncbi.nlm.nih.gov/pubmed/29331369) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 16:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Albuquerque_2024 | irrelevant | 0 | 0 | The study evaluates the in vitro antileishmanial and cytotoxic activity of Equisetum arvense extracts, not its pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Almasoud_2022 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic/cytotoxicity analysis of plant extracts on cancer cells, not a pharmacokinetic study of equisetum_arvense_top as a drug. |
| popPK | Andrade-Cetto_2008 | irrelevant | 0 | 0 | The study investigates alpha-glucosidase inhibition and glucose levels in rats, not the pharmacokinetic disposition parameters (CL, V, etc.) of equisetum_arvense_top. |
| popPK | Carraz_2015 | irrelevant | 0 | 0 | The paper is an in-vitro study of medicinal plant extracts on cancer cells and does not involve the drug equisetum_arvense_top or any pharmacokinetic parameters. |
| popPK | Chahardoli_2026 | irrelevant | 0 | 0 | The paper focuses on the synthesis and biological properties of quercetin-stabilized gold nanoparticles, not the pharmacokinetics of *equisetum_arvense_top*. |
| popPK | Dikici_2025 | irrelevant | 0 | 0 | The paper is an in-vitro phytochemical and antioxidant/antioxidant study of Equisetum ramosissimum extract, not a pharmacokinetic study, and Equisetum arvense top is not the subject drug. |
| popPK | Jin_2014 | irrelevant | 0 | 0 | The paper is a phytochemical study on Equisetum hyemale isolation and cytotoxicity, not a pharmacokinetic study of Equisetum arvense. |
| popPK | Khadka_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on phytochemical profiling and biological activities (antioxidant, antimicrobial, enzyme inhibition) of plant extracts, including Equisetum debile, and contains no pharmacokinetic data. |
| popPK | Main_2017 | irrelevant | 0 | 0 | The study investigates the accumulation of neonicotinoid insecticides in Equisetum arvense (a wetland plant) rather than the pharmacokinetics of Equisetum arvense as a drug in an animal or human subject. |
| PGx | Mazzari_2022 | not_relevant | 0 | 0 | The paper investigates the in vitro effects of herbal extracts on metabolic targets, but does not report any pharmacogenomic effects (gene variant-specific changes) on a PK/PD parameter. |
| popPK | Mekhfi_2004 | irrelevant | 0 | 0 | The paper reports in vitro anti-aggregant properties and IC50 values for Equisetum arvense extracts, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Mimica-Dukic_2008 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant activity and phytochemical analysis of Equisetum arvense extracts, not pharmacokinetic parameters. |
| popPK | Minutti-Calva_2025 | irrelevant | 0 | 0 | The paper focuses on phytochemical profiling, in vitro bioactivity, and in silico ADMET predictions for Equisetum hyemale (not equisetum_arvense_top), lacking any empirical population pharmacokinetic parameters (CL, V, ka) or compartmental models. |
| popPK | Oh_2004 | irrelevant | 0 | 0 | The study reports in-vitro hepatoprotective and free radical scavenging activities of isolated compounds from Equisetum arvense, with no pharmacokinetic parameters. |
| popPK | Olazarán-Santibañez_2021 | irrelevant | 0 | 0 | The paper studies Equisetum myriochaetum (a different species) in vitro for antioxidant/antiproliferative activity and contains no pharmacokinetic data for Equisetum arvense. |
| popPK | Pouny_2011 | irrelevant | 0 | 0 | The paper describes the isolation of compounds from *Equisetum fluviatile* and their cytotoxic effects in vitro, containing no pharmacokinetic data for *Equisetum arvense*. |
| popPK | Radojevic_2012 | irrelevant | 0 | 0 | The paper investigates the in vitro antioxidant and antimicrobial properties of Equisetum telmateia extracts and does not report any pharmacokinetic parameters for equisetum_arvense_top. |
| popPK | Ranjbar_2026 | irrelevant | 0 | 0 | The study focuses on the morphological and phytochemical characterization of Equisetum arvense plants (HPLC phenolic content, antioxidant activity), not on the pharmacokinetic disposition of the drug. |
| popPK | Sarkar_2024 | irrelevant | 0 | 0 | The paper is a toxicity study of a different plant species (Equisetum diffusum) and does not report population-pharmacokinetic parameters for equisetum_arvense_top. |
| popPK | Shimada_2026 | irrelevant | 0 | 0 | The paper reports on the isolation and glutaminase inhibitory activity of a compound from Equisetum arvense, containing no pharmacokinetic data. |
| popPK | Sissi_2026 | irrelevant | 0 | 0 | The paper reports in vitro chemical characterization, antioxidant assays, and antimicrobial activity (MIC/MBC) of Equisetum essential oil/extract, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Uriostegui-Pena_2025 | irrelevant | 0 | 0 | The paper investigates glucose oxidase-loaded silica nanoparticles for ovarian cancer and mentions Equisetum myriochaetum (not E. arvense) only as the source of the silica carrier, containing no pharmacokinetic data for the plant itself. |
| popPK | Varrassi_2025 | irrelevant | 0 | 0 | The paper is a narrative review of Palmitoylethanolamide (PEA) and does not report quantitative pharmacokinetic parameters for equisetum_arvense_top, which is only mentioned as part of a formulation name (Equisetum-PEA) in the context of PEA delivery. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study on antioxidant and cytotoxic properties of Equisetum arvense extract, with no pharmacokinetic or disposition parameters reported. |
| popPK | Yeganegi_2018 | irrelevant | 0 | 0 | The study focuses on the chemical composition and antimicrobial/antioxidant activity of Equisetum telmateia, not the pharmacokinetics of equisetum_arvense_top. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The paper describes the isolation of an adenosine deaminase inhibitor from a plant endophyte and does not report any pharmacokinetic parameters for equisetum_arvense_top. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bequisetum_arvense_top%5D&amp;body=Drug%3A%20equisetum_arvense_top%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_equisetum_arvense_top%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
