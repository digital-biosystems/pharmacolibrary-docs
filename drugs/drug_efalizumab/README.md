<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;efalizumab&quot;}]"></div>

# efalizumab

- **generic name:** efalizumab
- **ATC codes:** `L04AA21`, `L04AG02`
- **DrugBank:** [DB00095](https://go.drugbank.com/drugs/DB00095) · **PubChem:** none
- **groups:** approved, withdrawn

## About

Efalizumab is a monoclonal antibody used to treat psoriasis. It is administered by subcutaneous injection. The drug was withdrawn from the market in the European Union due to risks of fatal brain infections.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q418270](https://www.wikidata.org/wiki/Q418270), [Wikipedia](https://en.wikipedia.org/wiki/Efalizumab?oldid=1336660853) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target, moderator1</sub> | [Aston_2017_nlmixr2lib_qsp](drugs/drug_efalizumab/Efalizumab_Aston2017_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Aston (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states pasi</sub> | [Chetty_2014_nlmixr2lib_pasi](drugs/drug_efalizumab/Efalizumab_Chetty2014_nlmixr2lib_pasi.md) | — | nonlinear / manual (no model) | 0 | Chetty (2014) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [↳ nlmixr2lib_qsp](drugs/drug_efalizumab/Efalizumab_Chetty2014_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states total_target</sub> | [Stein_2018_nlmixr2lib](drugs/drug_efalizumab/Efalizumab_Stein2018_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Stein (2018) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Sun_2005_reference](drugs/drug_efalizumab/Efalizumab_Sun2005_reference.md) | — | 1-compartment (no model) | 0 | Sun YN et al., Population pharmacokinetics of efalizum…, Journal of clinical pharmac… (2005) | [10.1177/0091270004272731](https://doi.org/10.1177/0091270004272731) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ng_2005_percent_of_predose_CD11a](drugs/drug_efalizumab/pd_Ng_2005_percent_of_predose_CD11a.md) | percent of predose CD11a ← efalizumab · target-mediated drug disposition | — | Ng CM et al., Pharmacokinetic-pharmacodynamic-efficac…, Pharmaceutical research (2005) | [10.1007/s11095-005-5642-4](https://doi.org/10.1007/s11095-005-5642-4) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=efalizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ITGAL (antibody), ITGAX (antibody).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:08 | 0:01 | 4/1/0 | 1/0/0 | 0/0/0 | 1,245/90 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 0  ·  needs review 4  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chetty_2014_PAGE.pdf` | M Chetty et al., Exploring fixed dose versus body weight…, PAGE (2014) | popPK | 7 |  |  | The paper describes a PBPK model for efalizumab that successfully recovers observed clinical PK profiles, confirming the drug's disposition, but specific numeric parameter values (like CL or V) are not explicitly listed in the text, appearing only as simulation results or references to external data. |
| `Lim_2015.pdf` | Lim RK et al., Targeted Delivery of LXR Agonist Using…, Bioconjugate chemistry (2015) | pd | 4 | [10.1021/acs.bioconjchem.5b00203](https://doi.org/10.1021/acs.bioconjchem.5b00203) | [25945727](https://www.ncbi.nlm.nih.gov/pubmed/25945727) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-07 22:08 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chetty_2014_PAGE | relevant | 7 | 2 | The paper describes a PBPK model for efalizumab that successfully recovers observed clinical PK profiles, confirming the drug's disposition, but specific numeric parameter values (like CL or V) are not explicitly listed in the text, appearing only as simulation results or references to external data. |
| PGx | Chiu_2012 | not_relevant | 1 | 0 | The paper reports associations between HLA alleles and clinical response (biomarker/therapeutic efficacy) rather than specific pharmacokinetic or pharmacodynamic parameter changes. |
| PGx | Lembo_2014 | not_relevant | 0 | 0 | The paper examines MCP-1 levels as a marker of disease severity and treatment response in psoriasis, but does not report pharmacogenomic effects on the pharmacokinetic or pharmacodynamic parameters of efalizumab. |
| popPK | Lim_2015 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro efficacy of an LXR agonist antibody-drug conjugate and does not contain pharmacokinetic data for efalizumab. |
| popPK | Ng_2005 | relevant | 10 | 2 | The paper reports a population PK/PD model for efalizumab with parameters estimated in human patients, but the specific numeric parameter values are not explicitly listed in the provided abstract or evidence text. |
| popPK | Wu_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of muM17, a surrogate mouse monoclonal antibody, rather than efalizumab itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befalizumab%5D&amp;body=Drug%3A%20efalizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efalizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 23:56 UTC</sub>
