<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G04C&quot;,&quot;href&quot;:&quot;atc/G04C.md&quot;},{&quot;label&quot;:&quot;dutasteride&quot;}]"></div>

# dutasteride

- **generic name:** dutasteride
- **ATC codes:** `G04CA52`, `G04CB02`
- **DrugBank:** [DB01126](https://go.drugbank.com/drugs/DB01126) · **PubChem:** [CID 6918296](https://pubchem.ncbi.nlm.nih.gov/compound/6918296)
- **molar mass:** 528.5297 g/mol (C27H30F6N2O2) — DrugBank
- **groups:** approved, investigational

## About

Dutasteride is a testosterone-5-alpha reductase inhibitor that treats benign prostatic hyperplasia and pattern hair loss. It is administered orally as capsules, while topical formulations are used for hair loss to reduce systemic exposure. The drug is available as a generic and is used globally, with specific approval for hair loss in Japan and South Korea.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q424760](https://www.wikidata.org/wiki/Q424760), [Wikipedia](https://en.wikipedia.org/wiki/Dutasteride?oldid=1375820985) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dutasteride | parent | 528.53 | C27H30F6N2O2 | DrugBank | [6918296](https://pubchem.ncbi.nlm.nih.gov/compound/6918296) | FerronBrady_2013_ACoP, Gisleskog_1999 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q66 — no SI value to build from</sub> | [FerronBrady_2013_ACoP_reference](drugs/drug_dutasteride/Dutasteride_FerronBrady2013_reference.md) | — | 1-compartment (no model) | 2 | Ge´raldine Ferron-Brady et al., Population Pharmacokinetic and Pharmaco… (2013) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: Michaelis-Menten elimination</sub> | [Gisleskog_1999_nlmixr2lib](drugs/drug_dutasteride/Dutasteride_Gisleskog1999_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Gisleskog PO et al., The pharmacokinetic modelling of GI1987…, British journal of clinical… (1999) | [10.1046/j.1365-2125.1999.00843.x](https://doi.org/10.1046/j.1365-2125.1999.00843.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_dutasteride/Dutasteride_Gisleskog1999_reference.md) | — | 1-compartment (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">in vitro</span> | [Samoto_2021_C4_2](drugs/drug_dutasteride/pd_Samoto_2021_C4_2.md) | C4-2 colony growth ← dutasteride · direct Emax (saturable) effect | — | Samoto M et al., Novel bone microenvironment model of ca…, Oncology letters (2021) | [10.3892/ol.2021.12950](https://doi.org/10.3892/ol.2021.12950) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [FerronBrady_2013_ACoP_DHT](drugs/drug_dutasteride/pd_FerronBrady_2013_ACoP_DHT.md) | dihydrotestosterone ← dutasteride · direct Emax (saturable) effect | — | Ge´raldine Ferron-Brady et al., Population Pharmacokinetic and Pharmaco… (2013) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [FerronBrady_2013_ACoP_hair_count](drugs/drug_dutasteride/pd_FerronBrady_2013_ACoP_hair_count.md) | change from baseline in 2.54-cm target area hair count ← dutasteride · direct Emax (saturable) effect | — | Ge´raldine Ferron-Brady et al., Population Pharmacokinetic and Pharmaco… (2013) | — |

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **ABCG2** | `Q88` · AUC | transport | [Villapalos-García_2021](drugs/drug_dutasteride/pgx_Villapalos_Garc_a_2021_ABCG2_Q88.md) | Villapalos-García G et al., Effects of Cytochrome P450 and Transpor…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.718281](https://doi.org/10.3389/fphar.2021.718281) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP2D6** | `Q27` · CL/F | metabolism | [Villapalos-García_2021](drugs/drug_dutasteride/pgx_Villapalos_Garc_a_2021_CYP2D6_Q27.md) | Villapalos-García G et al., Effects of Cytochrome P450 and Transpor…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.718281](https://doi.org/10.3389/fphar.2021.718281) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A4** | `Q88` · AUC | metabolism | [Villapalos-García_2021](drugs/drug_dutasteride/pgx_Villapalos_Garc_a_2021_CYP3A4_Q88.md) | Villapalos-García G et al., Effects of Cytochrome P450 and Transpor…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.718281](https://doi.org/10.3389/fphar.2021.718281) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **CYP3A5** | `Q88` · AUC | metabolism | [Villapalos-García_2021](drugs/drug_dutasteride/pgx_Villapalos_Garc_a_2021_CYP3A5_Q88.md) | Villapalos-García G et al., Effects of Cytochrome P450 and Transpor…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.718281](https://doi.org/10.3389/fphar.2021.718281) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **SLC22A1** | `Q88` · AUC | transport | [Villapalos-García_2021](drugs/drug_dutasteride/pgx_Villapalos_Garc_a_2021_SLC22A1_Q88.md) | Villapalos-García G et al., Effects of Cytochrome P450 and Transpor…, Frontiers in pharmacology (2021) | [10.3389/fphar.2021.718281](https://doi.org/10.3389/fphar.2021.718281) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=dutasteride).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `ABCG2` transport | PGx paper |
| distribution | blood | `ALB` binder, `ORM1` binder | DrugBank actor |
| distribution | blood-brain barrier | `ABCG2` transport | PGx paper |
| distribution | mammary gland | `ABCG2` transport | PGx paper |
| distribution | testis | `ABCG2` transport | PGx paper |
| metabolism | brain | `CYP2D6` metabolism | PGx paper |
| metabolism | kidney | `CYP3A5` metabolism/substrate | DrugBank actor |
| metabolism | liver | `CYP2D6` metabolism, `CYP3A4` metabolism, `CYP3A5` metabolism/substrate, `SLC22A1` transport | DrugBank actor |
| metabolism | small intestine | `CYP3A4` metabolism, `CYP3A5` metabolism/substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | `ABCG2` transport | PGx paper |
| — | liver | `SRD5A1` inhibitor | DrugBank actor |
| — | prostate gland | `SRD5A1` inhibitor, `SRD5A2` inhibitor | DrugBank actor |
| — | skin | `SRD5A1` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SRD5A3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 16:38 | 1:44 | 2/1/0 | 2/1/0 | 0/0/5 | 58,129/15,371 | einfracz / qwen3.8-27b | 15 | 1/5 | 14/1 | 0 |

## Coverage

- **PubMed hits:** 75 matched, 63 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 2  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `FerronBrady_2013_ACoP.pdf` | Ge´raldine Ferron-Brady et al., Population Pharmacokinetic and Pharmaco… (2013) | popPK | 10 |  |  | The paper provides a complete population pharmacokinetic model for dutasteride in humans with explicit numeric values for clearance (H1), volume (H4), and nonlinear parameters (Km, Vmax) in Table 1. |

<sub>queue written 2026-12-07 16:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Bamodu_2021 | not_relevant | 1 | 0 | The paper studies gene expression as prognostic biomarkers for prostate cancer and drug resistance, not the impact of patient genotypes on the pharmacokinetic or pharmacodynamic parameters of dutasteride. |
| popPK | Fossler_2015 | irrelevant | 3 | 2 | The study is a bioequivalence trial reporting only non-compartmental PK metrics (Cmax, AUC, Tmax) and lacks quantitative disposition parameters (CL, V, Q, ka) or a compartmental/population model required for relevance. |
| popPK | Giffen_2020 | irrelevant | 6 | 0 | The paper describes PK studies in animals (rats/pigs) and in-silico modeling but provides no explicit numeric disposition parameters (CL, V, ka) in the extracted evidence, only qualitative exposure durations. |
| popPK | Gisleskog_1998 | relevant | 8 | 2 | The study models the pharmacokinetics and pharmacodynamics of dutasteride (GI198745) in humans, but the specific numeric PK parameter values are not present in the provided text. |
| popPK | HirnDerksen_2022_PAGE | relevant | 10 | 3 | The paper reports a pharmacokinetic model for dutasteride in zebrafish embryos, but the specific numeric parameter values (CL, V, ka, etc.) are not explicitly listed in the provided text, only model performance metrics (MPE/MAPE). |
| PGx | Kader_2012 | not_relevant | 0 | 0 | The paper investigates genetic markers for predicting prostate cancer risk, not pharmacokinetic or pharmacodynamic effects of dutasteride. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper focuses on the metabolites and pharmacokinetics of epristeride, not dutasteride, and does not report pharmacogenomic effects. |
| PGx | McKay_2017 | not_relevant | 0 | 0 | The study is a clinical trial evaluating a drug combination in prostate cancer and does not report on genetic variants or pharmacogenomic effects on dutasteride pharmacokinetics or pharmacodynamics. |
| PGx | Na_2019 | not_relevant | 0 | 0 | The study analyzes the association between a genetic risk score and the age of prostate cancer diagnosis in a dutasteride trial, but does not report pharmacokinetic or pharmacodynamic parameters of dutasteride or how genetics influence them. |
| popPK | Olsson_1999 | relevant | 5 | 0 | The paper validates a population pharmacodynamic model for 5-alpha-reductase inhibition (DHT conversion) but does not provide numeric pharmacokinetic disposition parameters (CL, V) for dutasteride itself in the provided text. |
| PGx | Panfili_2012 | not_relevant | 2 | 5 | The paper discusses pharmacogenomics (CYP3A4/2D6) related to ranolazine's metabolism and bladder hypotonia, not the PK/PD of dutasteride, which is only mentioned as a co-therapy. |
| PGx | Park_2010 | not_relevant | 0 | 0 | The study investigated the association between PSA gene variants and PSA response to dutasteride but concluded that there were no statistically significant correlations or associations between the genotypes and PSA changes. |
| PGx | Quah_2022 | not_relevant | 2 | 0 | The paper is a review of drug-drug interactions (DDIs) between NMV/r and dermatological medications (including dutasteride), not a study reporting pharmacogenomic effects of gene variants on dutasteride's pharmacokinetics. |
| PGx | Rathnayake_2010 | not_relevant | 0 | 0 | The text is a general review of androgenetic alopecia and mentions dutasteride only as a drug currently in trials, without reporting any pharmacogenomic effects on its PK or PD parameters. |
| PGx | Torres_2026 | not_relevant | 4 | 0 | The paper is a narrative review discussing genetic susceptibility to hair loss and general drug response heterogeneity, but it does not report specific quantitative PK or PD parameter changes for dutasteride. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdutasteride%5D&amp;body=Drug%3A%20dutasteride%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dutasteride%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 16:37 UTC</sub>
