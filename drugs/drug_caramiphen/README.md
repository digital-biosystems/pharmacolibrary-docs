<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Caramiphen&quot;}]"></div>

# Caramiphen

- **generic name:** Caramiphen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11504](https://go.drugbank.com/drugs/DB11504) · **PubChem:** none
- **molar mass:** 289.419 g/mol (C18H27NO2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Caramiphen">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Thurgur_1998_orthodromically_evoked_epileptiform_field_potentials](drugs/drug_caramiphen/pd_Thurgur_1998_orthodromically_evoked_epileptiform_field_poten.md) | orthodromically-evoked epileptiform field potentials ← caramiphen · direct Emax (saturable) effect | — | Thurgur C et al., The anticonvulsant actions of sigma rec…, British journal of pharmaco… (1998) | [10.1038/sj.bjp.0701902](https://doi.org/10.1038/sj.bjp.0701902) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:59 | 4:29 | 0/0/0 | 1/0/0 | 0/0/0 | 43,318/34,219 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Annels_1991.pdf` | Annels SJ et al., Non-opioid antitussives inhibit endogen…, Brain research (1991) | pd | 4 | [10.1016/0006-8993(91)91474-f](https://doi.org/10.1016/0006-8993(91)91474-f) | [1687377](https://www.ncbi.nlm.nih.gov/pubmed/1687377) | metadata signals extractable PD data (IC50) |
| `Craviso_1983.pdf` | Craviso GL et al., High-affinity dextromethorphan binding…, Molecular pharmacology (1983) | pd | 4 |  | [6865909](https://www.ncbi.nlm.nih.gov/pubmed/6865909) | metadata signals extractable PD data (IC50) |
| `Hudkins_1991.pdf` | Hudkins RL et al., M1 muscarinic antagonists interact with…, Life sciences (1991) | pd | 4 | [10.1016/0024-3205(91)90135-x](https://doi.org/10.1016/0024-3205(91)90135-x) | [1658507](https://www.ncbi.nlm.nih.gov/pubmed/1658507) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-16 13:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Annels_1991 | irrelevant | 0 | 0 | This is an in vitro neuropharmacology study on glutamate release from hippocampal slices, not a pharmacokinetic study; no disposition parameters for caramiphen are reported. |
| popPK | Church_1995 | irrelevant | 0 | 0 | This is an in-vitro electrophysiology study of sigma ligands blocking Ca2+ channels; caramiphen is merely one of many compounds tested, and no pharmacokinetic parameters are reported. |
| popPK | Craviso_1983 | irrelevant | 0 | 0 | Caramiphen is only a comparator/competitive ligand in a receptor binding assay for dextromethorphan; no pharmacokinetic parameters are reported. |
| popPK | Fletcher_1995 | irrelevant | 0 | 0 | Caramiphen is only one of many sigma-site ligands tested for NMDA receptor blockade in cultured neurons; no pharmacokinetic parameters are reported. |
| popPK | Gao_1998 | irrelevant | 0 | 0 | This is a pharmacodynamic/pharmacological study of nicotinic antagonism in mice, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported for caramiphen. |
| popPK | Hudkins_1991 | irrelevant | 0 | 0 | This is an in vitro receptor binding study examining muscarinic antagonists' interaction with sigma sites; no pharmacokinetic parameters for caramiphen are reported. |
| popPK | Irwin_1987 | irrelevant | 0 | 0 | This is a review on cough treatment; caramiphen is mentioned only as one of many antitussive drugs with no pharmacokinetic parameters reported. |
| popPK | Leung_2015 | irrelevant | 1 | 0 | This is a mechanistic/electrophysiology study of caramiphen's sodium channel blockade and spinal anesthesia potency, not a pharmacokinetic study; no disposition parameters (CL, V, Q, ka, half-life) are reported. |
| popPK | Levy_2007 | irrelevant | 3 | 1 | The paper is a pharmacological efficacy/extrapolation study, not a population-PK study; it mentions clearance qualitatively but provides no quantitative PK parameter values (CL, V, Q, ka) for caramiphen in the evidence. |
| popPK | Thurgur_1998 | irrelevant | 0 | 0 | This is an electrophysiology/pharmacology study of anticonvulsant mechanisms in rat hippocampal slices; caramiphen is one of several sigma ligands tested for IC50 values, with no pharmacokinetic or disposition parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcaramiphen%5D&amp;body=Drug%3A%20caramiphen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_caramiphen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
