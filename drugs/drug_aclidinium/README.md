<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03A&quot;,&quot;href&quot;:&quot;atc/R03A.md&quot;},{&quot;label&quot;:&quot;Aclidinium&quot;}]"></div>

# Aclidinium

- **generic name:** Aclidinium
- **ATC codes:** `R03AL05`, `R03BB05`
- **DrugBank:** [DB08897](https://go.drugbank.com/drugs/DB08897) · **PubChem:** none
- **groups:** approved

## About

Aclidinium is a long-acting inhaled muscarinic antagonist used for the maintenance treatment of chronic obstructive pulmonary disease. It is administered by inhalation using a dry powder inhaler.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q27888207](https://www.wikidata.org/wiki/Q27888207), [Wikipedia](https://en.wikipedia.org/wiki/Aclidinium_bromide?oldid=1335584668) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Gong_2022_trough_FEV1](drugs/drug_aclidinium/pd_Gong_2022_trough_FEV1.md) | change from baseline in trough FEV1 ← formoterol/aclidinium fixed-dose combination (treatment arm) · direct Emax (saturable) effect | — | Gong Y et al., Quantitative analysis of efficacy and s…, Therapeutic advances in res… (2022) | [10.1177/17534666211066068](https://doi.org/10.1177/17534666211066068) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Llanos-Paez_2023_FEV1](drugs/drug_aclidinium/pd_Llanos_Paez_2023_FEV1.md) | Morning trough FEV1 ← aclidinium · direct sigmoid Emax (Hill) effect | — | Llanos-Paez C et al., Joint longitudinal model-based meta-ana…, Journal of pharmacokinetics… (2023) | [10.1007/s10928-023-09853-z](https://doi.org/10.1007/s10928-023-09853-z) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=aclidinium).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | blood | `BCHE` substrate | DrugBank actor |
| metabolism | liver | `BCHE` substrate | DrugBank actor |
| excretion | bile duct | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: CHRM1 (target), CHRM2 (target), CHRM3 (target), CHRM4 (target), CHRM5 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 16:24 | 0:02 | 0/0/0 | 2/0/0 | 0/0/0 | 3,748/164 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cazzola_2014.pdf` | Cazzola M et al., Pharmacological characterization of the…, European journal of pharmac… (2014) | pd | 4 | [10.1016/j.ejphar.2014.10.025](https://doi.org/10.1016/j.ejphar.2014.10.025) | [25446566](https://www.ncbi.nlm.nih.gov/pubmed/25446566) | metadata signals extractable PD data (Emax) |
| `Cazzola_2015.pdf` | Cazzola M et al., Searching for the synergistic effect be…, Respiratory medicine (2015) | pd | 4 | [10.1016/j.rmed.2015.08.005](https://doi.org/10.1016/j.rmed.2015.08.005) | [26303336](https://www.ncbi.nlm.nih.gov/pubmed/26303336) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-11-23 16:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Albertí_2011 | not_relevant | 3 | 5 | Identifies CYP3A4/2D6 as enzymes metabolizing aclidinium in vitro, but no gene variant/genotype effect on a PK/PD parameter is reported. |
| popPK | Babu_2017 | irrelevant | 0 | 0 | The paper is a review of umeclidinium, a different drug from aclidinium, and does not report PK parameters for aclidinium. |
| PGx | Babu_2017 | not_relevant | 0 | 0 | The paper is a review of umeclidinium in COPD and does not report pharmacogenomic effects on the PK or PD of aclidinium. |
| popPK | Cazzola_2013 | irrelevant | 0 | 0 | This is a narrative review of clinical efficacy in COPD with no quantitative pharmacokinetic parameters for aclidinium provided. |
| PGx | Cazzola_2013 | not_relevant | 0 | 0 | The text is a review of aclidinium bromide for COPD and does not report any pharmacogenomic effects on its PK or PD parameters. |
| popPK | Cazzola_2014 | irrelevant | 0 | 0 | no_text gate: only 128 chars of text extracted (&lt; 400) |
| PGx | Cazzola_2014 | not_relevant | 0 | 0 | The paper describes pharmacological drug-drug interactions in isolated bronchi and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Cazzola_2015 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| PGx | Cazzola_2015 | not_relevant | 0 | 0 | The paper investigates the synergistic interaction between aclidinium and formoterol, not the effect of genetic variants on aclidinium's PK or PD. |
| popPK | Gong_2022 | irrelevant | 0 | 0 | This is a pharmacodynamic (Emax/efficacy-loss) meta-analysis of FEV1 for LABA/LAMA combinations; no PK disposition parameters (CL, V, ka, half-life) for aclidinium are reported. |
| popPK | Joos_2010 | irrelevant | 1 | 0 | The study reports that aclidinium bromide was undetected in plasma, providing no quantitative disposition parameters such as clearance, volume, or half-life. |
| PGx | Joos_2010 | not_relevant | 0 | 0 | The paper describes general PK/PD in a COPD population but does not report any association with specific gene variants or genotypes. |
| popPK | Lal_2015 | irrelevant | 0 | 0 | The paper is a review article discussing clinical trial results and pharmacologic profiles, but it does not report original quantitative pharmacokinetic parameters (CL, V, Q, ka) for aclidinium. |
| PGx | Lal_2015 | not_relevant | 0 | 0 | The paper discusses the clinical trial results and pharmacologic profile of an aclidinium/formoterol combination for COPD but does not report any pharmacogenomic effects of gene variants on its PK or PD. |
| popPK | Llanos-Paez_2023 | irrelevant | 0 | 0 | This is an MBMA of FEV1/exacerbation efficacy in COPD, not a PK study; aclidinium appears only as a comparator with efficacy (ED50/Effref) parameters, no disposition parameters, and new drug estimates are in supplementary material. |
| popPK | Malerba_2018 | irrelevant | 2 | 0 | This is a review article discussing the discovery and development of aclidinium; while it mentions its PK profile, no specific quantitative disposition parameters (CL, V, etc.) are provided in the extracted text. |
| PGx | Malerba_2018 | not_relevant | 0 | 0 | The paper reviews the discovery and development of aclidinium bromide but contains no data on pharmacogenomic effects (gene variants) on its PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baclidinium%5D&amp;body=Drug%3A%20aclidinium%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aclidinium%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
