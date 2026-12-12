<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Amitriptylinoxide&quot;}]"></div>

# Amitriptylinoxide

- **generic name:** Amitriptylinoxide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13114](https://go.drugbank.com/drugs/DB13114) · **PubChem:** [CID 20313](https://pubchem.ncbi.nlm.nih.gov/compound/20313)
- **molar mass:** 293.41 g/mol (C20H23NO) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** Amitriptylinoxide has been used in trials studying Major Depression.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB13114">DrugBank DB13114</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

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
| 2026-12-11 20:16 | 1:14 | 0/0/0 | 0/0/0 | 0/0/0 | 28,697/2,376 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 16 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Degen_1993.pdf` | Degen J et al., [Comparative study of the pharmacokinet…, Medizinische Klinik (Munich… (1993) | popPK | 9 |  | [8474401](https://pubmed.ncbi.nlm.nih.gov/8474401) | The paper describes a clinical pharmacokinetic study of amitriptylinoxide reporting parameters like half-life, AUC, and clearance, but specific numeric values are not present in the provided evidence text. |
| `Kuss_1985.pdf` | Kuss HJ et al., Single oral dose pharmacokinetics of am…, Pharmacopsychiatry (1985) | popPK | 9 | [10.1055/s-2007-1017377](https://doi.org/10.1055/s-2007-1017377) | [4023050](https://pubmed.ncbi.nlm.nih.gov/4023050) | The study reports PK parameters for amitriptylinoxide in humans, but specific values for clearance, volume, and rate constants are missing from the provided abstract evidence. |
| `Becher_1992.pdf` | Becher B et al., Urinary metabolites of amitriptylinoxid…, Psychopharmacology (1992) | popPK | 6 | [10.1007/BF02245409](https://doi.org/10.1007/BF02245409) | [1570375](https://pubmed.ncbi.nlm.nih.gov/1570375) | The study reports urinary excretion data (renal plasma clearance range, % excreted unchanged) for amitriptylinoxide, but lacks full compartmental PK parameters like total clearance (CL), volume (V), or half-life. |
| `Koch_1990.pdf` | Koch H, Steady-state plasma levels during antid…, The Israel journal of psych… (1990) | popPK | 5 |  | [2194992](https://pubmed.ncbi.nlm.nih.gov/2194992) | The study provides steady-state plasma levels and a first-order kinetic model for amitriptylinoxide in humans, but lacks explicit disposition parameters like CL or V for the drug itself, relying on metabolite levels and derived clearance for the parent compound. |

<sub>queue written 2026-12-11 20:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Breyer-Pfaff_2004 | not_relevant | 0 | 0 | The paper is a review of general metabolism pathways and does not report specific pharmacogenomic effects (e.g., genotype-based PK/PD changes) for amitriptylinoxide itself. |
| popPK | Brodie_1978 | irrelevant | 0 | 0 | no_text gate: only 75 chars of text extracted (&lt; 400) |
| popPK | Degen_1993 | relevant | 9 | 2 | The paper describes a clinical pharmacokinetic study of amitriptylinoxide reporting parameters like half-life, AUC, and clearance, but specific numeric values are not present in the provided evidence text. |
| popPK | Filser_1988 | irrelevant | 0 | 0 | no_text gate: only 106 chars of text extracted (&lt; 400) |
| popPK | Ghavami_2026 | irrelevant | 0 | 0 | The paper reports on drug repurposing for cancer treatment and efficacy in mice, not on the pharmacokinetic parameters (clearance, volume, etc.) of amitriptylinoxide. |
| popPK | Kiefer_1999 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of NMDA receptor effects, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Koch_1990 | relevant | 5 | 2 | The study provides steady-state plasma levels and a first-order kinetic model for amitriptylinoxide in humans, but lacks explicit disposition parameters like CL or V for the drug itself, relying on metabolite levels and derived clearance for the parent compound. |
| popPK | Kuss_1985 | relevant | 9 | 2 | The study reports PK parameters for amitriptylinoxide in humans, but specific values for clearance, volume, and rate constants are missing from the provided abstract evidence. |
| popPK | Nagler_2012 | irrelevant | 2 | 0 | The paper is a systematic review that qualitatively notes reduced clearance for amitriptylinoxide in CKD but does not report specific quantitative PK parameter values. |
| popPK | Wenzl_1978 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic effects and qualitative absorption observations without reporting any quantitative pharmacokinetic parameters (e.g., CL, V, t1/2) for amitriptylinoxide. |
| popPK | Wenzl_1978_2 | irrelevant | 0 | 0 | The study investigates pharmacodynamic/behavioral effects (antidepressant, drive-promoting, sedative) in mice and rats, not pharmacokinetic parameters like clearance or volume of distribution. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamitriptylinoxide%5D&amp;body=Drug%3A%20amitriptylinoxide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amitriptylinoxide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
