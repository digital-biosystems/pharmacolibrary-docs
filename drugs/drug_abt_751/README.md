<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ABT-751&quot;}]"></div>

# ABT-751

- **generic name:** ABT-751
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12254](https://go.drugbank.com/drugs/DB12254) · **PubChem:** [CID 3035714](https://pubchem.ncbi.nlm.nih.gov/compound/3035714)
- **molar mass:** 371.41 g/mol (C18H17N3O4S) — DrugBank

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SULT1A1** | `Q27` · CL/F | metabolism | [Innocenti_2013](drugs/drug_abt_751/pgx_Innocenti_2013_SULT1A1_Q27.md) | Innocenti F et al., Preclinical discovery of candidate gene…, Pharmacogenetics and genomi… (2013) | [10.1097/FPC.0b013e3283623e81](https://doi.org/10.1097/FPC.0b013e3283623e81) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A4** | `Q37` · Ctrough | metabolism | [Innocenti_2013](drugs/drug_abt_751/pgx_Innocenti_2013_UGT1A4_Q37.md) | Innocenti F et al., Preclinical discovery of candidate gene…, Pharmacogenetics and genomi… (2013) | [10.1097/FPC.0b013e3283623e81](https://doi.org/10.1097/FPC.0b013e3283623e81) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **UGT1A8** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | metabolism | [Innocenti_2013](drugs/drug_abt_751/pgx_Innocenti_2013_UGT1A8_Q100.md) | Innocenti F et al., Preclinical discovery of candidate gene…, Pharmacogenetics and genomi… (2013) | [10.1097/FPC.0b013e3283623e81](https://doi.org/10.1097/FPC.0b013e3283623e81) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes and ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=abt_751).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `SULT1A1` metabolism, `UGT1A4` metabolism | PGx paper |
| metabolism | small intestine | `SULT1A1` metabolism | PGx paper |

<sub>Actors without a tissue in the table: TUBB (inhibitor), TUBB1 (inhibitor), TUBB2A (inhibitor), TUBB2B (inhibitor), TUBB3 (inhibitor), TUBB4A (inhibitor), TUBB4B (inhibitor), TUBB6 (inhibitor), TUBB8 (inhibitor), TUBB8B (inhibitor), UGT1A8 (metabolism).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:54 | 5:16 | 0/0/0 | 0/0/0 | 0/0/3 | 98,780/6,994 | einfracz / qwen4.0-35b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 30 matched, 31 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cho_2007.pdf` | Cho SY et al., Plasma and cerebrospinal fluid pharmaco…, Cancer chemotherapy and pha… (2007) | popPK | 8 | [10.1007/s00280-006-0402-7](https://doi.org/10.1007/s00280-006-0402-7) | [17187251](https://pubmed.ncbi.nlm.nih.gov/17187251) | Non-compartmental PK parameters (CL, Vss, MRT, t½) for ABT-751 are reported with numeric values directly in the abstract text. |
| `Fox_2010.pdf` | Fox E et al., Pharmacokinetics of orally administered…, Cancer chemotherapy and pha… (2010) | popPK | 8 | [10.1007/s00280-009-1218-z](https://doi.org/10.1007/s00280-009-1218-z) | [20044751](https://pubmed.ncbi.nlm.nih.gov/20044751) | Reports non-compartmental PK parameters (CL, t½, AUC, Cmax) for ABT-751 in children; no population-PK model or full parameter table is provided in the evidence. |
| `Hande_2006.pdf` | Hande KR et al., The pharmacokinetics and safety of ABT-…, Clinical cancer research :… (2006) | popPK | 7 | [10.1158/1078-0432.CCR-05-2159](https://doi.org/10.1158/1078-0432.CCR-05-2159) | [16675578](https://pubmed.ncbi.nlm.nih.gov/16675578) | This is a phase 1 PK study of ABT-751 in humans reporting dose-proportionality, Tmax, and accumulation, but no quantitative PK parameter values (CL, V, t1/2, AUC) are present in the provided evidence — they likely reside in tables/figures not included. |

<sub>queue written 2026-12-16 13:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cui_2019 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper reporting antitumor GI50 values; ABT-751 is only used as a comparator compound, and no pharmacokinetic or disposition parameters are reported. |
| popPK | Elmeligie_2017 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper reporting IC50 values for tubulin polymerization inhibition and cytotoxicity of ABT-751 analogs in vitro; no pharmacokinetic or disposition parameters are reported. |
| popPK | Hande_2006 | relevant | 7 | 2 | This is a phase 1 PK study of ABT-751 in humans reporting dose-proportionality, Tmax, and accumulation, but no quantitative PK parameter values (CL, V, t1/2, AUC) are present in the provided evidence — they likely reside in tables/figures not included. |
| popPK | Innocenti_2013 | relevant | 5 | 3 | This is a clinical pharmacogenetic study of ABT-751 PK in 47 cancer patients, but it reports only percent changes in clearance/AUC by genotype and references Table 4 (PK parameters) and figures that are not included in the provided evidence; no absolute CL, V, or t½ values are present. |
| popPK | Ma_2012 | irrelevant | 1 | 0 | This is a phase I clinical trial focused on MTD, DLTs, and efficacy of ABT-751 with carboplatin; no quantitative pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported in the provided evidence. |
| popPK | Mahgoub_2024 | irrelevant | 0 | 0 | This is an in vitro study of ABT-751's anti-proliferative activity and drug efflux transporter interactions in melanoma cell lines, with no pharmacokinetic disposition parameters reported. |
| popPK | Meany_2010 | irrelevant | 1 | 0 | This is a clinical outcome and in vitro pharmacodynamic study; no quantitative pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for ABT-751. |
| popPK | Michels_2010 | irrelevant | 4 | 1 | The paper mentions PK data for ABT-751 but only states it was "similar to reported literature" without providing any quantitative PK parameter values (CL, V, Cmax, AUC, t1/2, etc.) in the extracted evidence. |
| popPK | Rudek_2006 | irrelevant | 2 | 0 | This is a bioanalytical method validation paper for an LC-MS/MS assay; no quantitative PK parameters (CL, V, Q, ka, half-life) are reported in the provided evidence. |
| popPK | Rudek_2016 | relevant | 5 | 3 | This is a clinical PK study of ABT-751 in human patients with noncompartmental parameters (Cmax, Tmax, AUCτ) reported, but the actual numeric values reside in Table 3 which is not included in the provided evidence — only column headers and footnotes are visible. |
| PGx | Rudek_2016 | not_relevant | 2 | 3 | The paper identifies UGT enzymes (UGT1A8, UGT1A4, UGT1A1) involved in ABT-751 metabolism but does not report any pharmacogenomic effect — no comparison of PK/PD parameters across different genotypes or phenotypes of metabolizing enzymes. |
| popPK | Rudin_2011 | irrelevant | 3 | 1 | ABT-751 is studied as a combination agent with pemetrexed; PK analysis is limited to drug-drug interaction assessment with no quantitative disposition parameters (CL, V, Q, ka) reported in the provided evidence. |
| popPK | Segaoula_2016 | irrelevant | 0 | 0 | This is a medicinal chemistry/synthesis paper focused on novel tricyclic analogues of ABT-751; ABT-751 is used only as a reference comparator, and no pharmacokinetic or disposition parameters are reported. |
| popPK | Silver_2012 | irrelevant | 4 | 1 | The paper mentions serum pharmacokinetics as an endpoint but no quantitative PK parameter values (CL, V, t½, etc.) are present in the provided evidence. |
| popPK | Varga_2020 | irrelevant | 0 | 0 | The paper studies GDC-0994, an ERK1/2 inhibitor, not abt_751; abt_751 is not mentioned anywhere in the evidence. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | This is an in-vitro cell study on docetaxel-resistant breast cancer cells; ABT-751 is merely one of several tested compounds with no pharmacokinetic parameters reported. |
| PGx | Wang_2017 | not_relevant | 0 | 0 | ABT-751 is only mentioned in passing as a colchicine-site binding agent to which docetaxel-resistant cells are more sensitive; no pharmacogenomic variant/genotype effect on a PK or PD parameter of ABT-751 is reported. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | ABT-751 is used only as a structural template for designing new compounds; no pharmacokinetic parameters for ABT-751 are reported. |
| popPK | Wu_2020 | irrelevant | 0 | 0 | ABT-751 is only mentioned as a comparator drug; the paper is a medicinal chemistry/synthesis study with no pharmacokinetic parameters for ABT-751. |
| PGx | Yee_2005 | not_relevant | 3 | 2 | A TUBB SNP (Ala185Thr) is mentioned as a previously undescribed finding in 3 patients, but no quantitative effect on any PK or PD parameter of ABT-751 is reported or analyzed. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | This is a medicinal chemistry paper about novel antitumor compounds; ABT-751 is only mentioned as a comparator drug, and no pharmacokinetic parameters are reported for it. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Babt_751%5D&amp;body=Drug%3A%20abt_751%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_abt_751%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
