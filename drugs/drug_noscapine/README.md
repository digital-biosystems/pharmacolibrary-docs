<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R05D&quot;,&quot;href&quot;:&quot;atc/R05D.md&quot;},{&quot;label&quot;:&quot;noscapine&quot;}]"></div>

# noscapine

- **generic name:** noscapine
- **ATC codes:** `R05DA07`
- **DrugBank:** [DB06174](https://go.drugbank.com/drugs/DB06174) · **PubChem:** none
- **molar mass:** 413.4205 g/mol (C22H23NO7) — DrugBank
- **groups:** approved

## About

Noscapine is an antitussive opium alkaloid used to suppress coughs. It is taken orally in forms such as capsules, syrups, or drops. The drug is approved and available for use.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q415619](https://www.wikidata.org/wiki/Q415619), [Wikipedia](https://en.wikipedia.org/wiki/Noscapine?oldid=1369618793) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| noscapine | parent | 413.421 | C22H23NO7 | DrugBank | — | Chen_2024 |

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">100</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">1000</text><text x="184" y="34.0" font-size="11" text-anchor="end">Chen_2024 · CL/F</text><circle cx="530.4" cy="30.0" r="4" fill="#ef6c00"><title>Chen_2024 · CL/F: 939 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Chen_2024 · CL/F</text><circle cx="533.5" cy="46.0" r="4" fill="#ef6c00"><title>Chen_2024 · CL/F: 958 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">Chen_2024 · V1/F</text><circle cx="433.4" cy="30.0" r="4" fill="#ef6c00"><title>Chen_2024 · V1/F: 49.6 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Chen_2024 · V1/F</text><circle cx="433.7" cy="46.0" r="4" fill="#ef6c00"><title>Chen_2024 · V1/F: 49.7 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [Chen_2024_final_model](drugs/drug_noscapine/Noscapine_Chen2024_final_model.md) | held back | 3-compartment, oral | 8 (+1 cov.) | Chen Z et al., A Semi-Mechanistic Population Pharmacok…, Drugs in R&D (2024) | [10.1007/s40268-024-00466-6](https://doi.org/10.1007/s40268-024-00466-6) |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4…</sub> | [↳ nlmixr2lib](drugs/drug_noscapine/Noscapine_Chen2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub><br><sub>blocking: model_quarantined: peripheral parameter(s) of a multi-compartment model left to…</sub> | [↳ sir_with_m_m_ratio_of_5000_1000](drugs/drug_noscapine/Noscapine_Chen2024_sir_with_m_m_ratio_of_5000_1000.md) | held back | 3-compartment, oral | 8 (+1 cov.) |  |  |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=noscapine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP2C9` inhibitor, `CYP3A4` inhibitor | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: SIGMAR1 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 22:32 | 1:09 | 3/0/0 | 0/0/0 | 0/0/0 | 89,363/7,805 | einfracz / qwen3.8-27b | 2 | 0/2 | 1/1 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Aneja_2007.pdf` | Aneja R et al., Preclinical pharmacokinetics and bioava…, Cancer chemotherapy and pha… (2007) | popPK | 10 | [10.1007/s00280-007-0430-y](https://doi.org/10.1007/s00280-007-0430-y) | [17285314](https://pubmed.ncbi.nlm.nih.gov/17285314) | The paper reports quantitative non-compartmental PK parameters (CL, Vd, AUC, Cmax) for noscapine in mice, with all numeric values explicitly present in the text. |

<sub>queue written 2026-10-07 22:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anderson_2005 | irrelevant | 0 | 0 | The study is a medicinal chemistry/antitumor activity paper synthesizing noscapine analogues, not a pharmacokinetic study reporting disposition parameters for noscapine. |
| popPK | Debono_2014 | irrelevant | 0 | 0 | The paper is a synthesis and in-vitro biological evaluation of noscapine derivatives, reporting cytotoxicity (EC50) rather than pharmacokinetic parameters. |
| popPK | Devine_2018 | irrelevant | 0 | 0 | The study is a medicinal chemistry and cytotoxicity investigation of noscapine analogs, not a pharmacokinetic study. |
| popPK | Yong_2021 | irrelevant | 0 | 0 | The paper describes the synthesis and antiproliferative activity of noscapine analogues, not the pharmacokinetic disposition of noscapine itself. |
| popPK | dOelsnitz_2022 | irrelevant | 0 | 0 | The paper is a structural biology and metabolic engineering study focused on evolving biosensors for alkaloids, not a pharmacokinetic study of noscapine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnoscapine%5D&amp;body=Drug%3A%20noscapine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_noscapine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 22:31 UTC</sub>
