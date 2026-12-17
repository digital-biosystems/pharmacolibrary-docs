<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Threonine&quot;}]"></div>

# D-Threonine

- **generic name:** D-Threonine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03700](https://go.drugbank.com/drugs/DB03700) · **PubChem:** [CID 90624](https://pubchem.ncbi.nlm.nih.gov/compound/90624)
- **molar mass:** 119.1192 g/mol (C4H9NO3) — DrugBank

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
| 2026-12-15 18:37 | 4:41 | 0/0/0 | 0/0/0 | 0/0/0 | 150,293/5,432 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 517 matched, 33 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bağ_2026.pdf` | Bağ F et al., Harnessing nature's building blocks: po…, Bioorganic chemistry (2026) | pd | 4 | [10.1016/j.bioorg.2025.109419](https://doi.org/10.1016/j.bioorg.2025.109419) | [41443017](https://www.ncbi.nlm.nih.gov/pubmed/41443017) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 18:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agarwal_2026 | irrelevant | 0 | 0 | The paper investigates NEK1 kinase variants in ALS and contains no pharmacokinetic data for d-threonine. |
| popPK | Batra_2026 | irrelevant | 0 | 0 | The paper describes in vitro immunotherapy using siRNA for lung cancer and does not involve d_threonine or pharmacokinetic modeling. |
| popPK | Behsaz_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a new antifungal peptide (edaphochelin A) and does not contain any pharmacokinetic data for d-threonine. |
| popPK | Bermúdez_2026 | irrelevant | 0 | 0 | The paper focuses on mechanistic modeling of drug combinations in colorectal cancer cell lines and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Bhagunde_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lecanemab and its effect on biomarkers, not the pharmacokinetics of d-threonine. |
| popPK | Duprat_2026 | irrelevant | 0 | 0 | The paper studies the mechanistic effects of quercetin on prostate cancer cells and does not involve d-threonine pharmacokinetics. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory update on the Qualified Presumption of Safety (QPS) for microorganisms and contains no pharmacokinetic data for d-threonine. |
| popPK | Fernandez_2025 | irrelevant | 0 | 0 | The paper reports population pharmacokinetics for capivasertib, not d-threonine. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper focuses on QSP modeling of BRAF-mutant NSCLC and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Jamshasb_2026 | irrelevant | 0 | 0 | The study models nutrient requirements (intake levels) for broiler hens, not the pharmacokinetic disposition parameters (clearance, volume, etc.) of d-threonine. |
| popPK | Juric_2026 | irrelevant | 0 | 0 | The paper focuses on the antitumor activity and mechanisms of CDK2 inhibition in breast cancer and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Kittichaiworakul_2026 | irrelevant | 0 | 0 | The study investigates the effects of a plant extract on gut microbiota and obesity in rats, mentioning threonine only as a metabolic pathway in the microbiome, not as a subject drug for PK analysis. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper investigates the binding of europium probes to serum albumin and is unrelated to the pharmacokinetics of d-threonine. |
| popPK | Ling_2025 | irrelevant | 0 | 0 | The paper describes a clinical trial of an immunotherapeutic agent (CAN-3110) for glioblastoma and does not report pharmacokinetic parameters for d-threonine. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes a TRPV1 pentapeptide inhibitor for allergic skin disorders and does not report pharmacokinetic parameters for d-threonine. |
| popPK | Marinucci_2026 | irrelevant | 0 | 0 | The paper focuses on cancer signaling and drug combination strategies (silmitasertib/trametinib) and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Marques_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of salbutamol, not d-threonine. |
| popPK | Ogungbemiro_2026 | irrelevant | 0 | 0 | The paper is a computational tutorial on ADMET prediction for CDK2 inhibitors and does not involve d_threonine or report any experimental pharmacokinetic parameters for it. |
| popPK | Pearson_2026 | irrelevant | 0 | 0 | The study focuses on the metabolomic and lipidomic effects of retatrutide, not the pharmacokinetics of d-threonine. |
| popPK | Pozo_2026 | irrelevant | 0 | 0 | The paper focuses on glycine's role in hepatocyte maturation and xenobiotic metabolism, not the pharmacokinetics of d-threonine. |
| popPK | Roman_2026 | irrelevant | 0 | 0 | The study evaluates sodium valproate for cardiac surgery outcomes and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Sako_2026 | irrelevant | 0 | 0 | The paper describes a computational method for 3D molecular generation and drug design, containing no pharmacokinetic data for d-threonine. |
| popPK | Sim_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gaylussacin and its metabolite pinosylvic acid, not d-threonine. |
| popPK | Teruel_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and safety of capivasertib, not d_threonine. |
| popPK | Thomas_2022 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for isoniazid, not d_threonine. |
| popPK | Widiandani_2026 | irrelevant | 0 | 0 | The paper studies pinostrobin pentanoate in breast cancer cells and contains no data for d_threonine. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper focuses on PROTAC design and protein-protein interactions, containing no pharmacokinetic data for d-threonine. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is a computational network pharmacology study on Centella asiatica constituents in neurodegenerative diseases and does not report pharmacokinetic parameters for d_threonine. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for encorafenib, not d_threonine. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of arctigenin in hepatocellular carcinoma and does not report pharmacokinetic parameters for d-threonine. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a review of KRAS-targeted cancer therapies and does not contain any pharmacokinetic data for d_threonine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_threonine%5D&amp;body=Drug%3A%20d_threonine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_threonine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
