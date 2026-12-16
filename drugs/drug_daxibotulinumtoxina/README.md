<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;DaxibotulinumtoxinA&quot;}]"></div>

# DaxibotulinumtoxinA

- **generic name:** DaxibotulinumtoxinA
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17929](https://go.drugbank.com/drugs/DB17929) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Botulinum_toxin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Rahman_2026_muscle_response](drugs/drug_daxibotulinumtoxina/pd_Rahman_2026_muscle_response.md) | muscle response ← daxibotulinumtoxinA · target-mediated drug disposition | — | Rahman E et al., Challenging Interchangeability: Dynamic…, Aesthetic plastic surgery (2026) | [10.1007/s00266-026-05700-x](https://doi.org/10.1007/s00266-026-05700-x) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 23:36 | 7:36 | 0/0/0 | 1/0/0 | 0/0/0 | 308,247/10,730 | einfracz / qwen3.8-27b | 12 | 10/2 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 38 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rahman_2026.pdf` | Rahman E et al., Challenging Interchangeability: Dynamic…, Aesthetic plastic surgery (2026) | pd | 4 | [10.1007/s00266-026-05700-x](https://doi.org/10.1007/s00266-026-05700-x) | [41709018](https://www.ncbi.nlm.nih.gov/pubmed/41709018) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-12 23:35 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aoki_2006 | irrelevant | 0 | 0 | The paper is a review discussing preclinical efficacy and safety models (mouse) for botulinum toxin formulations, not a pharmacokinetic study reporting quantitative disposition parameters for daxibotulinumtoxina. |
| popPK | Behr-Roussel_2012 | irrelevant | 0 | 0 | The study focuses on Dysport (abobotulinumtoxinA) and Botox (onabotulinumtoxinA) in rats and does not involve daxibotulinumtoxina or report any pharmacokinetic parameters for it. |
| popPK | Bloom_2016 | irrelevant | 0 | 0 | The paper is a clinical review regarding cosmetic use of abobotulinumtoxinA and contains no pharmacokinetic data for daxibotulinumtoxina. |
| popPK | Brown_2013 | irrelevant | 0 | 0 | The paper is a comparative potency and antigenicity bioassay of two other botulinum toxin products (incobotulinumtoxinA and onabotulinumtoxinA) in mice, not a pharmacokinetic study of daxibotulinumtoxina. |
| popPK | Byun_2022 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study comparing three different BoNT/A products (Botox, Xeomin, Coretox) and does not mention or report pharmacokinetic parameters for daxibotulinumtoxina. |
| popPK | Castelão_2017 | irrelevant | 0 | 0 | This is a systematic review of clinical efficacy for cervical dystonia, not a pharmacokinetic study, and it does not report PK parameters for daxibotulinumtoxina. |
| popPK | Chernoff_2023 | irrelevant | 0 | 0 | The paper is a cosmetic study on exosomes and calcium hydroxylapatite, and botulinum toxin (Xeomin) is only a minor component of the topical mixture, not the subject of pharmacokinetic analysis. |
| popPK | Costa_2005 | irrelevant | 0 | 0 | The paper is a clinical review on the efficacy and safety of Botulinum toxin type A for cervical dystonia and does not report any pharmacokinetic parameters for daxibotulinumtoxina. |
| popPK | Farhan_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of botulinum toxin (Dysport) for radioprotection, not a pharmacokinetic study, and contains no PK parameters like clearance or volume. |
| popPK | Giuliano_2025 | irrelevant | 0 | 0 | The study investigates the efficacy and safety of incobotulinumtoxinA (not daxibotulinumtoxina) and does not report any pharmacokinetic parameters. |
| popPK | Honndorf_2026 | irrelevant | 1 | 0 | The study is a comparative efficacy/pharmacodynamics study using functional paralysis scores (DAS) and qualitative spread imaging, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka, t1/2 linked to concentration-time data) for daxibotulinumtoxina. |
| popPK | Honndorf_2026_2 | irrelevant | 0 | 0 | The text is a letter to the editor discussing a preclinical comparison of botulinum toxin products (INCO, RELA, DAXI) focusing on bioactivity, protein content, and toxicity, without reporting any quantitative pharmacokinetic parameters (CL, V, etc.). |
| popPK | Hyman_2000 | irrelevant | 0 | 0 | This is a clinical efficacy study for Dysport (abobotulinumtoxinA) and does not report pharmacokinetic parameters for daxibotulinumtoxina. |
| popPK | Jost_2014 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study for Dysport (abobotulinumtoxinA) and does not report pharmacokinetic parameters for daxibotulinumtoxina (Daxi). |
| popPK | Kang_2021 | irrelevant | 0 | 0 | The study focuses on BoNT/A1 (not daxibotulinumtoxina) and reports pharmacodynamic (tumor growth) parameters rather than pharmacokinetic disposition parameters for the target drug. |
| popPK | Mastrorilli_2023 | irrelevant | 0 | 0 | This is a preclinical efficacy study of Xeomin (incobotulinumtoxinA) in mice for spinal cord injury, reporting behavioral and histological outcomes, not quantitative pharmacokinetic parameters (CL, V, half-life) for daxibotulinumtoxina. |
| popPK | Papavasiliou_2012 | irrelevant | 0 | 0 | The study assesses treatment consistency and clinical outcomes in children with spasticity using commercial botulinum toxin products (Botox/Dysport), not daxibotulinumtoxina, and reports no pharmacokinetic parameters. |
| popPK | Poewe_1998 | irrelevant | 0 | 0 | The study is a clinical efficacy and dose-ranging trial for Dysport (abobotulinumtoxinA), not a pharmacokinetic study for daxibotulinumtoxina. |
| popPK | Polak_2002 | irrelevant | 0 | 0 | The study investigates clinical dose-response and gait outcomes for botulinum toxin A (Dysport), not the pharmacokinetic disposition parameters for daxibotulinumtoxina. |
| popPK | Pons_2019 | irrelevant | 0 | 0 | The paper reports pharmacodynamic effects (CMAP inhibition) of a different drug (recombinant botulinum toxin E) compared to abobotulinumtoxinA, and does not report pharmacokinetic parameters for daxibotulinumtoxina. |
| popPK | Rahman_2025 | irrelevant | 0 | 0 | The paper is an in silico computational modeling study focusing on diffusion and injection volumes, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume of distribution. |
| PGx | Rahman_2025 | not_relevant | 0 | 0 | The study focuses on in-silico diffusion modelling and injection volumes for different formulations, containing no pharmacogenomic data or genetic variants. |
| popPK | Rahman_2026 | irrelevant | 0 | 0 | The study describes a pharmacodynamic (PD) model for dose conversion of botulinum toxins, not a pharmacokinetic (PK) model with disposition parameters (CL, V, ka). |
| popPK | Rahman_2026_2 | irrelevant | 0 | 0 | The paper is a computational simulation model focusing on pharmacodynamics and immunogenicity, and does not report quantitative pharmacokinetic disposition parameters (such as clearance, volume, or half-life with volume) for daxibotulinumtoxinA. |
| popPK | Rodrigues_2020 | irrelevant | 0 | 0 | This is a clinical efficacy and safety review for botulinum toxin A in cervical dystonia, not a pharmacokinetic study, and does not focus on daxibotulinumtoxina. |
| popPK | Rodrigues_2021 | irrelevant | 0 | 0 | This is a Cochrane review comparing the clinical efficacy of botulinum toxin type A against anticholinergics for cervical dystonia; it does not report pharmacokinetic parameters or population-PK models. |
| popPK | Rupp_2020 | irrelevant | 0 | 0 | The paper studies the potency of incobotulinumtoxinA and onabotulinumtoxinA, not daxibotulinumtoxina, and focuses on pharmacodynamic assays (EC50, ID50) rather than pharmacokinetic disposition parameters. |
| popPK | Rystedt_2008 | irrelevant | 0 | 0 | The paper is a clinical efficacy study investigating the anhidrotic effect of botulinum toxin products (Botox, Dysport, Neurobloc) and does not report any pharmacokinetic parameters for daxibotulinumtoxina. |
| popPK | Rystedt_2008_2 | irrelevant | 0 | 0 | The study compares the dose-response and efficacy of Dysport and Botox for hyperhidrosis but does not report pharmacokinetic parameters (CL, V, t1/2, etc.) for daxibotulinumtoxina. |
| popPK | Rystedt_2013 | irrelevant | 0 | 0 | The study compares the efficacy of four different botulinum toxin products (Botox, Xeomin, Dysport, and NeuroBloc) in humans, does not involve daxibotulinumtoxina, and reports sweat reduction metrics rather than pharmacokinetic parameters. |
| popPK | Ståhl_2026 | irrelevant | 0 | 0 | The paper is a correspondence criticizing a comparative study of other botulinum toxins (relabotulinumtoxinA and incobotulinumtoxinA) and does not contain any pharmacokinetic data or parameters for daxibotulinumtoxinA. |
| popPK | Wohlfarth_1997 | irrelevant | 0 | 0 | The paper compares the efficacy and potency (units) of two botulinum toxin A products using CMAP and in vitro potency assays, but does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for the subject drug. |
| popPK | Zeuner_2016 | irrelevant | 0 | 0 | The study focuses on incobotulinumtoxinA, which is a different drug than daxibotulinumtoxina. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdaxibotulinumtoxina%5D&amp;body=Drug%3A%20daxibotulinumtoxina%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_daxibotulinumtoxina%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
