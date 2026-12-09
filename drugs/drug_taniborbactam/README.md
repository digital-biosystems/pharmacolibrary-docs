<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Taniborbactam&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Taniborbactam_Principe2022_reference&quot;,&quot;label&quot;:&quot;Principe_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_taniborbactam/Taniborbactam_Principe2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Taniborbactam

- **generic name:** Taniborbactam
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16338](https://go.drugbank.com/drugs/DB16338) · **PubChem:** none
- **molar mass:** 389.26 g/mol (C19H28BN3O5) — DrugBank
- **groups:** investigational

## About

**Description.** Taniborbactam is under investigation in clinical trial NCT03840148 (Safety and Efficacy Study of Cefepime/vnrx-5133 in Patients With Complicated Urinary Tract Infections).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB16338">DrugBank DB16338</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| taniborbactam | parent | 389.26 | C19H28BN3O5 | DrugBank | — | Fouad_2025 |

## Start here

> **Principe_2022_reference** — <span class="pk-badge pk-badge--orange">Needs review</span> review reference. [Run it in the simulator](drugs/drug_taniborbactam/Taniborbactam_Principe2022_reference.md?tab=Simulation) · [record](drugs/drug_taniborbactam/Taniborbactam_Principe2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="in vitro" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.20).">in vitro</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: no reference value for covariates RRT_CRRT_EF…</sub> | [Fouad_2025_nlmixr2lib](drugs/drug_taniborbactam/Taniborbactam_Fouad2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Fouad A et al., Ex vivo assessment and simulation to gu…, Antimicrobial agents and ch… (2025) | [10.1128/aac.00061-25](https://doi.org/10.1128/aac.00061-25) |
| <span class="pk-rf" hidden data-species="in vitro" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 0.20).">in vitro</span><br><sub>blocking: disposition incomplete — no disposition parameter from this paper; review-gap-f…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q30 — no SI value to build from</sub> | [↳ reference](drugs/drug_taniborbactam/Taniborbactam_Fouad2025_reference.md) | — | 1-compartment (no model) | 3 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: param_derived: model built from a descriptive PD paper's PK values, not a model…</sub> | [Principe_2022_reference](drugs/drug_taniborbactam/Taniborbactam_Principe2022_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Principe L et al., Microbiological, Clinical, and PK/PD Fe…, Pharmaceuticals (Basel, Swi… (2022) | [10.3390/ph15040463](https://doi.org/10.3390/ph15040463) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Abdelraouf_2023_change_in_log10_cfu_lungs](drugs/drug_taniborbactam/pd_Abdelraouf_2023_change_in_log10_cfu_lungs.md) | change in log10 cfu/lungs ← taniborbactam fAUC0-24/MIC · direct sigmoid Emax (Hill) effect | — | Abdelraouf K et al., In vivo pharmacokinetic/pharmacodynamic…, The Journal of antimicrobia… (2023) | [10.1093/jac/dkac446](https://doi.org/10.1093/jac/dkac446) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-22 10:30 | 1:19 | 3/0/0 | 0/1/0 | 0/0/0 | 82,180/2,008 | einfracz / qwen3.8-27b | 12 | 0/10 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 40 matched, 24 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lasko_2022.pdf` | Lasko MJ et al., Clinical exposure-response relationship…, The Journal of antimicrobia… (2022) | pd | 5 | [10.1093/jac/dkab405](https://doi.org/10.1093/jac/dkab405) | [34747449](https://www.ncbi.nlm.nih.gov/pubmed/34747449) | metadata signals extractable PD data (exposure-response) |

<sub>queue written 2026-10-22 10:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdelraouf_2023 | relevant | 4 | 1 | The study describes a compartmental PK model for taniborbactam in mice and reports ELF penetration ratios, but the specific numeric values for clearance, volume, and half-life are located in Supplementary Tables S1-S4 which are not provided in the evidence. |
| popPK | Asempa_2023 | irrelevant | 4 | 3 | The study reports non-compartmental PK parameters (Cmax, AUC) for plasma, ELF, and AM, but does not provide compartmental disposition parameters (CL, Vd, Q, t1/2) for taniborbactam. |
| popPK | Carcione_2026 | relevant | 4 | 5 | The paper is a review that reports specific numeric PK parameters (Vd, half-life) for taniborbactam in the text and tables, although it focuses primarily on cefepime. |
| popPK | Comini_2026 | irrelevant | 1 | 0 | The paper is a review of in vitro activity and resistance mechanisms for cefepime combinations; while taniborbactam is a component, the text focuses on MICs and does not provide quantitative PK disposition parameters (CL, V, t1/2) for taniborbactam as a subject drug. |
| PGx | Comini_2026 | not_relevant | 0 | 0 | The paper is a review of cefepime-based combinations and does not report pharmacogenomic effects on taniborbactam PK/PD. |
| PGx | Gatti_2026 | not_relevant | 0 | 0 | The paper is a review of clinical trials and real-world evidence for efficacy and place in therapy, focusing on pathogen resistance genotypes (e.g., ESBL, MBL) rather than host pharmacogenomics (patient genotype) affecting PK/PD. |
| popPK | Gulyás_2025 | irrelevant | 0 | 0 | This is an in-vitro enzymology and chemistry paper regarding novel metallo-β-lactamase inhibitors; it mentions taniborbactam only as a structural comparator and provides no pharmacokinetic parameters (CL, V, etc.) for it. |
| popPK | Khalid_2023 | irrelevant | 0 | 0 | The paper is a review of PK/PD modeling for ceftazidime-avibactam, omadacycline, zoliflodacin, and gepotidacin; taniborbactam is only mentioned in passing and no quantitative PK parameters for it are reported. |
| popPK | Lasko_2022 | irrelevant | 0 | 0 | The study is a murine efficacy model evaluating antibiotic activity (bacterial killing) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, etc.) for taniborbactam. |
| PGx | Moeck_2024 | not_relevant | 0 | 0 | The paper reports antimicrobial resistance mechanisms of pathogens and clinical trial outcomes, not human pharmacogenomics affecting drug PK/PD parameters. |
| PGx | Van_2025 | not_relevant | 0 | 0 | The paper is a review discussing the mechanism of action, clinical efficacy, and general pharmacokinetic properties of taniborbactam, but it does not report on any gene variants, genotypes, or phenotypes influencing its PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btaniborbactam%5D&amp;body=Drug%3A%20taniborbactam%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_taniborbactam%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-22 10:29 UTC</sub>
