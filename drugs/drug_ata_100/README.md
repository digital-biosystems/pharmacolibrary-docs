<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ATA-100&quot;}]"></div>

# ATA-100

- **generic name:** ATA-100
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18329](https://go.drugbank.com/drugs/DB18329) · **PubChem:** none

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
| 2026-12-13 12:14 | 7:13 | 0/0/0 | 0/0/0 | 0/0/0 | 189,183/5,929 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 85 matched, 33 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anahtar_2026 | irrelevant | 0 | 0 | The paper describes the discovery of new antibiotics against Neisseria gonorrhoeae and does not report pharmacokinetic parameters for ata_100. |
| popPK | Baig_2026 | irrelevant | 0 | 0 | The paper is a systematic review of thyroid hormone disruption in rodents and does not report pharmacokinetic parameters for ata_100. |
| popPK | Bakr_2025 | irrelevant | 0 | 0 | The paper is a narrative review on precision medicine and does not contain any pharmacokinetic data or parameters for ata_100. |
| popPK | Bolaños_2026 | irrelevant | 0 | 0 | The paper describes an immunology study on TNFR1 expression and tumor microenvironment, containing no pharmacokinetic data for ata_100. |
| popPK | Cao_2026 | irrelevant | 0 | 0 | The paper focuses on HPV integration and transcriptional regulation, containing no pharmacokinetic data for ata_100. |
| popPK | Chu_2026 | irrelevant | 0 | 0 | The paper is a clinical study on hyperbaric oxygen therapy and immunosenescence, containing no pharmacokinetic data for ata_100. |
| popPK | Ding_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on hyperbaric oxygen toxicity and mitophagy in rats and cells, with no pharmacokinetic data for ata_100. |
| popPK | Duan_2024 | irrelevant | 0 | 0 | The paper describes a drug screening platform for pancreatic cancer and identifies perhexiline maleate as an inhibitor, but does not report pharmacokinetic parameters for ata_100. |
| popPK | Eslami_2022 | relevant | 9 | 2 | The paper describes a population PK model (TMDD) for atacicept in humans, but specific numeric parameter estimates (CL, V, etc.) are not listed in the provided text, only qualitative descriptions and references to figures/supplementary data. |
| popPK | Hanauer_2025 | irrelevant | 0 | 0 | The study focuses on adalimumab (ADA) pharmacokinetics in IBD patients, not ata_100. |
| popPK | Hoetzel_2026 | irrelevant | 0 | 0 | The paper describes the mechanism of a doxycycline riboswitch and does not involve the drug ata_100 or any pharmacokinetic parameters. |
| popPK | Jagasia_2025 | irrelevant | 0 | 0 | The paper describes an antisense oligonucleotide (rugonersen) for Angelman syndrome and does not mention or report pharmacokinetic parameters for the drug ata_100. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not ata_100. |
| popPK | Krishnan_2025 | irrelevant | 0 | 0 | The paper describes a deep learning approach for de novo antibiotic design and does not report pharmacokinetic parameters for ata_100. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for brentuximab vedotin and its metabolite MMAE, not for the target drug ata_100. |
| popPK | Mejdrová_2023 | irrelevant | 0 | 0 | The paper describes the discovery of constitutive androstane receptor agonists and does not report pharmacokinetic parameters for ata_100. |
| popPK | Mukherjee_2026 | irrelevant | 0 | 0 | The paper is a review on the pathogenic mechanisms and genetics of post-kala-azar dermal leishmaniasis and does not contain pharmacokinetic data for ata_100. |
| popPK | Oturkar_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study of tamoxifen's effect on ESR1/p53 signaling in breast cancer, not a pharmacokinetic study of ata_100. |
| popPK | Ouassaf_2026 | irrelevant | 0 | 0 | The paper is a computational network pharmacology and molecular docking study on TLR4 modulators for SARS-CoV-2 and Acinetobacter baumannii co-infection, with no mention of ata_100 or any pharmacokinetic parameters. |
| popPK | Pang_2025 | irrelevant | 0 | 0 | The paper is a single-cell transcriptomic study of lampreys and mice regarding Natterin and adipose tissue browning, with no mention of ata_100 or pharmacokinetic parameters. |
| popPK | Quartino_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for trastuzumab, not ata_100. |
| popPK | Sanches_2026 | irrelevant | 0 | 0 | The paper is a bioinformatics study on biomarkers for papillary thyroid cancer and does not report pharmacokinetic parameters for ata_100. |
| popPK | Spencer_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of anti-TNF agents (infliximab/adalimumab) in IBD patients, not ata_100. |
| popPK | Swaih_2025 | irrelevant | 0 | 0 | The paper describes the pharmacodynamic and efficacy profile of AZ14289671 in preclinical models but does not report quantitative pharmacokinetic parameters for ata_100. |
| popPK | Ternant_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for adalimumab, not ata_100. |
| popPK | Vaubel_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for navtemadlin, not ata_100. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes the discovery of novel opioid receptor agonists and their pharmacodynamic effects, containing no pharmacokinetic data for ata_100. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper describes cellular kinetics for idecabtagene vicleucel, not the drug ata_100. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bata_100%5D&amp;body=Drug%3A%20ata_100%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ata_100%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
