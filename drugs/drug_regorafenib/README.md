<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;regorafenib&quot;}]"></div>

# regorafenib

- **generic name:** regorafenib
- **ATC codes:** `L01EX05`
- **DrugBank:** [DB08896](https://go.drugbank.com/drugs/DB08896) · **PubChem:** [CID 11167602](https://pubchem.ncbi.nlm.nih.gov/compound/11167602)
- **molar mass:** 482.815 g/mol (C21H15ClF4N4O3) — DrugBank
- **groups:** approved, investigational

## About

Regorafenib is a protein kinase inhibitor used to treat gastrointestinal stromal tumors and colorectal cancers. It is administered orally as tablets. The drug is authorised in the European Union for colorectal neoplasms.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3891664](https://www.wikidata.org/wiki/Q3891664), [Wikipedia](https://en.wikipedia.org/wiki/Regorafenib?oldid=1355063551) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| regorafenib | parent | 482.815 | C21H15ClF4N4O3 | DrugBank | [11167602](https://pubchem.ncbi.nlm.nih.gov/compound/11167602) | Casanova_2023, Fu_2019, Keunecke_2020, Schmulenson_2022, Wan_2025 |
| 5'-deoxy-5-fluorocytidine (DFCR) | metabolite | — (mass units only) | — | — | — | — |
| 5'-deoxy-5-fluorouridine (DFUR) | metabolite | — (mass units only) | — | — | — | — |
| M-2 | metabolite | 498.817 | C21H15ClF4N4O4 | PubChem | [53491674](https://pubchem.ncbi.nlm.nih.gov/compound/53491674) | Schmulenson_2022 |
| M-5 | metabolite | — (mass units only) | — | — | — | — |
| regorafenib-glucuronide | metabolite | — (mass units only) | — | — | — | — |
| regorafenib-N-oxide | metabolite | — (mass units only) | — | — | — | — |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Keunecke_2020 · V1</text><circle cx="200.3" cy="30.0" r="4" fill="#ef6c00"><title>Keunecke_2020 · V1: 10.7 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Keunecke_2020 · V1/F</text><circle cx="200.3" cy="46.0" r="4" fill="#ef6c00"><title>Keunecke_2020 · V1/F: 10.7 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, gallbladder, trans…</sub> | [Keunecke_2020_nlmixr2lib_phase1](drugs/drug_regorafenib/Regorafenib_Keunecke2020_nlmixr2lib_phase1.md) | — | nonlinear / manual (no model) | 0 | Keunecke A et al., Population pharmacokinetics of regorafe…, British journal of clinical… (2020) | [10.1111/bcp.14334](https://doi.org/10.1111/bcp.14334) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, gallbladder, trans…</sub> | [↳ nlmixr2lib_phase3](drugs/drug_regorafenib/Regorafenib_Keunecke2020_nlmixr2lib_phase3.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q30 — no SI value to build from</sub> | [↳ reference](drugs/drug_regorafenib/Regorafenib_Keunecke2020_reference.md) | — | general linear (no model) | 12 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, fnor, finj1, finj2…</sub> | [Wan_2025_nlmixr2lib_qsp](drugs/drug_regorafenib/Regorafenib_Wan2025_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Wan (2025) | — |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Casanova_2023_regorafenib_72_mg_m2_concomitant_with_vi](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_72_mg_m2_concomitant_wi.md) | — | 1-compartment (no model) | 0 (+1 cov.) | Casanova M et al., Regorafenib plus Vincristine and Irinot…, Clinical cancer research :… (2023) | [10.1158/1078-0432.CCR-23-0257](https://doi.org/10.1158/1078-0432.CCR-23-0257) |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ regorafenib_72_mg_m2_sequential_with_vi](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_72_mg_m2_sequential_wit.md) | — | 1-compartment (no model) | 0 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ regorafenib_72_mg_m2_with_vi_con](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_72_mg_m2_with_vi_con.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ regorafenib_72_mg_m2_with_vi_seq](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_72_mg_m2_with_vi_seq.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ regorafenib_82_mg_m2_sequential_with_vi](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_82_mg_m2_sequential_wit.md) | — | 1-compartment (no model) | 0 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ regorafenib_82_mg_m2_with_vi_seq](drugs/drug_regorafenib/Regorafenib_Casanova2023_regorafenib_82_mg_m2_with_vi_seq.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ total](drugs/drug_regorafenib/Regorafenib_Casanova2023_total.md) | — | 1-compartment (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ total_2](drugs/drug_regorafenib/Regorafenib_Casanova2023_total_2.md) | — | 1-compartment (no model) | 0 (+1 cov.) |  |  |
| <span class="pk-rf" hidden data-species="mouse" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Fu_2019_reference](drugs/drug_regorafenib/Regorafenib_Fu2019_reference.md) | — | general linear (no model) | 10 | Fu Q et al., Interaction Between Sex and Organic Ani…, Clinical and translational… (2019) | [10.1111/cts.12630](https://doi.org/10.1111/cts.12630) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Schmulenson_2022_reference](drugs/drug_regorafenib/Regorafenib_Schmulenson2022_reference.md) | — | general linear (no model) | 12 | Schmulenson E et al., Population pharmacokinetic analyses of…, British journal of clinical… (2022) | [10.1111/bcp.15461](https://doi.org/10.1111/bcp.15461) |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | **Oatp1b2** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | transport | [Fu_2019](drugs/drug_regorafenib/pgx_Fu_2019_Oatp1b2_Q100.md) | Fu Q et al., Interaction Between Sex and Organic Ani…, Clinical and translational… (2019) | [10.1111/cts.12630](https://doi.org/10.1111/cts.12630) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=regorafenib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | blood-brain barrier | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| distribution | mammary gland | `ABCG2` inhibitor | DrugBank actor |
| distribution | placenta | `ABCB1` inhibitor/substrate | DrugBank actor |
| distribution | testis | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |
| metabolism | kidney | `UGT1A9` inhibitor/substrate | DrugBank actor |
| metabolism | liver | `CYP2B6` inhibitor, `CYP2C19` inhibitor, `CYP2C8` inhibitor, `CYP2C9` inhibitor, `CYP3A4` inhibitor/substrate, `UGT1A1` inhibitor, `UGT1A9` inhibitor/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor/substrate, `UGT1A1` inhibitor | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | `ABCB1` inhibitor/substrate | DrugBank actor |
| excretion | liver | `ABCB1` inhibitor/substrate, `ABCG2` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: ABL1 (inhibitor), BRAF (inhibitor), CSF1R (inhibitor), DDR2 (inhibitor), EPHA2 (inhibitor), FGFR1 (inhibitor), FGFR2 (inhibitor), FLT1 (inhibitor), FLT4 (inhibitor), FRK (inhibitor), KDR (inhibitor), KIT (inhibitor), MAPK11 (inhibitor), NTRK1 (inhibitor), OATP1B2 (transport), PDGFRA (inhibitor), PDGFRB (inhibitor), RAF1 (inhibitor), RET (inhibitor), TEK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:42 | 0:00 | 4/10/0 | 0/0/0 | 0/0/1 | 1,770/70 | einfracz / qwen3.8-27b | 8 | 1/7 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 13 returned
- **screened:** 7  ·  **relevant:** 7
- **records:** 14  ·  extracted 0  ·  needs review 4  ·  rejected 10  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Schmulenson_2021_PAGE.pdf` | Eduard Schmulenson et al., Population pharmacokinetic analyses of…, PAGE (2021) | popPK | 9 |  |  | The paper is a PopPK study of regorafenib, but the specific numeric parameter values are not present in the provided text, which appears to be an abstract or poster summary. |

<sub>queue written 2026-12-07 12:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Casanova_2023 | not_relevant | 0 | 0 | The paper reports population pharmacokinetic parameters for regorafenib but does not investigate the impact of any specific gene variant or genotype on these parameters. |
| PGx | Delahousse_2024 | not_relevant | 0 | 0 | The paper discusses sex differences (biological sex) in pharmacokinetics, not pharmacogenomic effects (gene variants/genotypes). |
| popPK | Geoerger_2021 | relevant | 8 | 0 | The study performs a population PK analysis of regorafenib in humans, but the specific numeric parameter values (CL, V, etc.) are not provided in the extracted evidence text. |
| PGx | Geoerger_2021 | not_relevant | 0 | 0 | The paper is a standard phase 1 PK/PD study in pediatric patients without any analysis of genetic variants or pharmacogenomic effects. |
| popPK | He_2023 | irrelevant | 0 | 0 | The study is an in-vitro antiviral screening experiment where regorafenib is only listed as a screened compound, with no pharmacokinetic data or disposition parameters reported. |
| PGx | He_2023 | not_relevant | 0 | 0 | The paper discusses the antiviral activity of kinase inhibitors, including regorafenib, against Chikungunya virus, but does not report any pharmacogenomic effects on the PK/PD parameters of regorafenib. |
| PGx | Keunecke_2020 | not_relevant | 0 | 0 | The study investigates population pharmacokinetics of regorafenib focusing on covariates like sex and BMI, and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Kojima_2021 | irrelevant | 1 | 1 | The study is an in vitro mechanistic investigation of microsomal metabolism kinetics (Hill equation fitting) and does not report population PK disposition parameters (CL, V, ka, t1/2) for regorafenib. |
| PGx | Kojima_2021 | not_relevant | 1 | 5 | The paper analyzes species differences in regorafenib metabolism kinetics but does not report a pharmacogenomic effect of human gene variants on PK/PD parameters. |
| popPK | Modest_2025 | irrelevant | 0 | 0 | The paper reports health-related quality of life outcomes in a clinical trial where regorafenib is used only as a standard-of-care comparator, containing no pharmacokinetic data for regorafenib. |
| PGx | Modest_2025 | not_relevant | 0 | 0 | The paper reports patient-reported outcomes (QoL, fatigue, pain) in a clinical trial, not pharmacokinetic or pharmacodynamic parameters influenced by gene variants. |
| popPK | Schmulenson_2021_PAGE | relevant | 9 | 1 | The paper is a PopPK study of regorafenib, but the specific numeric parameter values are not present in the provided text, which appears to be an abstract or poster summary. |
| popPK | Solms_2017 | irrelevant | 1 | 0 | This is an exposure-response study focusing on efficacy outcomes (OS, TTP) rather than reporting quantitative disposition parameters like CL, V, or ka. |
| PGx | Solms_2017 | not_relevant | 0 | 0 | The paper analyzes the exposure-response relationship for regorafenib efficacy but does not investigate or report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Szkutnik-Fiedler_2024_2 | relevant | 9 | 4 | Rat pharmacokinetics of regorafenib are reported, but absolute parameter values appear to be in Table 1, which is not provided; only fold changes are readable. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bregorafenib%5D&amp;body=Drug%3A%20regorafenib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_regorafenib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-11-23 16:24 UTC</sub>
