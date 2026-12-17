<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Phellinus linteus mycelium&quot;}]"></div>

# Phellinus linteus mycelium

- **generic name:** Phellinus linteus mycelium
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14282](https://go.drugbank.com/drugs/DB14282) · **PubChem:** none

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
| 2026-12-15 10:03 | 15:41 | 0/0/0 | 0/0/0 | 0/0/0 | 484,943/41,675 | einfracz / qwen3.8-27b | 18 | 14/4 | 18/0 | 0 |

## Coverage

- **PubMed hits:** 24 matched, 34 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Nile_2017.pdf` | Nile SH et al., Utilization of quercetin and quercetin…, Food chemistry (2017) | pd | 4 | [10.1016/j.foodchem.2017.05.043](https://doi.org/10.1016/j.foodchem.2017.05.043) | [28554615](https://www.ncbi.nlm.nih.gov/pubmed/28554615) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 10:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agea_2024 | irrelevant | 0 | 0 | The paper is a computational cheminformatics study on glucocorticoid receptor ligands and does not involve phellinus_linteus_mycelium or pharmacokinetics. |
| popPK | Ansu_2023 | irrelevant | 0 | 0 | The study investigates magnesium bioavailability and dietary intake, not the pharmacokinetics of phellinus_linteus_mycelium. |
| popPK | Backes_2009 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the PET tracer 18F-FLT in human brain tumors, not the drug phellinus_linteus_mycelium. |
| popPK | Crowcroft_1971 | irrelevant | 0 | 0 | The paper is a neurophysiology study on guinea-pig colon ganglia and does not involve phellinus_linteus_mycelium or pharmacokinetics. |
| popPK | Gaudêncio_2023 | irrelevant | 0 | 0 | The paper is a review on natural product discovery methods and does not contain pharmacokinetic data for Phellinus linteus mycelium. |
| popPK | Grahl_2021 | irrelevant | 0 | 0 | The paper is a molecular docking study for SARS-CoV-2 drug repositioning and does not involve phellinus_linteus_mycelium or report any pharmacokinetic parameters. |
| PGx | Haney_2023 | not_relevant | 0 | 0 | The paper discusses Alzheimer's disease genetics and lipid metabolism, not the pharmacokinetics or pharmacodynamics of Phellinus linteus mycelium. |
| PGx | Heuer_2026 | not_relevant | 0 | 0 | The paper investigates the pathogenesis of Alzheimer's disease via ABCA7 mutations in microglia and does not mention phellinus_linteus_mycelium or any pharmacokinetic/pharmacodynamic parameters of a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper is a metagenomic study of antibiotic resistance genes in wastewater treatment plants and contains no pharmacokinetic data for Phellinus linteus mycelium. |
| popPK | Ide_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for caffeine, not phellinus_linteus_mycelium. |
| popPK | James_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for glucagon, not phellinus_linteus_mycelium. |
| popPK | Kumar_2026 | irrelevant | 0 | 0 | The paper describes a machine learning framework for molecular representation (Chemical Dice Integrator) and does not report pharmacokinetic parameters for phellinus_linteus_mycelium. |
| popPK | Lee_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for eculizumab and its biosimilar SB12, not for phellinus_linteus_mycelium. |
| popPK | Ma_1996 | irrelevant | 0 | 0 | The paper studies opioid peptide modulation of mechanosensory pathways in guinea-pig ganglia and does not involve phellinus_linteus_mycelium or pharmacokinetics. |
| popPK | Madureira_2026 | irrelevant | 0 | 0 | The paper is a study on the stability of blood gas and electrolyte measurements in dairy cattle samples over time, and does not involve the drug phellinus_linteus_mycelium or any pharmacokinetic modeling. |
| popPK | Maloney_2025 | irrelevant | 0 | 0 | The paper investigates LRRK2 and lysosomal lipids in Parkinson's disease, not the pharmacokinetics of phellinus_linteus_mycelium. |
| popPK | Matsuhisa_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glucagon, not phellinus_linteus_mycelium. |
| PGx | Müller_2019 | not_relevant | 0 | 0 | The paper studies indolic defense compounds in Arabidopsis thaliana and does not involve phellinus_linteus_mycelium or human pharmacogenomics. |
| popPK | Nahata_1995 | irrelevant | 0 | 0 | The paper discusses pharmacokinetics of vancomycin, carboplatin, etoposide, and diltiazem, but contains no data for phellinus_linteus_mycelium. |
| popPK | Nasu_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of nasal glucagon, not phellinus_linteus_mycelium. |
| popPK | Nile_2017 | irrelevant | 0 | 0 | The study focuses on the antioxidant and enzyme inhibitory properties of quercetin from onion waste, not the pharmacokinetics of Phellinus linteus mycelium. |
| popPK | Owen_2025 | irrelevant | 0 | 0 | The paper is a sports medicine study on head acceleration events in rugby and contains no pharmacokinetic data for phellinus_linteus_mycelium. |
| popPK | Paolini_2022 | irrelevant | 0 | 0 | The study investigates sedation in cats using dexmedetomidine, ketamine, and midazolam, not phellinus_linteus_mycelium. |
| popPK | Plaza-Díaz_2022 | irrelevant | 0 | 0 | The paper is a study on gut microbiota and diet in rats, with no mention of phellinus_linteus_mycelium or pharmacokinetic parameters. |
| PGx | Soto-Mercado_2025 | not_relevant | 0 | 0 | The paper investigates Alzheimer's disease pathophysiology and does not mention phellinus_linteus_mycelium or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Spencer_1998 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on mouse colon smooth muscle and does not involve phellinus_linteus_mycelium or pharmacokinetic parameters. |
| popPK | Tanaka_2021 | irrelevant | 0 | 0 | The paper is a study on glioma immunology and microglia markers, containing no pharmacokinetic data for phellinus_linteus_mycelium. |
| popPK | Tom_2019 | irrelevant | 0 | 0 | The paper studies the mechanism of action of gedunin in cell lines and does not involve phellinus_linteus_mycelium or pharmacokinetic parameters. |
| popPK | Wåhlin-Boll_1982 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glipizide, not phellinus_linteus_mycelium. |
| popPK | Xia_2026 | irrelevant | 0 | 0 | The paper is a review of magnesium sulfate pharmacokinetics and clinical use, not a study of phellinus_linteus_mycelium. |
| PGx | Xing_2013 | not_relevant | 0 | 0 | The paper analyzes the gut microbiome of turbot fish and does not mention phellinus_linteus_mycelium or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Yoshida_2002 | irrelevant | 0 | 0 | The study investigates the mechanism of action of SI-27 on matrix metalloproteinases in glioma cells and does not involve phellinus_linteus_mycelium or pharmacokinetic parameters. |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |
| PGx | van_2026 | not_relevant | 0 | 0 | The paper investigates the interaction between TREM2 and PLCG2 in microglia regarding lipid signaling and does not involve the drug phellinus_linteus_mycelium. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphellinus_linteus_mycelium%5D&amp;body=Drug%3A%20phellinus_linteus_mycelium%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phellinus_linteus_mycelium%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
