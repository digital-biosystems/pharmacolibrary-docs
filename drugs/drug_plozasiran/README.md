<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;plozasiran&quot;}]"></div>

# plozasiran

- **generic name:** plozasiran
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18997](https://go.drugbank.com/drugs/DB18997) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot_kpd, apoc3, tg</sub> | [Ousey_2026_nlmixr2lib](drugs/drug_plozasiran/Plozasiran_Ousey2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Ousey J et al., Population Pharmacodynamic Modeling of…, Journal of clinical pharmac… (2026) | [10.1002/jcph.70190](https://doi.org/10.1002/jcph.70190) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Fe (1/h)' 39.32…</sub> | [Fan_2026_humansa](drugs/drug_plozasiran/Plozasiran_Fan2026_humansa.md) | — | general linear (no model) | 7 | Fan X et al., A computational model-powered platform…, Molecular therapy. Nucleic… (2026) | [10.1016/j.omtn.2026.102936](https://doi.org/10.1016/j.omtn.2026.102936) |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Fe (1/h)' 0.0066…</sub> | [↳ micea](drugs/drug_plozasiran/Plozasiran_Fan2026_micea.md) | — | general linear (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Fe (1/h)' 0.39 1…</sub> | [↳ monkeysc](drugs/drug_plozasiran/Plozasiran_Fan2026_monkeysc.md) | — | general linear (no model) | 7 |  |  |
| <span class="pk-rf" hidden data-species="human + animal" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub><br><sub>blocking: parameter(s) whose unit cannot belong to their code left out: 'Fe (1/h)' 0.21 1…</sub> | [↳ ratsb](drugs/drug_plozasiran/Plozasiran_Fan2026_ratsb.md) | — | general linear (no model) | 6 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ousey_2026_APOC3](drugs/drug_plozasiran/pd_Ousey_2026_APOC3.md) | serum APOC3 ← plozasiran · indirect response — drug inhibits the production of serum APOC3 | — | Ousey J et al., Population Pharmacodynamic Modeling of…, Journal of clinical pharmac… (2026) | [10.1002/jcph.70190](https://doi.org/10.1002/jcph.70190) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ousey_2026_TG](drugs/drug_plozasiran/pd_Ousey_2026_TG.md) | serum TG levels ← APOC3 · indirect response — drug inhibits the production of serum TG levels | — | Ousey J et al., Population Pharmacodynamic Modeling of…, Journal of clinical pharmac… (2026) | [10.1002/jcph.70190](https://doi.org/10.1002/jcph.70190) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 05:11 | 11:57 | 1/4/0 | 2/0/0 | 0/0/0 | 247,679/42,526 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 25 returned
- **screened:** 5  ·  **relevant:** 1
- **records:** 5  ·  extracted 0  ·  needs review 1  ·  rejected 4  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ousey_2025.pdf` | Ousey J et al., Population Pharmacokinetic Modeling of…, Journal of clinical pharmac… (2025) | popPK | 10 | [10.1002/jcph.70055](https://doi.org/10.1002/jcph.70055) | [40470916](https://pubmed.ncbi.nlm.nih.gov/40470916) | The paper describes a population pharmacokinetic model for plozasiran, but the evidence provided is an abstract without specific numeric parameter values (e.g., CL, V, ka). |

<sub>queue written 2026-12-13 05:10 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Akoumianakis_2021 | irrelevant | 0 | 0 | The paper is a review of lipid-lowering targets (ANGPTL3 and Apo C-III) and does not mention plozasiran or report any pharmacokinetic parameters for it. |
| popPK | Ballantyne_2024 | irrelevant | 0 | 0 | This is a clinical efficacy study reporting lipid levels, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Batra_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on BioRNA/PD-L1 siRNA for cancer immunotherapy and only mentions plozasiran in a list of approved siRNA drugs without reporting any pharmacokinetic parameters for it. |
| popPK | Biolo_2025 | irrelevant | 0 | 0 | This is a review article discussing therapeutic targets and clinical efficacy (triglyceride levels) without reporting quantitative pharmacokinetic parameters (CL, V, half-life) for plozasiran. |
| popPK | Carugo_2023 | irrelevant | 0 | 0 | The paper is a review of siRNA therapies for dyslipidemia focusing on inclisiran and olpasiran, with no mention of plozasiran or its pharmacokinetic parameters. |
| popPK | Fan_2026 | irrelevant | 2 | 0 | The study focuses on fitusiran and SAL0132; plozasiran is only listed as a background comparator in the introduction without any reported PK parameters. |
| popPK | Gaudet_2023 | irrelevant | 0 | 0 | The study investigates ARO-APOC3 (a lipid-lowering RNAi), not plozasiran. |
| popPK | Halabi_2023 | irrelevant | 0 | 0 | The paper discusses ARO-APOC3, not plozasiran, and contains no pharmacokinetic data for the target drug. |
| PGx | Hang_2026 | not_relevant | 0 | 0 | The paper is a clinical review comparing therapies for familial chylomicronemia syndrome and does not report pharmacogenomic effects on the PK or PD of plozasiran. |
| popPK | Huston_2026 | irrelevant | 4 | 0 | The evidence explicitly states this is a "review" of plozasiran, and no quantitative PK parameter values are present in the provided text. |
| popPK | Kelly_2026 | irrelevant | 0 | 0 | This is a review article focusing on lipid-lowering efficacy and safety, with no mention or reporting of pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Ousey_2025 | relevant | 10 | 0 | The paper describes a population pharmacokinetic model for plozasiran, but the evidence provided is an abstract without specific numeric parameter values (e.g., CL, V, ka). |
| popPK | Ousey_2026 | irrelevant | 4 | 0 | The study is a population pharmacodynamic (PD) analysis reporting APOC3 and TG inhibition, not quantitative pharmacokinetic (PK) disposition parameters like clearance or volume. |
| PGx | Prakash_2025 | not_relevant | 0 | 0 | The paper describes the preclinical discovery and chemical optimization of APOC3 siRNA, not pharmacogenomic effects of plozasiran in humans. |
| popPK | Rodriguez-Montes_2026 | irrelevant | 0 | 0 | The text is a clinical review discussing efficacy and safety outcomes (triglyceride levels) but does not report quantitative pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Syed_2026 | irrelevant | 1 | 0 | This is a drug approval review article that summarizes milestones but does not report quantitative pharmacokinetic parameters or model data. |
| popPK | Tatarciuc_2026 | irrelevant | 0 | 0 | The paper is a scoping review of efficacy and safety profiles for RNA-based lipid-lowering therapies and does not report quantitative pharmacokinetic disposition parameters (CL, V, Q, ka) for plozasiran. |
| popPK | Tsimikas_2025 | irrelevant | 0 | 0 | The paper is a narrative review of APOC3-targeted therapies for hypertriglyceridemia and does not report original quantitative pharmacokinetic parameters (e.g., clearance, volume) for plozasiran. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplozasiran%5D&amp;body=Drug%3A%20plozasiran%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plozasiran%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 05:07 UTC</sub>
